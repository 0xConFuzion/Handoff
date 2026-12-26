"""Helpers shared by the Flask route modules."""
from __future__ import annotations

import logging
import traceback
from datetime import datetime
from pathlib import Path
from typing import Any

from flask import jsonify

from handoff_runner import config, sandbox
from handoff_runner.integrations import llama_installer
from handoff_runner.plugin_registry import is_secret_field
from handoff_runner.store import iso_from_mtime
from handoff_runner.web import deps
from handoff_runner.web.installer_state import _installer_snapshot
from handoff_runner.web.settings_schema import (
    BOOLEAN_SETTINGS,
    NUMERIC_SETTINGS,
    RUNNER_OVERRIDE_KEYS,
)


def is_default_runner(runner_id: str | None) -> bool:
    return not runner_id or str(runner_id) == "default"


def get_runner(runner_id: str | None) -> dict[str, Any] | None:
    rid = str(runner_id or "default")
    runner = deps.store.get_runner(rid)
    if runner is None and rid == "default":
        # Normally seeded by Store; recover if an old DB was opened read-only
        # before the seed ran.
        return {
            "id": "default",
            "name": "Default",
            "position": 0,
            "settings": {},
            "queue": [],
        }
    return runner


def require_runner(runner_id: str | None) -> tuple[dict[str, Any] | None, Any]:
    rid = str(runner_id or "default")
    runner = get_runner(rid)
    if runner is None:
        return None, error("Runner not found.", 404)
    return runner, None


def raw_settings(runner_id: str | None = None) -> dict[str, str]:
    values = config.default_settings()
    values.update(deps.store.get_settings())
    if not values.get("llama_binary"):
        detected = config.find_llama_binary()
        if detected:
            values["llama_binary"] = detected
    if not is_default_runner(runner_id):
        runner = deps.store.get_runner(str(runner_id))
        if runner is not None:
            overrides = runner.get("settings") or {}
            for key, value in overrides.items():
                if key in RUNNER_OVERRIDE_KEYS and value is not None:
                    values[str(key)] = str(value)
    return values


def public_settings(runner_id: str | None = None) -> dict[str, Any]:
    raw = raw_settings(runner_id)
    result: dict[str, Any] = dict(raw)
    result["api_key_set"] = bool(raw.get("api_key"))
    result["api_key"] = ""
    for key in deps.registry.secret_keys():
        if result.get(key):
            result[key] = ""
            result[key + "__set"] = True
    for key in BOOLEAN_SETTINGS:
        result[key] = raw.get(key, "0") in {"1", "true", "True", "on"}
    for key, (low, _high) in NUMERIC_SETTINGS.items():
        try:
            value = float(raw.get(key, "0"))
            result[key] = int(value) if value.is_integer() else value
        except (TypeError, ValueError):
            result[key] = low
    engine = str(raw.get("engine") or "")
    # SEC-24: do not import/execute a disabled provider just to render the
    # settings page.
    provider = (
        deps.registry.provider(engine)
        if deps.registry.provider_enabled(engine, raw)
        else None
    )
    result["model_supported"] = bool(getattr(provider, "model_key", "") or "")
    return result


def resolve_dir(value: str, *, create: bool = True) -> Path:
    path = Path(value).expanduser()
    if not path.is_absolute():
        path = config.BASE_DIR / path
    path = path.resolve()
    if create:
        path.mkdir(parents=True, exist_ok=True)
    return path


_FILE_TITLE_CACHE: dict[tuple[str, int, int], str] = {}


def file_title(path: Path) -> str:
    try:
        stat = path.stat()
    except OSError:
        return path.stem
    key = (str(path), stat.st_mtime_ns, stat.st_size)
    cached = _FILE_TITLE_CACHE.get(key)
    if cached is not None:
        return cached
    try:
        head = path.read_text(encoding="utf-8", errors="replace")[:4000]
    except OSError:
        return path.stem
    title = path.stem
    for line in head.splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith("#"):
            line = line.lstrip("#").strip()
        if line:
            title = line[:120]
            break
    if len(_FILE_TITLE_CACHE) > 4096:
        _FILE_TITLE_CACHE.clear()
    _FILE_TITLE_CACHE[key] = title
    return title


