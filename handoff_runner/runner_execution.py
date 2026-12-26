"""Execution half of ``RunManager``: leaf/action execution, provider runs,
process supervision, descendant/reap handling, and output pumps.

Extracted verbatim from ``runner.py`` as a mixin: methods still run on the
manager instance (``self`` state, collaborators such as ``_log_writer``,
``approvals``, ``llama``, and ``tasks`` are all provided by ``RunManager``).
Pure helpers live in ``handoff_runner.runner_helpers`` so this module never
imports the manager module (which would be circular).
"""
from __future__ import annotations

import copy
import logging
import shutil
import threading
import time
from pathlib import Path
from typing import Any

from handoff_runner import config, sandbox, step_actions, task_import
from handoff_runner.backup import (
    prune_backups_from_settings,
    timestamp_slug,
)
from handoff_runner.plugin_api import ProviderContext, ProviderResult, WorkflowContext
from handoff_runner.runner_helpers import (
    ENGINE_LABELS,
    MAX_MODEL_LENGTH,
    RunnerConflict,
    RunnerError,
    _collect_secrets,
    _llama_log_settings,
    _redact,
    _substep_prompt_path,
    _write_private_text,
)
from handoff_runner.store import now_iso
from handoff_runner.values import truthy as _truthy_option

LOGGER = logging.getLogger(__name__)


