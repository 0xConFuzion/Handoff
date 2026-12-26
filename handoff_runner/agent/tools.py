"""Tool schemas and the sandboxed tool executor.

Every side effect a local model can request goes through :class:`ToolExecutor`.
Paths are confined with :mod:`handoff_runner.sandbox`; writes are atomic;
commands are handed to the runner's process supervisor when one is supplied.
"""
from __future__ import annotations

import json
import threading
import time
from pathlib import Path
from typing import Any, Callable

from handoff_runner import sandbox
from handoff_runner.agent.chat import ToolCall
from handoff_runner.agent.tool_helpers import _call_with_supported_kwargs as _call_with_supported_kwargs
from handoff_runner.agent.tool_helpers import _cap_text as _cap_text
from handoff_runner.agent.tool_helpers import _coerce_line as _coerce_line
from handoff_runner.agent.tool_helpers import _first_line as _first_line
from handoff_runner.agent.tool_helpers import _format_duration as _format_duration
from handoff_runner.agent.tool_helpers import _glob_matches as _glob_matches
from handoff_runner.agent.tool_helpers import _join_note_and_output as _join_note_and_output
from handoff_runner.agent.tool_helpers import _relative_label as _relative_label
from handoff_runner.agent.tool_helpers import _short as _short
from handoff_runner.agent.tool_helpers import _unified_diff as _unified_diff
from handoff_runner.agent.tool_specs import _STRING_LIMITS as _STRING_LIMITS
from handoff_runner.agent.tool_specs import _TOOL_DESCRIPTIONS as _TOOL_DESCRIPTIONS
from handoff_runner.agent.tool_specs import MAX_COMMAND_LENGTH as MAX_COMMAND_LENGTH
from handoff_runner.agent.tool_specs import MAX_GLOB_LENGTH as MAX_GLOB_LENGTH
from handoff_runner.agent.tool_specs import MAX_LIST_ENTRIES as MAX_LIST_ENTRIES
from handoff_runner.agent.tool_specs import MAX_PATH_LENGTH as MAX_PATH_LENGTH
from handoff_runner.agent.tool_specs import MAX_QUERY_LENGTH as MAX_QUERY_LENGTH
from handoff_runner.agent.tool_specs import MAX_READ_BYTES as MAX_READ_BYTES
from handoff_runner.agent.tool_specs import MAX_SEARCH_FILE_BYTES as MAX_SEARCH_FILE_BYTES
from handoff_runner.agent.tool_specs import MAX_SEARCH_FILES as MAX_SEARCH_FILES
from handoff_runner.agent.tool_specs import MAX_SEARCH_MATCHES as MAX_SEARCH_MATCHES
from handoff_runner.agent.tool_specs import MAX_TEXT_ARGUMENT as MAX_TEXT_ARGUMENT
from handoff_runner.agent.tool_specs import MAX_WRITE_BYTES as MAX_WRITE_BYTES
from handoff_runner.agent.tool_specs import MUTATING_TOOLS as MUTATING_TOOLS
from handoff_runner.agent.tool_specs import READ_ONLY_DENIED
from handoff_runner.agent.tool_specs import SKIP_DIRS as SKIP_DIRS
from handoff_runner.agent.tool_specs import TOOL_SCHEMAS as TOOL_SCHEMAS
from handoff_runner.agent.tool_specs import TOOL_SPECS as TOOL_SPECS
from handoff_runner.agent.tool_validation import ParsedToolCall as ParsedToolCall
from handoff_runner.agent.tool_validation import ToolCallError as ToolCallError
from handoff_runner.agent.tool_validation import ToolResult as ToolResult
from handoff_runner.agent.tool_validation import ToolValidationError as ToolValidationError
from handoff_runner.agent.tool_validation import _check_string as _check_string
from handoff_runner.agent.tool_validation import _coerce_boolean as _coerce_boolean
from handoff_runner.agent.tool_validation import _coerce_integer as _coerce_integer
from handoff_runner.agent.tool_validation import _coerce_number as _coerce_number
from handoff_runner.agent.tool_validation import _int_setting as _int_setting
from handoff_runner.agent.tool_validation import _sandbox_setting_enabled as _sandbox_setting_enabled
from handoff_runner.agent.tool_validation import _tool_name as _tool_name
from handoff_runner.agent.tool_validation import available_tool_names as available_tool_names
from handoff_runner.agent.tool_validation import normalize_tool_name as normalize_tool_name
from handoff_runner.agent.tool_validation import shlex_split as shlex_split
from handoff_runner.agent.tool_validation import validate_arguments as validate_arguments
from handoff_runner.agent.tool_validation import validate_tool_call as validate_tool_call
from handoff_runner.agent.tools_command import CommandMixin
from handoff_runner.agent.tools_command import _terminate_process as _terminate_process
from handoff_runner.agent.tools_files import FileOpsMixin
from handoff_runner.agent.tools_mcp import McpMixin
from handoff_runner.agent.tools_tasks import TaskOpsMixin
from handoff_runner.visibility import detail_level