def _normalise_runner_queue_entry(
    entry: dict[str, Any], fallback: dict[str, Any]
) -> dict[str, Any]:
    """Merge one saved runner-queue entry with a known disk/global row."""
    step_models = entry.get("step_models")
    if not isinstance(step_models, dict):
        step_models = fallback.get("step_models") if isinstance(fallback.get("step_models"), dict) else {}
    return {
        "filename": str(entry.get("filename") or fallback.get("filename") or ""),
        "position": 0,
        "enabled": bool(entry.get("enabled", fallback.get("enabled", True))),
        "mode": str(entry.get("mode") or fallback.get("mode") or "single"),
        "steps_importer": str(
            entry.get("steps_importer")
            or fallback.get("steps_importer")
            or "markdown-tasks"
        ),
        "steps_mode": str(entry.get("steps_mode") or fallback.get("steps_mode") or "auto"),
        "model": str(entry.get("model") or fallback.get("model") or ""),
        "model_engine": str(
            entry.get("model_engine") or fallback.get("model_engine") or ""
        ),
        "step_models": step_models,
        "github_readonly": bool(
            entry.get("github_readonly", fallback.get("github_readonly", False))
        ),
    }


def runner_queue_rows(runner_id: str | None = None) -> list[dict]:
    """Return queue rows for a runner, reconciled with files currently on disk.

    The default runner reads the core ``queue`` table. Every saved runner has
    its own ordered queue in the runners table; new handoff files discovered
    on disk are appended automatically and deleted files are dropped.
    """
    rid = str(runner_id or "default")
    settings = raw_settings()
    directory = resolve_dir(settings["handoff_dir"])
    disk_rows = deps.store.sync_queue(directory)
    hidden = deps.store.hidden_queue_filenames(rid)
    if rid == "default":
        return [row for row in disk_rows if row["filename"] not in hidden]
    runner = deps.store.get_runner(rid)
    if runner is None:
        return []
    disk_by_name = {row["filename"]: row for row in disk_rows}
    entries: list[dict] = []
    seen: set[str] = set()
    for raw_entry in runner.get("queue") or []:
        if not isinstance(raw_entry, dict):
            continue
        name = str(raw_entry.get("filename") or "")
        if not name or name in seen or name in hidden or name not in disk_by_name:
            continue
        row = _normalise_runner_queue_entry(raw_entry, disk_by_name[name])
        row["position"] = len(entries)
        entries.append(row)
        seen.add(name)
    for disk_row in disk_rows:
        if disk_row["filename"] in seen or disk_row["filename"] in hidden:
            continue
        row = _normalise_runner_queue_entry(disk_row, disk_row)
        row["position"] = len(entries)
        entries.append(row)
        seen.add(disk_row["filename"])
    if entries != (runner.get("queue") or []):
        deps.store.update_runner(rid, queue=entries)
    return entries


def save_runner_queue_rows(runner_id: str, rows: list[dict]) -> list[dict]:
    cleaned: list[dict] = []
    for index, row in enumerate(rows):
        if not isinstance(row, dict) or not row.get("filename"):
            continue
        entry = _normalise_runner_queue_entry(row, row)
        entry["position"] = index
        cleaned.append(entry)
    deps.store.update_runner(str(runner_id), queue=cleaned)
    return cleaned


def other_runners_with_file(filename: str, runner_id: str | None = None) -> list[dict]:
    """Return saved/default runners whose visible queue still contains filename."""
    rid = str(runner_id or "default")
    others: list[dict] = []
    for runner in deps.store.list_runners():
        other_id = str(runner.get("id") or "")
        if not other_id or other_id == rid:
            continue
        if any(row["filename"] == filename for row in runner_queue_rows(other_id)):
            others.append(
                {"id": other_id, "name": str(runner.get("name") or other_id)}
            )
    return others


