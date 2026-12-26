"""Sequential handoff runner with live streaming and cancellation.

Supports four execution engines:
  * ``opencode`` — the OpenCode CLI with a model from a Go subscription
  * ``cli``      — any custom shell command template
  * ``local``    — a managed llama.cpp server running a local GGUF model
  * ``api``      — an existing OpenAI-compatible local model server
"""
from __future__ import annotations

import copy
import logging
import queue
import shutil
import threading
from collections import deque
from contextlib import contextmanager
from pathlib import Path
from typing import Any

from handoff_runner import config
from handoff_runner.approvals import ApprovalBroker, approval_summary, call_attribute
from handoff_runner.envpolicy import ENV_ALLOWLIST, allowlisted_environ  # noqa: F401
from handoff_runner.llama_log_analysis import analyze_llama_logs

# Compatibility re-exports (redundant aliases mark intentional re-exports):
# these names historically lived in this module and existing imports/tests
# still reference them here, though implementations now live in
# runner_helpers / runner_execution.
from handoff_runner.runner_execution import ExecutionMixin
from handoff_runner.runner_helpers import ENGINE_LABELS as ENGINE_LABELS
from handoff_runner.runner_helpers import MAX_MODEL_LENGTH as MAX_MODEL_LENGTH
from handoff_runner.runner_helpers import REDACTED as REDACTED
from handoff_runner.runner_helpers import (
    RunnerConflict,
    RunnerError,
    _clean_line,
    _redact,
    _substep_prompt_path,
)
from handoff_runner.runner_helpers import _clean_pty_line as _clean_pty_line
from handoff_runner.runner_helpers import _collect_secrets as _collect_secrets
from handoff_runner.runner_helpers import _int_option as _int_option
from handoff_runner.runner_helpers import _llama_log_settings as _llama_log_settings
from handoff_runner.runner_helpers import _sandbox_enabled as _sandbox_enabled
from handoff_runner.runner_helpers import _slug as _slug
from handoff_runner.runner_helpers import _tool_name as _tool_name
from handoff_runner.runner_helpers import _unique_path as _unique_path
from handoff_runner.runner_helpers import _write_private_text as _write_private_text
from handoff_runner.runner_helpers import pty as pty
from handoff_runner.runner_logging import (
    RunLogger,
)
from handoff_runner.runner_process import DESCENDANT_SETTLE as DESCENDANT_SETTLE
from handoff_runner.runner_process import MAX_LINE_QUEUE as MAX_LINE_QUEUE
from handoff_runner.runner_process import ProcessMixin
from handoff_runner.tasks import (
    TaskError,
    TaskSupervisor,
)

LOGGER = logging.getLogger(__name__)

from handoff_runner.engines.llamacpp import LlamaServer
from handoff_runner.store import Store

MAX_SSE_SUBSCRIBERS = 64
MAX_SSE_QUEUE = 500

def select_retry_items(
    run: dict[str, Any],
    item_ids: list[int],
    whole: bool = False,
) -> tuple[list[str], dict[str, dict[str, str]]]:
    """Resolve failed run items into filenames and per-step overrides.

    Shared by the retry API and the watchdog service so both retry exactly
    the same selection. Raises ``ValueError`` for an unknown item id.
    """
    by_id = {item["id"]: item for item in run["items"]}
    failed_children: dict[int, int] = {}
    for item in run["items"]:
        if item["parent_id"] is not None and item["status"] == "failed":
            failed_children[item["parent_id"]] = failed_children.get(item["parent_id"], 0) + 1

    filenames: list[str] = []
    only_steps: dict[str, dict[str, str]] = {}
    for item_id in dict.fromkeys(item_ids):
        item = by_id.get(item_id)
        if item is None:
            raise ValueError(f"Run item {item_id} was not found.")
        if item["status"] != "failed":
            continue
        filename = item["filename"]
        if whole or item["parent_id"] is None:
            if item["parent_id"] is None and failed_children.get(item["id"]):
                # The container failed because its children did; those are
                # retried through their own ids.
                continue
            if filename not in filenames:
                filenames.append(filename)
            continue
        step_key = str(item.get("step_key") or "")
        if not step_key:
            # Runs created before step keys existed can still retry one step by
            # its 1-based index; the file may have changed since, hence the
            # warning the runner logs when the index no longer matches.
            step_index = int(item.get("step_index") or 0)
            if step_index > 0:
                only_steps.setdefault(filename, {})[f"#{step_index}"] = str(
                    item.get("model") or ""
                )
            elif filename not in filenames:
                filenames.append(filename)
            continue
        only_steps.setdefault(filename, {})[step_key] = str(item.get("model") or "")

    # A whole-file retry supersedes step retries for the same file.
    for filename in filenames:
        only_steps.pop(filename, None)
    filenames.extend(name for name in only_steps if name not in filenames)
    return filenames, only_steps



