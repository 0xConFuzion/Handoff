"""Tests for SSRF vulnerability fixes."""
from __future__ import annotations

import contextlib
import ipaddress
import json
import socket
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from unittest.mock import patch

import pytest

from handoff_runner.engines.openai_api import (
    LlamaError,
    chat_stream,
    list_models,
    normalize_base_url,
)
from handoff_runner.task_import import (
    TaskImportError,
    _parse_remote_url,
    _redirect_location,
)


class TestSSRFAlert1:
    """Tests for Alert #1: list_models() URL validation."""

    def test_normalize_base_url_rejects_embedded_credentials(self):
        """Should reject URLs with embedded credentials."""
        with pytest.raises(LlamaError, match="embedded credentials"):
            normalize_base_url("http://user:pass@localhost:8080/v1")

    def test_normalize_base_url_rejects_too_long_url(self):
        """Should reject URLs that are too long."""
        long_url = "http://localhost:8080/" + "a" * 3000 + "/v1"
        with pytest.raises(LlamaError, match="too long"):
            normalize_base_url(long_url)

    def test_normalize_base_url_accepts_valid_local_url(self):
        """Should accept valid local URLs."""
        result = normalize_base_url("http://localhost:8080/v1")
        assert result == "http://localhost:8080/v1"

    def test_normalize_base_url_accepts_valid_https_url(self):
        """Should accept valid HTTPS URLs."""
        result = normalize_base_url("https://localhost:8080/v1")
        assert result == "https://localhost:8080/v1"

    def test_normalize_base_url_normalizes_correctly(self):
        """Should normalize URLs correctly."""
        result = normalize_base_url("http://localhost:8080")
        assert result == "http://localhost:8080/v1"

    def test_normalize_base_url_rejects_invalid_scheme(self):
        """Should reject URLs with invalid schemes."""
        with pytest.raises(LlamaError, match="http:// or https://"):
            normalize_base_url("ftp://localhost:8080/v1")

    def test_normalize_base_url_rejects_control_characters(self):
        """CR/LF/TAB must never reach the HTTP request line or headers."""
        with pytest.raises(LlamaError, match="invalid characters"):
            normalize_base_url("http://localhost:8080/v1\r\nX-Injected: 1")
        with pytest.raises(LlamaError, match="invalid characters"):
            normalize_base_url("http://localhost:8080/\tv1")


class TestSSRFAlert18:
    """Tests for Alert #18: fetch_url() redirect validation."""

    def test_parse_remote_url_rejects_embedded_credentials(self):
        """Should reject URLs with embedded credentials."""
        with pytest.raises(TaskImportError, match="embedded credentials"):
            _parse_remote_url("http://user:pass@localhost:8080/path")

    def test_parse_remote_url_rejects_private_address_without_flag(self):
        """Should reject private addresses when allow_private is False."""
        with pytest.raises(TaskImportError, match="private or local address"):
            _parse_remote_url("http://192.168.1.1:8080/path", allow_private=False)

    def test_parse_remote_url_accepts_private_address_with_flag(self):
        """Should accept private addresses when allow_private is True."""
        # This should not raise an exception
        _parse_remote_url("http://192.168.1.1:8080/path", allow_private=True)

    def test_parse_remote_url_rejects_loopback(self):
        """Should reject loopback addresses when allow_private is False."""
        with pytest.raises(TaskImportError, match="private or local address"):
            _parse_remote_url("http://127.0.0.1:8080/path", allow_private=False)

    def test_parse_remote_url_accepts_loopback_with_flag(self):
        """Should accept loopback addresses when allow_private is True."""
        # This should not raise an exception
        _parse_remote_url("http://127.0.0.1:8080/path", allow_private=True)

    def test_parse_remote_url_rejects_link_local(self):
        """Should reject link-local addresses."""
        with pytest.raises(TaskImportError, match="private or local address"):
            _parse_remote_url("http://169.254.169.254:8080/path", allow_private=False)

    def test_parse_remote_url_rejects_multicast(self):
        """Should reject multicast addresses."""
        with pytest.raises(TaskImportError, match="private or local address"):
            _parse_remote_url("http://224.0.0.1:8080/path", allow_private=False)

    def test_parse_remote_url_rejects_too_long_url(self):
        """Should reject URLs that are too long."""
        long_url = "http://localhost:8080/" + "a" * 3000 + "/path"
        with pytest.raises(TaskImportError, match="too long"):
            _parse_remote_url(long_url)

    def test_parse_remote_url_rejects_control_characters(self):
        """Control characters must never reach the raw HTTP request line."""
        with pytest.raises(TaskImportError, match="invalid characters"):
            _parse_remote_url("http://example.com/path\r\nX-Injected: 1")
        with pytest.raises(TaskImportError, match="invalid characters"):
            _parse_remote_url("http://example.com/\tpath")

    def test_parse_remote_url_rejects_invalid_scheme(self):
        """Should reject URLs with invalid schemes."""
        with pytest.raises(TaskImportError, match="Only http:// and https://"):
            _parse_remote_url("ftp://localhost:8080/path")

    @patch('handoff_runner.task_import.socket.getaddrinfo')
    def test_parse_remote_url_validates_dns_resolution(self, mock_getaddrinfo):
        """Should validate DNS resolution results."""
        # Mock DNS resolution to return a private address
        mock_getaddrinfo.return_value = [
            (socket.AF_INET, socket.SOCK_STREAM, 6, '', ('192.168.1.1', 8080))
        ]
        
        with pytest.raises(TaskImportError, match="private or local address"):
            _parse_remote_url("http://example.com:8080/path", allow_private=False)

    @patch('handoff_runner.task_import.socket.getaddrinfo')
    def test_parse_remote_url_accepts_global_address(self, mock_getaddrinfo):
        """Should accept global addresses."""
        # Mock DNS resolution to return a global address
        mock_getaddrinfo.return_value = [
            (socket.AF_INET, socket.SOCK_STREAM, 6, '', ('8.8.8.8', 8080))
        ]
        
        # This should not raise an exception
        _parse_remote_url("http://example.com:8080/path", allow_private=False)


