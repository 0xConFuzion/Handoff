"""Lit Playwright coverage: import a repository into the workspace and restore it.

The app and browser share the temp tree, so a local bare repository is
imported through Settings -> Workspace, then the pre-import backup is restored
through the Lit confirmation dialog.
"""
from __future__ import annotations

import shutil
import subprocess
import time
from pathlib import Path

import pytest

pytestmark = [
    pytest.mark.e2e,
    pytest.mark.skipif(shutil.which("git") is None, reason="git is required"),
]


def _git(repo: Path, *args: str) -> str:
    return subprocess.run(
        ["git", *args], cwd=repo, capture_output=True, text=True, check=True
    ).stdout.strip()


def _bare_repo(tmp_path: Path) -> Path:
    source = tmp_path / "source"
    source.mkdir()
    _git(source, "init", "-q", "-b", "main")
    _git(source, "config", "user.email", "test@example.com")
    _git(source, "config", "user.name", "Test")
    (source / "README.md").write_text("hello\n", encoding="utf-8")
    _git(source, "add", ".")
    _git(source, "commit", "-q", "-m", "initial")
    bare = tmp_path / "repo.git"
    subprocess.run(
        ["git", "clone", "-q", "--bare", str(source), str(bare)],
        check=True,
        capture_output=True,
    )
    return bare


def _wait_text(page, selector: str, needle: str, timeout: float = 60.0) -> str:
    deadline = time.monotonic() + timeout
    text = ""
    while time.monotonic() < deadline:
        text = page.locator(selector).inner_text()
        if needle in text:
            return text
        page.wait_for_timeout(100)
    raise AssertionError(f"{selector} did not contain {needle!r}; got {text!r}")


def test_lit_import_repository_and_restore_round_trip(e2e_page):
    page = e2e_page.page
    tmp_path = e2e_page.tmp
    bare = _bare_repo(tmp_path)
    target = tmp_path / "repo"
    target.mkdir()
    (target / "old.txt").write_text("old\n", encoding="utf-8")

    page.goto(e2e_page.base + "/#settings/workspace")
    page.wait_for_selector("settings-panel")
    page.wait_for_selector("#workspaceRepoUrl")
    page.fill("#workspaceRepoUrl", f"file://{bare}")
    page.click("#workspaceImportBtn")

    _wait_text(page, "#workspaceImportMeta", "Imported")
    assert (target / "README.md").read_text(encoding="utf-8") == "hello\n"
    assert not (target / "old.txt").exists()

    deadline = time.monotonic() + 10
    while time.monotonic() < deadline:
        if (
            page.locator('[name="workdir"]').input_value() == str(target)
            and page.locator('[name="workspace_root"]').input_value() == str(tmp_path)
        ):
            break
        page.wait_for_timeout(100)
    else:
        raise AssertionError("workspace settings fields did not mirror the imported paths")

    restore = page.locator(".workspace-backup button:has-text('Restore')").first
    restore.wait_for(state="visible")
    restore.click()
    page.wait_for_selector("settings-panel .modal")
    assert "Restore workspace backup?" in page.locator("settings-panel .modal").inner_text()
    page.click("settings-panel .modal .modal-foot button:has-text('Restore')")

    _wait_text(page, "#workspaceImportMeta", "Restored")
    assert (target / "old.txt").read_text(encoding="utf-8") == "old\n"