class RunManager(ExecutionMixin, ProcessMixin):
    """Owns the background runner thread and fans events out to SSE clients.

    Leaf execution lives in ``handoff_runner.runner_execution.ExecutionMixin``;
    approval and log state live in ``ApprovalBroker`` / ``RunLogger``.
    """

    def __init__(self, store: Store, registry: Any = None) -> None:
        self._store = store
        self.registry = registry
        self._lock = threading.RLock()
        # One shared, non-blocking gate for every operation that starts a run
        # (initial start, HTTP retry, service retry) or extracts into the
        # workdir (backup restore).  Holding it inside the manager, not in
        # individual routes, means no future caller can bypass it.
        self._op_gate = threading.Lock()
        self._op_holder: str | None = None  # "start" | "restore", under _lock
        self._subscribers: set[queue.Queue] = set()
        self._secrets: tuple[str, ...] = ()
        self._state = "idle"  # idle | running | stopping
        self._run: dict | None = None
        self._current_item_id: int | None = None
        self._stop_event = threading.Event()
        self._leaf_backups_root: Path | None = None
        self._leaf_backup_stamp = ""
        self._thread: threading.Thread | None = None
        self._proc: Any = None
        # Log deque/buffer/quota live in the writer; the _logs property below
        # delegates to it so existing readers keep working.
        self._log_writer = RunLogger(
            store,
            broadcast=self._broadcast,
            main_lock=self._lock,
            current_run=lambda: self._run,
            secrets=lambda: self._secrets,
        )
        # Approval state lives in the broker; the _approval_* properties
        # below delegate to it for compatibility with existing callers/tests.
        self.approvals = ApprovalBroker(
            broadcast=self._broadcast,
            status_payload=self._status_payload,
            stop_event=self._stop_event,
        )
        self._last_leaf_model: str | None = None
        #: Parsed step metadata and action specs for the active run. Actions
        #: are kept out of the persisted run row so command text does not leak
        #: into history; a retry reparses the markdown source again.
        self._run_tasks_by_filename: dict[str, list[Any]] = {}
        self._run_actions: dict[int, dict[str, Any]] = {}
        self._run_forced_models: dict[str, dict[str, str]] = {}
        #: Latest context snapshot reported by the active provider (runner view).
        self._run_context: dict | None = None
        #: llama.cpp history capture, configured from settings at run start.
        self._llama_log_enabled = True
        self._llama_log_cap = 5000
        self._llama_log_lines = 0
        self._llama_log_truncated = False
        self.llama = LlamaServer(
            self._broadcast, line_sink=self._on_llama_line
        )
        self.tasks = TaskSupervisor(
            store,
            run_id=lambda: self._run["id"] if self._run else None,
            broadcast=self._broadcast,
            log=self._log,
            clean=_clean_line,
            redact=lambda text: _redact(text, self._secrets),
            prepare_launch=self._prepare_launch,
            data_dir=config.DATA_DIR,
        )
        self._cleanup_leftover_substeps()
        self._load_last_run()

    @property
    def _logs(self) -> deque[dict]:
        return self._log_writer.logs

    # -- approval state compatibility ---------------------------------------
    # The broker owns approval state; these properties keep the historical
    # manager attribute names working for internal callers and tests that
    # read/write them directly (e.g. simulating a decided-but-pending card).
    @property
    def _approval_lock(self) -> threading.Lock:
        return self.approvals.lock

    @property
    def _approval_counter(self) -> int:
        return self.approvals.counter

    @_approval_counter.setter
    def _approval_counter(self, value: int) -> None:
        self.approvals.counter = value

    @property
    def _pending_approval(self) -> dict | None:
        return self.approvals.pending

    @_pending_approval.setter
    def _pending_approval(self, value: dict | None) -> None:
        self.approvals.pending = value

    @property
    def _approval_event(self) -> threading.Event | None:
        return self.approvals.event

    @_approval_event.setter
    def _approval_event(self, value: threading.Event | None) -> None:
        self.approvals.event = value

    @property
    def _approval_decision(self) -> str | None:
        return self.approvals.decision

    @_approval_decision.setter
    def _approval_decision(self, value: str | None) -> None:
        self.approvals.decision = value

    @property
    def _approval_reason(self) -> str | None:
        return self.approvals.reason

    @_approval_reason.setter
    def _approval_reason(self, value: str | None) -> None:
        self.approvals.reason = value

    @property
    def _effective_approval_mode(self) -> str:
        return self.approvals.mode

    @_effective_approval_mode.setter
    def _effective_approval_mode(self, value: str) -> None:
        self.approvals.mode = value

    # -- startup recovery -------------------------------------------------
    @staticmethod
    def _cleanup_leftover_substeps() -> None:
        """Drop prompt files from runs that cannot resume after a restart."""
        root = config.DATA_DIR / "substeps"
        if root.is_symlink():
            try:
                root.unlink()
            except OSError:
                pass
            return
        if root.exists() and not root.is_dir():
            root.unlink(missing_ok=True)
            return
        shutil.rmtree(root, ignore_errors=True)

    def _load_last_run(self) -> None:
        interrupted = self._store.fail_stale_runs()
        last = self._store.last_run(include_logs=False)
        if not last:
            return
        completed = sum(
            1
            for item in last["items"]
            if item["status"] in {"success", "failed", "cancelled", "skipped"}
        )
        self._run = {
            "id": last["id"],
            "status": last["status"],
            "started_at": last["started_at"],
            "finished_at": last["finished_at"],
            "total_items": last["total_items"],
            "completed_items": completed,
            "command_template": last["command_template"],
            "workdir": last["workdir"],
            "items": last["items"],
            "interrupted": interrupted > 0,
            "runner_id": last.get("runner_id", "default"),
            "runner_name": last.get("runner_name", "Default"),
            "backups": [],
        }
        for log in self._store.get_recent_logs(last["id"], 5000):
            entry = {
                "ts": log["ts"],
                "text": log["text"],
                "stream": log["stream"],
                "item_id": log["item_id"],
            }
            self._logs.append(entry)
        # Restored counters must use the same parent/leaf split as live runs.
        self._set_completed()

    # -- pub/sub ----------------------------------------------------------
    def subscribe(self) -> queue.Queue | None:
        """Add one SSE subscriber, or None when the global cap is reached."""
        with self._lock:
            if len(self._subscribers) >= MAX_SSE_SUBSCRIBERS:
                return None
            subscription: queue.Queue = queue.Queue(maxsize=MAX_SSE_QUEUE)
            self._subscribers.add(subscription)
            return subscription

    def unsubscribe(self, subscription: queue.Queue) -> None:
        with self._lock:
            self._subscribers.discard(subscription)

    def _broadcast(self, event: str, data: Any) -> None:
        # SEC-26: bounded per-subscriber queues; lagging consumers that fall
        # more than one full queue behind are disconnected so one slow tab
        # cannot grow memory or stall the run.
        message = {"event": event, "data": data}
        with self._lock:
            subscribers = list(self._subscribers)
        lagging: list[queue.Queue] = []
        for subscription in subscribers:
            try:
                subscription.put_nowait(message)
            except queue.Full:
                lagging.append(subscription)
        if lagging:
            with self._lock:
                for subscription in lagging:
                    self._subscribers.discard(subscription)

    def publish(self, event: str, data: Any) -> None:
        """Publish an app-level event (downloads, installs) over the SSE stream."""
        self._broadcast(event, data)

    # -- public API -------------------------------------------------------
    def snapshot(self) -> dict:
        pending = self._visible_pending_approval()
        with self._lock:
            lifecycle = "restoring" if self._op_holder == "restore" else self._state
            return {
                "state": self._state,
                "lifecycle": lifecycle,
                "operation": self._op_holder,
                "run": copy.deepcopy(self._run),
                "logs": list(self._logs),
                "current_item_id": self._current_item_id,
                "pending_approval": pending,
                "tasks": self._task_snapshot(),
                "context": copy.deepcopy(self._run_context),
            }

    def run_snapshot(self) -> dict:
        """Return just the current run record without touching ``app.db``.

        The performance sampler polls this every sample: unlike
        :meth:`snapshot` it performs no ``list_tasks`` query (which opens an
        ``app.db`` connection per call and churns the WAL sidecars), copies
        no logs, and holds the lock only for a deepcopy of the in-memory
        run dict.
        """
        with self._lock:
            return {"run": copy.deepcopy(self._run)}

    def _task_snapshot(self) -> list[dict]:
        run_id = self._run["id"] if self._run else None
        if run_id is None:
            return []
        try:
            return [
                self.tasks.public(task)
                for task in self._store.list_tasks(run_id)
            ]
        except Exception:  # a task list must not break status
            LOGGER.warning(
                "Could not list tasks for run %s", run_id, exc_info=True
            )
            return []

    @property
    def is_running(self) -> bool:
        with self._lock:
            return self._state in {"running", "stopping"}

    @property
    def operation_holder(self) -> str | None:
        """Current lifecycle-mutex holder: start | restore | workspace | None."""
        with self._lock:
            return self._op_holder

    @property
    def lifecycle_state(self) -> str:
        """Explicit restoring state for the UI (SEC-27).

        Returns ``restoring`` while a backup restore holds the lifecycle
        mutex, otherwise the run state (idle | running | stopping).
        """
        with self._lock:
            if self._op_holder == "restore":
                return "restoring"
            return self._state

    # -- workdir operation gate --------------------------------------------
    def _acquire_operation(self, holder: str, running_message: str) -> None:
        """Take the operation gate non-blocking, or raise RunnerConflict.

        ``running_message`` is the conflict message for the caller when a run
        start already holds the gate.  A restore holding the gate yields the
        restore-specific message: "A backup restore is in progress." to run
        starters, "A restore is already in progress." to a concurrent
        restore (the message the route-local lock used to produce).
        """
        if not self._op_gate.acquire(blocking=False):
            with self._lock:
                current = self._op_holder
            if current == "workspace":
                if holder == "workspace":
                    raise RunnerConflict("A repository import is already in progress.")
                raise RunnerConflict("A repository import is in progress.")
            if current == "restore":
                if holder == "restore":
                    raise RunnerConflict("A restore is already in progress.")
                raise RunnerConflict("A backup restore is in progress.")
            raise RunnerConflict(running_message)
        with self._lock:
            self._op_holder = holder

    def _release_operation(self) -> None:
        with self._lock:
            self._op_holder = None
        self._op_gate.release()

    @contextmanager
    def restore_gate(self):
        """Hold the operation gate for the duration of a backup restore.

        ``is_running`` is rechecked *under* the gate: a run that becomes
        active after the caller's own earlier check can no longer slip in
        between that check and the archive extraction.
        """
        self._acquire_operation(
            "restore", "Stop the active run before restoring a backup."
        )
        try:
            if self.is_running:
                raise RunnerConflict(
                    "Stop the active run before restoring a backup."
                )
            yield
        finally:
            self._release_operation()

    def begin_workspace_operation(self) -> None:
        """Hold the gate for a repository import; ``end_workspace_operation``
        releases it (possibly from the worker thread)."""
        self._acquire_operation(
            "workspace", "Stop the active run before importing a repository."
        )
        if self.is_running:
            self._release_operation()
            raise RunnerConflict(
                "Stop the active run before importing a repository."
            )

    def end_workspace_operation(self) -> None:
        self._release_operation()

    # -- run lifecycle ------------------------------------------------------
    def start(
        self,
        filenames: list[str],
        options: dict[str, Any],
        *,
        only_steps: dict[str, dict[str, str]] | None = None,
    ) -> dict:
        """Start a run. The only public run-start path, and therefore the
        single place the workdir operation gate is held for initial starts,
        HTTP retries, and service-driven retries alike."""
        if not filenames:
            raise RunnerError("No handoffs selected to run.")
        self._acquire_operation("start", "A run is already in progress.")
        try:
            return self._start(filenames, options, only_steps=only_steps)
        finally:
            self._release_operation()

    def stop(self) -> bool:
        with self._lock:
            if self._state != "running":
                return False
            self._state = "stopping"
            self._stop_event.set()
            proc = self._proc
            run_id = self._run["id"] if self._run else None
        self._deny_pending_approval()
        if run_id is not None:
            self.tasks.cancel_all(run_id)
        self._broadcast("status", self._status_payload())
        if proc is not None:
            self._terminate(proc)
        return True

    def shutdown(self) -> None:
        self._stop_event.set()
        with self._lock:
            proc = self._proc
            run_id = self._run["id"] if self._run else None
        if run_id is not None:
            self.tasks.cancel_all(run_id)
        if proc is not None:
            self._terminate(proc)
        self.llama.shutdown()

    # -- background tasks -------------------------------------------------
    def list_background_tasks(self, run_id: int | None = None) -> list[dict]:
        run_id = run_id if run_id is not None else (
            self._run["id"] if self._run else None
        )
        if run_id is None:
            return []
        return [
            self.tasks.public(task)
            for task in self._store.list_tasks(run_id)
        ]

    def background_task_output(
        self,
        task_id: str,
        *,
        offset: int = 0,
        limit: int = 200 * 1024,
    ) -> dict:
        return self.tasks.output(task_id, offset=offset, limit=limit)

    def get_background_task(self, task_id: str) -> dict:
        return self.tasks.status(task_id)

    def wait_background_task(
        self, task_id: str, timeout: float | None = None
    ) -> dict:
        return self.tasks.wait(task_id, timeout=timeout)

    def stop_background_task(self, task_id: str) -> dict:
        task = self._store.get_task(task_id)
        if task is None:
            raise TaskError("Task not found.")
        run_id = self._run["id"] if self._run else None
        if run_id is None or task.get("run_id") != run_id:
            raise TaskError("Only tasks from the active run can be stopped.")
        return self.tasks.cancel(task_id)

    def spawn_background_task(
        self,
        item: dict,
        command: str,
        *,
        title: str = "",
        detached: bool = False,
        options: dict[str, Any] | None = None,
        workdir: Path | None = None,
        file_path: Path | None = None,
        engine: str = "local",
        read_only: bool = False,
    ) -> dict:
        options = options or {}
        workdir = Path(workdir or options.get("workdir") or ".").expanduser()
        file_path = Path(
            file_path or options.get("file_path") or (workdir / "handoff.md")
        ).expanduser()
        return self.tasks.spawn(
            item,
            command,
            workdir,
            file_path,
            engine,
            options,
            title=title,
            detached=detached,
            read_only=read_only,
            extra_env={"HANDOFF_RUN_ID": str(self._run["id"] if self._run else "")},
        )

    # -- internals --------------------------------------------------------
    def _status_payload(self) -> dict:
        pending = self._visible_pending_approval()
        with self._lock:
            lifecycle = "restoring" if self._op_holder == "restore" else self._state
            return {
                "state": self._state,
                "lifecycle": lifecycle,
                "operation": self._op_holder,
                "run": copy.deepcopy(self._run),
                "current_item_id": self._current_item_id,
                "completed_items": self._run["completed_items"] if self._run else 0,
                "completed_steps": (
                    self._run.get("completed_steps", 0) if self._run else 0
                ),
                "pending_approval": pending,
                "tasks": self._task_snapshot(),
                "context": copy.deepcopy(self._run_context),
            }

    @staticmethod
    def _substep_prompt_path(run_id: int, item_id: int) -> Path:
        return _substep_prompt_path(run_id, item_id)

    def _leaf_path(self, item: dict, handoff_dir: Path, run_id: int) -> Path:
        """Return the file a step should read: source parent or rendered child."""
        if item.get("parent_id") is not None:
            return self._substep_prompt_path(run_id, item["id"])
        return handoff_dir / item["filename"]

    # -- tool approvals ---------------------------------------------------
    # Implementation lives in handoff_runner.approvals.ApprovalBroker; these
    # delegators keep the historical RunManager method names working.
    def _visible_pending_approval(self) -> dict | None:
        return self.approvals.visible_pending()

    def _pending_approval_snapshot(self) -> dict | None:
        return self.approvals.pending_snapshot()

    @staticmethod
    def _call_attribute(call: Any, key: str, default: Any = None) -> Any:
        return call_attribute(call, key, default)

    @classmethod
    def _approval_summary(cls, call: Any) -> str:
        return approval_summary(call)

    def request_tool_approval(
        self,
        item: dict,
        call: Any,
        *,
        deadline: float | None = None,
        read_only: bool = False,
    ) -> str:
        return self.approvals.request(item, call, deadline=deadline, read_only=read_only)

    def decide_approval(
        self, approval_id: str, decision: str, reason: str = ""
    ) -> bool:
        return self.approvals.decide(approval_id, decision, reason)

    def _deny_pending_approval(self) -> None:
        self.approvals.deny_pending()

    def _clear_pending_approval(self) -> None:
        self.approvals.clear_pending()

    def _emit_tool_event(self, item_id: int | None, event: dict) -> None:
        """Persist and broadcast one structured tool line."""
        text = str(event.get("text") or "")
        if text:
            stream = str(event.get("stream") or "tool")
            if stream == "system":
                stream = "tool"
            self._log(item_id, text, stream)
        payload = dict(event)
        payload["item_id"] = item_id
        self._broadcast("tool", payload)

    def _emit_context(self, payload: dict) -> None:
        """Record and publish live context usage for the runner view."""
        if not isinstance(payload, dict):
            return
        with self._lock:
            self._run_context = dict(payload)
        self._broadcast("context", payload)

    def _on_llama_line(self, text: str) -> None:
        """Persist one llama-server line as part of the active run's history.

        Called from the server's reader thread. Lines that arrive while no run
        is active only reach the live status strip, never a run log. A run
        that is being stopped still captures output (the shutdown sequence
        often prints the most useful diagnostics). Once the cap is reached a
        single marker explains the missing tail instead of dropping it
        silently.
        """
        if not text:
            return
        marker: str | None = None
        with self._lock:
            if self._state not in {"running", "stopping"} or not self._run:
                return
            if not self._llama_log_enabled:
                return
            item_id = self._current_item_id
            if self._llama_log_lines >= self._llama_log_cap:
                if self._llama_log_truncated:
                    return
                self._llama_log_truncated = True
                marker = (
                    f"llama-server output truncated after "
                    f"{self._llama_log_cap} lines; later output is not stored."
                )
            else:
                self._llama_log_lines += 1
        if marker is not None:
            self._log(item_id, marker, "system")
            return
        self._log(item_id, text, "llama")

    def _record_llama_issue_counts(self, run_id: int) -> None:
        """Persist llama.cpp error/warning occurrences on the finished run."""
        try:
            rows = self._store.get_stream_logs(run_id, "llama", limit=100_000)
            if not rows:
                return
            findings = analyze_llama_logs(rows)
            errors = sum(
                finding["count"]
                for finding in findings
                if finding["severity"] == "error"
            )
            warnings = sum(
                finding["count"]
                for finding in findings
                if finding["severity"] == "warning"
            )
            self._store.update_run(
                run_id, llama_errors=errors, llama_warnings=warnings
            )
        except Exception:  # the badge must never fail a run
            LOGGER.warning(
                "Could not record llama.cpp issue counts for run %s",
                run_id,
                exc_info=True,
            )

    # Log persistence lives in handoff_runner.runner_logging.RunLogger;
    # these delegators keep the historical RunManager method names working
    # (TaskSupervisor and LlamaServer receive ``self._log``/``self._on_llama_line``).
    def _flush_logs(self) -> None:
        self._log_writer.flush()

    def log(self, item_id: int | None, text: str, stream: str = "stdout") -> None:
        """Public entry point for plugins/services to append a run log line."""
        self._log_writer.log(item_id, text, stream)

    def _log(self, item_id: int | None, text: str, stream: str = "stdout") -> None:
        self._log_writer.write(item_id, text, stream)

    def _log_partial(self, item_id: int | None, text: str, stream: str = "stdout") -> None:
        self._log_writer.write_partial(item_id, text, stream)

    def _update_item(self, item: dict, **fields: Any) -> None:
        self._store.update_run_item(item["id"], **fields)
        with self._lock:
            item.update(fields)
        payload = {
            "item": copy.deepcopy(item),
            "state": self._state,
            "current_item_id": self._current_item_id,
            "completed_items": self._run["completed_items"] if self._run else 0,
            "completed_steps": (
                self._run.get("completed_steps", 0) if self._run else 0
            ),
            "run_status": self._run["status"] if self._run else None,
        }
        self._broadcast("item", payload)

    def _set_completed(self) -> None:
        with self._lock:
            if not self._run:
                return
            items = self._run["items"]
            container_ids = {
                item["parent_id"]
                for item in items
                if item.get("parent_id") is not None
            }
            parents = [item for item in items if item.get("parent_id") is None]
            leaves = [item for item in items if item["id"] not in container_ids]
            terminal = {"success", "failed", "cancelled", "skipped"}
            self._run["completed_items"] = sum(
                1 for item in parents if item["status"] in terminal
            )
            self._run["completed_steps"] = sum(
                1 for item in leaves if item["status"] in terminal
            )

