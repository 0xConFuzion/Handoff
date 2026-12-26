"""MCP tool-source integration for ``ToolExecutor`` (mixin)."""
from __future__ import annotations

import json
import re
from typing import Any

from handoff_runner.agent.mcp import classify_mcp_error
from handoff_runner.agent.tool_specs import MAX_TEXT_ARGUMENT, TOOL_SPECS
from handoff_runner.agent.tool_validation import ParsedToolCall, ToolResult, ToolValidationError
from handoff_runner.values import truthy as _truthy_setting


class McpMixin:
    """MCP tool-source discovery, trust checks, and invocation."""
    def specs(self) -> list[dict[str, Any]]:
        """Return the OpenAI ``tools`` payload."""
        specs = list(TOOL_SPECS)
        for name, entry in self._mcp_tools().items():
            if self.read_only and not entry["read_only"]:
                continue  # planning passes only see side-effect-free tools
            schema = self._mcp_schema(entry.get("schema"))
            specs.append(
                {
                    "type": "function",
                    "function": {
                        "name": name,
                        "description": entry.get("description")
                        or f"MCP tool {entry['raw']} from {entry['source_id']}.",
                        "parameters": schema,
                    },
                }
            )
        return specs

    # Small aliases keep the executor convenient for callers/tests.
    def tool_specs(self) -> list[dict[str, Any]]:
        return self.specs()

    # -- MCP tool sources -------------------------------------------------
    def _mcp_tools(self) -> dict[str, dict[str, Any]]:
        """Build (once) the exposed-name → tool entry map from the sources."""
        with self._mcp_lock:
            if self._mcp_index is not None:
                return self._mcp_index
            index: dict[str, dict[str, Any]] = {}
            for source, options in self.tool_sources:
                source_id = str(getattr(source, "id", "mcp"))
                try:
                    tools = source.list_tools(options) or []
                except Exception as exc:  # noqa: BLE001 - one bad server must not break the run
                    _code, hint = classify_mcp_error(exc)
                    message = f"MCP server “{source_id}” is unavailable: {exc}"
                    if hint:
                        message += f" Hint: {hint}"
                    self._log(message, "error")
                    continue
                for tool in tools:
                    if not isinstance(tool, dict):
                        continue
                    raw = str(tool.get("name") or "").strip()
                    if not raw:
                        continue
                    exposed = self._mcp_name(source_id, raw, index)
                    annotations = tool.get("annotations")
                    annotated_read_only = bool(
                        isinstance(annotations, dict)
                        and annotations.get("readOnlyHint")
                    )
                    # The hint is the server's own claim: only honour it when
                    # the operator trusted the server or named the tool. Users
                    # see the namespaced name in the approval banner, so accept
                    # either that or the server's raw name.
                    read_only = annotated_read_only and self._trusts_read_only(
                        options, raw, exposed
                    )
                    index[exposed] = {
                        "source": source,
                        "source_id": source_id,
                        "options": options,
                        "raw": raw,
                        "schema": tool.get("inputSchema"),
                        "description": str(tool.get("description") or ""),
                        "read_only": read_only,
                    }
            if index:
                by_source: dict[str, int] = {}
                for entry in index.values():
                    key = str(entry.get("source_id") or "?")
                    by_source[key] = by_source.get(key, 0) + 1
                summary = ", ".join(
                    f"{source_id} ({count})" for source_id, count in sorted(by_source.items())
                )
                self._log(f"MCP tools listed: {summary}", "system")
            else:
                self._log("MCP tools listed: none", "system")
            self._mcp_index = index
            return index

    @staticmethod
    def _trusts_read_only(
        options: dict[str, Any], tool_name: str, exposed_name: str = ""
    ) -> bool:
        """Whether the operator trusts this server's or tool's readOnlyHint.

        ``trusted_readonly_tools`` accepts the server's raw tool name, the
        namespaced name shown in the approval banner (for example
        ``mcp__fake-mcp__echo``), or ``*`` for every tool in the server.
        """
        config = options or {}
        if _truthy_setting(config.get("trust_readonly_hints")):
            return True
        trusted = {
            part.strip()
            for part in str(config.get("trusted_readonly_tools") or "").split(",")
            if part.strip()
        }
        return (
            "*" in trusted
            or tool_name in trusted
            or bool(exposed_name and exposed_name in trusted)
        )

    @staticmethod
    def _mcp_name(source_id: str, tool: str, index: dict[str, Any]) -> str:
        safe_source = re.sub(r"[^A-Za-z0-9_-]", "_", source_id)[:16]
        safe_tool = re.sub(r"[^A-Za-z0-9_-]", "_", tool)[:40]
        base = f"mcp__{safe_source}__{safe_tool}"[:60]
        name = base
        suffix = 2
        while name in index:
            name = f"{base[:56]}_{suffix}"
            suffix += 1
        return name

    @staticmethod
    def _mcp_schema(schema: Any) -> dict[str, Any]:
        if not isinstance(schema, dict):
            return {"type": "object", "properties": {}}
        # Pass the server's JSON Schema through unchanged: dropping keywords
        # (``$ref``/``$defs``, pattern, minimum, maxLength, format, const, …)
        # silently degrades what the model is told the tool accepts.
        cleaned = dict(schema)
        cleaned.setdefault("type", "object")
        if cleaned.get("type") == "object":
            cleaned.setdefault("properties", {})
        return cleaned

    def _validate_mcp_arguments(
        self, name: str, entry: dict[str, Any], arguments: Any
    ) -> dict[str, Any]:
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
                        f"Arguments for {name} are not valid JSON: {exc.msg}."
                    ) from exc
        if not isinstance(arguments, dict):
            raise ToolValidationError(f"Arguments for {name} must be an object.")
        schema = self._mcp_schema(entry.get("schema"))
        for key in schema.get("required") or []:
            if key not in arguments:
                raise ToolValidationError(
                    f"Missing required argument {key!r} for {name}."
                )
        try:
            size = len(json.dumps(arguments, ensure_ascii=False))
        except (TypeError, ValueError) as exc:
            raise ToolValidationError(f"Arguments for {name} are not serializable: {exc}") from exc
        if size > MAX_TEXT_ARGUMENT:
            raise ToolValidationError(
                f"Arguments for {name} are too large ({size} characters; "
                f"limit {MAX_TEXT_ARGUMENT})."
            )
        return arguments

    def _call_mcp(self, entry: dict[str, Any], parsed: ParsedToolCall) -> ToolResult:
        text = entry["source"].call_tool(
            entry["raw"], parsed.arguments, entry["options"]
        )
        text = "" if text is None else str(text)
        if self.output_limit > 0 and len(text) > self.output_limit:
            text = text[: self.output_limit] + (
                f"\n… [truncated at {self.output_limit} characters]"
            )
        return ToolResult(
            True,
            text,
            bytes=len(text.encode("utf-8", "replace")),
            metadata={"mcp": entry["source_id"], "tool": entry["raw"]},
        )