def hide_runner_queue_file(runner_id: str | None, filename: str) -> None:
    """Remove a handoff from one runner without deleting its shared file."""
    rid = str(runner_id or "default")
    if is_default_runner(rid):
        deps.store.hide_queue_file("default", filename)
        return
    rows = [
        row for row in runner_queue_rows(rid) if row.get("filename") != filename
    ]
    save_runner_queue_rows(rid, rows)
    deps.store.hide_queue_file(rid, filename)


def remove_file_from_all_queues(filename: str) -> None:
    """Clean queue state after the handoff file itself has been deleted."""
    deps.store.remove_from_queue(filename)
    deps.store.clear_hidden_queue_file(filename)
    for runner in deps.store.list_runners():
        rid = str(runner.get("id") or "")
        if not rid or rid == "default":
            continue
        queue = runner.get("queue") or []
        filtered = [
            row
            for row in queue
            if not (
                isinstance(row, dict)
                and str(row.get("filename") or "") == filename
            )
        ]
        if filtered != queue:
            deps.store.update_runner(rid, queue=filtered)


def runner_enabled_filenames(runner_id: str | None = None) -> list[str]:
    return [
        row["filename"]
        for row in runner_queue_rows(runner_id)
        if row.get("enabled")
    ]


def runner_config_snapshot(runner_id: str | None = None) -> dict[str, str]:
    """Effective overridable settings for seeding a new runner config."""
    source = raw_settings(runner_id)
    return {key: str(source.get(key, "")) for key in sorted(RUNNER_OVERRIDE_KEYS)}


def queue_payload(runner_id: str | None = None) -> list[dict]:
    settings = raw_settings()
    directory = resolve_dir(settings["handoff_dir"])
    rows = runner_queue_rows(runner_id)
    latest = deps.store.latest_item_by_filename()
    entries: list[dict] = []
    for row in rows:
        try:
            path = sandbox.ensure_inside(
                sandbox.safe_join(directory, row["filename"]),
                directory,
                label="Handoff",
            )
            stat = path.stat()
            last = latest.get(row["filename"])
            changed_since_run = None
            if last and last.get("finished_at"):
                try:
                    finished = datetime.fromisoformat(str(last["finished_at"]))
                    changed_since_run = stat.st_mtime > finished.timestamp()
                except ValueError:
                    changed_since_run = None
            entries.append(
                {
                    "filename": row["filename"],
                    "position": row["position"],
                    "enabled": row["enabled"],
                    "mode": row["mode"],
                    "steps_importer": row["steps_importer"],
                    "steps_mode": row["steps_mode"],
                    "model": row["model"],
                    "model_engine": row["model_engine"],
                    "step_models": row["step_models"],
                    "github_readonly": row["github_readonly"],
                    "title": file_title(path),
                    "size": stat.st_size,
                    "modified": iso_from_mtime(stat.st_mtime),
                    "exists": True,
                    "last_run": (
                        {
                            "run_id": last.get("run_id"),
                            "status": last.get("status"),
                            "note": last.get("note"),
                            "finished_at": last.get("finished_at"),
                        }
                        if last
                        else None
                    ),
                    "changed_since_run": changed_since_run,
                }
            )
        except (OSError, sandbox.AccessError):
            continue
    return entries


