"""Unit tests for the llama.cpp log issue classifier."""
from __future__ import annotations

from handoff_runner.llama_log_analysis import MAX_FINDINGS, analyze_llama_logs

CLEAN = [
    "llama_model_loader: loaded meta data",
    "llama_new_context_with_model: n_ctx = 8192",
    "main: server is listening on 127.0.0.1:8090",
]


def _categories(findings: list[dict]) -> list[str]:
    return [finding["category"] for finding in findings]


def test_clean_log_has_no_findings() -> None:
    assert analyze_llama_logs(CLEAN) == []


def test_memory_failure_is_an_error() -> None:
    findings = analyze_llama_logs(["ggml_backend_cpu_buffer_type_alloc_buffer: failed to allocate 4096 MiB"])
    assert _categories(findings) == ["memory"]
    assert findings[0]["severity"] == "error"
    assert "line" in findings[0]


def test_cuda_failure_is_an_error() -> None:
    findings = analyze_llama_logs(["CUDA error: an illegal memory access was encountered"])
    assert _categories(findings) == ["gpu"]
    assert findings[0]["severity"] == "error"


def test_model_load_failure_is_an_error() -> None:
    findings = analyze_llama_logs(["error loading model: unknown model architecture"])
    assert _categories(findings) == ["model_load"]
    assert findings[0]["severity"] == "error"


def test_context_pressure_is_a_warning() -> None:
    findings = analyze_llama_logs(["slot context: context shift, n_past = 8192"])
    assert _categories(findings) == ["context"]
    assert findings[0]["severity"] == "warning"


# Real llama-server output is full of slot progress lines. They report the
# current position, not an overflow, and must not raise the context warning.
HEALTHY_SLOT_LINES = [
    "slot update_slots: id  0 | task 42 | slot progression, n_past = 1152, n_past_se = 0",
    "slot release: id  0 | task 42 | slot released, n_past = 1026, truncated = false",
    "slot update_slots: id  0 | task 42 | new prompt, n_ctx_slot = 8192, n_keep = 0, n_prompt_tokens = 3866",
    "slot update_slots: id  0 | task 42 | prompt processing progress, n_past = 512, n_tokens = 512",
    "slot update_slots: id  0 | task 42 | kv cache rm [p0, end), p0 = 0",
    "main: server is listening on 127.0.0.1:8090",
]


def test_healthy_slot_progress_lines_are_not_context_warnings() -> None:
    assert analyze_llama_logs(HEALTHY_SLOT_LINES) == []


def test_tool_call_problems_are_warnings() -> None:
    findings = analyze_llama_logs(["failed to parse tool call: unexpected end of JSON"])
    assert _categories(findings) == ["tools"]
    assert findings[0]["severity"] == "warning"


def test_unexpected_server_exit_is_an_error() -> None:
    findings = analyze_llama_logs(
        ["llama-server stopped unexpectedly (exit code -6)."]
    )
    assert _categories(findings) == ["server_exit"]
    assert findings[0]["severity"] == "error"


def test_crash_is_an_error() -> None:
    findings = analyze_llama_logs(["GGML_ASSERT(tensor->data) failed"])
    assert _categories(findings) == ["crash"]
    assert findings[0]["severity"] == "error"


def test_repeated_failures_are_reported_once() -> None:
    findings = analyze_llama_logs(
        ["CUDA error: x"] * 100 + ["out of memory"] * 100
    )
    assert _categories(findings) == ["gpu", "memory"]
    assert [finding["count"] for finding in findings] == [100, 100]


def test_findings_are_capped() -> None:
    # Identical categories collapse, so install distinct rules for this test
    # and prove the returned list never exceeds the cap.
    from handoff_runner import llama_log_analysis as module

    original = module._RULES
    try:
        module._RULES = [
            module._rule("error", f"cat{index}", f"message {index}", f"zz{index}zz")
            for index in range(MAX_FINDINGS + 20)
        ]
        # Each line also carries a needle so the fast-path prefilter lets it
        # through; the synthetic rules then prove the cap itself.
        findings = analyze_llama_logs(
            [f"error zz{index}zz" for index in range(MAX_FINDINGS + 20)]
        )
    finally:
        module._RULES = original
    assert len(findings) == MAX_FINDINGS


def test_accepts_stored_log_rows() -> None:
    findings = analyze_llama_logs(
        [{"stream": "llama", "text": "error loading model: bad magic"}]
    )
    assert _categories(findings) == ["model_load"]
