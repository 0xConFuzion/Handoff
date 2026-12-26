"""Command execution for ``ToolExecutor`` (supervised or fallback runner)."""
from __future__ import annotations

import os
import queue
import shutil
import subprocess
import threading
import time
from pathlib import Path
from typing import Any

from handoff_runner import sandbox
from handoff_runner.agent.tool_helpers import _call_with_supported_kwargs, _cap_text, _join_note_and_output
from handoff_runner.agent.tool_validation import ToolCallError, ToolResult, _int_setting, _tool_name
from handoff_runner.tasks import terminate_tree, windows_creation_flags
from handoff_runner.values import truthy as _truthy_setting


def _terminate_process(proc: subprocess.Popen) -> None:
    terminate_tree(proc, timeout=3)


class CommandMixin:
    """Shell command execution via the process runner or fallback."""
    def _run_command(self, command: str, timeout: int | None = None) -> ToolResult:
        if not command or not command.strip():
            raise ToolCallError("Command must not be empty.")
        if "\x00" in command:
            raise ToolCallError("Command contains a NUL byte.")
        if self._stopped():
            return ToolResult(
                False,
                "Stopped by user",
                metadata={"cancelled": True},
            )
        requested = self.command_timeout if timeout is None else int(timeout)
        if requested <= 0:
            raise ToolCallError("timeout must be a positive number of seconds.")
        if self.deadline is not None:
            remaining = int(max(0, self.deadline - time.monotonic()))
            if remaining <= 0:
                return ToolResult(
                    False,
                    "Timed out",
                    metadata={"timed_out": True, "timeout": 0},
                )
            requested = min(requested, remaining)

        capture: list[str] = []
        started = time.monotonic()
        try:
            outcome = self._call_process_runner(
                command=command,
                timeout=requested,
                capture=capture,
            )
        except Exception as exc:  # noqa: BLE001 - report, never crash the loop
            elapsed = int((time.monotonic() - started) * 1000)
            return ToolResult(
                False,
                f"Could not run command: {exc}",
                duration_ms=elapsed,
                metadata={"error": str(exc), "command": command},
            )
        elapsed = int((time.monotonic() - started) * 1000)

        status = "failed"
        exit_code: int | None = None
        note: str | None = None
        if isinstance(outcome, tuple):
            if len(outcome) >= 1:
                status = str(outcome[0])
            if len(outcome) >= 2:
                exit_code = outcome[1]
            if len(outcome) >= 3:
                note = outcome[2]
        elif isinstance(outcome, dict):
            status = str(outcome.get("status", status))
            exit_code = outcome.get("exit_code")
            note = outcome.get("note")

        output = "\n".join(line for line in capture if line is not None)
        full_bytes = len(output.encode("utf-8"))
        output = _cap_text(output, self.output_limit)
        cancelled = status == "cancelled" or self._stopped()
        if cancelled:
            text = note or "Stopped by user"
            return ToolResult(
                False,
                text,
                exit_code=exit_code,
                duration_ms=elapsed,
                bytes=full_bytes,
                metadata={
                    "cancelled": True,
                    "command": command,
                    "status": "cancelled",
                },
            )

        ok = status == "success"
        if ok:
            text = output or "(no output)"
        else:
            text = _join_note_and_output(note, output, exit_code)
        return ToolResult(
            ok,
            text,
            exit_code=exit_code,
            duration_ms=elapsed,
            bytes=full_bytes,
            metadata={
                "command": command,
                "status": status,
                "timeout": requested,
                "exit_code": exit_code,
                "duration_ms": elapsed,
                "truncated": len(text) < full_bytes,
            },
        )

    def _call_process_runner(
        self,
        *,
        command: str,
        timeout: int,
        capture: list[str],
    ) -> Any:
        kwargs: dict[str, Any] = {
            "item": self.item,
            "command": command,
            "workdir": self.workdir,
            "timeout": timeout,
            "file_path": self.file_path,
            "engine": "local",
            "options": self.options,
            "capture": capture,
            "read_only": self.read_only,
        }
        if self._process_runner is None:
            return self._default_process_runner(**kwargs)
        return _call_with_supported_kwargs(self._process_runner, kwargs)

    def _default_process_runner(
        self,
        *,
        item: dict[str, Any],
        command: str,
        workdir: Path,
        timeout: int,
        file_path: Path,
        engine: str,
        options: dict[str, Any],
        capture: list[str] | None,
        read_only: bool,
    ) -> tuple[str, int | None, str | None]:
        env = {
            **os.environ,
            "HANDOFF_FILE": str(file_path),
            "HANDOFF_FILENAME": str(item.get("filename", "")),
            "HANDOFF_DIR": str(file_path.parent),
            "HANDOFF_RUN_ID": str(options.get("run_id", "")),
            "HANDOFF_ITEM_ID": str(item.get("id", "")),
            "PYTHONUNBUFFERED": "1",
        }
        shell = "/bin/bash" if Path("/bin/bash").exists() else (
            shutil.which("sh") or "/bin/sh"
        )
        wrapped: list[str] | None = None
        limits = sandbox.limits_from_options(options)
        if self.sandbox_enabled:
            protected: list[Path] = [file_path.parent]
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
                    unshare_pid=_truthy_setting(options.get("sandbox_unshare_pid")),
                    tmpfs_size_mb=_int_setting(options.get("sandbox_tmpfs_size_mb")),
                )
            except Exception:  # noqa: BLE001 - normalized to a refusal below
                wrapped = None
            if wrapped is None:
                # Same rule as the queue runner: a requested sandbox that
                # cannot be built is a refusal, never a silent unconfined run.
                self._log(
                    "Sandbox was requested but could not be built; refusing to "
                    "run the command unconfined.",
                    "error",
                )
                return "failed", None, "Sandbox unavailable; command refused"
            try:
                wrapped = sandbox.limit_argv(wrapped, options)
            except sandbox.SandboxUnavailable as exc:
                self._log(str(exc), "error")
                return "failed", None, str(exc)
        if wrapped is not None:
            launch: Any = wrapped
            launch_options: dict[str, Any] = {"shell": False}
        else:
            launch = command
            launch_options = {"shell": True, "executable": shell}
            if limits:
                try:
                    launch = sandbox.limit_argv([shell, "-c", command], options)
                except sandbox.SandboxUnavailable as exc:
                    self._log(str(exc), "error")
                    return "failed", None, str(exc)
                launch_options = {"shell": False}

        try:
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
            return "failed", None, f"Could not launch command: {exc}"

        lines: queue.Queue[str | None] = queue.Queue()

        def pump() -> None:
            stream = proc.stdout
            if stream is not None:
                try:
                    for line in stream:
                        lines.put(line.rstrip("\r\n"))
                finally:
                    try:
                        stream.close()
                    except Exception:  # noqa: BLE001
                        pass
            lines.put(None)

        reader = threading.Thread(target=pump, daemon=True)
        reader.start()
        deadline = time.monotonic() + timeout
        timed_out = False
        stopped = False
        while True:
            if self._stopped():
                stopped = True
                _terminate_process(proc)
                break
            if time.monotonic() > deadline:
                timed_out = True
                _terminate_process(proc)
                break
            try:
                line = lines.get(timeout=0.1)
            except queue.Empty:
                if proc.poll() is not None and not reader.is_alive():
                    break
                continue
            if line is None:
                break
            if capture is not None:
                capture.append(line)
        while True:
            try:
                line = lines.get_nowait()
            except queue.Empty:
                break
            if line is not None and capture is not None:
                capture.append(line)
        try:
            reader.join(timeout=1)
        except RuntimeError:
            pass
        try:
            exit_code = proc.wait(timeout=3)
        except Exception:  # noqa: BLE001
            _terminate_process(proc)
            exit_code = proc.poll()
        if stopped:
            return "cancelled", exit_code, "Stopped by user"
        if timed_out:
            return "failed", exit_code, f"Timed out after {timeout}s"
        if exit_code == 0:
            return "success", 0, None
        return "failed", exit_code, f"Exited with code {exit_code}"