def run_options(runner_id: str | None = None) -> dict[str, Any]:
    rid = str(runner_id or "default")
    runner = get_runner(rid)
    settings = public_settings(rid)
    raw = raw_settings(rid)
    models_dir = str(raw.get("models_dir") or "").strip()
    models_path = Path(models_dir).expanduser() if models_dir else config.MODELS_DIR
    if models_dir and not models_path.is_absolute():
        models_path = config.BASE_DIR / models_path
    return {
        "engine": settings["engine"],
        "handoff_dir": settings["handoff_dir"],
        "workdir": settings["workdir"],
        "command_template": settings["command_template"],
        "cli_model": settings["cli_model"],
        "cli_plan_model": settings["cli_plan_model"],
        "per_file_timeout": settings["per_file_timeout"],
        "stop_on_failure": settings["stop_on_failure"],
        "backup_before_run": settings["backup_before_run"],
        "backup_per_substep": settings["backup_per_substep"],
        "sandbox_runs": settings["sandbox_runs"],
        "sandbox_memory_limit_mb": settings["sandbox_memory_limit_mb"],
        "sandbox_max_file_size_mb": settings["sandbox_max_file_size_mb"],
        "sandbox_cpu_seconds": settings["sandbox_cpu_seconds"],
        "sandbox_max_procs": settings["sandbox_max_procs"],
        "sandbox_max_open_files": settings["sandbox_max_open_files"],
        "sandbox_tmpfs_size_mb": settings["sandbox_tmpfs_size_mb"],
        "sandbox_unshare_net": settings["sandbox_unshare_net"],
        "sandbox_unshare_pid": settings["sandbox_unshare_pid"],
        "plan_then_code": settings["plan_then_code"],
        "enable_step_models": settings["enable_step_models"],
        "step_models_all_engines": settings["step_models_all_engines"],
        "backups_dir": str(config.BACKUPS_DIR),
        "data_dir": str(config.DATA_DIR),
        "models_dir": str(models_path),
        "opencode_binary": settings["opencode_binary"],
        "opencode_model": settings["opencode_model"],
        "opencode_plan_model": settings["opencode_plan_model"],
        "opencode_agent": settings["opencode_agent"],
        "opencode_plan_agent": settings["opencode_plan_agent"],
        "opencode_auto": settings["opencode_auto"],
        "opencode_attach_file": settings["opencode_attach_file"],
        "llama_binary": settings["llama_binary"],
        "model_path": settings["model_path"],
        "local_plan_model": settings["local_plan_model"],
        "llama_port": settings["llama_port"],
        "llama_ctx": settings["llama_ctx"],
        "llama_gpu_layers": settings["llama_gpu_layers"],
        "llama_threads": settings["llama_threads"],
        "llama_extra_args": settings["llama_extra_args"],
        "llama_flash_attn": settings["llama_flash_attn"],
        "llama_kv_type_k": settings["llama_kv_type_k"],
        "llama_kv_type_v": settings["llama_kv_type_v"],
        "llama_batch_size": settings["llama_batch_size"],
        "llama_ubatch_size": settings["llama_ubatch_size"],
        "llama_parallel": settings["llama_parallel"],
        "llama_jinja": settings["llama_jinja"],
        "llama_mmap": settings["llama_mmap"],
        "llama_mlock": settings["llama_mlock"],
        "llama_split_mode": settings["llama_split_mode"],
        "llama_tensor_split": settings["llama_tensor_split"],
        "llama_main_gpu": settings["llama_main_gpu"],
        "llama_cache_reuse": settings["llama_cache_reuse"],
        "local_system_prompt": settings["local_system_prompt"],
        "local_temperature": settings["local_temperature"],
        "local_max_tokens": settings["local_max_tokens"],
        "local_seed": settings["local_seed"],
        "local_top_k": settings["local_top_k"],
        "local_top_p": settings["local_top_p"],
        "local_repeat_penalty": settings["local_repeat_penalty"],
        "api_base_url": settings["api_base_url"],
        "api_model": settings["api_model"],
        "api_plan_model": settings["api_plan_model"],
        "api_key": raw.get("api_key", ""),
        "api_system_prompt": settings["api_system_prompt"],
        "api_temperature": settings["api_temperature"],
        "api_max_tokens": settings["api_max_tokens"],
        "local_max_steps": settings["local_max_steps"],
        "tool_approval_mode": settings["tool_approval_mode"],
        "plugin_config": deps.registry.config_map(raw_settings()),
        "plugin_states": {
            descriptor["id"]: deps.registry.is_enabled(descriptor["id"], raw)
            for descriptor in deps.registry.descriptors
        },
        "runner_id": rid,
        "runner_name": str((runner or {}).get("name") or "Default"),
        "queue_entries": {
            row["filename"]: row for row in runner_queue_rows(rid)
        },
    }


def runner_payload(runner: dict[str, Any]) -> dict[str, Any]:
    rows = queue_payload(runner["id"])
    return {
        "id": runner["id"],
        "name": runner["name"],
        "position": runner.get("position", 0),
        "is_default": runner["id"] == "default",
        "queue_count": len(rows),
        "enabled_count": sum(1 for row in rows if row.get("enabled")),
        "has_settings": bool(runner.get("settings")),
        "created_at": runner.get("created_at"),
        "updated_at": runner.get("updated_at"),
    }