class TestRedirectValidation:
    """Tests for redirect URL validation."""
    def test_redirect_location_with_crlf_should_be_rejected(self):
        """Should reject Location headers with CR/LF characters."""
        with pytest.raises(TaskImportError, match="invalid characters"):
            _redirect_location("http://example.com/path\r\nMalicious:Header")

    def test_redirect_location_accepts_plain_url(self):
        location = "http://example.com/path"
        assert _redirect_location(location) == location

    def test_redirect_to_private_address_should_be_rejected(self):
        """Redirect targets go through the same SSRF policy as the first URL."""
        with pytest.raises(TaskImportError, match="private or local address"):
            _parse_remote_url("http://192.168.1.1:8080/path", allow_private=False)

    def test_redirect_to_loopback_should_be_rejected(self):
        """Redirect targets go through the same SSRF policy as the first URL."""
        with pytest.raises(TaskImportError, match="private or local address"):
            _parse_remote_url("http://127.0.0.1:8080/path", allow_private=False)

class TestOpenAIRedirectRefused:
    """Alert #1 follow-up: a vetted base URL must not bounce anywhere else.

    Both list_models and chat_stream go through the shared opener, whose
    redirect handler raises instead of following.
    """

    @staticmethod
    @contextlib.contextmanager
    def _redirecting_server(target: str):
        hits: list[str] = []

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                return

            def _redirect(self):
                self.send_response(302)
                self.send_header("Location", target)
                self.end_headers()

            def do_GET(self):  # noqa: N802 - http.server API
                hits.append(self.path)
                self._redirect()

            def do_POST(self):  # noqa: N802 - http.server API
                length = int(self.headers.get("Content-Length") or 0)
                self.rfile.read(length)
                hits.append(self.path)
                self._redirect()

        server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield server, hits
        finally:
            server.shutdown()
            server.server_close()
            thread.join(timeout=5)

    def test_list_models_refuses_redirect(self):
        canary_hits: list[str] = []

        class Canary(BaseHTTPRequestHandler):
            def log_message(self, *args):
                return

            def do_GET(self):  # noqa: N802 - http.server API
                canary_hits.append(self.path)
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"data": []}')

        canary = ThreadingHTTPServer(("127.0.0.1", 0), Canary)
        thread = threading.Thread(target=canary.serve_forever, daemon=True)
        thread.start()
        try:
            canary_url = f"http://127.0.0.1:{canary.server_address[1]}/steal"
            with contextlib.ExitStack() as stack:
                server, _ = stack.enter_context(self._redirecting_server(canary_url))
                base = f"http://127.0.0.1:{server.server_address[1]}/v1"
                with pytest.raises(LlamaError, match="redirect"):
                    list_models(base, timeout=10)
            assert canary_hits == [], "redirect target must never be requested"
        finally:
            canary.shutdown()
            canary.server_close()
            thread.join(timeout=5)

    def test_chat_stream_refuses_redirect(self):
        with contextlib.ExitStack() as stack:
            server, hits = stack.enter_context(
                self._redirecting_server("http://127.0.0.1:9/unreachable")
            )
            base = f"http://127.0.0.1:{server.server_address[1]}/v1"
            with pytest.raises(LlamaError, match="redirect"):
                chat_stream(base, "m", "hi", timeout=10)
            assert hits == ["/v1/chat/completions"]


