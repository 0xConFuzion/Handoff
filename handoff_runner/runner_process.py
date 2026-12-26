"""Process supervision half of ``RunManager`` execution.

Extracted from ``runner_execution``: launch preparation, process execution,
descendant reaping, and output pumps. Methods run on the manager instance
via ``ProcessMixin`` inheritance.
"""
from __future__ import annotations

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

from handoff_runner import config, sandbox
from handoff_runner.backup import create_backup
from handoff_runner.envpolicy import allowlisted_environ
from handoff_runner.plugin_api import ProviderResult
from handoff_runner.runner_helpers import (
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

# How long to keep looking for a just-spawned background child after the main
# process exits, so ``cmd &`` is not mistaken for a clean finish.
DESCENDANT_SETTLE = 0.4
MAX_LINE_QUEUE = 2000


class ProcessMixin:
    """Launch preparation and subprocess lifecycle for ``RunManager``."""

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
        except Exception as exc:  # noqa: BLE001 - surface stream errors in the log instead of dying silently
            out.put(f"[stream error: {exc}]")
        finally:
            try:
                stream.close()
            except Exception:  # noqa: BLE001 - best-effort close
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
        except Exception as exc:  # noqa: BLE001 - surface stream errors in the log instead of dying silently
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
            except Exception:  # noqa: BLE001 - best-effort: process may already be gone
                pass
        try:
            proc.wait(timeout=5)
            return
        except Exception:  # noqa: BLE001 - wait timed out or process gone; escalate to kill
            pass
        pgid = process_group_id(proc.pid) if proc.pid else None
        if pgid is None or not kill_process_group(pgid, kill=True):
            try:
                proc.kill()
            except Exception:  # noqa: BLE001 - best-effort: process may already be gone
                pass