def state_payload(runner_id: str | None = None) -> dict[str, Any]:
    settings = public_settings(runner_id)
    return {
        "version": config.VERSION,
        "files": queue_payload(runner_id),
        "runners": [
            runner_payload(runner) for runner in deps.store.list_runners()
        ],
        "runner": deps.manager.snapshot(),
        "settings": settings,
        "detected": config.detect_clis(),
        "llama": deps.manager.llama.status(),
        "sandbox": {
            "available": sandbox.bwrap_available(),
            "prlimit": sandbox.prlimit_available(),
            "container": sandbox.in_container(),
        },
        "gpu": llama_installer.detect_gpu(),
        "installer": _installer_snapshot(),
        "model_download": deps.model_downloads.status(),
        "plugins": _plugin_descriptors(),
        "paths": {
            "base": str(config.BASE_DIR),
            "data": str(config.DATA_DIR),
            "backups": str(config.BACKUPS_DIR),
        },
    }


def error(message: str, status: int = 400):
    return jsonify({"error": message}), status


def error_from(exc: BaseException, message: str, status: int = 500):
    """Log a raw exception server-side and return a generic client message.

    Use this wherever the exception text can carry server internals
    (absolute paths, SQL, upstream bodies) that must never reach the API
    response. Domain exceptions with curated user-facing messages keep using
    :func:`error`.
    """
    logging.error("Exception: %s", exc)
    logging.error("Traceback: %s", traceback.format_exc())
    return error(message, status)


def safe_error(exc: Exception, status: int = 500, message: str = "An error occurred."):
    """Return a generic error message to the client while logging the full exception."""
    logging.error("Exception: %s", exc)
    logging.error("Traceback: %s", traceback.format_exc())
    return error(message, status)


def run_conflict():
    """Return a 409 response while a run is active, else ``None``.

    Privileged mutations and helper launches (settings saves, plugin
    reload/enable/config/actions, the llama.cpp server, installs, model
    downloads, and OpenCode model refreshes) are paused during a run so the
    agents cannot be steered mid-flight.  Status, the stream, approvals, and
    stop keep working — the operator must still be able to supervise and
    abort an in-flight run.
    """
    if deps.manager.is_running:
        return error(
            "A run is in progress. Privileged changes and helper launches are "
            "paused until it finishes; status, stream, approvals, and stop "
            "still work.",
            409,
        )
    return None


def _plugin_descriptors() -> list[dict[str, Any]]:
    settings = raw_settings()
    descriptors = deps.registry.descriptors_for(settings)
    for descriptor in descriptors:
        plugin_config = deps.registry.config_for(descriptor["id"], settings)
        for field in descriptor.get("config_schema", []):
            if is_secret_field(field):
                key = str(field.get("key") or "")
                if key and plugin_config.get(key):
                    plugin_config[key] = ""
                    plugin_config[key + "__set"] = True
        descriptor["config"] = plugin_config
        if descriptor.get("kind") == "service":
            # SEC-24: never execute a disabled service's code to render the
            # Plugins page; its status is only meaningful when enabled.
            if not deps.registry.is_enabled(descriptor["id"], settings):
                descriptor["status"] = None
            else:
                service = deps.registry.service(descriptor["id"])
                if service is not None:
                    try:
                        descriptor["status"] = service.status(plugin_config)
                    except Exception:  # noqa: BLE001 - status is diagnostics only
                        descriptor["status"] = None
        elif descriptor.get("kind") == "tool_source":
            # Purely local diagnostics: never start an MCP server just to
            # render the Plugins page.
            if str(plugin_config.get("command") or "").strip():
                transport = "stdio"
            elif str(plugin_config.get("url") or "").strip():
                transport = "HTTP · " + str(plugin_config.get("url"))
            else:
                transport = ""
            descriptor["status"] = {
                "configured": bool(transport),
                "transport": transport,
            }
    return descriptors
