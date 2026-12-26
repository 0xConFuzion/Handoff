"""Playwright smoke coverage for the Lit UI shell."""
from __future__ import annotations

import pytest

pytestmark = pytest.mark.e2e

TABS = [
    ("Queue", "queue-panel"),
    ("Runner", "runner-panel"),
    ("History", "history-panel"),
    ("Models", "models-panel"),
    ("Performance", "performance-panel"),
    ("Settings", "settings-panel"),
]


def test_lit_shell_tabs_render_without_console_errors(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings({"perf_enabled": "1", "engine": "preview"})
    app.deps.apply_performance_state()
    (e2e_page.handoffs / "smoke.md").write_text("# Smoke handoff\n", encoding="utf-8")
    errors: list[str] = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-panel")
    page.wait_for_selector("queue-row")

    for label, selector in TABS:
        page.click(f'side-nav button[title="{label}"]')
        page.wait_for_selector(selector)
        assert page.locator(f"side-nav button[title='{label}']").get_attribute("aria-current") == "page"

    page.wait_for_timeout(300)
    assert errors == []


def test_lit_queue_row_menu_renders_above_following_tasks(e2e_page):
    page = e2e_page.page
    (e2e_page.handoffs / "a-menu.md").write_text(
        "# First handoff\n\n- [ ] First task\n", encoding="utf-8"
    )
    (e2e_page.handoffs / "z-below.md").write_text(
        "# Second handoff\n\n- [ ] Second task\n", encoding="utf-8"
    )
    page.goto(e2e_page.base)
    page.wait_for_selector("queue-row")
    row = page.locator("queue-row").filter(has_text="a-menu.md").first
    row.locator('button[title="More actions"]').click()
    menu = row.locator(".row-menu")
    menu.wait_for(state="visible")
    assert menu.evaluate("menu => menu.matches(':popover-open')")
    edit = menu.locator('button:has-text("Edit handoff")')
    assert edit.is_visible()
    edit.click()
    page.wait_for_selector('queue-panel .modal:has-text("Edit a-menu.md")')


def test_lit_deep_links_and_settings_sections(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base + "/#settings/plugins")
    page.wait_for_selector("settings-panel")
    page.wait_for_timeout(400)
    active = page.locator("settings-panel .settings-nav button.is-active").inner_text()
    assert "Plugins" in active

    page.goto(e2e_page.base + "/#history")
    page.wait_for_selector("history-panel")
    assert page.evaluate("location.hash") == "#history"


def test_lit_model_overrides_and_edit_modal_key_migration(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings(
        {
            "engine": "cli",
            "command_template": "echo {file}",
            "cli_model": "base-model",
            "enable_step_models": "1",
            "step_models_all_engines": "0",
        }
    )
    content = "# A\n\n- [ ] First task\n- [ ] Second task\n"
    (e2e_page.handoffs / "a.md").write_text(content, encoding="utf-8")
    app.store.sync_queue(e2e_page.handoffs)

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-row")
    page.click('queue-row button[title="Tasks & models"]')
    page.wait_for_selector("queue-row .model-config")
    inputs = page.locator("queue-row .preview input")
    assert inputs.count() == 3
    assert inputs.nth(0).get_attribute("placeholder") == "Default · base-model"

    inputs.nth(0).fill("handoff-model")
    inputs.nth(0).press("Tab")
    page.wait_for_function(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            const f = d.files.find((item) => item.filename === 'a.md');
            return f && f.model === 'handoff-model';
        }"""
    )

    inputs = page.locator("queue-row .preview input")
    inputs.nth(2).fill("second-model")
    inputs.nth(2).press("Tab")
    page.wait_for_function(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            const f = d.files.find((item) => item.filename === 'a.md');
            return f && Object.values(f.step_models || {}).some((v) => v.model === 'second-model');
        }"""
    )
    old_key = page.evaluate(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            const f = d.files.find((item) => item.filename === 'a.md');
            return Object.keys(f.step_models || {})[0];
        }"""
    )

    page.click('queue-row .preview button:has-text("Edit handoff")')
    page.wait_for_selector('queue-panel .modal:has-text("Edit a.md")')
    page.wait_for_timeout(400)
    step_inputs = page.locator("queue-panel .modal .edit-step-model input")
    assert step_inputs.count() == 2
    assert step_inputs.nth(1).input_value() == "second-model"

    page.fill(
        "queue-panel .modal textarea.code",
        "# A\n\n- [ ] First task\n- [ ] Second task\n\n  More detail for second.\n",
    )
    page.click('queue-panel .modal button:has-text("Reparse tasks")')
    page.wait_for_timeout(500)
    step_inputs = page.locator("queue-panel .modal .edit-step-model input")
    assert step_inputs.nth(1).input_value() == "second-model"
    page.fill("queue-panel .modal .model-edit-line input", "edited-model")
    page.select_option("queue-panel .modal .edit-state-grid select >> nth=0", "steps")
    page.click('queue-panel .modal button:has-text("Save changes")')
    page.wait_for_selector('queue-panel .modal:has-text("Edit a.md")', state="detached")
    item = page.evaluate(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            return d.files.find((f) => f.filename === 'a.md');
        }"""
    )
    assert item["model"] == "edited-model"
    assert item["mode"] == "steps"
    assert len(item["step_models"]) == 1
    new_key = next(iter(item["step_models"]))
    assert new_key != old_key
    assert item["step_models"][new_key] == {"model": "second-model", "engine": ""}
    saved = page.evaluate("fetch('/api/files/a.md/content').then((r) => r.json())")
    assert "More detail for second." in saved["content"]