class ExecutionMixin:
    """Run start and leaf execution for ``RunManager``."""

    def _start(
        self,
        filenames: list[str],
        options: dict[str, Any],
        *,
        only_steps: dict[str, dict[str, str]] | None = None,
    ) -> dict:
        workdir = Path(options["workdir"]).expanduser()
        if not workdir.is_dir():
            raise RunnerError(f"Working directory does not exist: {workdir}")

        engine = str(options.get("engine") or "cli")
        if self.registry is None:
            raise RunnerError("Provider registry is not available.")
        known = getattr(self.registry, "provider_known", None)
        enabled_check = getattr(self.registry, "provider_enabled", None)
        if callable(known) and not known(engine):
            raise RunnerError(f"Unknown provider: {engine}")
        # SEC-24: check the toggle before lookup so a disabled provider's
        # module is never imported merely to reject a start request.
        if callable(enabled_check) and not enabled_check(engine, options):
            raise RunnerError(f"The “{engine}” provider is disabled. Enable it in Plugins.")
        provider = self.registry.provider(engine)
        if provider is None:
            raise RunnerError(f"Unknown provider: {engine}")
        if callable(enabled_check) and not enabled_check(engine, options):
            raise RunnerError(f"The “{engine}” provider is disabled. Enable it in Plugins.")
        try:
            provider.validate(options)
        except ValueError as exc:
            raise RunnerError(str(exc)) from exc
        label = provider.label(options)

        # Resolve step-mode documents before creating the run. A file that
        # cannot be split is reported as a failed item instead of aborting the
        # whole start; only a selection with nothing runnable is rejected.
        handoff_dir = Path(options["handoff_dir"]).expanduser()
        queue_entries = options.get("queue_entries")
        if isinstance(queue_entries, dict):
            queue = dict(queue_entries)
        else:
            queue = {row["filename"]: row for row in self._store.get_queue()}
        tasks_by_filename: dict[str, tuple[list[Any], dict[str, Any]]] = {}
        step_notes: dict[str, str] = {}
        step_warnings: list[str] = []
        expansion_errors: dict[str, str] = {}
        resolved_forced: dict[str, dict[str, str]] = {}
        run_tasks_by_filename: dict[str, list[Any]] = {}
        run_actions: dict[int, dict[str, Any]] = {}

        for filename in filenames:
            entry = queue.get(filename) or {}
            if str(entry.get("mode") or "single") != "steps":
                continue
            importer_id = str(entry.get("steps_importer") or "markdown-tasks")
            importer = None
            if self.registry is not None:
                known = getattr(self.registry, "importer_known", None)
                if callable(known) and not known(importer_id):
                    expansion_errors[filename] = (
                        f"Step importer “{importer_id}” is not available."
                    )
                    continue
                # SEC-24: never dispatch a disabled importer's code, even when
                # a queue row still names it. Gate before lookup/import.
                enabled_check = getattr(self.registry, "is_enabled", None)
                if callable(enabled_check) and not enabled_check(importer_id, options):
                    expansion_errors[filename] = (
                        f"Step importer “{importer_id}” is disabled. Enable it in Plugins."
                    )
                    continue
                importer = self.registry.importer(importer_id)
            if importer is None:
                expansion_errors[filename] = (
                    f"Step importer “{importer_id}” is not available."
                )
                continue
            path = handoff_dir / filename
            try:
                source = task_import.source_from_text(
                    path.read_text(encoding="utf-8", errors="replace"), filename
                )
                importer_config = (options.get("plugin_config") or {}).get(
                    importer_id, {}
                )
                mode = task_import.validate_mode(entry.get("steps_mode") or "auto")
                tasks, _warnings = task_import.parse_tasks(
                    importer, importer_config, source, mode
                )
            except (OSError, task_import.TaskImportError) as exc:
                expansion_errors[filename] = f"Could not split into steps: {exc}"
                continue
            if not task_import.truthy(importer_config.get("include_completed")):
                tasks = [task for task in tasks if not task.completed]
            action_error = ""
            for task in tasks:
                if getattr(task, "action", None):
                    try:
                        self._validate_step_action(task.action, options)
                    except RunnerError as exc:
                        action_error = str(exc)
                        break
            if action_error:
                expansion_errors[filename] = action_error
                continue
            # Keep the pre-selection order so a single-step retry can replay
            # preceding change-agent actions to recover the active engine/model.
            run_tasks_by_filename[filename] = list(tasks)
            forced = (only_steps or {}).get(filename)
            if forced is not None:
                selected = []
                matched: set[str] = set()
                models: dict[str, str] = {}
                for index, task in enumerate(tasks, start=1):
                    key = task_import.step_key(task)
                    by_index = f"#{index}"
                    requested = [name for name in (key, by_index) if name in forced]
                    if not requested:
                        continue
                    selected.append(task)
                    matched.update(requested)
                    models[key] = str(forced.get(key) or forced.get(by_index) or "")
                missing = [name for name in forced if name not in matched]
                tasks = selected
                resolved_forced[filename] = models
                if missing:
                    step_warnings.append(
                        f"{filename}: {len(missing)} selected step(s) no longer "
                        "exist in the file."
                    )
                if not tasks:
                    expansion_errors[filename] = (
                        "None of the selected steps exist in the file anymore."
                    )
                    continue
            if (
                len(tasks) >= 2
                or forced is not None
                or any(getattr(task, "action", None) for task in tasks)
            ):
                tasks_by_filename[filename] = (tasks, importer_config)
            else:
                step_notes[filename] = (
                    f"{filename}: no tasks detected; running as a single step."
                    if not tasks
                    else f"{filename}: only one task detected; running as a "
                    "single step."
                )

        if expansion_errors and len(expansion_errors) == len(filenames):
            details = " ".join(
                f"{name}: {message}" for name, message in expansion_errors.items()
            )
            raise RunnerError(
                f"{details} The run was not started; fix the file(s) or switch "
                "them to single mode."
            )

        # Resolve per-file and per-step model overrides. The queue stores only
        # overrides; an empty override means "use the model from Settings".
        # An override saved for a different engine is never handed to this
        # engine: it is ignored and reported in the run log instead.
        model_key = str(getattr(provider, "model_key", "") or "")
        use_models = bool(options.get("enable_step_models")) and bool(model_key)
        global_model = str(options.get(model_key) or "") if model_key else ""
        if len(global_model) > MAX_MODEL_LENGTH:
            raise RunnerError(
                f"The configured model name is longer than {MAX_MODEL_LENGTH} characters."
            )
        model_notes: list[str] = []

        def usable_override(filename: str, value: str, owner: str) -> str:
            if not value:
                return ""
            if owner and owner != engine:
                model_notes.append(
                    f"{filename}: ignoring model “{value}” "
                    f"(saved for {owner}, running {engine})."
                )
                return ""
            return value

        parent_models: dict[str, str] = {}
        step_models: dict[str, dict[str, str]] = {}
        for filename in filenames:
            entry = queue.get(filename) or {}
            override = ""
            if use_models:
                raw_override = str(entry.get("model") or "")
                if len(raw_override) > MAX_MODEL_LENGTH:
                    raise RunnerError(
                        f"The model override for {filename} is longer than "
                        f"{MAX_MODEL_LENGTH} characters."
                    )
                override = usable_override(
                    filename,
                    raw_override,
                    str(entry.get("model_engine") or ""),
                )
            parent_models[filename] = override or global_model
            if filename in tasks_by_filename:
                stored = (entry.get("step_models") or {}) if use_models else {}
                forced_models = resolved_forced.get(filename, {})
                resolvable: dict[str, str] = {}
                for task in tasks_by_filename[filename][0]:
                    key = task_import.step_key(task)
                    saved = stored.get(key) or {}
                    if isinstance(saved, dict):
                        value = str(saved.get("model") or "")
                        owner = str(saved.get("engine") or "")
                    else:  # legacy row that bypassed the store decoder
                        value, owner = str(saved), ""
                    forced_model = str(forced_models.get(key) or "")
                    if forced_model:
                        if len(forced_model) > MAX_MODEL_LENGTH:
                            raise RunnerError(
                                f"A retried model override in {filename} is longer "
                                f"than {MAX_MODEL_LENGTH} characters."
                            )
                        value, owner = forced_model, ""
                    if len(value) > MAX_MODEL_LENGTH:
                        raise RunnerError(
                            f"A model override in {filename} is longer than "
                            f"{MAX_MODEL_LENGTH} characters."
                        )
                    resolvable[key] = usable_override(filename, value, owner)
                step_models[filename] = resolvable

        llama_log_enabled, llama_log_cap = _llama_log_settings(
            self._store.get_settings()
        )

        with self._lock:
            if self._state != "idle":
                # A conflict, not a configuration error: a caller that
                # checked is_running a moment ago must still get a 409.
                raise RunnerConflict("A run is already in progress.")

            started_at = now_iso()
            self._secrets = _collect_secrets(options, self.registry)
            label = _redact(label, self._secrets)
            run_id, items = self._store.create_run(
                template=label,
                workdir=str(workdir),
                filenames=filenames,
                started_at=started_at,
                engine=engine,
                models=parent_models,
                runner_id=str(options.get("runner_id") or "default"),
                runner_name=str(options.get("runner_name") or "Default"),
            )
            for filename, (tasks, importer_config) in tasks_by_filename.items():
                parent = next(
                    item
                    for item in items
                    if item["filename"] == filename and item["parent_id"] is None
                )
                step_rows = []
                for task in tasks:
                    key = task_import.step_key(task)
                    action = getattr(task, "action", None)
                    step_model = step_models.get(filename, {}).get(key, "")
                    step_rows.append(
                        {
                            "title": task.title,
                            "model": "" if action else (step_model or parent_models[filename]),
                            "step_key": key,
                            "source_start": task.start_line,
                            "source_end": task.end_line,
                            "kind": "action" if action else "task",
                        }
                    )
                children = self._store.add_run_steps(
                    run_id,
                    parent["id"],
                    step_rows,
                )
                for task, child in zip(tasks, children, strict=True):
                    action = getattr(task, "action", None)
                    if action:
                        run_actions[child["id"]] = action
                        continue
                    content = task_import.render_task(
                        task,
                        filename,
                        task.index + 1,
                        len(tasks),
                        importer_config,
                    )
                    prompt_path = _substep_prompt_path(run_id, child["id"])
                    prompt_path.parent.mkdir(parents=True, exist_ok=True)
                    _write_private_text(prompt_path, content)
                items.extend(children)
                step_notes[filename] = f"Split {filename} into {len(tasks)} steps."
            for filename, message in expansion_errors.items():
                parent = next(
                    item
                    for item in items
                    if item["filename"] == filename and item["parent_id"] is None
                )
                finished = now_iso()
                self._store.update_run_item(
                    parent["id"],
                    status="failed",
                    note=message,
                    finished_at=finished,
                )
                parent.update(
                    status="failed",
                    note=message,
                    finished_at=finished,
                )
            items.sort(
                key=lambda item: (
                    item["position"],
                    item["step_index"],
                    item["id"],
                )
            )
            self._state = "running"
            self._stop_event.clear()
            self._effective_approval_mode = str(
                options.get("tool_approval_mode") or "auto_safe"
            )
            self._pending_approval = None
            self._approval_event = None
            self._approval_decision = None
            self._run_tasks_by_filename = run_tasks_by_filename
            self._run_actions = run_actions
            self._run_forced_models = resolved_forced
            self._log_writer.reset_for_run()
            self._current_item_id = None
            self._last_leaf_model = None
            self._run_context = None
            self._llama_log_enabled = llama_log_enabled
            self._llama_log_cap = llama_log_cap
            self._llama_log_lines = 0
            self._llama_log_truncated = False
            self._run = {
                "id": run_id,
                "status": "running",
                "started_at": started_at,
                "finished_at": None,
                "total_items": len(items),
                "completed_items": 0,
                "command_template": label,
                "workdir": str(workdir),
                "items": items,
                "interrupted": False,
                "engine": engine,
                "runner_id": str(options.get("runner_id") or "default"),
                "runner_name": str(options.get("runner_name") or "Default"),
                "backups": [],
            }
            totals = self._store.recompute_run_totals(run_id)
            self._run.update(
                {
                    "total_items": totals["total_items"],
                    "total_steps": totals["total_steps"],
                    "completed_items": totals["completed_items"],
                    "completed_steps": totals["completed_steps"],
                    "items": items,
                }
            )
            self._thread = threading.Thread(
                target=self._run_queue,
                args=(
                    run_id,
                    items,
                    Path(options["handoff_dir"]).expanduser(),
                    workdir,
                    options,
                ),
                name=f"handoff-run-{run_id}",
                daemon=True,
            )

        # Publish the running state before the worker can emit log/item events.
        # Otherwise a fast worker can log first and the client's status handler
        # clears the terminal it just populated.
        self._broadcast("status", self._status_payload())
        for filename in filenames:
            note = step_notes.get(filename)
            if note:
                self._log(None, note, "system")
            error = expansion_errors.get(filename)
            if error:
                self._log(None, f"{filename}: {error}", "error")
        for note in model_notes:
            self._log(None, note, "system")
        for warning in step_warnings:
            self._log(None, warning, "error")
        # Capture the response before the worker starts: live SSE log events are
        # newer than this snapshot, so it must never contain lines the client
        # could mistake for the complete terminal history.
        initial_snapshot = self.snapshot()
        self._thread.start()
        return initial_snapshot


    def _validate_step_action(self, action: dict[str, Any], options: dict[str, Any]) -> None:
        action_type = str(action.get("type") or "")
        if action_type == "agent":
            engine = str(action.get("engine") or "").strip()
            if not engine:
                return
            if self.registry is None:
                raise RunnerError("Provider registry is not available.")
            known = getattr(self.registry, "provider_known", None)
            if callable(known) and not known(engine):
                raise RunnerError(f"Unknown provider “{engine}” in change agent action.")
            enabled_check = getattr(self.registry, "provider_enabled", None)
            if callable(enabled_check) and not enabled_check(engine, options):
                raise RunnerError(
                    f"Provider “{engine}” is disabled; enable it in Plugins or choose another engine."
                )
            provider = self.registry.provider(engine)
            if provider is None:
                raise RunnerError(f"Unknown provider “{engine}” in change agent action.")
            try:
                provider.validate(options)
            except ValueError as exc:
                raise RunnerError(f"Provider “{engine}” is not ready: {exc}") from exc

    def _runtime_context_for_leaf(
        self, item: dict, options: dict[str, Any]
    ) -> dict[str, str]:
        """Replay earlier change-agent actions to recover engine/model context.

        Replaying is deterministic and makes single-step retries use the same
        agent context as the original run without persisting action commands.
        """
        engine = str(options.get("engine") or "cli")
        agent_model = ""
        filename = str(item.get("filename") or "")
        key = str(item.get("step_key") or "")
        tasks = self._run_tasks_by_filename.get(filename) or []
        if key and tasks:
            for task in tasks:
                if task_import.step_key(task) == key:
                    break
                action = getattr(task, "action", None)
                if not action or action.get("type") != "agent":
                    continue
                if action.get("engine"):
                    engine = str(action["engine"])
                if action.get("model"):
                    agent_model = str(action["model"])
                else:
                    agent_model = ""
        return {"engine": engine, "agent_model": agent_model}

    def _resolve_runtime_model(
        self,
        filename: str,
        item: dict,
        engine: str,
        agent_model: str,
        provider: Any,
        options: dict[str, Any],
    ) -> str:
        """Resolve the effective model for a leaf under the active engine.

        Precedence: retry-forced model > per-step queue override matching the
        active engine (when per-step overrides are enabled) > change-agent
        action model > handoff queue override matching the active engine >
        the active provider's configured default.
        """
        model_key = str(getattr(provider, "model_key", "") or "")
        if not model_key:
            return ""
        forced = (self._run_forced_models.get(filename) or {}).get(
            str(item.get("step_key") or "")
        )
        if forced:
            return str(forced)
        default_model = str(options.get(model_key) or "")
        use_models = bool(options.get("enable_step_models"))
        entry: dict[str, Any] | None = None
        queue_entries = options.get("queue_entries")
        if isinstance(queue_entries, dict):
            candidate = queue_entries.get(filename)
            if isinstance(candidate, dict):
                entry = candidate
        if entry is None:
            try:
                entry = self._store.get_queue_entry(filename)
            except Exception:  # noqa: BLE001 - fall back to the provider default
                entry = None

        def usable(value: Any, owner: Any) -> str:
            text = str(value or "")
            owner_text = str(owner or "")
            if not text:
                return ""
            if owner_text and owner_text != engine:
                return ""
            return text

        if use_models and entry is not None:
            saved = (entry.get("step_models") or {}).get(str(item.get("step_key") or ""))
            if isinstance(saved, dict):
                step_model = usable(saved.get("model"), saved.get("engine"))
            else:
                step_model = usable(saved, "")
            if step_model:
                return step_model
        if agent_model:
            return agent_model
        if use_models and entry is not None:
            handoff_model = usable(entry.get("model"), entry.get("model_engine"))
            if handoff_model:
                return handoff_model
        return default_model

    def _backup_for_action_leaf(
        self,
        item: dict,
        run_id: int,
        workdir: Path,
        options: dict[str, Any],
    ) -> tuple[Path | None, str]:
        backups_root = self._leaf_backups_root
        if backups_root is None:
            backup_value = str(options.get("backups_dir") or "").strip()
            backups_root = Path(backup_value).expanduser() if backup_value else None
        stamp = self._leaf_backup_stamp or timestamp_slug()
        return backups_root, stamp

    def _execute_action_leaf(
        self,
        item: dict,
        action: dict[str, Any],
        handoff_dir: Path,
        workdir: Path,
        options: dict,
        run_id: int,
        *,
        do_backup: bool,
        runtime: dict[str, str],
    ) -> str:
        """Run one executable action step (backup, change agent, command)."""
        with self._lock:
            self._current_item_id = item["id"]
        self._update_item(item, status="running", started_at=now_iso(), note=None)
        title = str(item.get("title") or "Step action")
        action_type = str(action.get("type") or "")
        self._log(
            item["id"],
            f"▶ {item['filename']} · {title} ({step_actions.describe_action(action)})",
            "system",
        )

        backup_ok = True
        if do_backup:
            backups_root, stamp = self._backup_for_action_leaf(
                item, run_id, workdir, options
            )
            if backups_root is not None:
                backup_ok = self._backup_before_item(
                    item, run_id, workdir, backups_root, stamp
                )

        exit_code: int | None = None
        if not backup_ok:
            status, note = "failed", "Backup failed; action was not run"
        elif self._stop_event.is_set():
            status, note = "cancelled", "Stopped by user"
        elif action_type == "backup":
            backups_root, stamp = self._backup_for_action_leaf(
                item, run_id, workdir, options
            )
            if not _truthy_option(options.get("backup_before_run", True)):
                status, note = "failed", "Backups are disabled in Settings."
            elif backups_root is None:
                status, note = "failed", "Backups folder is not configured."
            elif self._backup_before_item(
                item, run_id, workdir, backups_root, stamp
            ):
                status, note = "success", "Backup checkpoint saved"
            else:
                status, note = "failed", "Backup checkpoint failed"
        elif action_type == "agent":
            target_engine = str(
                action.get("engine") or runtime.get("engine") or options.get("engine") or "cli"
            )
            target_model = str(action.get("model") or "")
            try:
                self._validate_step_action(action, options)
            except RunnerError as exc:
                status, note = "failed", str(exc)
            else:
                provider = None
                if self.registry is not None:
                    enabled_check = getattr(self.registry, "provider_enabled", None)
                    if not callable(enabled_check) or enabled_check(target_engine, options):
                        provider = self.registry.provider(target_engine)
                agent_label = str(
                    getattr(provider, "name", "") or target_engine
                )
                detail = agent_label + (f" · {target_model}" if target_model else "")
                self._log(item["id"], f"Agent → {detail}", "system")
                status, note = "success", f"Agent → {detail}"
        elif action_type == "command":
            command = str(action.get("command") or "")
            raw_timeout = (
                action.get("timeout")
                if "timeout" in action
                else options.get("per_file_timeout", 1800)
            )
            try:
                timeout = max(0, int(raw_timeout or 0))
            except (TypeError, ValueError):
                timeout = 0
            decision = self.request_tool_approval(
                item,
                {
                    "name": "run_command",
                    "arguments": {"command": command},
                    "mutating": True,
                },
                read_only=False,
            )
            if decision == "stop" or self._stop_event.is_set():
                status, note = "cancelled", "Stopped by user"
            elif decision != "allow":
                if decision == "timeout":
                    status, note = "failed", "Command approval timed out"
                elif decision.startswith("deny:"):
                    reason = decision[5:].strip()
                    status, note = (
                        "failed",
                        f"Command denied: {reason}" if reason else "Command denied",
                    )
                else:
                    status, note = "failed", "Command denied"
            else:
                exec_options = dict(options)
                runtime_engine = str(
                    runtime.get("engine") or options.get("engine") or "cli"
                )
                provider = None
                if self.registry is not None:
                    enabled_check = getattr(self.registry, "provider_enabled", None)
                    if not callable(enabled_check) or enabled_check(runtime_engine, options):
                        provider = self.registry.provider(runtime_engine)
                if provider is not None:
                    effective = self._resolve_runtime_model(
                        item["filename"],
                        item,
                        runtime_engine,
                        str(runtime.get("agent_model") or ""),
                        provider,
                        options,
                    )
                    if effective:
                        exec_options["_effective_model"] = effective
                self._log(item["id"], f"$ {command}", "system")
                status, exit_code, note = self._execute_process(
                    item,
                    command,
                    workdir,
                    timeout,
                    handoff_dir / item["filename"],
                    engine="cli",
                    options=exec_options,
                    read_only=False,
                )
        else:
            status, note = "failed", f"Unknown step action: {action_type or 'missing'}"

        if self._stop_event.is_set() and status == "success":
            status, note = "cancelled", "Stopped by user"

        with self._lock:
            self._current_item_id = None
        self._update_item(
            item,
            status=status,
            exit_code=exit_code,
            note=note,
            finished_at=now_iso(),
        )
        if status == "success":
            self._log(item["id"], f"✓ {title} completed", "system")
        else:
            self._log(
                item["id"],
                f"✕ {title} {note or status}",
                "error" if status != "cancelled" else "system",
            )
        self._set_completed()
        return status

    def _execute_leaf(
        self,
        item: dict,
        handoff_dir: Path,
        workdir: Path,
        options: dict,
        run_id: int,
        *,
        do_backup: bool,
        action: dict[str, Any] | None = None,
        runtime: dict[str, str] | None = None,
    ) -> str:
        """Run one leaf item. Returns success | failed | cancelled."""
        with self._lock:
            items = self._run["items"] if self._run else []
            container_ids = {
                i["parent_id"] for i in items if i.get("parent_id")
            }
            others = [
                i
                for i in items
                if i["id"] != item["id"]
                and i["status"] in {"running", "waiting_on_tasks"}
                and i["id"] not in container_ids
            ]
        if others:
            raise RunnerError(
                f"Overlapping steps: {others[0]['filename']} is still running."
            )

        if action is not None:
            return self._execute_action_leaf(
                item,
                action,
                handoff_dir,
                workdir,
                options,
                run_id,
                do_backup=do_backup,
                runtime=runtime or {},
            )

        path = self._leaf_path(item, handoff_dir, run_id)
        if item.get("parent_id") is not None:
            safe_root = config.DATA_DIR / "substeps" / f"run-{run_id}"
        else:
            safe_root = handoff_dir
        try:
            path.resolve().relative_to(safe_root.resolve())
        except ValueError:
            self._mark_failed(item, "Invalid file path")
            return "failed"

        if not path.is_file():
            self._mark_failed(item, "File not found")
            self._log(item["id"], f"File not found: {path}", "error")
            return "failed"

        with self._lock:
            self._current_item_id = item["id"]
        self._update_item(item, status="running", started_at=now_iso(), note=None)
        self._log(item["id"], f"▶ {item['filename']}", "system")

        backup_ok = True
        if do_backup:
            backups_root = self._leaf_backups_root
            if backups_root is None:
                backup_value = str(options.get("backups_dir") or "").strip()
                backups_root = (
                    Path(backup_value).expanduser() if backup_value else None
                )
            if backups_root is not None:
                backup_stamp = self._leaf_backup_stamp or timestamp_slug()
                backup_ok = self._backup_before_item(
                    item, run_id, workdir, backups_root, backup_stamp
                )

        runtime = runtime or {}
        engine = str(runtime.get("engine") or options.get("engine") or "cli")
        provider_enabled = getattr(self.registry, "provider_enabled", None)
        enabled_ok = (
            bool(provider_enabled(engine, options))
            if callable(provider_enabled)
            else True
        )
        # SEC-24: never import a disabled provider just to execute a leaf.
        provider = (
            self.registry.provider(engine)
            if self.registry is not None and enabled_ok
            else None
        )
        if provider is None or not enabled_ok:
            note = f"Provider “{engine}” is not available."
            self._log(item["id"], note, "error")
            with self._lock:
                self._current_item_id = None
            self._update_item(
                item,
                status="failed",
                note=note,
                finished_at=now_iso(),
            )
            self._set_completed()
            return "failed"
        exec_item = item
        exec_path = path

        provider_options = dict(options)
        model = self._resolve_runtime_model(
            item["filename"],
            item,
            engine,
            str(runtime.get("agent_model") or ""),
            provider,
            options,
        )
        if str(item.get("model") or "") != model:
            self._update_item(item, model=model)
        model_key = str(getattr(provider, "model_key", "") or "")
        if model and model_key:
            if len(model) > MAX_MODEL_LENGTH:
                self._log(
                    item["id"],
                    f"Ignoring a model name longer than {MAX_MODEL_LENGTH} characters.",
                    "error",
                )
            else:
                provider_options[model_key] = model
                provider_options["_effective_model"] = model
                with self._lock:
                    previous_model = self._last_leaf_model
                    self._last_leaf_model = model
                if previous_model is not None and model != previous_model:
                    self._log(item["id"], f"Model: {model}", "system")

        workflow_error: str | None = None
        workflow_note: str | None = None
        is_child = item.get("parent_id") is not None
        plan_dir = (
            config.DATA_DIR / "substeps" / f"run-{run_id}" / "plans"
            if is_child
            else handoff_dir
        )
        write_plan = lambda text: self._write_plan_handoff(
            plan_dir, item, text, queue_plan=not is_child
        )
        if backup_ok and not self._stop_event.is_set():
            for workflow in self.registry.enabled_workflows(options):
                try:
                    wctx = WorkflowContext(
                        run=self._run,
                        item=item,
                        path=exec_path,
                        workdir=workdir,
                        options=provider_options,
                        stop_event=self._stop_event,
                        provider=provider,
                        log=lambda text, stream="system": self._log(item["id"], text, stream),
                        execute_provider=lambda prompt_path, **kwargs: self._run_provider(
                            provider,
                            item,
                            prompt_path,
                            workdir,
                            provider_options,
                            plan_pass=True,
                            **kwargs,
                        ),
                        write_plan_handoff=write_plan,
                    )
                    result = workflow.before_item(wctx, self.registry.workflow_config(workflow.id, options))
                except Exception as exc:  # noqa: BLE001 - keep the queue alive
                    workflow_error = f"{workflow.name} failed: {exc}"
                    break
                if not result:
                    continue
                if result.error:
                    workflow_error = result.error
                    break
                if result.execute_path:
                    exec_path = result.execute_path
                    exec_item = {**item, "filename": exec_path.name}
                if result.note:
                    workflow_note = result.note
            if workflow_error is not None:
                self._log(item["id"], f"Workflow failed: {workflow_error}", "error")

        if not backup_ok:
            status, exit_code, note = (
                "failed",
                None,
                "Backup failed; handoff was not run",
            )
        elif workflow_error is not None:
            status, exit_code, note = (
                "failed",
                None,
                f"Workflow failed: {workflow_error}",
            )
        elif self._stop_event.is_set():
            status, exit_code, note = "cancelled", None, "Stopped by user"
        else:
            try:
                result = self._run_provider(
                    provider, exec_item, exec_path, workdir, provider_options
                )
                status, exit_code, note = result.status, result.exit_code, result.note
            except Exception as exc:  # noqa: BLE001 - keep the queue alive
                status, exit_code, note = (
                    "failed",
                    None,
                    f"Runner error: {exc}",
                )

        if status == "success" and exec_path != path:
            note = workflow_note or f"Plan → {exec_path.name}"

        if self._stop_event.is_set():
            status = "cancelled"
            note = "Stopped by user"

        with self._lock:
            self._current_item_id = None
        self._update_item(
            item,
            status=status,
            exit_code=exit_code,
            note=note,
            finished_at=now_iso(),
        )
        if status == "success":
            self._log(item["id"], f"✓ {item['filename']} completed", "system")
        else:
            self._log(
                item["id"],
                f"✕ {item['filename']} {note or status}",
                "error" if status != "cancelled" else "system",
            )
        self._set_completed()
        return status

    def _run_queue(
        self,
        run_id: int,
        items: list[dict],
        handoff_dir: Path,
        workdir: Path,
        options: dict[str, Any],
    ) -> None:
        engine = str(options.get("engine") or "cli")
        provider = None
        if self.registry is not None:
            enabled_check = getattr(self.registry, "provider_enabled", None)
            if not callable(enabled_check) or enabled_check(engine, options):
                provider = self.registry.provider(engine)
        stop_on_failure = bool(options.get("stop_on_failure", True))
        backup_stamp = timestamp_slug()
        backups_root: Path | None = None
        prune_protect: tuple[Path, ...] = ()
        parents = [item for item in items if item.get("parent_id") is None]
        children: dict[int, list[dict]] = {}
        for item in items:
            if item.get("parent_id") is not None:
                children.setdefault(item["parent_id"], []).append(item)
        groups = [
            (parent, children.get(parent["id"]) or [parent])
            for parent in parents
        ]
        any_failed = any(parent["status"] == "failed" for parent in parents)
        stop_requested = False

        try:
            self._log(
                None,
                f"Run #{run_id} started · {len(parents)} handoff"
                f"{'s' if len(parents) != 1 else ''} · {(provider.name if provider else ENGINE_LABELS.get(engine, engine))}",
                "system",
            )

            if bool(options.get("sandbox_runs", True)):
                if sandbox.bwrap_available():
                    self._log(
                        None,
                        f"Filesystem sandbox active · writes limited to {workdir}",
                        "system",
                    )
                else:
                    self._log(
                        None,
                        "Filesystem sandbox unavailable (install bubblewrap) · "
                        "running without confinement",
                        "system",
                    )
            else:
                self._log(
                    None,
                    "Filesystem sandbox is off · commands can write anywhere "
                    "this user can",
                    "system",
                )

            limits = sandbox.limits_from_options(options)
            if limits:
                if sandbox.prlimit_available():
                    self._log(
                        None,
                        f"Resource limits active · {sandbox.describe_limits(limits)}",
                        "system",
                    )
                else:
                    self._log(
                        None,
                        "Resource limits are configured but prlimit is missing; "
                        "runs will be refused until it is installed.",
                        "error",
                    )

            backup_value = str(options.get("backups_dir") or "").strip()
            backups_root = Path(backup_value).expanduser() if backup_value else None
            backup_enabled = bool(options.get("backup_before_run", True)) and bool(
                backup_value
            )
            backup_per_substep = bool(options.get("backup_per_substep", False))
            self._leaf_backups_root = backups_root
            self._leaf_backup_stamp = backup_stamp
            if backups_root is not None:
                # Explicit backup-checkpoint actions can create snapshots even
                # when automatic pre-run backups are off; never prune them
                # during the run that created them.
                prune_protect = (
                    backups_root / f"run-{run_id:06d}-{backup_stamp}",
                )
            if bool(options.get("backup_before_run", True)) and not backup_value:
                self._log(
                    None,
                    "Backups are enabled but no backup folder is configured.",
                    "error",
                )
            if backup_enabled:
                self._log(
                    None,
                    "Backups: snapshot before each handoff.",
                    "system",
                )

            for index, (parent, leaves) in enumerate(groups):
                # A parent whose step expansion failed is already terminal.
                if parent["status"] != "queued":
                    continue
                is_container = leaves[0] is not parent
                if is_container:
                    self._update_item(
                        parent,
                        status="running",
                        started_at=now_iso(),
                        note=None,
                    )
                    self._log(
                        parent["id"],
                        f"▶ {parent['filename']} · {len(leaves)} steps",
                        "system",
                    )

                failed_steps = 0
                cancelled = False
                backup_failed = False

                # With per-substep backups off, snapshot once for the whole
                # parent (labelled with the file, not its first child).
                if backup_enabled and is_container and not backup_per_substep:
                    if backups_root is not None and not self._backup_before_item(
                        parent, run_id, workdir, backups_root, backup_stamp
                    ):
                        backup_failed = True
                        backup_note = "Backup failed; handoff was not run"
                        self._log(parent["id"], backup_note, "error")
                        self._skip_leaves(leaves, backup_note)

                if not backup_failed:
                    for leaf_index, leaf in enumerate(leaves):
                        action = self._run_actions.get(leaf.get("id"))
                        runtime = self._runtime_context_for_leaf(leaf, options)
                        leaf_backup = backup_enabled and (
                            not is_container or backup_per_substep
                        )
                        if action and action.get("type") == "backup":
                            # The explicit action snapshots on its own.
                            leaf_backup = False
                        status = self._execute_leaf(
                            leaf,
                            handoff_dir,
                            workdir,
                            options,
                            run_id,
                            do_backup=leaf_backup,
                            action=action,
                            runtime=runtime,
                        )
                        remaining = leaves[leaf_index + 1:]
                        if status == "failed":
                            failed_steps += 1
                            self._skip_leaves(remaining, "Skipped after failure")
                            break
                        if status == "cancelled":
                            cancelled = True
                            self._skip_leaves(remaining, "Run cancelled")
                            break

                if is_container:
                    if cancelled or self._stop_event.is_set():
                        parent_status = "cancelled"
                        parent_note = "Stopped by user"
                    elif backup_failed:
                        parent_status = "failed"
                        parent_note = "Backup failed; handoff was not run"
                    elif failed_steps:
                        parent_status = "failed"
                        parent_note = (
                            f"{failed_steps} of {len(leaves)} steps failed"
                        )
                    else:
                        parent_status = "success"
                        parent_note = f"{len(leaves)} steps completed"
                    self._update_item(
                        parent,
                        status=parent_status,
                        note=parent_note,
                        finished_at=now_iso(),
                    )
                    self._set_completed()

                if cancelled or self._stop_event.is_set():
                    stop_requested = True
                    self._skip_groups(groups[index + 1:], "Run cancelled")
                    break
                if backup_failed or failed_steps:
                    any_failed = True
                    if stop_on_failure:
                        self._skip_groups(
                            groups[index + 1:], "Skipped after failure"
                        )
                        break

        except Exception as exc:  # noqa: BLE001 - never leave a run hanging
            any_failed = True
            note = f"Runner error: {exc}"
            self._log(None, note, "error")
            for item in items:
                if item["status"] in {"running", "waiting_on_tasks"}:
                    self._update_item(
                        item,
                        status="failed",
                        note=note,
                        finished_at=now_iso(),
                    )
        finally:
            run_snapshot = None
            try:
                # Required background work must never outlive the run that
                # owns it. Detached tasks are left visible by policy.
                self.tasks.cancel_required(run_id)
                for item in items:
                    if item["status"] == "queued":
                        self._update_item(
                            item,
                            status="skipped",
                            note="Run cancelled" if stop_requested else "Not reached",
                            finished_at=now_iso(),
                        )
                self._set_completed()
                with self._lock:
                    if self._run and self._state in {"running", "stopping"}:
                        if stop_requested:
                            final_status = "cancelled"
                        elif any_failed:
                            final_status = "failed"
                        else:
                            final_status = "success"
                        self._run["status"] = final_status
                        self._run["finished_at"] = now_iso()
                        self._current_item_id = None
                        self._run_context = None
                        self._state = "idle"
                        run_snapshot = copy.deepcopy(self._run)
                    else:
                        run_snapshot = copy.deepcopy(self._run)

                try:
                    self._store.update_run(
                        run_id,
                        status=run_snapshot["status"] if run_snapshot else "failed",
                        finished_at=(
                            run_snapshot["finished_at"] if run_snapshot else now_iso()
                        ),
                        completed_items=(
                            run_snapshot["completed_items"] if run_snapshot else 0
                        ),
                        completed_steps=(
                            run_snapshot.get("completed_steps", 0)
                            if run_snapshot
                            else 0
                        ),
                    )
                except Exception:
                    LOGGER.warning(
                        "Could not persist final status for run %s",
                        run_id,
                        exc_info=True,
                    )

                self._log(
                    None,
                    f"Run finished · {run_snapshot['status'] if run_snapshot else 'failed'}",
                    "system",
                )
            finally:
                # Always persist buffered lines before terminal run events.
                self._clear_pending_approval()
                try:
                    self._flush_logs()
                finally:
                    # Cache the llama.cpp severity counts on the run so the
                    # history list can badge them without rescanning logs.
                    self._record_llama_issue_counts(run_id)
                    # Prompt files are scratch data for this run only.
                    shutil.rmtree(
                        config.DATA_DIR / "substeps" / f"run-{run_id}",
                        ignore_errors=True,
                    )
                    self._broadcast("status", self._status_payload())
                    if run_snapshot:
                        self._broadcast("run", {"run": run_snapshot})
                    if backups_root is not None:
                        try:
                            prune_backups_from_settings(
                                backups_root,
                                self._store.get_settings(),
                                protect=prune_protect,
                            )
                        except Exception:  # retention is best-effort
                            LOGGER.warning(
                                "Could not prune backups after run %s",
                                run_id,
                                exc_info=True,
                            )

    # -- provider execution ----------------------------------------------
    def _run_provider(
        self,
        provider: Any,
        item: dict,
        path: Path,
        workdir: Path,
        options: dict[str, Any],
        *,
        plan_pass: bool = False,
        system_prompt: str = "",
        read_only: bool = False,
        capture: list[str] | None = None,
    ) -> ProviderResult:
        provider_options = dict(options)
        plan_model = ""
        if plan_pass:
            if provider.id == "opencode":
                provider_options["opencode_agent"] = str(
                    options.get("opencode_plan_agent") or "plan"
                )
            provider_options["_plan_pass"] = True
            # A provider may name a separate model for read-only planning
            # passes; it replaces the run model for this call only.
            resolve_plan_model = getattr(provider, "plan_model", None)
            if callable(resolve_plan_model):
                plan_model = str(resolve_plan_model(provider_options) or "").strip()
            model_key = str(getattr(provider, "model_key", "") or "")
            if plan_model and model_key:
                provider_options[model_key] = plan_model
                provider_options["_effective_model"] = plan_model
        timeout = int(provider_options.get("per_file_timeout", 0) or 0)
        deadline = time.monotonic() + timeout if timeout > 0 else None
        raw_max_steps = provider_options.get("local_max_steps", 25)
        max_steps = (
            int(raw_max_steps)
            if raw_max_steps not in (None, "")
            else 25
        )
        tool_sources = None
        if self.registry is not None:
            tool_sources = self.registry.enabled_tool_sources(provider_options)
            queue_entries = provider_options.get("queue_entries")
            if isinstance(queue_entries, dict):
                entry = queue_entries.get(str(item.get("filename") or ""))
            else:
                entry = self._store.get_queue_entry(str(item.get("filename") or ""))
            if entry and entry.get("github_readonly"):
                # The queue toggle can only narrow the GitHub server, never
                # widen it: the plugin-level switch still applies too.
                tool_sources = [
                    (
                        source,
                        {**config, "readonly": "1"}
                        if getattr(source, "id", "") == "mcp-github"
                        else config,
                    )
                    for source, config in tool_sources
                ]
            if tool_sources:
                names = ", ".join(
                    str(getattr(source, "id", "?")) for source, _config in tool_sources
                )
                self._log(item["id"], f"MCP tool sources: {names}", "system")
            else:
                self._log(
                    item["id"],
                    "No MCP tool sources enabled; only built-in tools are available.",
                    "system",
                )
        ctx = ProviderContext(
            run_id=self._run["id"] if self._run else None,
            item=item,
            path=path,
            workdir=workdir,
            options=provider_options,
            stop_event=self._stop_event,
            llama=self.llama,
            log=lambda text, stream="stdout": self._log(item["id"], text, stream),
            process_runner=self._execute_process,
            max_steps=max_steps,
            deadline=deadline,
            read_only=read_only,
            request_approval=lambda call: self.request_tool_approval(
                item, call, deadline=deadline, read_only=read_only
            ),
            emit_tool_event=lambda event: self._emit_tool_event(item["id"], event),
            emit_context=self._emit_context,
            log_partial=lambda text, stream="stdout": self._log_partial(
                item["id"], text, stream
            ),
            task_supervisor=self,
            tool_sources=tool_sources,
        )
        if plan_model:
            ctx.log(f"Plan pass model: {plan_model}", "system")
        result = provider.run(
            ctx,
            system_prompt=system_prompt,
            capture=capture,
            read_only=read_only,
        )
        return self._reconcile_supervised_tasks(item, result, deadline)

