"""Background-task tools for ``ToolExecutor`` (spawn/status/output/wait)."""
from __future__ import annotations

import time
from typing import Any

from handoff_runner.agent.tool_helpers import _cap_text
from handoff_runner.agent.tool_specs import MAX_COMMAND_LENGTH
from handoff_runner.agent.tool_validation import ToolCallError, ToolResult


class TaskOpsMixin:
    """Background-task tools delegating to the runner task supervisor."""
    def _require_supervisor(self) -> Any:
        if self.task_supervisor is None:
            raise ToolCallError(
                "Background tasks are not available for this engine."
            )
        return self.task_supervisor

    def _spawn_task(
        self,
        command: str,
        title: str = "",
        detached: bool = False,
    ) -> ToolResult:
        if not command or not command.strip():
            raise ToolCallError("Command must not be empty.")
        if len(command) > MAX_COMMAND_LENGTH:
            raise ToolCallError("Command is too long.")
        supervisor = self._require_supervisor()
        options = dict(self.options)
        options["sandbox_runs"] = self.sandbox_enabled
        try:
            task = supervisor.spawn_background_task(
                self.item,
                command,
                title=str(title or ""),
                detached=bool(detached),
                options=options,
                workdir=self.workdir,
                file_path=self.file_path,
                engine=str(self.options.get("engine") or "local"),
                read_only=self.read_only,
            )
        except ToolCallError:
            raise
        except Exception as exc:  # noqa: BLE001 - surface a tool error, not a crash
            raise ToolCallError(str(exc) or exc.__class__.__name__) from exc
        label = str(task.get("title") or task.get("id"))
        text = (
            f"Started {task['id']} · {label}\n"
            "Use task_status, task_output, wait_task, or cancel_task with this id."
        )
        return ToolResult(
            True,
            text,
            metadata={"task_id": task["id"], "status": task.get("status")},
        )

    def _task_status(self, task_id: str) -> ToolResult:
        supervisor = self._require_supervisor()
        task = supervisor.get_background_task(str(task_id))
        text = (
            f"{task['id']} · {task['status']} · {task.get('title') or ''}"
            f"{' · detached' if task.get('detached') else ''}"
        )
        if task.get("exit_code") is not None:
            text += f"\nexit code: {task['exit_code']}"
        if task.get("note"):
            text += f"\n{task['note']}"
        return ToolResult(
            task.get("status") != "failed",
            text,
            metadata={"task_id": task["id"], "status": task.get("status")},
        )

    def _task_output(
        self, task_id: str, offset: int = 0, limit: int = 20_000
    ) -> ToolResult:
        supervisor = self._require_supervisor()
        result = supervisor.background_task_output(
            str(task_id),
            offset=max(0, int(offset or 0)),
            limit=max(1, min(int(limit or 20_000), self.output_limit)),
        )
        text = _cap_text(result.get("text") or "", self.output_limit)
        if not text:
            text = "(no output yet)"
        if result.get("truncated"):
            text += f"\n… {result.get('size', 0)} bytes total"
        return ToolResult(
            True,
            text,
            metadata={
                "task_id": task_id,
                "offset": result.get("offset", 0),
                "next_offset": result.get("next_offset", 0),
                "truncated": result.get("truncated", False),
            },
        )

    def _wait_task(self, task_id: str, timeout: int | None = None) -> ToolResult:
        supervisor = self._require_supervisor()
        requested = 60 if timeout is None else int(timeout)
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
        task = supervisor.wait_background_task(str(task_id), timeout=requested)
        status = str(task.get("status") or "")
        text = (
            f"{task['id']} · {status}"
            + (f" · exit {task['exit_code']}" if task.get("exit_code") is not None else "")
        )
        return ToolResult(
            status == "success",
            text,
            metadata={"task_id": task.get("id"), "status": status},
        )

    def _cancel_task(self, task_id: str) -> ToolResult:
        supervisor = self._require_supervisor()
        task = supervisor.stop_background_task(str(task_id))
        return ToolResult(
            True,
            f"{task.get('id')} · {task.get('status')}",
            metadata={"task_id": task.get("id"), "status": task.get("status")},
        )

