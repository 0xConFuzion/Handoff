"""Tool-call types and argument validation.

Extracted from ``handoff_runner.agent.tools``; re-exported there.
"""
from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

from handoff_runner.agent.chat import ToolCall
from handoff_runner.agent.tool_specs import (
    _STRING_LIMITS,
    ALIASES,
    MAX_TEXT_ARGUMENT,
    MUTATING_TOOLS,
    TOOL_SCHEMAS,
    TOOL_SPECS,
)


class ToolCallError(ValueError):
    """A tool call is invalid and must not be executed."""


class ToolValidationError(ToolCallError):
    """The tool name or its arguments failed schema validation."""


@dataclass
class ParsedToolCall:
    """A validated, canonical tool call ready for execution."""

    id: str
    name: str
    arguments: dict[str, Any]
    raw_arguments: str = ""
    #: ``None`` defers to :data:`MUTATING_TOOLS`; an MCP tool sets this from
    #: the server's ``readOnlyHint`` annotation instead.
    mutating_hint: bool | None = None

    @property
    def mutating(self) -> bool:
        if self.mutating_hint is not None:
            return self.mutating_hint
        return self.name in MUTATING_TOOLS

    def to_message(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "type": "function",
            "function": {
                "name": self.name,
                "arguments": self.raw_arguments
                or json.dumps(self.arguments, ensure_ascii=False),
            },
        }


@dataclass
class ToolResult:
    """The result of one tool execution."""

    ok: bool
    text: str
    exit_code: int | None = None
    duration_ms: int | None = None
    bytes: int | None = None
    metadata: dict[str, Any] = field(default_factory=dict)

    @property
    def cancelled(self) -> bool:
        return bool(self.metadata.get("cancelled"))

    @property
    def status(self) -> str:
        if self.cancelled:
            return "cancelled"
        return "success" if self.ok else "failed"


def available_tool_names() -> list[str]:
    return [spec["function"]["name"] for spec in TOOL_SPECS]


def normalize_tool_name(name: str) -> str:
    """Map text-format aliases (``Bash``, ``cat``, …) to canonical names."""
    key = str(name or "").strip().lower()
    canonical = ALIASES.get(key)
    if canonical is None:
        available = ", ".join(available_tool_names())
        raise ToolValidationError(
            f"Unknown tool {name!r}. Available tools: {available}."
        )
    return canonical


def _coerce_integer(value: Any, label: str) -> int:
    if isinstance(value, bool):
        raise ToolValidationError(f"{label} must be an integer.")
    if isinstance(value, int):
        return value
    if isinstance(value, float) and value.is_integer():
        return int(value)
    if isinstance(value, str) and re.fullmatch(r"-?\d+", value.strip()):
        return int(value.strip())
    raise ToolValidationError(f"{label} must be an integer.")


def _coerce_number(value: Any, label: str) -> float:
    if isinstance(value, bool):
        raise ToolValidationError(f"{label} must be a number.")
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, str):
        try:
            return float(value.strip())
        except ValueError:
            pass
    raise ToolValidationError(f"{label} must be a number.")


def _coerce_boolean(value: Any, label: str) -> bool:
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        lowered = value.strip().lower()
        if lowered in {"true", "1", "yes", "on"}:
            return True
        if lowered in {"false", "0", "no", "off"}:
            return False
    raise ToolValidationError(f"{label} must be a boolean.")


def _sandbox_setting_enabled(value: Any) -> bool:
    """Confinement switch with fail-closed parsing (see runner._sandbox_enabled)."""
    if isinstance(value, bool):
        return value
    if value is None:
        return True
    text = str(value).strip().lower()
    if text in {"0", "false", "no", "off", "none", ""}:
        return False
    return True


def _int_setting(value: Any, default: int = 0) -> int:
    """Lenient non-negative integer for run options; bad values use *default*."""
    try:
        return max(0, int(float(str(value).strip() or str(default))))
    except (TypeError, ValueError, OverflowError):
        return default


def _check_string(value: Any, label: str, limit: int) -> str:
    if not isinstance(value, str):
        raise ToolValidationError(f"{label} must be a string.")
    if "\x00" in value:
        raise ToolValidationError(f"{label} contains a NUL byte.")
    if len(value) > limit:
        raise ToolValidationError(
            f"{label} is too large ({len(value)} characters; limit {limit})."
        )
    return value


def validate_arguments(name: str, arguments: Any) -> dict[str, Any]:
    """Validate *arguments* against the canonical tool schema.

    JSON object arguments are accepted directly; a JSON string is parsed (an
    empty string means ``{}``).  XML values arrive as strings and are coerced
    only for integer/number/boolean schema fields.
    """
    canonical = normalize_tool_name(name)
    schema = TOOL_SCHEMAS[canonical]

    if arguments is None:
        arguments = {}
    if isinstance(arguments, str):
        text = arguments.strip()
        if not text:
            arguments = {}
        else:
            try:
                arguments = json.loads(text)
            except json.JSONDecodeError as exc:
                raise ToolValidationError(
                    f"Arguments for {canonical} are not valid JSON: {exc.msg}."
                ) from exc
    if not isinstance(arguments, dict):
        raise ToolValidationError(f"Arguments for {canonical} must be an object.")

    properties = schema.get("properties") or {}
    required = schema.get("required") or []
    for key in required:
        if key not in arguments:
            raise ToolValidationError(
                f"Missing required argument {key!r} for {canonical}."
            )
    unknown = sorted(set(arguments) - set(properties))
    if unknown:
        raise ToolValidationError(
            f"Unknown argument(s) for {canonical}: {', '.join(unknown)}."
        )

    cleaned: dict[str, Any] = {}
    for key, raw_value in arguments.items():
        spec = properties[key]
        kind = spec.get("type", "string")
        label = f"Argument {key!r} for {canonical}"
        if kind == "string":
            cleaned[key] = _check_string(
                raw_value, label, _STRING_LIMITS.get(key, MAX_TEXT_ARGUMENT)
            )
        elif kind == "integer":
            cleaned[key] = _coerce_integer(raw_value, label)
        elif kind == "number":
            cleaned[key] = _coerce_number(raw_value, label)
        elif kind == "boolean":
            cleaned[key] = _coerce_boolean(raw_value, label)
        else:  # pragma: no cover - schemas are fixed above
            raise ToolValidationError(f"Unsupported schema type {kind!r}.")
    return cleaned


def validate_tool_call(call: ToolCall) -> ParsedToolCall:
    canonical = normalize_tool_name(call.name)
    arguments = validate_arguments(canonical, call.arguments)
    return ParsedToolCall(
        id=call.id,
        name=canonical,
        arguments=arguments,
        raw_arguments=call.arguments,
    )


def _tool_name(command: str) -> str:
    try:
        tokens = shlex_split(command)
    except ValueError:
        return ""
    for token in tokens:
        if re.match(r"^[A-Za-z_][A-Za-z0-9_]*=", token):
            continue
        return Path(token).name
    return ""


def shlex_split(command: str) -> list[str]:
    import shlex

    return shlex.split(command)