class ToolExecutor(McpMixin, FileOpsMixin, TaskOpsMixin, CommandMixin):
    """The only path from model output to side effects.

    ``process_runner`` is normally ``RunManager._execute_process``.  It is
    optional so the executor can be unit-tested (and used by tooling) without
    a live runner; the built-in fallback runs ``bash -c`` under the same
    sandbox helper with a process-group kill and a hard timeout.
    """

    _RESULT_VERBS = {
        "read_file": "read",
        "list_dir": "listed",
        "search_files": "searched",
        "write_file": "wrote",
        "edit_file": "edited",
    }

    def __init__(
        self,
        workdir: str | Path,
        handoff_dir: str | Path | None = None,
        *,
        read_only: bool = False,
        options: dict[str, Any] | None = None,
        process_runner: Callable[..., Any] | None = None,
        stop_event: Any | None = None,
        log: Callable[[str, str], None] | None = None,
        deadline: float | None = None,
        item: dict[str, Any] | None = None,
        file_path: str | Path | None = None,
        output_limit: int | None = None,
        command_timeout: int | None = None,
        sandbox_enabled: bool | None = None,
        on_tool_event: Callable[[dict[str, Any]], None] | None = None,
        task_supervisor: Any | None = None,
        tool_sources: list[tuple[Any, dict[str, Any]]] | None = None,
    ) -> None:
        self.workdir = Path(workdir).expanduser()
        self.handoff_dir = Path(handoff_dir).expanduser() if handoff_dir else None
        self.read_only = bool(read_only)
        self.options = dict(options or {})
        self.detail = detail_level(self.options)
        self._process_runner = process_runner
        self.stop_event = stop_event
        self._log = log or (lambda _text, _stream="stdout": None)
        self.on_tool_event = on_tool_event
        self.task_supervisor = task_supervisor
        self.deadline = deadline
        self.item = dict(item or {"id": 0, "filename": ""})
        self.file_path = (
            Path(file_path).expanduser()
            if file_path is not None
            else (self.handoff_dir or self.workdir) / "handoff.md"
        )
        self.output_limit = int(
            output_limit
            if output_limit is not None
            else self.options.get("tool_output_limit", 20_000)
        )
        self.command_timeout = int(
            command_timeout
            if command_timeout is not None
            else self.options.get("tool_command_timeout", 600)
        )
        if sandbox_enabled is None:
            sandbox_enabled = _sandbox_setting_enabled(self.options.get("sandbox_runs", True))
        self.sandbox_enabled = bool(sandbox_enabled)
        # MCP tool sources are (source, config) pairs contributed by plugins.
        # Their tool lists are fetched lazily, exactly once per executor.
        self.tool_sources = list(tool_sources or [])
        self._mcp_index: dict[str, dict[str, Any]] | None = None
        self._mcp_lock = threading.Lock()

    # -- public surface ---------------------------------------------------
    def tools(self) -> list[dict[str, Any]]:
        return self.specs()

    def is_mutating(self, name: str) -> bool:
        try:
            canonical = normalize_tool_name(name)
        except ToolValidationError:
            return False
        return canonical in MUTATING_TOOLS

    def validate(self, call: ToolCall | ParsedToolCall | dict[str, Any]) -> ParsedToolCall:
        if isinstance(call, ParsedToolCall):
            parsed = call
        else:
            if isinstance(call, dict):
                call = ToolCall.from_message(call)
            if not isinstance(call, ToolCall):
                raise ToolValidationError("Invalid tool call object.")
            entry = self._mcp_tools().get(call.name)
            if entry is not None:
                parsed = ParsedToolCall(
                    id=call.id,
                    name=call.name,
                    arguments=self._validate_mcp_arguments(
                        call.name, entry, call.arguments
                    ),
                    raw_arguments=call.arguments,
                    mutating_hint=not entry["read_only"],
                )
            else:
                parsed = validate_tool_call(call)
        if self.read_only and parsed.name in READ_ONLY_DENIED:
            raise ToolValidationError(
                f"{parsed.name} is not available in read-only mode."
            )
        entry = self._mcp_tools().get(parsed.name)
        if self.read_only and entry is not None and not entry["read_only"]:
            raise ToolValidationError(
                f"{parsed.name} is not available in read-only mode."
            )
        return parsed

    def execute(
        self,
        call: ToolCall | ParsedToolCall | dict[str, Any] | str,
        arguments: dict[str, Any] | None = None,
    ) -> ToolResult:
        if isinstance(call, str):
            call = ToolCall(
                id="call_0",
                name=call,
                arguments=json.dumps(arguments or {}, ensure_ascii=False),
            )
        elif isinstance(call, dict):
            call = ToolCall.from_message(call)
        if not isinstance(call, ParsedToolCall):
            try:
                parsed = self.validate(call)
            except ToolCallError as exc:
                return ToolResult(False, str(exc), metadata={"error": str(exc)})
        else:
            parsed = call
            if self.read_only and parsed.name in READ_ONLY_DENIED:
                text = f"{parsed.name} is not available in read-only mode."
                self._emit(
                    "tool_result",
                    f"← denied · {parsed.name} · read-only pass",
                    stream="tool",
                    name=parsed.name,
                )
                return ToolResult(False, text, metadata={"error": text})
            mcp_entry = self._mcp_tools().get(parsed.name)
            if self.read_only and mcp_entry is not None and not mcp_entry["read_only"]:
                text = f"{parsed.name} is not available in read-only mode."
                self._emit(
                    "tool_result",
                    f"← denied · {parsed.name} · read-only pass",
                    stream="tool",
                    name=parsed.name,
                )
                return ToolResult(False, text, metadata={"error": text})

        if self._stopped():
            self._emit(
                "tool_result",
                f"← cancelled · {parsed.name}",
                stream="tool",
                name=parsed.name,
            )
            return ToolResult(
                False,
                "Stopped by user",
                metadata={"cancelled": True},
            )

        handler = {
            "read_file": self._read_file,
            "list_dir": self._list_dir,
            "search_files": self._search_files,
            "write_file": self._write_file,
            "edit_file": self._edit_file,
            "run_command": self._run_command,
            "spawn_task": self._spawn_task,
            "task_status": self._task_status,
            "task_output": self._task_output,
            "wait_task": self._wait_task,
            "cancel_task": self._cancel_task,
        }.get(parsed.name)
        mcp_entry = self._mcp_tools().get(parsed.name)
        if handler is None and mcp_entry is None:  # pragma: no cover - validate() prevents this
            return ToolResult(False, f"Unknown tool: {parsed.name}")
        show = self.detail != "quiet" or parsed.mutating
        if show:
            self._emit(
                "tool_start",
                f"→ {parsed.name} · {self._call_summary(parsed)}",
                name=parsed.name,
            )
        started = time.monotonic()
        try:
            if mcp_entry is not None:
                result = self._call_mcp(mcp_entry, parsed)
            else:
                result = handler(**parsed.arguments)
        except ToolCallError as exc:
            result = ToolResult(False, str(exc), metadata={"error": str(exc)})
        except sandbox.AccessError as exc:
            result = ToolResult(False, str(exc), metadata={"error": str(exc)})
        except OSError as exc:
            result = ToolResult(
                False,
                f"{parsed.name} failed: {exc}",
                metadata={"error": str(exc)},
            )
        except Exception as exc:  # noqa: BLE001 - a tool must never kill the loop
            result = ToolResult(
                False,
                f"{parsed.name} failed: {exc}",
                metadata={"error": str(exc)},
            )
        elapsed_ms = int((time.monotonic() - started) * 1000)
        if show:
            self._emit(
                "tool_result",
                f"← {self._result_summary(parsed, result, elapsed_ms)}",
                stream="tool" if result.ok else "error",
                name=parsed.name,
            )
        return result

    # Convenience aliases for callers that think in tool names.
    def run_tool(
        self, name: str, arguments: dict[str, Any] | None = None
    ) -> ToolResult:
        return self.execute(name, arguments)

    def call_tool(
        self, name: str, arguments: dict[str, Any] | None = None
    ) -> ToolResult:
        return self.execute(name, arguments)

    def _stopped(self) -> bool:
        return bool(self.stop_event is not None and self.stop_event.is_set())

