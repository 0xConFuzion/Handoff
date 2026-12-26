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
import errno
import logging
import os
import queue
import shutil
import subprocess
import threading
import time
from datetime import datetime
from pathlib import Path
from typing import Any

from handoff_runner import config, sandbox, step_actions, task_import
from handoff_runner.backup import (
    create_backup,
    prune_backups_from_settings,
    timestamp_slug,
)
from handoff_runner.envpolicy import allowlisted_environ
from handoff_runner.plugin_api import ProviderContext, ProviderResult, WorkflowContext
from handoff_runner.runner_helpers import (
    ENGINE_LABELS,
    MAX_MODEL_LENGTH,
    RunnerError,
    _clean_line,
    _clean_pty_line,
    _int_option,
    _sandbox_enabled,
    _slug,
    _tool_name,
    _unique_path,
    pty,
)
from handoff_runner.store import now_iso
from handoff_runner.tasks import (
    find_descendants,
    kill_process_group,
    new_task_token,
    process_group_id,
    process_start_ticks,
    terminate_pids,
    windows_creation_flags,
)
from handoff_runner.values import format_bytes as _format_bytes
from handoff_runner.values import truthy as _truthy_option

LOGGER = logging.getLogger(__name__)

# Pump/control constants shared with the manager module (re-exported there).
MAX_LINE_QUEUE = 2000
DESCENDANT_SETTLE = 0.4


