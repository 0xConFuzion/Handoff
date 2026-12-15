"""llama.cpp installer: bundled runtime variants and diagnostics."""
from __future__ import annotations

import json
import zipfile
from pathlib import Path

import pytest

from handoff_runner import config
from handoff_runner.integrations import llama_installer


@pytest.fixture(autouse=True)
def _reset_caches(monkeypatch, tmp_path):
    monkeypatch.setattr(config, "TOOLS_DIR", tmp_path / "tools")
    llama_installer._gpu_cache.update({"at": 0.0, "data": None})
    llama_installer._release_cache.update({"at": 0.0, "data": None})
    yield
    llama_installer._gpu_cache.update({"at": 0.0, "data": None})
    llama_installer._release_cache.update({"at": 0.0, "data": None})


def _release() -> dict:
    base = {
        "name": "llama-b99999-bin-win-cuda-13.5-x64.zip",
        "size": 0,
        "browser_download_url": "https://example.invalid/llama-base.zip",
        "digest": "",
    }
    runtime = {
        "name": "cudart-llama-bin-win-cuda-13.5-x64.zip",
        "size": 0,
        "browser_download_url": "https://example.invalid/cudart.zip",
        "digest": "",
    }
    return {"tag_name": "b99999", "assets": [base, runtime]}


def _options(monkeypatch, release=None):
    monkeypatch.setattr(llama_installer, "_releases", lambda force=False: [release or _release()])
    monkeypatch.setattr(
        llama_installer,
        "platform_info",
        lambda: {"os": "windows", "arch": "x64", "machine": "AMD64", "system": "Windows", "release": "10"},
    )
    monkeypatch.setattr(
        llama_installer,
        "detect_gpu",
        lambda force=False: {"vendor": "nvidia", "recommended": "cuda13-bundled"},
    )
    return llama_installer.install_options(force=True)


def _zip_with(path: Path, files: dict[str, str], executable: set[str] | None = None) -> None:
    with zipfile.ZipFile(path, "w") as archive:
        for name, content in files.items():
            info = zipfile.ZipInfo(name)
            info.external_attr = (0o755 if name in (executable or set()) else 0o644) << 16
            archive.writestr(info, content)


def test_bundled_option_pairs_runtime_with_base_build(monkeypatch):
    options = _options(monkeypatch)
    bundled = next(item for item in options["variants"] if item["id"] == "cuda13-bundled")
    assert bundled["base_asset"] == "llama-b99999-bin-win-cuda-13.5-x64.zip"
    assert bundled["base_url"] == "https://example.invalid/llama-base.zip"


def test_install_variant_downloads_base_plus_runtime(monkeypatch, tmp_path):
    base_zip = tmp_path / "base.zip"
    runtime_zip = tmp_path / "runtime.zip"
    _zip_with(
        base_zip,
        {"llama-server.exe": "#!/bin/sh\necho fake-server 1.0\n"},
        executable={"llama-server.exe"},
    )
    _zip_with(runtime_zip, {"cudart64_13.dll": "fake-dll"})

    def fake_download(url, destination, **kwargs):
        source = {"base://server": base_zip, "base://runtime": runtime_zip}[url]
        data = source.read_bytes()
        Path(destination).write_bytes(data)
        return {"path": str(destination), "bytes": len(data), "sha256": None}

    monkeypatch.setattr(llama_installer, "download_file", fake_download)
    monkeypatch.setattr(
        llama_installer,
        "install_options",
        lambda force=False: {
            "tag": "b99999",
            "variants": [
                {
                    "id": "cuda13-bundled",
                    "label": "CUDA 13.x + runtime",
                    "asset": "cudart.zip",
                    "size": 0,
                    "url": "base://runtime",
                    "digest": "",
                    "base_asset": "base.zip",
                    "base_size": 0,
                    "base_url": "base://server",
                    "base_digest": "",
                }
            ],
        },
    )
    seen: list[dict] = []
    manifest = llama_installer.install_variant(
        "cuda13-bundled", progress=seen.append, force=True
    )
    payload = Path(manifest["payload"])
    assert (payload / "llama-server.exe").is_file()
    assert (payload / "cudart64_13.dll").is_file()
    assert Path(manifest["binary"]).is_file()
    assert manifest["base_asset"] == "base.zip"
    assert any(event.get("state") == "downloading" for event in seen)
    assert seen[-1]["state"] == "done"


def test_bundled_without_base_release_fails_closed(monkeypatch):
    release = _release()
    release["assets"] = [a for a in release["assets"] if a["name"].startswith("cudart-")]
    monkeypatch.setattr(llama_installer, "_releases", lambda force=False: [release])
    monkeypatch.setattr(
        llama_installer,
        "detect_gpu",
        lambda force=False: {"vendor": "nvidia", "recommended": "cuda13-bundled"},
    )
    monkeypatch.setattr(
        llama_installer,
        "install_options",
        lambda force=False: {
            "tag": "b99999",
            "variants": [
                {
                    "id": "cuda13-bundled",
                    "label": "CUDA 13.x + runtime",
                    "asset": "cudart.zip",
                    "size": 0,
                    "url": "https://example.invalid/cudart.zip",
                    "digest": "",
                }
            ],
        },
    )
    with pytest.raises(llama_installer.InstallerError, match="no matching base build"):
        llama_installer.install_variant("cuda13-bundled", force=True)


def test_missing_server_error_lists_payload_contents(monkeypatch, tmp_path):
    empty_zip = tmp_path / "empty.zip"
    _zip_with(empty_zip, {"readme.txt": "no server here"})

    def fake_download(url, destination, **kwargs):
        data = empty_zip.read_bytes()
        Path(destination).write_bytes(data)
        return {"path": str(destination), "bytes": len(data), "sha256": None}

    monkeypatch.setattr(llama_installer, "download_file", fake_download)
    monkeypatch.setattr(
        llama_installer,
        "install_options",
        lambda force=False: {
            "tag": "b99999",
            "variants": [
                {
                    "id": "cpu",
                    "label": "CPU",
                    "asset": "empty.zip",
                    "size": 0,
                    "url": "base://empty",
                    "digest": "",
                }
            ],
        },
    )
    with pytest.raises(
        llama_installer.InstallerError, match="did not contain llama-server"
    ) as excinfo:
        llama_installer.install_variant("cpu", force=True)
    assert "readme.txt" in str(excinfo.value)