class TestModelPathConfinement:
    """Tests for alert #22: the per-load model_path override stays inside models_dir."""

    def test_accepts_path_inside_models_dir(self, tmp_path):
        from handoff_runner.web.routes.models import resolve_confined_model_path

        target = tmp_path / "models" / "qwen.gguf"
        target.parent.mkdir(parents=True)
        target.write_bytes(b"GGUF")
        resolved = resolve_confined_model_path(str(target), str(tmp_path / "models"))
        assert resolved == target.resolve()

    def test_rejects_dotdot_escape(self, tmp_path):
        from handoff_runner.web.routes.models import resolve_confined_model_path

        with pytest.raises(ValueError, match="within the configured models directory"):
            resolve_confined_model_path(
                str(tmp_path / "models" / ".." / "evil.gguf"), str(tmp_path / "models")
            )

    def test_rejects_absolute_outsider(self, tmp_path):
        from handoff_runner.web.routes.models import resolve_confined_model_path

        outside = tmp_path / "elsewhere" / "evil.gguf"
        outside.parent.mkdir(parents=True)
        outside.write_bytes(b"GGUF")
        with pytest.raises(ValueError, match="within the configured models directory"):
            resolve_confined_model_path(str(outside), str(tmp_path / "models"))

    def test_rejects_symlink_escape(self, tmp_path):
        from handoff_runner.web.routes.models import resolve_confined_model_path

        outside = tmp_path / "elsewhere" / "evil.gguf"
        outside.parent.mkdir(parents=True)
        outside.write_bytes(b"GGUF")
        link = tmp_path / "models" / "sneaky.gguf"
        link.parent.mkdir(parents=True)
        try:
            link.symlink_to(outside)
        except OSError:
            pytest.skip("symlinks unavailable")
        with pytest.raises(ValueError, match="within the configured models directory"):
            resolve_confined_model_path(str(link), str(tmp_path / "models"))


class TestHandoffPublishConfinement:
    """Tests for alerts #5-9: the atomic publisher never leaves its directory."""

    def test_confined_refuses_separators(self, tmp_path):
        from handoff_runner.file_names import _confined

        with pytest.raises(RuntimeError, match="outside the handoff folder"):
            _confined(tmp_path, "sub/evil.md")

    def test_confined_accepts_plain_leaf(self, tmp_path):
        from handoff_runner.file_names import _confined

        assert _confined(tmp_path, "note (1).md") == tmp_path / "note (1).md"

    def test_confined_refuses_preexisting_symlink_leaf(self, tmp_path):
        """A planted symlink leaf resolves outside and is skipped like a
        collision, landing on the next free name (alerts #5-#9)."""
        from handoff_runner.file_names import write_text_unique

        outside = tmp_path / "outside.md"
        outside.write_text("keep me", encoding="utf-8")
        try:
            (tmp_path / "note.md").symlink_to(outside)
        except OSError:
            pytest.skip("symlinks unavailable")
        result = write_text_unique(tmp_path, "note.md", "new content")
        assert result.name == "note (2).md"
        assert result.read_text() == "new content"
        assert outside.read_text() == "keep me"

    def test_confined_refuses_symlinked_subdir_escape(self, tmp_path):
        """A symlinked intermediate dir must not smuggle the path out."""
        from handoff_runner.file_names import _confined

        outside = tmp_path / "outside"
        outside.mkdir()
        (tmp_path / "sub").symlink_to(outside, target_is_directory=True)
        with pytest.raises(RuntimeError, match="outside the handoff folder"):
            _confined(tmp_path, "sub/evil.md")

    def test_fallback_does_not_follow_planted_symlink(self, tmp_path, monkeypatch):
        """Without hard links, an ELOOP from the exclusive open reads as a
        collision (not a crash) and never a followed write."""
        import errno as _errno
        import os as _os

        from handoff_runner.file_names import write_text_unique

        real_open = _os.open

        def no_link(src, dst):
            raise OSError(_errno.EPERM, "hard links unavailable here")

        def eloop_once(path, flags, mode=0o600):
            if str(path).endswith("note.md") and _os.path.islink(path):
                raise OSError(_errno.ELOOP, "too many levels of symbolic links")
            return real_open(path, flags, mode)

        monkeypatch.setattr(_os, "link", no_link)
        monkeypatch.setattr(_os, "open", eloop_once)
        outside = tmp_path / "outside.md"
        outside.write_text("keep me", encoding="utf-8")
        try:
            (tmp_path / "note.md").symlink_to(outside)
        except OSError:
            pytest.skip("symlinks unavailable")
        result = write_text_unique(tmp_path, "note.md", "new content")
        assert result.name == "note (2).md"
        assert result.read_text() == "new content"
        assert outside.read_text() == "keep me"

    def test_write_text_unique_defaults_to_owner_only(self, tmp_path):
        import stat as stat_module

        from handoff_runner.file_names import write_text_unique

        path = write_text_unique(tmp_path, "secret-note.md", "sk-live-abc123")
        assert stat_module.S_IMODE(path.stat().st_mode) == 0o600


