"""Tool-approval broker: one pending approval at a time, blocking worker.

Extracted from ``RunManager`` (which keeps thin delegating methods and
compat properties, so routes/plugins/tests using ``manager.decide_approval``
or the old private fields keep working). The broker owns the approval lock,
counter, pending payload, decision event, and effective mode; it publishes
through injected callbacks (broadcast + status payload) and watches the
run's stop event.
"""
from __future__ import annotations

import copy
import threading
import time
from typing import Any, Callable


def call_attribute(call: Any, key: str, default: Any = None) -> Any:
    if isinstance(call, dict):
        return call.get(key, default)
    return getattr(call, key, default)


def approval_summary(call: Any) -> str:
    name = str(call_attribute(call, "name", "") or "")
    arguments = call_attribute(call, "arguments", {}) or {}
    if not isinstance(arguments, dict):
        return name
    if name == "run_command":
        return str(arguments.get("command") or "")
    if name == "spawn_task":
        return str(arguments.get("command") or "")
    if name in {"write_file", "edit_file"}:
        return str(arguments.get("path") or "")
    return name


class ApprovalBroker:
    """Coordinate the single in-flight tool approval between worker and UI."""

    def __init__(
        self,
        *,
        broadcast: Callable[[str, Any], None],
        status_payload: Callable[[], dict[str, Any]],
        stop_event: threading.Event,
    ) -> None:
        self._broadcast = broadcast
        self._status_payload = status_payload
        self._stop_event = stop_event
        self.lock = threading.Lock()
        self.counter = 0
        self.pending: dict | None = None
        self.event: threading.Event | None = None
        self.decision: str | None = None
        # Recorded when an auto-reviewer denies with a reason; returned to the
        # agent loop as "deny:<reason>" so the model learns why, while the
        # normalized vocabulary ("deny") is unchanged for everyone else.
        self.reason: str | None = None
        self.mode = "auto_safe"

    # -- snapshots ---------------------------------------------------------
    def visible_pending(self) -> dict | None:
        """Pending approval as clients and plugins should see it.

        A recorded decision makes the approval resolved: the worker clears
        it on its next tick, but any snapshot taken in that window (for
        example the response of an approval decision) must not report it as
        pending, or a client could resurrect the resolved card.
        """
        with self.lock:
            pending = self.pending
            if pending is not None and pending.get("decision") is not None:
                return None
            return copy.deepcopy(pending)

    def pending_snapshot(self) -> dict | None:
        with self.lock:
            return copy.deepcopy(self.pending)

    # -- worker side ---------------------------------------------------------
    def request(
        self,
        item: dict,
        call: Any,
        *,
        deadline: float | None = None,
        read_only: bool = False,
    ) -> str:
        """Block until the user allows or denies one mutating tool call.

        Returns one of ``allow``, ``deny``, ``timeout`` or ``stop`` — the same
        vocabulary :class:`AgentLoop` understands.
        """
        mode = self.mode
        if mode == "never":
            return "allow"
        if mode == "auto_safe" and not bool(call_attribute(call, "mutating", False)):
            return "allow"
        if self._stop_event.is_set():
            return "stop"

        approval_deadline = time.monotonic() + 300.0
        if deadline is not None:
            approval_deadline = min(approval_deadline, deadline)
        with self.lock:
            self.counter += 1
            approval_id = f"approval-{self.counter}"
            event = threading.Event()
            self.pending = {
                "id": approval_id,
                "item_id": item.get("id"),
                "tool_name": str(call_attribute(call, "name", "") or ""),
                "summary": approval_summary(call),
                "read_only": bool(read_only),
                # Per-tool side-effect flag (MCP readOnlyHint trust included);
                # unknown tools fail safe to mutating.
                "tool_read_only": not bool(call_attribute(call, "mutating", True)),
                "arguments": copy.deepcopy(call_attribute(call, "arguments", {}) or {}),
                "deadline": approval_deadline,
                "decision": None,
            }
            self.event = event
            self.decision = None
            self.reason = None

        self._broadcast("approval", self.pending_snapshot())
        self._broadcast("status", self._status_payload())

        decision: str | None = None
        reason: str | None = None
        while True:
            if self._stop_event.is_set():
                decision = "stop"
                break
            if event.wait(0.1):
                with self.lock:
                    decision = self.decision
                    reason = self.reason
                break
            if time.monotonic() >= approval_deadline:
                decision = "timeout"
                break

        with self.lock:
            self.pending = None
            self.event = None
            self.decision = None
            self.reason = None

        self._broadcast("approval", None)
        self._broadcast("status", self._status_payload())

        if decision == "allow_all_run":
            with self.lock:
                self.mode = "never"
            return "allow"
        if decision == "allow":
            return "allow"
        if decision == "stop":
            return "stop"
        if decision == "timeout":
            return "timeout"
        if reason:
            return f"deny:{reason}"
        return "deny"

    # -- UI / reviewer side --------------------------------------------------
    def decide(self, approval_id: str, decision: str, reason: str = "") -> bool:
        """Resolve a pending approval.  Returns False for stale ids.

        *reason* is recorded for denials and returned to the agent loop as
        ``deny:<reason>`` (normalized back to ``deny`` everywhere else).
        """
        if decision not in {"allow", "allow_all_run", "deny"}:
            return False
        with self.lock:
            pending = self.pending
            if (
                not pending
                or pending.get("id") != approval_id
                or pending.get("decision") is not None
            ):
                return False
            pending["decision"] = decision
            if decision == "deny" and reason:
                pending["deny_reason"] = str(reason)[:300]
                self.reason = str(reason)[:300]
            else:
                self.reason = None
            event = self.event
            self.decision = decision
        if event is not None:
            event.set()
        return True

    def deny_pending(self) -> None:
        with self.lock:
            if self.pending is None:
                return
            event = self.event
            self.decision = "deny"
            self.reason = None
            # Hide the prompt immediately; the waiting worker still reads the
            # decision from the lock and then finishes its cleanup.
            self.pending = None
            self.event = None
        if event is not None:
            event.set()
        self._broadcast("approval", None)

    def clear_pending(self) -> None:
        with self.lock:
            self.pending = None
            self.event = None
            self.decision = None
            self.reason = None
