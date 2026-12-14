"""GPU detection and acceleration recommendations for the llama.cpp installer."""
from __future__ import annotations

import pytest

from handoff_runner.integrations import llama_installer


@pytest.fixture(autouse=True)
def _reset_cache():
    llama_installer._gpu_cache.update({"at": 0.0, "data": None})
    yield
    llama_installer._gpu_cache.update({"at": 0.0, "data": None})


def _detect(monkeypatch, *, gpu_name: str, vulkan: bool, rocm: bool) -> dict:
    monkeypatch.setattr(llama_installer, "_nvidia", lambda: None)
    monkeypatch.setattr(llama_installer, "_lspci_gpu_name", lambda: gpu_name)
    monkeypatch.setattr(llama_installer, "_vulkan_available", lambda: vulkan)
    monkeypatch.setattr(llama_installer, "_rocm_available", lambda: rocm)
    monkeypatch.setattr(llama_installer, "_cuda_toolkit_present", lambda: False)
    monkeypatch.setattr(llama_installer.config, "find_llama_binary", lambda: "")
    monkeypatch.setattr(
        llama_installer,
        "platform_info",
        lambda: {"os": "linux", "arch": "x86_64", "machine": "x86_64", "system": "Linux", "release": "6"},
    )
    return llama_installer.detect_gpu(force=True)


def test_radeon_consumer_prefers_vulkan_over_rocm(monkeypatch):
    gpu = _detect(
        monkeypatch,
        gpu_name="AMD Radeon RX 9070 XT (RDNA4)",
        vulkan=True,
        rocm=True,
    )

    assert gpu["vendor"] == "amd"
    assert gpu["recommended"] == "vulkan"


def test_amd_without_vulkan_falls_back_to_rocm(monkeypatch):
    gpu = _detect(
        monkeypatch,
        gpu_name="AMD Radeon RX 7900 XTX",
        vulkan=False,
        rocm=True,
    )

    assert gpu["recommended"] == "rocm"


def test_instinct_prefers_rocm(monkeypatch):
    gpu = _detect(
        monkeypatch,
        gpu_name="AMD Instinct MI300X",
        vulkan=True,
        rocm=True,
    )

    assert gpu["recommended"] == "rocm"


def _detect_nvidia(monkeypatch, *, cuda, toolkit: bool) -> dict:
    monkeypatch.setattr(
        llama_installer,
        "_nvidia",
        lambda: {
            "vendor": "nvidia",
            "name": "NVIDIA GeForce RTX 4070",
            "vram_mb": 12288,
            "driver": None,
            "cuda": cuda,
            "rocm": False,
        },
    )
    monkeypatch.setattr(llama_installer, "_cuda_toolkit_present", lambda: toolkit)
    monkeypatch.setattr(llama_installer.config, "find_llama_binary", lambda: "")
    monkeypatch.setattr(
        llama_installer,
        "platform_info",
        lambda: {"os": "windows", "arch": "x86_64", "machine": "AMD64", "system": "Windows", "release": "10"},
    )
    return llama_installer.detect_gpu(force=True)


def test_nvidia_cuda_string_picks_bundled_variant(monkeypatch):
    gpu = _detect_nvidia(monkeypatch, cuda="12.4", toolkit=False)
    assert gpu["vendor"] == "nvidia"
    assert gpu["recommended"] == "cuda12-bundled"


def test_nvidia_cuda_float_does_not_crash(monkeypatch):
    # Numeric driver reports must not blow up str parsing (Windows report).
    gpu = _detect_nvidia(monkeypatch, cuda=12.4, toolkit=False)
    assert gpu["recommended"] == "cuda12-bundled"


def test_nvidia_cuda_major_13_picks_cuda13(monkeypatch):
    gpu = _detect_nvidia(monkeypatch, cuda="13.1", toolkit=True)
    assert gpu["recommended"] == "cuda13"


def test_nvidia_missing_or_garbage_cuda_defaults_to_12(monkeypatch):
    assert _detect_nvidia(monkeypatch, cuda=None, toolkit=False)["recommended"] == "cuda12-bundled"
    assert _detect_nvidia(monkeypatch, cuda="not-a-version", toolkit=True)["recommended"] == "cuda12"
