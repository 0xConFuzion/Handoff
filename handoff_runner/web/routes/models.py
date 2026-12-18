"""Model discovery, Hugging Face search/download, and llama.cpp server routes."""
from __future__ import annotations

import logging
import os
import shlex
import threading
from pathlib import Path
from typing import Any

from flask import Blueprint, jsonify, request

from handoff_runner import binary_policy, config
from handoff_runner.engines import opencode, openai_api
from handoff_runner.engines.llamacpp import (
    LlamaError,
    build_server_args,
    cached_server_capabilities,
    scan_models,
)
from handoff_runner.web import deps, helpers

bp = Blueprint("models", __name__)


def _untrusted_roots() -> tuple:
    settings = helpers.raw_settings()
    return binary_policy.app_untrusted_roots(
        workdir=str(settings.get("workdir") or ""),
        handoff_dir=str(settings.get("handoff_dir") or ""),
    )


@bp.get("/api/opencode/models")
def api_opencode_models():
    # A forced refresh launches the CLI; that is a helper launch and is
    # paused while a run is active.  Cached reads stay available.
    if request.args.get("refresh") == "1":
        conflict = helpers.run_conflict()
        if conflict:
            return conflict
    roots = _untrusted_roots()
    settings = helpers.raw_settings()
    binary = settings["opencode_binary"]
    force = request.args.get("refresh") == "1"
    try:
        data = opencode.list_models(
            binary, force=force, provider="opencode-go", untrusted=roots
        )
    except opencode.OpenCodeError as exc:
        # The binary may itself be the problem (e.g. it sits under an
        # untrusted folder), so the diagnostics must not raise again.
        logging.error("OpenCode error: %s", exc)
        try:
            binary_path = opencode.find_binary(binary, untrusted=roots)
        except opencode.OpenCodeError:
            binary_path = ""
        try:
            auth = opencode.auth_lines(binary, untrusted=roots)
        except opencode.OpenCodeError:
            auth = []
        return jsonify(
            {
                "error": "Could not load OpenCode models.",
                "models": [],
                "auth": auth,
                "binary": binary_path,
            }
        ), 400
    return jsonify(
        {
            **data,
            "auth": opencode.auth_lines(binary, untrusted=roots),
            "binary": opencode.find_binary(binary, untrusted=roots),
            "models": data["models"],
        }
    )


@bp.route("/api/localapi/models", methods=["GET", "POST"])
def api_localapi_models():
    settings = helpers.raw_settings()
    data = request.get_json(silent=True) or {}
    base = str(data.get("base_url") or settings.get("api_base_url") or "").strip()
    key = str(data.get("api_key") or settings.get("api_key") or "").strip()
    if not base:
        return helpers.error("Set the Local API base URL first.")
    try:
        models = openai_api.list_models(base, key)
    except openai_api.LlamaError as exc:
        return helpers.safe_error(exc, status=502, message="Could not load Local API models.")
    return jsonify({"models": models, "base_url": openai_api.normalize_base_url(base)})


def llama_config() -> dict[str, Any]:
    settings = helpers.public_settings()
    return {
        "binary": settings["llama_binary"],
        "model_path": settings["model_path"],
        "port": settings["llama_port"],
        "ctx": settings["llama_ctx"],
        "gpu_layers": settings["llama_gpu_layers"],
        "threads": settings["llama_threads"],
        "extra_args": settings["llama_extra_args"],
        "flash_attn": settings["llama_flash_attn"],
        "kv_type_k": settings["llama_kv_type_k"],
        "kv_type_v": settings["llama_kv_type_v"],
        "batch_size": settings["llama_batch_size"],
        "ubatch_size": settings["llama_ubatch_size"],
        "parallel": settings["llama_parallel"],
        "jinja": settings["llama_jinja"],
        "mmap": settings["llama_mmap"],
        "mlock": settings["llama_mlock"],
        "split_mode": settings["llama_split_mode"],
        "tensor_split": settings["llama_tensor_split"],
        "main_gpu": settings["llama_main_gpu"],
        "cache_reuse": settings["llama_cache_reuse"],
    }


@bp.get("/api/llama/status")
def api_llama_status():
    return jsonify(deps.manager.llama.status())


_LLAMA_PREVIEW_KEYS = {
    "llama_binary": "binary",
    "model_path": "model_path",
    "llama_port": "port",
    "llama_ctx": "ctx",
    "llama_gpu_layers": "gpu_layers",
    "llama_threads": "threads",
    "llama_extra_args": "extra_args",
    "llama_flash_attn": "flash_attn",
    "llama_kv_type_k": "kv_type_k",
    "llama_kv_type_v": "kv_type_v",
    "llama_batch_size": "batch_size",
    "llama_ubatch_size": "ubatch_size",
    "llama_parallel": "parallel",
    "llama_jinja": "jinja",
    "llama_mmap": "mmap",
    "llama_mlock": "mlock",
    "llama_split_mode": "split_mode",
    "llama_tensor_split": "tensor_split",
    "llama_main_gpu": "main_gpu",
    "llama_cache_reuse": "cache_reuse",
}


