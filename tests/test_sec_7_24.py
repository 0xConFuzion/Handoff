"""SEC-7 (previous-downloads UI wiring) and SEC-24 (no disabled dispatch)."""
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


def test_previous_downloads_markup_and_client_wiring():
    panel = Path("frontend/src/components/models-panel.ts").read_text(encoding="utf-8")
    state = Path("frontend/src/state/models-state.ts").read_text(encoding="utf-8")
    api = Path("frontend/src/services/api.ts").read_text(encoding="utf-8")
    assert "Saved downloads" in panel
    assert "Resume" in panel
    assert "Delete record" in panel
    for symbol in (
        "loadDownloads",
        "deleteDownload",
        "resumeDownload",
        "getModelDownloads",
        "deleteModelDownload",
        "/api/downloads",
    ):
        source = panel if symbol in ("Resume", "Delete record") else state + api
        assert symbol in source, f"missing {symbol} in Lit models UI"


def test_downloads_api_lists_manifests_and_orphans(api_client, tmp_path):
    client, app_module, _ = api_client
    from handoff_runner.integrations import model_downloads as md

    models_dir = Path(tmp_path) / "models"
    manifest_dir = models_dir / "huggingface" / "a" / "b"
    manifest_dir.mkdir(parents=True)
    (manifest_dir / ".handoff-download.json").write_text(
        json.dumps(
            {
                "source_id": "huggingface",
                "repo": "a/b",
                "files": ["model.gguf"],
                "state": "cancelled",
            }
        )
    )
    (manifest_dir / "model.gguf.part").write_bytes(b"partial")
    orphan = models_dir / "fresh.part"
    orphan.write_bytes(b"o")
    app_module.deps.store.set_settings({"models_dir": str(models_dir)})

    resp = client.get("/api/downloads")
    assert resp.status_code == 200
    entries = resp.get_json()["downloads"]
    by_manifest = [e for e in entries if e.get("manifest")]
    assert by_manifest and by_manifest[0]["repo"] == "a/b"
    assert by_manifest[0]["files"] == ["model.gguf"]
    orphans = [e for e in entries if e.get("orphan")]
    assert any(e["path"].endswith("fresh.part") for e in orphans)
    # Fresh orphans are kept; only stale ones are cleaned opportunistically.
    assert orphan.exists()


def test_disabled_service_status_is_not_called(api_client):
    _client, app_module, _ = api_client
    from handoff_runner.web import helpers

    calls: list[str] = []

    class DisabledService:
        id = "watchdog"

        def status(self, _config):
            calls.append("status")
            return {"ok": True}

    app_module.deps.registry.services["watchdog"] = DisabledService()
    try:
        descriptors = helpers._plugin_descriptors()
    finally:
        app_module.deps.registry.services.pop("watchdog", None)
    assert calls == []
    watchdog = next(d for d in descriptors if d["id"] == "watchdog")
    assert watchdog["status"] is None


def test_runner_refuses_disabled_step_importer(tmp_path):
    from handoff_runner.runner import RunManager
    from handoff_runner.store import Store

    store = Store(str(tmp_path / "app.db"))
    manager = RunManager(store, registry=None)

    class FakeImporter:
        pass

    class FakeRegistry:
        def importer(self, _plugin_id):
            return FakeImporter()

        def is_enabled(self, _plugin_id, _options):
            return False

        def provider_enabled(self, _engine, _options):
            return True

        def provider(self, _engine):
            class _Provider:
                model_key = ""

                def validate(self, _options):
                    return None

                def label(self, _options):
                    return "preview"

            return _Provider()

    manager.registry = FakeRegistry()
    handoff_dir = tmp_path / "handoffs"
    handoff_dir.mkdir()
    workdir = tmp_path / "work"
    workdir.mkdir()
    (handoff_dir / "doc.md").write_text("# Doc\n\n- [ ] Task one\n", encoding="utf-8")
    store.sync_queue(str(handoff_dir))
    store.set_queue_mode("doc.md", "steps", importer="markdown-tasks")

    options = {
        "workdir": str(workdir),
        "handoff_dir": str(handoff_dir),
        "engine": "preview",
        "plugin_states": {"markdown-tasks": False},
    }
    try:
        manager.start(["doc.md"], options)
    except Exception as exc:  # noqa: BLE001 - assert on message below
        assert "disabled" in str(exc).lower()
    else:
        raise AssertionError("disabled importer must refuse the run")