def test_lit_edit_handoff_add_reorder_delete_steps_rewrites_markdown(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings(
        {
            "engine": "cli",
            "command_template": "echo {file}",
            "cli_model": "base-model",
            "enable_step_models": "1",
        }
    )
    content = "# Plan\n\n- [ ] First task\n  detail one\n\n- [ ] Second task\n\nFooter note.\n"
    (e2e_page.handoffs / "steps.md").write_text(content, encoding="utf-8")
    app.store.sync_queue(e2e_page.handoffs)

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-row")
    first_key = page.evaluate(
        """async () => {
            const data = await fetch('/api/files/steps.md/steps').then((r) => r.json());
            return data.tasks.find((task) => task.title === 'First task').key;
        }"""
    )
    response = page.evaluate(
        """async (key) => {
            const res = await fetch('/api/queue/step-model', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ filename: 'steps.md', step_key: key, model: 'step-model' }),
            });
            return res.status;
        }""",
        first_key,
    )
    assert response == 200
    page.reload()
    page.wait_for_selector("queue-row")

    page.click('queue-row button[title="Tasks & models"]')
    page.click('queue-row .preview button:has-text("Edit handoff")')
    page.wait_for_selector('queue-panel .modal:has-text("Edit steps.md")')
    page.wait_for_selector("queue-panel .modal .edit-step-add")
    assert page.locator("queue-panel .modal .edit-step-row").count() == 2

    page.fill('queue-panel .modal .edit-step-add input[placeholder*="changelog"]', "Custom step")
    page.fill("queue-panel .modal .edit-step-add textarea", "Do custom work")
    page.select_option("queue-panel .modal .step-add-placement", "after:0")
    def wait_for_titles(expected):
        for _ in range(60):
            titles = page.locator("queue-panel").evaluate(
                "el => (el.editDialog?.parsedSteps || []).map((step) => step.title)"
            )
            if titles == expected:
                return titles
            page.wait_for_timeout(100)
        raise AssertionError(f"Timed out waiting for step titles {expected}; got {titles}")

    page.click('queue-panel .modal button:has-text("Add step")')
    wait_for_titles(["First task", "Custom step", "Second task"])
    assert page.locator("queue-panel .modal .edit-step-row").count() == 3
    draft = page.locator("queue-panel .modal textarea.code").input_value()
    assert "- [ ] Custom step\n  Do custom work" in draft
    assert draft.index("First task") < draft.index("Custom step") < draft.index("Second task")

    page.click('queue-panel .modal button[aria-label="Move Custom step down"]')
    wait_for_titles(["First task", "Second task", "Custom step"])
    draft = page.locator("queue-panel .modal textarea.code").input_value()
    assert draft.index("First task") < draft.index("Second task") < draft.index("Custom step")

    page.click('queue-panel .modal button[aria-label="Move Custom step up"]')
    wait_for_titles(["First task", "Custom step", "Second task"])
    page.click('queue-panel .modal button[aria-label="Delete Custom step"]')
    wait_for_titles(["First task", "Second task"])
    page.click('queue-panel .modal button[aria-label="Delete Second task"]')
    wait_for_titles(["First task"])
    draft = page.locator("queue-panel .modal textarea.code").input_value()
    assert "Second task" not in draft
    assert "Custom step" not in draft
    assert "Footer note." in draft
    assert "detail one" in draft

    page.click('queue-panel .modal button:has-text("Save changes")')
    page.wait_for_selector('queue-panel .modal:has-text("Edit steps.md")', state="detached")
    saved = page.evaluate("fetch('/api/files/steps.md/content').then((r) => r.json())")
    assert "Second task" not in saved["content"]
    assert "Footer note." in saved["content"]
    assert "detail one" in saved["content"]
    queue_item = page.evaluate(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            return d.files.find((f) => f.filename === 'steps.md');
        }"""
    )
    # The parser is the source of truth: with the later task removed, the
    # trailing footer becomes part of the remaining task's body, changing its
    # step key. The saved override migrates by title and stays attached.
    assert len(queue_item["step_models"]) == 1
    assert list(queue_item["step_models"].values()) == [
        {"model": "step-model", "engine": ""}
    ]


def test_lit_edit_handoff_adds_steps_for_numbered_and_section_parsers(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    cases = [
        (
            "numbered.md",
            "# Plan\n\n1. First\n2. Second\n",
            "2. Custom",
        ),
        (
            "sections.md",
            "# Doc\n\n## One\n\nbody one\n\n## Two\n\nbody two\n",
            "## Custom",
        ),
    ]
    for filename, content, _expected_line in cases:
        (e2e_page.handoffs / filename).write_text(content, encoding="utf-8")
    app.store.sync_queue(e2e_page.handoffs)

    for filename, _content, expected_line in cases:
        page.goto(e2e_page.base)
        page.wait_for_selector("queue-row")
        row = page.locator("queue-row").filter(has_text=filename)
        row.locator('button[title="Tasks & models"]').click()
        row.locator('.preview button:has-text("Edit handoff")').click()
        page.wait_for_selector(f'queue-panel .modal:has-text("Edit {filename}")')
        page.wait_for_selector("queue-panel .modal .edit-step-add")

        page.fill('queue-panel .modal .edit-step-add input[placeholder*="changelog"]', "Custom")
        page.select_option("queue-panel .modal .step-add-placement", "after:0")
        page.click('queue-panel .modal button:has-text("Add step")')
        for _ in range(60):
            titles = page.locator("queue-panel").evaluate(
                "el => (el.editDialog?.parsedSteps || []).map((step) => step.title)"
            )
            if titles == ["First" if filename == "numbered.md" else "One", "Custom", "Second" if filename == "numbered.md" else "Two"]:
                break
            page.wait_for_timeout(100)
        else:
            raise AssertionError(f"Timed out adding step to {filename}: {titles}")
        page.click('queue-panel .modal button:has-text("Save changes")')
        page.wait_for_selector(
            f'queue-panel .modal:has-text("Edit {filename}")', state="detached"
        )
        saved = page.evaluate(
            f"fetch('/api/files/{filename}/content').then((r) => r.json())"
        )
        assert expected_line in saved["content"]
        steps = page.evaluate(
            f"fetch('/api/files/{filename}/steps').then((r) => r.json())"
        )
        expected_titles = (
            ["First", "Custom", "Second"]
            if filename == "numbered.md"
            else ["One", "Custom", "Two"]
        )
        assert [task["title"] for task in steps["tasks"]] == expected_titles


def test_lit_edit_handoff_adds_and_edits_action_steps(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings(
        {
            "engine": "cli",
            "command_template": "echo {file}",
            "cli_model": "base-model",
            "enable_step_models": "1",
        }
    )
    content = "# Actions\n\n- [ ] First task\n- [ ] Second task\n"
    (e2e_page.handoffs / "actions.md").write_text(content, encoding="utf-8")
    app.store.sync_queue(e2e_page.handoffs)

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-row")
    page.click('queue-row button[title="Tasks & models"]')
    page.click('queue-row .preview button:has-text("Edit handoff")')
    page.wait_for_selector('queue-panel .modal:has-text("Edit actions.md")')
    page.wait_for_selector("queue-panel .modal .edit-step-add")

    def wait_titles(expected):
        for _ in range(60):
            titles = page.locator("queue-panel").evaluate(
                "el => (el.editDialog?.parsedSteps || []).map((step) => step.title)"
            )
            if titles == expected:
                return
            page.wait_for_timeout(100)
        raise AssertionError(f"Timed out waiting for {expected}; got {titles}")

    # Add backup action after the first step.
    page.select_option("queue-panel .modal .step-add-type", "backup")
    page.select_option("queue-panel .modal .step-add-placement", "after:0")
    page.click('queue-panel .modal button:has-text("Add action")')
    wait_titles(["First task", "Backup checkpoint", "Second task"])
    draft = page.locator("queue-panel .modal textarea.code").input_value()
    assert "- [ ] [action:backup] Backup checkpoint" in draft
    backup_row = page.locator("queue-panel .modal .edit-step-row").filter(
        has_text="Backup checkpoint"
    )
    assert backup_row.locator(".edit-step-model").count() == 0
    assert "action · backup checkpoint" in backup_row.inner_text()

    # Add a change-agent action at the end.
    page.select_option("queue-panel .modal .step-add-type", "agent")
    page.select_option("queue-panel .modal .step-add-placement", "end")
    page.fill('queue-panel .modal .edit-step-add input[placeholder="Change agent"]', "Switch to local")
    page.select_option("queue-panel .modal .step-add-engine", "local")
    page.fill('queue-panel .modal .edit-step-add input[placeholder="Keep engine default"]', "local-model")
    page.click('queue-panel .modal button:has-text("Add action")')
    wait_titles(["First task", "Backup checkpoint", "Second task", "Switch to local"])

    # Add a custom command action at the end.
    page.select_option("queue-panel .modal .step-add-type", "command")
    page.fill('queue-panel .modal .edit-step-add input[placeholder="Custom action"]', "Run check")
    page.fill('queue-panel .modal .edit-step-add textarea[placeholder="npm test"]', "printf action-ok")
    page.fill('queue-panel .modal .edit-step-add input[placeholder="Use run timeout"]', "30")
    page.click('queue-panel .modal button:has-text("Add action")')
    wait_titles(["First task", "Backup checkpoint", "Second task", "Switch to local", "Run check"])
    draft = page.locator("queue-panel .modal textarea.code").input_value()
    assert '[action:agent] Switch to local' in draft
    assert '"engine": "local"' in draft
    assert '"model": "local-model"' in draft
    assert '[action:command] Run check' in draft
    assert '"command": "printf action-ok"' in draft
    assert '"timeout": 30' in draft

    # Move the command action above the agent action, then delete the backup.
    page.click('queue-panel .modal button[aria-label="Move Run check up"]')
    wait_titles(["First task", "Backup checkpoint", "Second task", "Run check", "Switch to local"])
    page.click('queue-panel .modal button[aria-label="Delete Backup checkpoint"]')
    wait_titles(["First task", "Second task", "Run check", "Switch to local"])

    page.click('queue-panel .modal button:has-text("Save changes")')
    page.wait_for_selector('queue-panel .modal:has-text("Edit actions.md")', state="detached")
    saved = page.evaluate("fetch('/api/files/actions.md/content').then((r) => r.json())")
    assert "Backup checkpoint" not in saved["content"]
    assert "[action:command] Run check" in saved["content"]
    assert "[action:agent] Switch to local" in saved["content"]
    assert '"engine": "local"' in saved["content"]
    tasks = page.evaluate(
        "fetch('/api/files/actions.md/steps').then((r) => r.json())"
    )["tasks"]
    assert [task["title"] for task in tasks] == [
        "First task",
        "Second task",
        "Run check",
        "Switch to local",
    ]
    assert tasks[2]["action"] == {
        "type": "command",
        "command": "printf action-ok",
        "timeout": 30,
    }
    assert tasks[3]["action"] == {
        "type": "agent",
        "engine": "local",
        "model": "local-model",
    }


def test_lit_edit_handoff_section_action_move_and_delete_keep_json_body(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings({"engine": "cli", "command_template": "echo {file}"})
    content = "# Doc\n\n## One\n\nbody one\n\n## Two\n\nbody two\n"
    (e2e_page.handoffs / "section-actions.md").write_text(content, encoding="utf-8")
    app.store.sync_queue(e2e_page.handoffs)

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-row")
    row = page.locator("queue-row").filter(has_text="section-actions.md")
    row.locator('button[title="Tasks & models"]').click()
    row.locator('.preview button:has-text("Edit handoff")').click()
    page.wait_for_selector('queue-panel .modal:has-text("Edit section-actions.md")')
    page.wait_for_selector("queue-panel .modal .edit-step-add")

    def wait_titles(expected):
        for _ in range(60):
            titles = page.locator("queue-panel").evaluate(
                "el => (el.editDialog?.parsedSteps || []).map((step) => step.title)"
            )
            if titles == expected:
                return
            page.wait_for_timeout(100)
        raise AssertionError(f"Timed out waiting for {expected}; got {titles}")

    page.select_option("queue-panel .modal .step-add-type", "command")
    page.select_option("queue-panel .modal .step-add-placement", "after:0")
    page.fill('queue-panel .modal .edit-step-add input[placeholder="Custom action"]', "Run check")
    page.fill('queue-panel .modal .edit-step-add textarea[placeholder="npm test"]', "echo hi")
    page.click('queue-panel .modal button:has-text("Add action")')
    wait_titles(["One", "Run check", "Two"])
    draft = page.locator("queue-panel .modal textarea.code").input_value()
    assert "## [action:command] Run check" in draft
    assert '"command": "echo hi"' in draft

    page.click('queue-panel .modal button[aria-label="Move Run check down"]')
    wait_titles(["One", "Two", "Run check"])
    tasks = page.locator("queue-panel").evaluate(
        "el => (el.editDialog?.parsedSteps || []).map((step) => step.action || null)"
    )
    assert tasks[2] == {"type": "command", "command": "echo hi"}

    page.click('queue-panel .modal button[aria-label="Delete Run check"]')
    wait_titles(["One", "Two"])
    draft = page.locator("queue-panel .modal textarea.code").input_value()
    assert "Run check" not in draft
    assert "echo hi" not in draft
    assert "[action:" not in draft


def test_lit_models_download_status_polls_after_visibility_return(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    download_state = {
        "state": "idle",
        "source_id": "",
        "repo": "",
        "file": "",
        "files": [],
        "bytes": 0,
        "total": 0,
        "percent": 0,
        "speed": 0,
        "eta": None,
        "message": "",
        "path": "",
        "started_at": None,
        "updated_at": None,
    }
    original_status = app.model_downloads.status

    def fake_status():
        return dict(download_state)

    app.model_downloads.status = fake_status
    status_requests: list[str] = []
    page.on(
        "request",
        lambda request: status_requests.append(request.url)
        if "/download/status" in request.url
        else None,
    )
    try:
        page.goto(e2e_page.base + "/#models")
        page.wait_for_selector("models-panel")
        page.wait_for_timeout(300)
        status_requests.clear()

        # A download made progress while the tab was hidden; SSE events may
        # have been throttled or missed. Returning to the tab reconciles via
        # /api/downloads and then polls the status endpoint while active.
        download_state.update(
            {
                "state": "downloading",
                "source_id": "huggingface",
                "repo": "acme/repo",
                "file": "model.gguf",
                "files": ["model.gguf"],
                "bytes": 500,
                "total": 1000,
                "percent": 50,
                "speed": 100,
                "eta": 5,
                "message": "Downloading model.gguf",
                "started_at": "2026-12-18T00:00:00+0000",
                "updated_at": "2026-12-18T00:00:05+0000",
            }
        )
        page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
        page.wait_for_selector(
            'models-panel .download-card .badge:has-text("downloading")'
        )
        page.wait_for_selector(
            'models-panel .download-card:has-text("Downloading model.gguf")'
        )

        # Let the poll update to a terminal state without any SSE event.
        download_state.update(
            {
                "state": "done",
                "bytes": 1000,
                "percent": 100,
                "message": "Model downloaded.",
                "path": str(e2e_page.tmp / "models" / "huggingface" / "acme" / "repo" / "model.gguf"),
                "updated_at": "2026-12-18T00:00:10+0000",
            }
        )
        page.wait_for_selector(
            'models-panel .download-card .badge:has-text("done")',
            timeout=8000,
        )
        assert any(url.split("?")[0].endswith("/api/model-sources/huggingface/download/status") for url in status_requests)
    finally:
        app.model_downloads.status = original_status


def test_lit_runner_tab_recovers_tasks_from_run_tasks_endpoint(e2e_page):
    import time

    from handoff_runner.web import helpers

    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings(
        {
            "handoff_dir": str(e2e_page.handoffs),
            "workdir": str(e2e_page.tmp),
            "engine": "preview",
            "backups_dir": str(e2e_page.tmp / "backups"),
        }
    )
    (e2e_page.handoffs / "task-fallback.md").write_text("# Fallback\n", encoding="utf-8")
    app.store.sync_queue(e2e_page.handoffs)
    app.manager.start(["task-fallback.md"], helpers.run_options("default"))
    deadline = time.monotonic() + 10
    while time.monotonic() < deadline:
        if app.manager.snapshot()["state"] == "idle":
            break
        time.sleep(0.02)
    run = app.manager.snapshot()["run"]
    assert run and run["id"]

    original_list_tasks = app.manager.list_background_tasks
    calls: list[int | None] = []

    def fake_list_tasks(run_id=None):
        calls.append(run_id)
        return [
            {
                "id": "task-fallback",
                "run_id": run["id"],
                "item_id": None,
                "title": "Recovered background task",
                "status": "running",
                "detached": False,
                "created_at": "2026-12-18T00:00:00+00:00",
                "started_at": "2026-12-18T00:00:00+00:00",
                "finished_at": None,
                "exit_code": None,
                "last_activity": None,
                "output_bytes": 0,
                "note": None,
            }
        ]

    app.manager.list_background_tasks = fake_list_tasks
    sse_ready: list[int] = []
    page.on(
        "response",
        lambda response: sse_ready.append(response.status)
        if response.url.endswith("/api/run/stream")
        else None,
    )
    try:
        page.goto(e2e_page.base)
        page.wait_for_selector("queue-panel")
        # Let the initial SSE snapshot (which carries the session's task list)
        # arrive before opening Runner, so the fallback request is not racing
        # an older snapshot with an empty task list.
        for _ in range(50):
            if sse_ready:
                break
            page.wait_for_timeout(100)
        page.wait_for_timeout(300)
        page.click('side-nav button[title="Runner"]')
        page.wait_for_selector("runner-panel")
        page.wait_for_selector(
            'runner-panel .run-task:has-text("Recovered background task")'
        )
        assert run["id"] in calls
    finally:
        app.manager.list_background_tasks = original_list_tasks


def test_lit_performance_panel_uses_dedicated_ranged_endpoints(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings({"perf_enabled": "1", "perf_sample_seconds": "60"})
    app.deps.apply_performance_state()
    requests: list[str] = []
    page.on(
        "request",
        lambda request: requests.append(request.url)
        if "/api/performance/" in request.url
        else None,
    )
    page.goto(e2e_page.base + "/#performance")
    page.wait_for_selector("performance-panel")
    page.wait_for_selector("performance-panel #perfActivity")
    activity_text = page.locator("performance-panel #perfActivity").inner_text().lower()
    assert "token activity" in activity_text
    assert "request activity" in activity_text
    assert "context activity" in activity_text
    page.wait_for_timeout(500)

    def saw(fragment: str) -> bool:
        return any(fragment in url for url in requests)

    assert saw("/api/performance/summary?light=1")
    assert not any(
        url.split("?")[0].endswith("/api/performance/summary")
        and "light=1" not in url
        for url in requests
    )
    assert saw("/api/performance/series?seconds=900&points=60")
    assert saw("/api/performance/history?days=14&limit=10")
    assert saw("/api/performance/models?days=30")

    page.select_option("performance-panel #perfSeriesRange", "3600")
    page.select_option("performance-panel #perfHistoryRange", "7")
    page.select_option("performance-panel #perfModelsRange", "90")
    for _ in range(60):
        if (
            saw("/api/performance/series?seconds=3600&points=60")
            and saw("/api/performance/history?days=7&limit=10")
            and saw("/api/performance/models?days=90")
        ):
            break
        page.wait_for_timeout(100)
    else:
        raise AssertionError(f"range endpoints not requested: {requests}")
    assert "Last hour" in page.locator("performance-panel #perfSeriesTitle").inner_text()


def test_lit_performance_run_history_paginates_with_page_size(e2e_page):
    import time

    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings({"perf_enabled": "1", "perf_sample_seconds": "3600"})
    app.deps.apply_performance_state()
    collector = app.deps.performance
    collector.stop()
    collector.reset()
    now = time.time()
    for run_id in range(1, 24):
        collector.perf.upsert_run(
            {
                "run_id": run_id,
                "engine": "preview",
                "started_at": "2026-01-01T00:00:00+00:00",
                "started_ts": now - 10,
                "finished_at": "2026-01-01T00:01:00+00:00",
                "wall_s": 1.0,
                "items": 1,
                "success": 1,
                "failed": 0,
                "cancelled": 0,
                "skipped": 0,
            }
        )

    page.goto(e2e_page.base + "/#performance")
    page.wait_for_selector("performance-panel #perfHistoryPageInfo")
    assert page.locator("performance-panel #perfHistoryLimit").input_value() == "10"
    info = page.locator("performance-panel #perfHistoryPageInfo").inner_text()
    assert "Showing 1–10 of 23 runs" in info
    assert "Page 1 of 3" in info
    rows = page.locator("performance-panel #perfRuns tbody tr")
    assert rows.count() == 10
    assert "#23" in rows.first.inner_text()

    page.click("performance-panel #perfHistoryNext")
    page.locator(
        "performance-panel #perfRuns tbody tr", has_text="#13"
    ).first.wait_for()
    page.locator(
        "performance-panel #perfHistoryPageInfo", has_text="Page 2 of 3"
    ).wait_for()
    assert "Showing 11–20 of 23 runs" in page.locator("performance-panel #perfHistoryPageInfo").inner_text()
    rows = page.locator("performance-panel #perfRuns tbody tr")
    assert rows.count() == 10
    assert "#13" in rows.first.inner_text()

    page.click("performance-panel #perfHistoryNext")
    page.locator(
        "performance-panel #perfRuns tbody tr", has_text="#3"
    ).last.wait_for()
    page.locator(
        "performance-panel #perfHistoryPageInfo", has_text="Page 3 of 3"
    ).wait_for()
    assert "Showing 21–23 of 23 runs" in page.locator("performance-panel #perfHistoryPageInfo").inner_text()
    assert page.locator("performance-panel #perfRuns tbody tr").count() == 3
    assert "#3" in page.locator("performance-panel #perfRuns tbody tr").first.inner_text()
    assert page.locator("performance-panel #perfHistoryNext").is_disabled()

    page.select_option("performance-panel #perfHistoryLimit", "25")
    page.locator(
        "performance-panel #perfRuns tbody tr"
    ).nth(22).wait_for()
    page.locator(
        "performance-panel #perfHistoryPageInfo", has_text="Page 1 of 1"
    ).wait_for()
    info = page.locator("performance-panel #perfHistoryPageInfo").inner_text()
    assert "Showing 1–23 of 23 runs" in info
    assert "Page 1 of 1" in info
    assert page.locator("performance-panel #perfHistoryPrev").is_disabled()
    assert page.locator("performance-panel #perfHistoryNext").is_disabled()


def test_lit_session_menu_logout_clears_session_and_shows_login(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base)
    page.wait_for_selector("queue-panel")
    page.evaluate("localStorage.setItem('hr-active-runner', 'saved-runner')")

    page.click("#sessionMenuBtn")
    page.wait_for_selector("#logoutBtn")
    page.click("#logoutBtn")
    page.wait_for_url(e2e_page.base + "/login")
    page.wait_for_selector("#main")
    assert "operator sign in" in page.locator("#main").inner_text()
    assert page.locator("#loginPassword").is_visible()
    assert page.evaluate("localStorage.getItem('hr-active-runner')") is None
    assert page.evaluate("fetch('/api/state').then((r) => r.status)") == 401


def test_lit_expired_session_shows_modal_and_ignores_escape(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base)
    page.wait_for_selector("queue-panel")

    # Invalidate the operator session server-side; the next API call the
    # app makes (loading the Runner tab) 401s and raises the expiry dialog.
    cookie = next(
        c for c in page.context.cookies() if c["name"] == e2e_page.app.auth.COOKIE_NAME
    )
    e2e_page.app.control.logout(cookie["value"])

    page.goto(e2e_page.base + "/#runner")
    page.wait_for_function(
        "document.querySelector('app-shell').shadowRoot"
        ".querySelector('modal-dialog').shadowRoot.querySelector('dialog').open"
    )
    assert "Operator session expired" in page.locator("modal-dialog .session-card").inner_text()
    assert page.locator(
        "modal-dialog .session-actions button", has_text="Sign in again"
    ).is_visible()

    # The dialog is not dismissible: Escape must not close it.
    page.keyboard.press("Escape")
    page.wait_for_timeout(250)
    assert page.evaluate(
        "document.querySelector('app-shell').shadowRoot"
        ".querySelector('modal-dialog').shadowRoot.querySelector('dialog').open"
    )


def test_lit_settings_sandbox_limits_category_renders_and_saves(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base + "/#settings/sandbox")
    page.wait_for_selector("settings-panel")
    page.wait_for_selector('[name="sandbox_memory_limit_mb"]')
    active = page.locator("settings-panel .settings-nav button.is-active").inner_text()
    assert "Sandbox & limits" in active

    for field in (
        "sandbox_runs",
        "sandbox_unshare_net",
        "sandbox_unshare_pid",
        "sandbox_memory_limit_mb",
        "sandbox_max_file_size_mb",
        "sandbox_cpu_seconds",
        "sandbox_max_procs",
        "sandbox_max_open_files",
        "sandbox_tmpfs_size_mb",
    ):
        assert page.locator(f'[name="{field}"]').count() == 1, field
    # The old Workspace section no longer duplicates confinement controls.
    page.goto(e2e_page.base + "/#settings/workspace")
    page.wait_for_selector("settings-panel")
    page.wait_for_timeout(200)
    assert page.locator('[name="sandbox_runs"]').count() == 0
    page.goto(e2e_page.base + "/#settings/sandbox")
    page.wait_for_selector('[name="sandbox_memory_limit_mb"]')

    page.fill('[name="sandbox_memory_limit_mb"]', "512")
    page.select_option('[name="sandbox_unshare_net"]', "all_runs")
    page.check('[name="sandbox_unshare_pid"]')
    page.click("#saveBtn")
    for _ in range(60):
        values = page.evaluate("fetch('/api/settings').then((r) => r.json()).then((d) => d.settings)")
        if (
            values.get("sandbox_memory_limit_mb") == 512
            and values.get("sandbox_unshare_net") == "all_runs"
            and values.get("sandbox_unshare_pid") is True
        ):
            break
        page.wait_for_timeout(100)
    else:
        raise AssertionError(f"sandbox limits were not saved: {values}")


def test_lit_performance_trends_show_min_and_max(e2e_page):
    import time

    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings({"perf_enabled": "1", "perf_sample_seconds": "3600"})
    app.deps.apply_performance_state()
    collector = app.deps.performance
    collector.stop()
    collector.reset()
    now = time.time()
    collector.perf.insert_sample(
        {"ts": now - 120, "cpu_pct": 11.0, "gpu_mem_used": 2 * 1024**3}
    )
    collector.perf.insert_sample(
        {"ts": now, "cpu_pct": 73.0, "gpu_mem_used": 4 * 1024**3}
    )

    page.goto(e2e_page.base + "/#performance")
    page.wait_for_selector('performance-panel [data-perf-trend="cpu"]')
    row = page.locator('performance-panel [data-perf-trend="cpu"]')
    assert "MAX" in row.inner_text() or "Max" in row.inner_text()
    assert "MIN" in row.inner_text() or "Min" in row.inner_text()
    assert page.locator("performance-panel #perfMin-cpu").inner_text() == "11%"
    assert page.locator("performance-panel #perfMax-cpu").inner_text() == "73%"

    vram_text = page.locator("performance-panel #perfVramChart").inner_text()
    assert "2.0 GB" in vram_text
    assert "4.0 GB" in vram_text
    vram_card = page.locator("performance-panel .perf-chart-card").bounding_box()
    columns = page.locator("performance-panel .perf-columns").bounding_box()
    assert vram_card is not None and columns is not None
    assert columns["y"] - (vram_card["y"] + vram_card["height"]) >= 12


def test_lit_runner_delete_keeps_shared_file_and_confirms_global_removal(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    (e2e_page.handoffs / "a.md").write_text("# A\n", encoding="utf-8")
    (e2e_page.handoffs / "b.md").write_text("# B\n", encoding="utf-8")
    app.store.sync_queue(e2e_page.handoffs)
    created = app.store.create_runner("Second", settings={}, queue=app.store.get_queue())
    runner_id = created["id"]

    dialogs: list[str] = []

    def accept_dialog(dialog):
        dialogs.append(dialog.message)
        dialog.accept()

    page.on("dialog", accept_dialog)
    page.goto(e2e_page.base)
    page.wait_for_selector("queue-panel .runner-select")
    page.select_option("queue-panel .runner-select", value=runner_id)
    page.wait_for_selector('queue-row:has-text("a.md")')

    row = page.locator("queue-row").filter(has_text="a.md").first
    row.locator('button[title="More actions"]').click()
    row.locator('.row-menu button:has-text("Delete")').click()
    page.wait_for_selector('queue-row:has-text("a.md")', state="detached")
    assert (e2e_page.handoffs / "a.md").is_file()
    assert "remain available" in dialogs[-1]
    assert "Default" in dialogs[-1]
    default_queue = app.store.get_queue()
    assert "a.md" in {entry["filename"] for entry in default_queue}

    page.select_option("queue-panel .runner-select", value="default")
    page.wait_for_selector('queue-row:has-text("a.md")')
    row = page.locator("queue-row").filter(has_text="a.md").first
    row.locator('button[title="More actions"]').click()
    row.locator('.row-menu button:has-text("Delete")').click()
    page.wait_for_selector('queue-row:has-text("a.md")', state="detached")
    assert "Delete handoff" in dialogs[-1]
    assert "not used by any other runner" in dialogs[-1]
    assert not (e2e_page.handoffs / "a.md").exists()
