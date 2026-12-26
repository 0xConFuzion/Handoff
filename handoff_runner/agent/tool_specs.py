"""Built-in tool schemas, limits, and descriptions (data only).

Extracted from ``handoff_runner.agent.tools``; re-exported there so existing
imports (``TOOL_SPECS``, ``MUTATING_TOOLS``, ``MAX_*``) keep working.
"""
from __future__ import annotations

from typing import Any

MAX_READ_BYTES = 200 * 1024
MAX_WRITE_BYTES = 1_000_000
MAX_LIST_ENTRIES = 500
MAX_SEARCH_MATCHES = 200
MAX_SEARCH_FILES = 5000
MAX_SEARCH_FILE_BYTES = 1_000_000
MAX_PATH_LENGTH = 4096
MAX_COMMAND_LENGTH = 20_000
MAX_QUERY_LENGTH = 4096
MAX_GLOB_LENGTH = 4096
MAX_TEXT_ARGUMENT = 1_000_000

SKIP_DIRS = {
    ".git",
    ".hg",
    ".svn",
    ".bzr",
    "__pycache__",
    ".mypy_cache",
    ".pytest_cache",
    ".ruff_cache",
    ".tox",
    ".venv",
    "venv",
    "env",
    "node_modules",
    "dist",
    "build",
    ".cache",
    ".idea",
    ".vscode",
}

MUTATING_TOOLS = {
    "write_file",
    "edit_file",
    "run_command",
    "spawn_task",
    "cancel_task",
}

READ_ONLY_DENIED = {
    "write_file",
    "edit_file",
    "spawn_task",
    "cancel_task",
}

ALIASES: dict[str, str] = {
    # run commands
    "bash": "run_command",
    "shell": "run_command",
    "terminal": "run_command",
    "run": "run_command",
    "execute": "run_command",
    "run_command": "run_command",
    "command": "run_command",
    # reads
    "read": "read_file",
    "cat": "read_file",
    "view": "read_file",
    "read_file": "read_file",
    # listings
    "ls": "list_dir",
    "list_files": "list_dir",
    "list_dir": "list_dir",
    "listdir": "list_dir",
    "glob": "list_dir",
    # writes
    "write": "write_file",
    "create_file": "write_file",
    "write_file": "write_file",
    # edits
    "edit": "edit_file",
    "replace": "edit_file",
    "apply_patch": "edit_file",
    "edit_file": "edit_file",
    # search
    "grep": "search_files",
    "find": "search_files",
    "search_files": "search_files",
    "search": "search_files",
    # background tasks
    "spawn_task": "spawn_task",
    "spawn": "spawn_task",
    "background": "spawn_task",
    "task_status": "task_status",
    "task_output": "task_output",
    "wait_task": "wait_task",
    "cancel_task": "cancel_task",
}

_TOOL_DESCRIPTIONS = {
    "read_file": "Read a UTF-8 text file from the working directory (or the handoff directory).",
    "list_dir": "List entries in a directory inside the working directory.",
    "search_files": "Search text files under the working directory for a literal query.",
    "write_file": "Create or overwrite a file inside the working directory.",
    "edit_file": "Replace one exact, unique occurrence of old_text in a file.",
    "run_command": "Run a bash command in the working directory.",
    "spawn_task": "Start a supervised background command and return its task id.",
    "task_status": "Return the current state of a supervised background task.",
    "task_output": "Read bounded output from a supervised background task.",
    "wait_task": "Wait for a supervised background task to finish.",
    "cancel_task": "Stop a supervised background task and its process group.",
}

TOOL_SPECS: list[dict[str, Any]] = [
    {
        "type": "function",
        "function": {
            "name": "read_file",
            "description": _TOOL_DESCRIPTIONS["read_file"],
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "File path."},
                    "start_line": {
                        "type": "integer",
                        "description": "First line (1-based, inclusive).",
                    },
                    "end_line": {
                        "type": "integer",
                        "description": "Last line (1-based, inclusive).",
                    },
                },
                "required": ["path"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "list_dir",
            "description": _TOOL_DESCRIPTIONS["list_dir"],
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "Directory path."},
                },
                "required": ["path"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "search_files",
            "description": _TOOL_DESCRIPTIONS["search_files"],
            "parameters": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Literal text to find."},
                    "glob": {
                        "type": "string",
                        "description": "Optional filename or relative-path glob.",
                    },
                },
                "required": ["query"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "write_file",
            "description": _TOOL_DESCRIPTIONS["write_file"],
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "File path."},
                    "content": {"type": "string", "description": "New file content."},
                },
                "required": ["path", "content"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "edit_file",
            "description": _TOOL_DESCRIPTIONS["edit_file"],
            "parameters": {
                "type": "object",
                "properties": {
                    "path": {"type": "string", "description": "File path."},
                    "old_text": {"type": "string", "description": "Exact text to replace."},
                    "new_text": {"type": "string", "description": "Replacement text."},
                },
                "required": ["path", "old_text", "new_text"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "run_command",
            "description": _TOOL_DESCRIPTIONS["run_command"],
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {"type": "string", "description": "Bash command line."},
                    "timeout": {
                        "type": "integer",
                        "description": "Timeout in seconds (optional).",
                    },
                },
                "required": ["command"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "spawn_task",
            "description": _TOOL_DESCRIPTIONS["spawn_task"],
            "parameters": {
                "type": "object",
                "properties": {
                    "command": {"type": "string", "description": "Bash command line."},
                    "title": {
                        "type": "string",
                        "description": "Short human-readable label (optional).",
                    },
                    "detached": {
                        "type": "boolean",
                        "description": "Allow the task to keep running after the handoff.",
                    },
                },
                "required": ["command"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "task_status",
            "description": _TOOL_DESCRIPTIONS["task_status"],
            "parameters": {
                "type": "object",
                "properties": {"task_id": {"type": "string", "description": "Task id."}},
                "required": ["task_id"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "task_output",
            "description": _TOOL_DESCRIPTIONS["task_output"],
            "parameters": {
                "type": "object",
                "properties": {
                    "task_id": {"type": "string", "description": "Task id."},
                    "offset": {
                        "type": "integer",
                        "description": "Byte offset (optional).",
                    },
                    "limit": {
                        "type": "integer",
                        "description": "Maximum bytes to return (optional).",
                    },
                },
                "required": ["task_id"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "wait_task",
            "description": _TOOL_DESCRIPTIONS["wait_task"],
            "parameters": {
                "type": "object",
                "properties": {
                    "task_id": {"type": "string", "description": "Task id."},
                    "timeout": {
                        "type": "integer",
                        "description": "Seconds to wait (optional).",
                    },
                },
                "required": ["task_id"],
                "additionalProperties": False,
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "cancel_task",
            "description": _TOOL_DESCRIPTIONS["cancel_task"],
            "parameters": {
                "type": "object",
                "properties": {"task_id": {"type": "string", "description": "Task id."}},
                "required": ["task_id"],
                "additionalProperties": False,
            },
        },
    },
]

TOOL_SCHEMAS: dict[str, dict[str, Any]] = {
    spec["function"]["name"]: spec["function"]["parameters"] for spec in TOOL_SPECS
}

_STRING_LIMITS = {
    "path": MAX_PATH_LENGTH,
    "glob": MAX_GLOB_LENGTH,
    "query": MAX_QUERY_LENGTH,
    "command": MAX_COMMAND_LENGTH,
    "content": MAX_TEXT_ARGUMENT,
    "old_text": MAX_TEXT_ARGUMENT,
    "new_text": MAX_TEXT_ARGUMENT,
}
