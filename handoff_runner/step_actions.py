"""Built-in executable step actions encoded in markdown task titles.

A step action is a normal parsed task whose visible title starts with a
``[action:<type>]`` marker. The marker keeps the markdown source of truth
human-editable while letting the parser distinguish an executable action from
an agent prompt task. Parameters live in the task body as a JSON object (or
are omitted for parameterless actions such as ``backup``).

Supported actions:
  * ``backup``  — create a backup checkpoint at this point in the handoff.
  * ``agent``   — switch engine and/or model for subsequent steps.
  * ``command`` — run a shell command in the working directory.
"""
from __future__ import annotations

import json
import re
from typing import Any

ACTION_MARKER_RE = re.compile(r"^\s*\[action:([a-z][a-z0-9_-]{0,31})\]\s*(.*)$", re.IGNORECASE)
ACTION_TYPES = ("backup", "agent", "command")
DEFAULT_TITLES = {
    "backup": "Backup checkpoint",
    "agent": "Change agent",
    "command": "Custom action",
}
ALIASES = {
    "backup": "backup",
    "checkpoint": "backup",
    "agent": "agent",
    "change-agent": "agent",
    "change_agent": "agent",
    "engine": "agent",
    "command": "command",
    "cmd": "command",
    "shell": "command",
}
FIELDS = {
    "backup": set(),
    "agent": {"engine", "model"},
    "command": {"command", "timeout"},
}
MAX_ENGINE_LENGTH = 64
MAX_MODEL_LENGTH = 200
MAX_TITLE_LENGTH = 200
MAX_COMMAND_LENGTH = 10_000
MAX_TIMEOUT_SECONDS = 86_400
ENGINE_RE = re.compile(r"^[a-z0-9][a-z0-9_.-]*$")


class StepActionError(ValueError):
    """A malformed or unsupported step action in handoff markdown."""


def _normalise_type(raw: Any) -> str:
    value = str(raw or "").strip().lower()
    action_type = ALIASES.get(value, value)
    if action_type not in ACTION_TYPES:
        supported = ", ".join(ACTION_TYPES)
        raise StepActionError(
            f"Unknown step action “{value or 'missing'}”. Supported actions: {supported}."
        )
    return action_type


def validate_action(action_type: str, payload: dict[str, Any]) -> dict[str, Any]:
    """Validate and canonicalise one action configuration.

    Extra keys are rejected so a typo cannot silently change what runs.
    """
    if not isinstance(payload, dict):
        raise StepActionError("Action parameters must be a JSON object.")
    canonical_type = _normalise_type(action_type)
    unknown = sorted(set(payload) - FIELDS[canonical_type])
    if unknown:
        joined = ", ".join(f"“{key}”" for key in unknown)
        raise StepActionError(
            f"Unsupported field{'' if len(unknown) == 1 else 's'} {joined} "
            f"for the {canonical_type} action."
        )

    if canonical_type == "backup":
        return {"type": "backup"}

    if canonical_type == "agent":
        engine = payload.get("engine", "")
        model = payload.get("model", "")
        if engine is None:
            engine = ""
        if model is None:
            model = ""
        if not isinstance(engine, str):
            raise StepActionError("The change agent “engine” must be text.")
        if not isinstance(model, str):
            raise StepActionError("The change agent “model” must be text.")
        engine = engine.strip()
        model = model.strip()
        if engine:
            if len(engine) > MAX_ENGINE_LENGTH or not ENGINE_RE.fullmatch(engine):
                raise StepActionError("The change agent engine name is invalid.")
        if len(model) > MAX_MODEL_LENGTH:
            raise StepActionError(
                f"Model names are limited to {MAX_MODEL_LENGTH} characters."
            )
        if not engine and not model:
            raise StepActionError(
                "The change agent action needs an engine, a model, or both."
            )
        action: dict[str, Any] = {"type": "agent"}
        if engine:
            action["engine"] = engine
        if model:
            action["model"] = model
        return action

    command = payload.get("command")
    if not isinstance(command, str):
        raise StepActionError("The custom action needs a “command” string.")
    command = command.replace("\r\n", "\n").replace("\r", "\n").strip()
    if not command:
        raise StepActionError("The custom action command is empty.")
    if "\x00" in command:
        raise StepActionError("The custom action command contains a null byte.")
    if len(command) > MAX_COMMAND_LENGTH:
        raise StepActionError(
            f"Custom action commands are limited to {MAX_COMMAND_LENGTH:,} characters."
        )
    action = {"type": "command", "command": command}
    if "timeout" in payload:
        timeout = payload.get("timeout")
        if isinstance(timeout, bool) or not isinstance(timeout, (int, float)):
            raise StepActionError("The custom action timeout must be a number of seconds.")
        if timeout != int(timeout):
            raise StepActionError("The custom action timeout must be a whole number of seconds.")
        timeout = int(timeout)
        if timeout < 1 or timeout > MAX_TIMEOUT_SECONDS:
            raise StepActionError(
                f"The custom action timeout must be between 1 and {MAX_TIMEOUT_SECONDS} seconds."
            )
        action["timeout"] = timeout
    return action


def parse_task_action(title: str, body: str) -> tuple[str, dict[str, Any]] | None:
    """Return ``(display_title, action)`` when *title* starts with an action marker.

    Returns ``None`` for ordinary prompt tasks. Raises :class:`StepActionError`
    for a marker with malformed JSON or unsupported parameters.
    """
    match = ACTION_MARKER_RE.match(str(title or ""))
    if not match:
        return None
    action_type = _normalise_type(match.group(1))
    display_title = match.group(2).strip()
    raw_body = str(body or "").strip()
    payload: dict[str, Any] = {}
    if raw_body:
        try:
            loaded = json.loads(raw_body)
        except json.JSONDecodeError as exc:
            raise StepActionError(
                f"Action “{display_title or DEFAULT_TITLES[action_type]}” has an invalid "
                f"JSON parameter body ({exc.msg})."
            ) from exc
        if not isinstance(loaded, dict):
            raise StepActionError("Action parameters must be a JSON object.")
        payload = loaded
    action = validate_action(action_type, payload)
    title = display_title or DEFAULT_TITLES[action_type]
    if len(title) > MAX_TITLE_LENGTH:
        title = title[:MAX_TITLE_LENGTH]
    return title, action


def action_body_payload(action: dict[str, Any]) -> dict[str, Any]:
    """Return the JSON body object for an action (empty for ``backup``)."""
    return {key: value for key, value in action.items() if key != "type"}


def markdown_title(title: str, action: dict[str, Any] | None) -> str:
    """Render the title line text, restoring the action marker when present."""
    if not action:
        return str(title or "")
    return f"[action:{action.get('type', '')}] {str(title or '').strip()}".strip()


def action_markdown_body(action: dict[str, Any]) -> str:
    """Return the JSON body text for an action, or ``""`` when parameterless."""
    payload = action_body_payload(action)
    if not payload:
        return ""
    return json.dumps(payload, indent=2, ensure_ascii=False)


def describe_action(action: dict[str, Any]) -> str:
    """Short human summary used in logs and API previews."""
    action_type = str(action.get("type") or "")
    if action_type == "backup":
        return "backup checkpoint"
    if action_type == "agent":
        target = str(action.get("engine") or "current engine")
        model = str(action.get("model") or "")
        return f"agent → {target}" + (f" · {model}" if model else "")
    if action_type == "command":
        command = str(action.get("command") or "").strip().splitlines()[0][:80]
        return f"command · {command}" if command else "command"
    return action_type or "action"