class ExecutionMixin:
    """Leaf execution and process lifecycle for ``RunManager``."""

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
                        except Exception:  # noqa: BLE001 - retention is best-effort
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

    def _reconcile_supervised_tasks(
        self,
        item: dict,
        result: ProviderResult,
        deadline: float | None,
    ) -> ProviderResult:
        """Keep the item active until cooperative background tasks finish."""
        run_id = self._run["id"] if self._run else None
        if run_id is None or not self.tasks.has_required(run_id, item["id"]):
            return result
        active = self.tasks.active_for_item(run_id, item["id"])
        self._mark_waiting(item, len(active))
        outcome = "done"
        while True:
            active = self.tasks.active_for_item(run_id, item["id"])
            if not active:
                break
            if self._stop_event.is_set():
                self.tasks.cancel_all(run_id)
                outcome = "stopped"
                break
            if deadline is not None and time.monotonic() > deadline:
                self.tasks.cancel_all(run_id)
                outcome = "timeout"
                break
            time.sleep(0.2)
        if item.get("status") == "waiting_on_tasks":
            self._update_item(item, status="running", note=None)
        tasks = [
            task
            for task in self._store.list_tasks(run_id)
            if task.get("item_id") == item["id"] and not task.get("detached")
        ]
        failed = [task for task in tasks if task.get("status") == "failed"]
        cancelled = [task for task in tasks if task.get("status") == "cancelled"]
        if outcome == "stopped":
            return ProviderResult("cancelled", result.exit_code, "Stopped by user")
        if outcome == "timeout":
            return ProviderResult(
                "failed",
                result.exit_code,
                "Timed out waiting for background tasks",
            )
        if result.status != "success":
            return result
        if failed:
            return ProviderResult(
                "failed",
                result.exit_code,
                f"Background task failed: {failed[0].get('title') or failed[0]['id']}",
            )
        if cancelled and not result.status == "cancelled":
            return ProviderResult("cancelled", result.exit_code, "Background task stopped")
        return result

    # -- engines ----------------------------------------------------------
    def _backup_before_item(
        self,
        item: dict,
        run_id: int,
        workdir: Path,
        backups_root: Path,
        stamp: str,
    ) -> bool:
        position = int(item.get("position", 0)) + 1
        step = int(item.get("step_index") or 0)
        step_part = f"{step:02d}-" if step else ""
        label = (
            f"run-{run_id:06d}-{stamp}/"
            f"{position:02d}-{step_part}{_slug(item['filename'])}"
        )
        self._log(
            item["id"],
            f"Backing up before {item['filename']}…",
            "system",
        )
        try:
            info = create_backup(
                workdir,
                backups_root,
                run_id=run_id,
                timestamp=stamp,
                label=label,
                exclude_paths=(config.DATA_DIR, config.MODELS_DIR),
            )
        except Exception as exc:  # noqa: BLE001 - a backup must not abort the run
            self._log(item["id"], f"Backup failed: {exc}", "error")
            return False

        with self._lock:
            if self._run is not None:
                self._run.setdefault("backups", []).append(info)
                self._run["backup"] = info
        summary = f"{info['file_count']} file{'s' if info['file_count'] != 1 else ''}"
        self._log(
            item["id"],
            f"Backup saved: {info['path']} ({summary}, {_format_bytes(info['bytes'])})",
            "system",
        )
        for message in info.get("errors", [])[:5]:
            self._log(item["id"], f"Backup warning: {message}", "error")
        self._broadcast("status", self._status_payload())
        return True

    def _write_plan_handoff(
        self,
        handoff_dir: Path,
        item: dict,
        plan_text: str,
        *,
        queue_plan: bool = True,
    ) -> Path:
        handoff_dir.mkdir(parents=True, exist_ok=True)
        timestamp = datetime.now().astimezone().strftime("%Y%m%d-%H%M%S")
        filename = f"plan-{timestamp}-{_slug(item['filename'])}.md"
        path = _unique_path(handoff_dir, filename)
        sandbox.ensure_inside(path, handoff_dir, label="Generated handoff")
        header = (
            f"# Code handoff · {Path(item['filename']).stem}\n\n"
            f"> Generated by a read-only planning session on {now_iso()}.\n"
            f"> Source handoff: `{item['filename']}`\n\n"
        )
        path.write_text(header + plan_text.rstrip() + "\n", encoding="utf-8")
        # Make it available for review/reruns without letting the next queue
        # run pick it up automatically and do the work twice. Child plans are
        # scratch files under data/substeps and never enter the queue.
        if queue_plan:
            try:
                self._store.sync_queue(handoff_dir)
                self._store.set_enabled(path.name, False)
            except Exception:  # noqa: BLE001 - the file is still usable on disk
                pass
        return path

    def _prepare_launch(
        self,
        item: dict,
        command: str,
        workdir: Path,
        file_path: Path,
        engine: str,
        options: dict[str, Any],
        read_only: bool,
        extra_env: dict[str, str] | None = None,
    ) -> tuple[dict[str, str], Any, dict[str, Any]]:
        """Build the environment and launch vector for one command.

        Shared by the synchronous runner and the background-task supervisor so
        both paths get the same allowlisted environment and sandbox wrapping.
        Raises :class:`RunnerError` when confinement was requested but could
        not be built.
        """
        env = {
            **allowlisted_environ(),
            "HANDOFF_FILE": str(file_path),
            "HANDOFF_FILENAME": str(item.get("filename", "")),
            "HANDOFF_DIR": str(file_path.parent),
            "HANDOFF_RUN_ID": str(self._run["id"] if self._run else ""),
            "HANDOFF_ITEM_ID": str(item["id"]),
            "HANDOFF_MODEL": str(
                options.get("_effective_model") or item.get("model") or ""
            ),
            "HANDOFF_STEP_KEY": str(item.get("step_key") or ""),
            "PYTHONUNBUFFERED": "1",
        }
        if item.get("parent_id") is not None:
            env["HANDOFF_PARENT_FILE"] = str(
                Path(str(options.get("handoff_dir") or "")) / item["filename"]
            )
            env["HANDOFF_STEP_INDEX"] = str(item.get("step_index") or 0)
            env["HANDOFF_STEP_TITLE"] = str(item.get("title") or "")
        if extra_env:
            env.update({str(key): str(value) for key, value in extra_env.items()})

        use_pty = (
            engine == "opencode"
            and bool(options.get("opencode_live_output"))
            and hasattr(pty, "openpty")
        )
        if use_pty:
            env["TERM"] = "dumb"
            env["NO_COLOR"] = "1"

        shell = "/bin/bash" if Path("/bin/bash").exists() else (
            shutil.which("sh") or "/bin/sh"
        )
        wrapped: list[str] | None = None
        sandbox_error = ""
        limits = sandbox.limits_from_options(options)
        if _sandbox_enabled(options.get("sandbox_runs", True)):
            protected = [file_path.parent]
            for key in ("data_dir", "backups_dir", "models_dir"):
                value = str(options.get(key) or "")
                if value:
                    protected.append(Path(value))
            try:
                wrapped = sandbox.wrap_command(
                    [shell, "-c", command],
                    workdir=workdir,
                    engine=engine,
                    tool=_tool_name(command),
                    read_only=read_only,
                    protected_paths=protected,
                    unshare_net=sandbox.resolve_unshare_net(
                        options, read_only=read_only, engine=engine
                    ),
                    unshare_pid=_truthy_option(options.get("sandbox_unshare_pid")),
                    tmpfs_size_mb=_int_option(options.get("sandbox_tmpfs_size_mb")),
                )
            except Exception as exc:  # noqa: BLE001 - keep the reason for the log
                wrapped = None
                sandbox_error = str(exc) or exc.__class__.__name__
            if wrapped is None:
                message = (
                    "Sandbox was requested but could not be built; refusing to run "
                    "unsandboxed. Disable \"Confine agents\" to run anyway."
                )
                if sandbox_error:
                    message += f" ({sandbox_error})"
                raise RunnerError(message)
            # Resource limits apply inside (and to) the sandbox's command.
            try:
                wrapped = sandbox.limit_argv(wrapped, options)
            except sandbox.SandboxUnavailable as exc:
                raise RunnerError(str(exc)) from exc
            return env, wrapped, {"shell": False}

        # Limits are independent of the filesystem boundary: they still apply
        # when confinement is off, so the settings never promise enforcement
        # the run does not get.
        if limits:
            try:
                launch = sandbox.limit_argv([shell, "-c", command], options)
            except sandbox.SandboxUnavailable as exc:
                raise RunnerError(str(exc)) from exc
            return env, launch, {"shell": False}
        return env, command, {
            "shell": True,
            "executable": shell if Path(shell).exists() else None,
        }

    def _execute_process(
        self,
        item: dict,
        command: str,
        workdir: Path,
        timeout: int,
        file_path: Path,
        engine: str = "cli",
        options: dict[str, Any] | None = None,
        *,
        capture: list[str] | None = None,
        read_only: bool = False,
    ) -> tuple[str, int | None, str | None]:
        options = options or {}
        token = new_task_token()
        try:
            env, launch, launch_options = self._prepare_launch(
                item,
                command,
                workdir,
                file_path,
                engine,
                options,
                read_only,
                {"HANDOFF_TASK_TOKEN": token},
            )
        except RunnerError as exc:
            self._log(item["id"], str(exc), "error")
            return ("failed", None, "Sandbox unavailable; run refused")

        use_pty = (
            engine == "opencode"
            and bool(options.get("opencode_live_output"))
            and pty is not None
            and hasattr(pty, "openpty")
        )
        master_fd: int | None = None
        try:
            if use_pty and pty is not None:
                master_fd, slave_fd = pty.openpty()
                try:
                    proc = subprocess.Popen(
                        launch,
                        cwd=str(workdir),
                        stdout=slave_fd,
                        stderr=slave_fd,
                        stdin=subprocess.DEVNULL,
                        start_new_session=True,
                        creationflags=windows_creation_flags(),
                        env=env,
                        **launch_options,
                    )
                finally:
                    os.close(slave_fd)
            else:
                proc = subprocess.Popen(
                    launch,
                    cwd=str(workdir),
                    stdout=subprocess.PIPE,
                    stderr=subprocess.STDOUT,
                    stdin=subprocess.DEVNULL,
                    text=True,
                    encoding="utf-8",
                    errors="replace",
                    bufsize=1,
                    start_new_session=True,
                    creationflags=windows_creation_flags(),
                    env=env,
                    **launch_options,
                )
        except Exception as exc:  # noqa: BLE001
            if master_fd is not None:
                os.close(master_fd)
            self._log(item["id"], f"Could not launch command: {exc}", "error")
            return "failed", None, f"Could not launch command: {exc}"

        with self._lock:
            self._proc = proc

        group_start = process_start_ticks(proc.pid) or 0
        # SEC-22: bounded line queue so a chatty process cannot grow memory
        # without bound; the pump blocks when full (backpressure) instead of
        # queuing forever.
        line_queue: queue.Queue = queue.Queue(maxsize=MAX_LINE_QUEUE)
        if use_pty:
            reader = threading.Thread(
                target=self._pump_pty, args=(master_fd, line_queue), daemon=True
            )
        else:
            reader = threading.Thread(
                target=self._pump_output, args=(proc.stdout, line_queue), daemon=True
            )
        reader.start()

        deadline = time.monotonic() + timeout if timeout > 0 else None
        timed_out = False
        stopped = False
        waiting_marked = False
        while True:
            if self._stop_event.is_set():
                stopped = True
                self._terminate(proc)
                break
            if deadline is not None and time.monotonic() > deadline:
                timed_out = True
                self._log(
                    item["id"],
                    f"Timed out after {timeout}s — terminating process.",
                    "error",
                )
                self._terminate(proc)
                break
            try:
                line = line_queue.get(timeout=0.2)
            except queue.Empty:
                if proc.poll() is not None:
                    if not reader.is_alive():
                        break
                    # The main process is gone but something still holds the
                    # output pipe: the agent finished while a child runs.
                    if not waiting_marked:
                        self._mark_waiting_for_descendants(
                            item, proc.pid, token, group_start
                        )
                        waiting_marked = True
                continue
            if line is None:
                break
            if capture is not None:
                capture.append(_clean_line(line))
            self._log(item["id"], line)

        # Drain anything buffered after the process exited.
        while True:
            try:
                line = line_queue.get_nowait()
            except queue.Empty:
                break
            if line is not None:
                if capture is not None:
                    capture.append(_clean_line(line))
                self._log(item["id"], line)
        try:
            reader.join(timeout=2)
        except RuntimeError:
            pass

        # The reader can reach EOF while descendants that redirected their
        # output keep running. Detect them by process group and by the unique
        # environment token before deciding the step is finished.
        if not stopped and not timed_out:
            outcome = self._wait_for_descendants(
                item,
                proc.pid,
                token,
                group_start,
                deadline,
                timeout,
            )
            if outcome == "stopped":
                stopped = True
            elif outcome == "timeout":
                timed_out = True
        else:
            self._terminate_descendants(proc.pid, token, group_start)

        try:
            exit_code = proc.wait(timeout=5)
        except Exception:  # noqa: BLE001
            self._terminate(proc)
            exit_code = proc.poll()

        with self._lock:
            self._proc = None

        if stopped:
            return "cancelled", exit_code, "Stopped by user"
        if timed_out:
            return "failed", exit_code, f"Timed out after {timeout}s"
        if exit_code == 0:
            return "success", 0, None
        return "failed", exit_code, f"Exited with code {exit_code}"

    def _mark_waiting_for_descendants(
        self,
        item: dict,
        pgid: int,
        token: str,
        group_start: int,
    ) -> bool:
        survivors = find_descendants(pgid, token, min_start_ticks=group_start)
        if not survivors:
            return False
        self._mark_waiting(item, len(survivors))
        return True

    def _mark_waiting(self, item: dict, count: int) -> None:
        if item.get("status") in {"success", "failed", "cancelled", "skipped"}:
            return
        noun = "background task" if count == 1 else "background tasks"
        note = f"Waiting for {count} {noun}"
        self._update_item(item, status="waiting_on_tasks", note=note)
        self._log(item["id"], f"Agent finished · {note.lower()}", "system")

    def _terminate_descendants(
        self, pgid: int, token: str, group_start: int
    ) -> None:
        survivors = find_descendants(pgid, token, min_start_ticks=group_start)
        if not survivors:
            return
        terminate_pids(
            [info.pid for info in survivors],
            pgids=[pgid],
        )

    def _wait_for_descendants(
        self,
        item: dict,
        pgid: int,
        token: str,
        group_start: int,
        deadline: float | None,
        timeout: int,
    ) -> str:
        """Wait for surviving children. Returns done | stopped | timeout."""
        survivors = find_descendants(pgid, token, min_start_ticks=group_start)
        if not survivors:
            # ``cmd &`` returns control to the shell before the child has
            # finished exec'ing; give a just-forked descendant a brief moment
            # to appear instead of orphaning it silently.
            settle = time.monotonic() + DESCENDANT_SETTLE
            while time.monotonic() < settle:
                time.sleep(0.05)
                survivors = find_descendants(
                    pgid, token, min_start_ticks=group_start
                )
                if survivors:
                    break
            if not survivors:
                return "done"
        self._mark_waiting(item, len(survivors))
        while survivors:
            if self._stop_event.is_set():
                terminate_pids(
                    [info.pid for info in survivors],
                    pgids=[pgid],
                )
                return "stopped"
            if deadline is not None and time.monotonic() > deadline:
                self._log(
                    item["id"],
                    f"Timed out after {timeout}s waiting for background tasks — "
                    "terminating them.",
                    "error",
                )
                terminate_pids(
                    [info.pid for info in survivors],
                    pgids=[pgid],
                )
                return "timeout"
            time.sleep(0.2)
            survivors = find_descendants(pgid, token, min_start_ticks=group_start)
        if item.get("status") == "waiting_on_tasks":
            self._update_item(item, status="running", note=None)
        return "done"

    def _mark_failed(self, item: dict, note: str) -> None:
        self._update_item(
            item,
            status="failed",
            note=note,
            started_at=item.get("started_at") or now_iso(),
            finished_at=now_iso(),
        )
        self._set_completed()

    def _skip_leaves(self, leaves: list[dict], note: str) -> None:
        for leaf in leaves:
            if leaf["status"] == "queued":
                self._update_item(
                    leaf,
                    status="skipped",
                    note=note,
                    finished_at=now_iso(),
                )
        self._set_completed()

    def _skip_groups(self, groups: list[tuple[dict, list[dict]]], note: str) -> None:
        for parent, leaves in groups:
            is_container = leaves[0] is not parent
            self._skip_leaves(leaves, note)
            if is_container and parent["status"] == "queued":
                self._update_item(
                    parent,
                    status="skipped",
                    note=note,
                    finished_at=now_iso(),
                )
        self._set_completed()

    @staticmethod
    def _pump_output(stream: Any, out: queue.Queue) -> None:
        try:
            while True:
                line = stream.readline()
                if line == "":
                    break
                out.put(line.rstrip("\r\n"))
        except Exception as exc:  # noqa: BLE001
            out.put(f"[stream error: {exc}]")
        finally:
            try:
                stream.close()
            except Exception:
                pass
            out.put(None)

    @staticmethod
    def _pump_pty(fd: int, out: queue.Queue) -> None:
        """Read a PTY until the child closes it, emitting cleaned lines."""
        buffer = ""
        try:
            while True:
                try:
                    chunk = os.read(fd, 4096)
                except OSError as exc:
                    if exc.errno == errno.EIO:  # normal EOF on Linux PTYs
                        break
                    raise
                if not chunk:
                    break
                buffer += chunk.decode("utf-8", "replace")
                while "\n" in buffer:
                    line, buffer = buffer.split("\n", 1)
                    out.put(_clean_pty_line(line))
            if buffer:
                out.put(_clean_pty_line(buffer))
        except Exception as exc:  # noqa: BLE001
            out.put(f"[stream error: {exc}]")
        finally:
            try:
                os.close(fd)
            except OSError:
                pass
            out.put(None)

    @staticmethod
    def _terminate(proc: Any) -> None:
        if proc is None:
            return
        pgid = process_group_id(proc.pid) if proc.pid else None
        if pgid is None or not kill_process_group(pgid):
            try:
                proc.terminate()
            except Exception:
                pass
        try:
            proc.wait(timeout=5)
            return
        except Exception:
            pass
        pgid = process_group_id(proc.pid) if proc.pid else None
        if pgid is None or not kill_process_group(pgid, kill=True):
            try:
                proc.kill()
            except Exception:
                pass