def test_file_steps_preview_stays_read_only_when_disabled(api_client):
    # Documented exception (see test_disabled_importer_still_previews): the
    # file-steps preview writes nothing, so it stays available when the
    # importer is disabled. Execution paths (runner expansion, importer
    # add/fetch) remain gated.
    client, app_module, tmp = api_client
    handoffs = Path(tmp) / "handoffs"
    handoffs.mkdir(exist_ok=True)
    (handoffs / "doc.md").write_text("# Doc\n", encoding="utf-8")
    app_module.deps.store.set_settings({"handoff_dir": str(handoffs)})
    app_module.deps.store.set_settings({"plugin.markdown-tasks.enabled": "0"})
    resp = client.get("/api/files/doc.md/steps")
    assert resp.status_code == 200


def test_disabled_plugin_code_is_not_imported_by_render_or_rejected_routes(
    api_client, tmp_path
):
    import json

    client, app_module, _tmp = api_client
    plugins_dir = tmp_path / "plugins"
    marker = tmp_path / "disabled.imported"
    (plugins_dir / "lazy-provider").mkdir(parents=True)
    (plugins_dir / "lazy-provider" / "plugin.json").write_text(
        json.dumps(
            {
                "id": "lazy-provider",
                "name": "Lazy provider",
                "version": "1.0.0",
                "api_version": 1,
                "kind": "provider",
                "entry": "plugin.py",
                "description": "Never import while disabled.",
                "enabled_by_default": False,
                "config_schema": [],
            }
        ),
        encoding="utf-8",
    )
    (plugins_dir / "lazy-provider" / "plugin.py").write_text(
        "from pathlib import Path\n"
        f"Path({str(marker)!r}).write_text('imported', encoding='utf-8')\n"
        "class P:\n"
        "    id = 'lazy-provider'\n"
        "    name = 'Lazy provider'\n"
        "    version = '1.0.0'\n"
        "    description = ''\n"
        "    config_schema = []\n"
        "    def validate(self, options):\n"
        "        return None\n"
        "    def label(self, options):\n"
        "        return 'Lazy'\n"
        "    def run(self, ctx, **kwargs):\n"
        "        return None\n"
        "PROVIDER = P()\n",
        encoding="utf-8",
    )
    (plugins_dir / "lazy-source").mkdir(parents=True)
    (plugins_dir / "lazy-source" / "plugin.json").write_text(
        json.dumps(
            {
                "id": "lazy-source",
                "name": "Lazy source",
                "version": "1.0.0",
                "api_version": 1,
                "kind": "model_source",
                "entry": "plugin.py",
                "description": "Never import while disabled.",
                "enabled_by_default": False,
                "config_schema": [],
            }
        ),
        encoding="utf-8",
    )
    (plugins_dir / "lazy-source" / "plugin.py").write_text(
        "from pathlib import Path\n"
        f"Path({str(marker)!r}).write_text('imported', encoding='utf-8')\n"
        "from handoff_runner.plugin_api import BaseModelSource\n"
        "class M(BaseModelSource):\n"
        "    id = 'lazy-source'\n"
        "    name = 'Lazy source'\n"
        "    version = '1.0.0'\n"
        "    description = ''\n"
        "    storage_subdir = 'lazy'\n"
        "    config_schema = []\n"
        "MODEL_SOURCE = M()\n",
        encoding="utf-8",
    )

    original = app_module.registry.plugins_dir
    app_module.registry.plugins_dir = plugins_dir
    try:
        app_module.deps.reload_plugins()
        app_module.store.set_settings({"engine": "lazy-provider"})
        assert client.get("/api/plugins").status_code == 200
        assert client.get("/api/settings").status_code == 200
        assert client.get("/api/model-sources").status_code == 200
        assert client.get("/api/model-sources/lazy-source/search").status_code == 409
        assert not marker.exists()
    finally:
        app_module.registry.plugins_dir = original
        app_module.deps.reload_plugins()
