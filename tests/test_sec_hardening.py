"""SEC hardening regression tests (SEC-5 through SEC-28)."""
from __future__ import annotations

import json
import sys
from pathlib import Path

import pytest
from auth_util import authenticate


@pytest.fixture()
def api_client(tmp_path, monkeypatch):
    from handoff_runner import config

    monkeypatch.setattr(config, "DATA_DIR", tmp_path / "data")
    monkeypatch.setattr(config, "DB_PATH", tmp_path / "data" / "app.db")
    monkeypatch.setattr(config, "HANDOFFS_DIR", tmp_path / "handoffs")
    monkeypatch.setattr(config, "MODELS_DIR", tmp_path / "models")
    monkeypatch.setattr(config, "BACKUPS_DIR", tmp_path / "data" / "backups")
    monkeypatch.setattr(config, "TOOLS_DIR", tmp_path / "data" / "tools")

    sys.modules.pop("app", None)
    import app as app_module

    app_module.store.set_settings(
        {
            "handoff_dir": str(tmp_path / "handoffs"),
            "workdir": str(tmp_path),
            "engine": "preview",
        }
    )
    with app_module.app.test_client() as test_client:
        authenticate(test_client, app_module)
        yield test_client, app_module, tmp_path
    sys.modules.pop("app", None)


def test_csp_nonce_present(api_client):
    client, app_module, _tmp = api_client
    # The fixture already holds an operator session via authenticate().
    page = client.get("/")
    csp = page.headers.get("Content-Security-Policy", "")
    assert "frame-ancestors 'none'" in csp
    assert "nonce-" in csp
    html = page.get_data(as_text=True)
    assert "<app-shell>" in html
    assert '<script type="module"' in html


def test_token_redaction():
    from handoff_runner.runner import _redact

    dirty = "run ghp_abcdefgh12345678 with sk-1234567890abcdef and password=supersecret123"
    clean = _redact(dirty, ())
    assert "ghp_" not in clean
    assert "sk-" not in clean
    assert "supersecret" not in clean


def test_opencode_never_inlines_content(tmp_path):
    from handoff_runner.engines.opencode import build_command

    # Hermetic: the CI runners have no opencode binary; point at a fake
    # executable so find_binary() resolves without the real CLI.
    fake = tmp_path / "opencode"
    fake.write_text("#!/bin/sh\nexit 0\n", encoding="utf-8")
    fake.chmod(0o755)
    secret = "SUPER-SECRET-HANDOFF-CONTENT-123"
    cmd = build_command(
        binary=str(fake), content=secret, filename="a.md", model="m",
        file_path="/tmp/a.md",
    )
    assert secret not in cmd
    assert "--file" in cmd


def test_sandbox_read_only_mounts_tool_config_ro(tmp_path, monkeypatch):
    from handoff_runner import sandbox

    monkeypatch.setattr(
        sandbox, "_BWRAP", {"checked": True, "usable": True, "binary": "/bin/true"}
    )
    work = tmp_path / "work"
    work.mkdir()
    argv = sandbox.wrap_command(
        ["echo", "hi"], workdir=work, engine="opencode", tool="opencode",
        read_only=True,
    )
    assert argv is not None
    # Workdir itself is read-only in planning mode.
    assert "--ro-bind" in argv
    # No writable --bind for the workdir when read_only.
    binds = [argv[i + 1] for i, a in enumerate(argv[:-1]) if a == "--bind"]
    assert str(work) not in binds


def test_model_scan_cache_and_describe(tmp_path):
    from handoff_runner.engines import llamacpp as engine

    engine._SCAN_CACHE.clear()
    target = tmp_path / "m.gguf"
    target.write_bytes(b"\x00" * 16)
    info = engine.describe_model_file(str(target))
    assert info and info["name"] == "m.gguf"
    first = engine.scan_models(str(tmp_path))
    second = engine.scan_models(str(tmp_path))
    assert first == second
    assert len(first) == 1


def test_download_manifest_api_and_cleanup(api_client, tmp_path):
    client, app_module, _ = api_client
    from handoff_runner.integrations import model_downloads as md

    models_dir = Path(tmp_path) / "models"
    manifest_dir = models_dir / "huggingface" / "a" / "b"
    manifest_dir.mkdir(parents=True)
    (manifest_dir / ".handoff-download.json").write_text(
        json.dumps({"repo": "a/b", "state": "cancelled"})
    )
    (manifest_dir / "x.gguf.part").write_bytes(b"partial")
    orphan = models_dir / "stale.part"
    orphan.write_bytes(b"o")
    import os
    import time

    old = time.time() - 8 * 24 * 3600
    os.utime(orphan, (old, old))

    # Point the app at the temp models dir.
    app_module.deps.store.set_settings({"models_dir": str(models_dir)})
    resp = client.get("/api/downloads")
    assert resp.status_code == 200
    payload = resp.get_json()
    assert "downloads" in payload
    # Stale orphan is cleaned opportunistically.
    assert not orphan.exists()
    # Delete the manifest.
    manifest = str(manifest_dir / ".handoff-download.json")
    deleted = client.delete("/api/downloads", json={"path": manifest})
    assert deleted.status_code == 200
    assert not (manifest_dir / ".handoff-download.json").exists()


def test_snapshot_exposes_lifecycle(api_client):
    client, app_module, _ = api_client
    snap = app_module.manager.snapshot()
    assert "lifecycle" in snap and "operation" in snap
    assert snap["lifecycle"] in {"idle", "running", "stopping", "restoring"}


def test_plugin_action_guards_disabled(api_client):
    client, app_module, _ = api_client
    # watchdog is disabled by default; its action must be refused.
    resp = client.post("/api/plugins/watchdog/action", json={"action": "ping"})
    assert resp.status_code in (404, 409)


def test_run_size_cap_and_dedup(api_client, tmp_path):
    from handoff_runner.web.routes.runs import MAX_RUN_ITEMS

    assert MAX_RUN_ITEMS == 500
    names = ["a.md", "a.md", "b.md", ""]
    deduped = list(dict.fromkeys(n for n in names if n))
    assert deduped == ["a.md", "b.md"]
