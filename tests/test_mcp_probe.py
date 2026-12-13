"""Unit tests for McpToolSource.probe()."""
from __future__ import annotations

import sys
from pathlib import Path

from handoff_runner.agent.mcp import McpToolSource

FAKE_SERVER = str(Path(__file__).with_name("fake_mcp_server.py"))


def _source() -> McpToolSource:
    return McpToolSource(id="fake-mcp", name="Fake MCP")


def _options(**config) -> dict:
    options = {"command": sys.executable, "args": FAKE_SERVER, "timeout": "10"}
    options.update(config)
    return options


def test_probe_reachable_stdio_server():
    result = _source().probe(_options(), timeout=10)
    assert result["ok"] is True
    assert result["transport"] == "stdio"
    assert result["tool_count"] == 3
    assert set(result["tools"]) == {"echo", "write_note", "slow"}
    assert result["code"] is None


def test_probe_not_configured():
    result = _source().probe({})
    assert result["ok"] is False
    assert result["code"] == "not-configured"
    assert "hint" in result and result["hint"]


def test_probe_missing_command():
    result = _source().probe({"command": "/nonexistent/mcp-server-xyz", "args": ""}, timeout=5)
    assert result["ok"] is False
    assert result["code"] == "spawn-failed"
    assert "hint" in result and result["hint"]


def test_probe_dead_server_reports_stderr():
    result = _source().probe(_options(env="FAKE_MCP_EXIT=1"), timeout=5)
    assert result["ok"] is False
    assert result["code"] in {"protocol-error", "timeout"}
    assert result["error"]


def test_probe_timeout():
    result = _source().probe(
        _options(env="FAKE_MCP_IGNORE_INIT=1"), timeout=2
    )
    assert result["ok"] is False
    assert result["code"] == "timeout"


def test_probe_http_auth_failure():
    import json
    import threading
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

    class Deny(BaseHTTPRequestHandler):
        def log_message(self, *args):
            return

        def do_POST(self):  # noqa: N802 - http.server API
            length = int(self.headers.get("Content-Length") or 0)
            self.rfile.read(length)
            self.send_response(401)
            self.end_headers()

    server = ThreadingHTTPServer(("127.0.0.1", 0), Deny)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        url = f"http://127.0.0.1:{server.server_address[1]}/mcp"
        result = _source().probe({"url": url, "api_key": "bad"}, timeout=5)
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)
    assert result["ok"] is False
    assert result["code"] == "auth-failed"
    assert "token" in result["hint"] or "key" in result["hint"]


def test_probe_http_success():
    import json
    import threading
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

    class Serve(BaseHTTPRequestHandler):
        def log_message(self, *args):
            return

        def do_POST(self):  # noqa: N802 - http.server API
            length = int(self.headers.get("Content-Length") or 0)
            message = json.loads(self.rfile.read(length) or b"{}")
            if "id" not in message:
                self.send_response(202)
                self.end_headers()
                return
            method = message.get("method")
            result = (
                {"protocolVersion": "2025-06-18", "capabilities": {"tools": {}}}
                if method == "initialize"
                else {"tools": [{"name": "lookup"}]}
            )
            body = json.dumps(
                {"jsonrpc": "2.0", "id": message["id"], "result": result}
            ).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

    server = ThreadingHTTPServer(("127.0.0.1", 0), Serve)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        url = f"http://127.0.0.1:{server.server_address[1]}/mcp"
        result = _source().probe({"url": url}, timeout=10)
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)
    assert result["ok"] is True
    assert result["transport"] == "http"
    assert result["tools"] == ["lookup"]


def test_classify_mcp_error_codes():
    from handoff_runner.agent.mcp import (
        McpError,
        _HttpStatusError,
        classify_mcp_error,
    )

    assert classify_mcp_error(_HttpStatusError(401, ""))[0] == "auth-failed"
    assert classify_mcp_error(_HttpStatusError(403, ""))[0] == "auth-failed"
    assert classify_mcp_error(_HttpStatusError(404, ""))[0] == "http-error"
    assert classify_mcp_error(
        McpError("Could not start MCP server 'x': [Errno 2] No such file or directory")
    )[0] == "spawn-failed"
    assert classify_mcp_error(McpError("MCP server timed out after 5s on foo."))[0] == "timeout"
    assert classify_mcp_error(McpError("weird"))[0] == "protocol-error"
    code, hint = classify_mcp_error(_HttpStatusError(401, ""))
    assert hint and "token" in hint
