"""Scan stored llama.cpp server output for known problems.

Pure: takes log lines and returns findings. No I/O, no settings access, so it
is cheap to run on read and easy to unit-test.
"""
from __future__ import annotations

import re
from typing import Any, Iterable

#: A broken build can print the same error thousands of times; keep the
#: response bounded no matter how much output a run produced.
MAX_FINDINGS = 50

#: Longest slice of the offending line kept in a finding.
MAX_LINE_LENGTH = 500


def _rule(severity: str, category: str, message: str, *patterns: str) -> dict:
    return {
        "severity": severity,
        "category": category,
        "message": message,
        "pattern": re.compile("|".join(patterns), re.IGNORECASE),
    }


# Order matters: the first matching rule wins for a line, so crashes and
# hard errors are checked before warnings.
_RULES = [
    _rule(
        "error",
        "crash",
        "llama.cpp aborted (assertion or terminate)",
        r"GGML_ASSERT",
        r"terminate called",
        r"what\(\):",
    ),
    _rule(
        "error",
        "memory",
        "llama.cpp ran out of memory",
        r"failed to allocate",
        r"out of memory",
        r"alloc(?:ation)? failed",
        r"ggml_backend_alloc",
    ),
    _rule(
        "error",
        "gpu",
        "GPU backend error",
        r"CUDA error",
        r"cudaMalloc",
        r"cuda error",
        r"ggml_cuda",
        r"ggml_vulkan.*error",
    ),
    _rule(
        "error",
        "model_load",
        "The model failed to load",
        r"error loading model",
        r"failed to load model",
        r"unable to load model",
        r"invalid model",
    ),
    _rule(
        "error",
        "server_exit",
        "llama-server exited unexpectedly",
        r"stopped unexpectedly",
        r"exited with code",
    ),
    # Only match wording that reports an actual overflow/shift. Bare
    # ``n_past`` appears in healthy per-slot progress lines ("prompt
    # processing progress, n_past = 512"), so it cannot be used here.
    _rule(
        "warning",
        "context",
        "The model ran out of context",
        r"context shift",
        r"context is full",
        r"exceeds? (?:the )?context (?:window|size|length)",
        r"context (?:window|size|length) (?:is )?(?:exceeded|exhausted)",
    ),
    _rule(
        "warning",
        "tools",
        "Tool calls were rejected or could not be parsed",
        r"failed to parse tool",
        r"tools? (?:are )?not supported",
        r"does not support tools",
    ),
]


def _line_text(entry: Any) -> str:
    if isinstance(entry, dict):
        return str(entry.get("text") or "")
    return str(entry or "")


#: Cheap literal prefilter. Roughly a hundred thousand lines are scanned on a
#: history read, and almost all are routine slot progress. Every rule below
#: matches at least one of these fragments, so skipping a line that contains
#: none of them cannot hide a finding. Each rule has a positive test to keep
#: this list honest.
_NEEDLES = (
    "error",
    "fail",
    "alloc",
    "memory",
    "oom",
    "cuda",
    "vulkan",
    "assert",
    "terminate",
    "what():",
    "context",
    "tool",
    "stopped unexpectedly",
    "exited with code",
    "invalid model",
    "unable to load",
)


def analyze_llama_logs(lines: Iterable[Any]) -> list[dict]:
    """Return one finding per matched category, in log order.

    Accepts raw strings or stored log rows (dicts with a ``text`` key).
    Identical category/message pairs are reported once (their ``count`` says
    how often the category appeared): repetition adds no information and
    would flood the history view.
    """
    findings: list[dict] = []
    by_category: dict[str, dict] = {}
    for entry in lines:
        text = _line_text(entry).strip()
        if not text:
            continue
        lowered = text.lower()
        if not any(needle in lowered for needle in _NEEDLES):
            continue
        for rule in _RULES:
            if not rule["pattern"].search(text):
                continue
            existing = by_category.get(rule["category"])
            if existing is not None:
                existing["count"] += 1
                break
            finding = {
                "severity": rule["severity"],
                "category": rule["category"],
                "message": rule["message"],
                "line": text[:MAX_LINE_LENGTH],
                "count": 1,
            }
            findings.append(finding)
            by_category[rule["category"]] = finding
            if len(findings) >= MAX_FINDINGS:
                return findings
            break
    return findings