@bp.post("/api/llama/preview")
def api_llama_preview():
    """Build the llama-server command from the current Settings form values.

    This never spawns a process: capability detection comes from the existing
    cache, and missing binary/model paths are shown as placeholders so the
    preview also works before llama.cpp is installed.
    """
    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        return helpers.error("Expected a JSON object.")
    cfg = llama_config()
    for form_key, cfg_key in _LLAMA_PREVIEW_KEYS.items():
        if form_key not in data or data[form_key] is None:
            continue
        value = data[form_key]
        if isinstance(value, (dict, list)):
            return helpers.error(f"{form_key} must be text or a number.")
        cfg[cfg_key] = value
    missing_binary = not str(cfg.get("binary") or "").strip()
    missing_model = not str(cfg.get("model_path") or "").strip()
    if missing_binary:
        cfg["binary"] = "llama-server"
    if missing_model:
        cfg["model_path"] = "model.gguf"
    caps = None if missing_binary else cached_server_capabilities(str(cfg["binary"]))
    work_config = {**cfg, "capabilities": caps}
    jinja_mode = str(cfg.get("jinja") or "auto").strip().lower()
    if jinja_mode == "off":
        use_jinja = False
    elif jinja_mode == "on":
        use_jinja = True
    elif caps is not None and not caps.supports("--jinja"):
        use_jinja = False
    else:
        use_jinja = True
    try:
        args, _binary, _model, _port, skipped = build_server_args(
            work_config, jinja=use_jinja, require_files=False
        )
    except LlamaError as exc:
        return helpers.error(str(exc))
    return jsonify(
        {
            "command": shlex.join(args),
            "args": args,
            "skipped": skipped,
            "missing": {"binary": missing_binary, "model": missing_model},
        }
    )


def resolve_confined_model_path(model_path: str, models_dir: str) -> Path:
    """Resolve a configured model path, refusing anything outside *models_dir*.

    The request may override the saved path per load, so the value is
    re-resolved and re-checked on every call. The value is normalized with
    ``os.path.realpath`` (resolving ``..`` and symlinks) and then gated on
    the controlled prefix before it is ever used: only a path strictly
    inside the models folder is returned.
    """
    raw = str(model_path or "")
    if any(part == ".." for part in Path(raw).parts):
        raise ValueError("Model path must be within the configured models directory.")
    text = os.path.realpath(os.path.expanduser(raw))
    base = os.path.realpath(os.path.expanduser(models_dir))
    if not text.startswith(base + os.sep):
        raise ValueError("Model path must be within the configured models directory.")
    return Path(text)


@bp.post("/api/llama/start")
def api_llama_start():
    conflict = helpers.run_conflict()
    if conflict:
        return conflict
    data = request.get_json(silent=True) or {}
    cfg = llama_config()
    if data.get("model_path"):
        cfg["model_path"] = str(data["model_path"])
    if not cfg["binary"] or not Path(cfg["binary"]).expanduser().is_file():
        return helpers.error("llama-server was not found. Set its path in Settings.")

    # Confine model_path to the configured models directory.
    if not cfg["model_path"]:
        return helpers.error("Choose a valid GGUF model file first.")

    settings = helpers.raw_settings()
    try:
        model_path = resolve_confined_model_path(
            cfg["model_path"], settings.get("models_dir", config.MODELS_DIR)
        )
    except ValueError as exc:
        return helpers.error(str(exc))

    if not model_path.is_file():
        return helpers.error("Choose a valid GGUF model file first.")

    def load() -> None:
        try:
            deps.manager.llama.ensure_running(cfg)
        except LlamaError:
            pass

    threading.Thread(target=load, daemon=True, name="llama-load").start()
    return jsonify({"starting": True, "status": deps.manager.llama.status()}), 202


@bp.post("/api/llama/stop")
def api_llama_stop():
    conflict = helpers.run_conflict()
    if conflict:
        return conflict
    deps.manager.llama.stop()
    return jsonify(deps.manager.llama.status())


@bp.get("/api/models")
def api_models():
    from handoff_runner.engines.llamacpp import describe_model_file

    settings = helpers.raw_settings()
    # Only look where the user pointed us (plus the bundled models folder) —
    # the app should not crawl the whole home directory looking for files.
    # SEC-28: never recursively scan the selected model's parent directory;
    # the selected file is described directly and appended when missing.
    dirs: list[str] = []
    for candidate in (
        settings.get("models_dir", ""),
        str(config.MODELS_DIR),
    ):
        if candidate and candidate not in dirs:
            dirs.append(candidate)
    models = scan_models(*dirs)
    selected = str(settings.get("model_path") or "")
    if selected:
        known = {item.get("path") for item in models}
        known |= {item.get("resolved") for item in models if item.get("resolved")}
        if selected not in known:
            info = describe_model_file(selected)
            if info is not None:
                resolved = str(info.pop("resolved", info["path"]))
                if resolved not in known and info["path"] not in known:
                    models.append({k: v for k, v in info.items() if k != "resolved"})
                    models.sort(key=lambda item: str(item.get("name") or "").lower())
    return jsonify(
        {
            "models": models,
            "dirs": [str(Path(directory).expanduser()) for directory in dirs],
            "selected": selected,
        }
    )