class TestDnsPinning:
    """Alert #1 follow-up: one resolution per request, Host header intact."""

    @staticmethod
    @contextlib.contextmanager
    def _server(handler):
        server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield server
        finally:
            server.shutdown()
            server.server_close()
            thread.join(timeout=5)

    def test_host_header_survives_pinning(self):
        import contextlib

        seen = {}

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                return

            def do_GET(self):  # noqa: N802 - http.server API
                seen["host"] = self.headers.get("Host")
                body = b'{"data": []}'
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

        with contextlib.ExitStack() as stack:
            server = stack.enter_context(self._server(Handler))
            port = server.server_address[1]
            assert list_models(f"http://localhost:{port}", timeout=10) == []
            assert seen["host"] == f"localhost:{port}"

    def test_hostname_resolved_exactly_once(self):
        import contextlib
        import socket as stdlib_socket

        calls: list[str] = []
        real_getaddrinfo = stdlib_socket.getaddrinfo

        def counting(host, port, *args, **kwargs):
            calls.append(host)
            return real_getaddrinfo(host, port, *args, **kwargs)

        seen = {}

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                return

            def do_GET(self):  # noqa: N802 - http.server API
                seen["host"] = self.headers.get("Host")
                body = b'{"data": []}'
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

        with contextlib.ExitStack() as stack:
            server = stack.enter_context(self._server(Handler))
            port = server.server_address[1]
            with patch(
                "socket.getaddrinfo", side_effect=counting
            ):
                assert list_models(f"http://localhost:{port}", timeout=10) == []
            assert calls.count("localhost") == 1
            assert seen["host"] == f"localhost:{port}"

    def test_falls_through_snapshot_addresses(self):
        import contextlib

        hits: list[str] = []

        class Handler(BaseHTTPRequestHandler):
            def log_message(self, *args):
                return

            def do_GET(self):  # noqa: N802 - http.server API
                hits.append(self.path)
                body = b'{"data": []}'
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)

        import socket as stdlib_socket

        real_getaddrinfo = stdlib_socket.getaddrinfo

        def fake_getaddrinfo(host, port, *args, **kwargs):
            if host != "localhost":
                return real_getaddrinfo(host, port, *args, **kwargs)
            return [
                (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("127.0.0.2", port)),
                (socket.AF_INET, socket.SOCK_STREAM, 6, "", ("127.0.0.1", port)),
            ]

        with contextlib.ExitStack() as stack:
            server = stack.enter_context(self._server(Handler))
            port = server.server_address[1]
            with patch(
                "socket.getaddrinfo", side_effect=fake_getaddrinfo
            ):
                assert list_models(f"http://localhost:{port}", timeout=10) == []
            assert hits == ["/v1/models"]

    def test_unresolvable_host_fails_closed(self):
        with pytest.raises(LlamaError, match="Could not resolve"):
            list_models("http://nonexistent.invalid", timeout=5)
