"""ModelScope GGUF model search and download planning.

Verified against the public ModelScope hub API:
- search:  GET {endpoint}/openapi/v1/models?search=&library=gguf&sort=...
- files:   GET {endpoint}/api/v1/models/{repo}/repo/files?Revision=master&Recursive=true
- download: GET {endpoint}/api/v1/models/{repo}/repo?Revision=master&FilePath=...

The plugin only describes what to fetch; the core owns destination paths,
resume, checksums, and progress.
"""
from __future__ import annotations

import os
import re
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

from handoff_runner.integrations.gguf_files import (
    get_json,
    quant_label,
    shard_info,
)
from handoff_runner.integrations.gguf_files import score_file as _score_file
from handoff_runner.integrations.gguf_files import shard_group as _shard_group
from handoff_runner.integrations.gguf_files import validate_repo as _validate_repo
from handoff_runner.plugin_api import BaseModelSource, ModelSourceError

ENDPOINT = "https://www.modelscope.cn"
USER_AGENT = "HandoffRunner/1.4"
REVISION = "master"


class ModelScopeError(ModelSourceError):
    """A ModelScope request failed."""


def token(config: dict[str, Any] | None = None) -> str:
    configured = str((config or {}).get("token") or "").strip()
    if configured:
        return configured
    return str(os.environ.get("MODELSCOPE_API_TOKEN") or "").strip()


def _get_json(url: str, config: dict[str, Any] | None = None, timeout: int = 20) -> Any:
    return get_json(
        url,
        auth_token=token(config),
        error_cls=ModelScopeError,
        source_name="ModelScope",
        user_agent=USER_AGENT,
        timeout=timeout,
    )


def validate_repo(repo_id: str) -> str:
    return _validate_repo(repo_id, ModelScopeError, "ModelScope")


def _flat_name(path: str) -> str:
    """Flatten a repo-relative path into one safe destination filename."""
    parts = [part for part in Path(str(path)).parts if part not in {"", "."}]
    if not parts or ".." in parts:
        raise ModelScopeError("Invalid ModelScope file path.")
    name = "__".join(parts)
    return re.sub(r"[^A-Za-z0-9 ._()+-]+", "-", name).strip(" .-") or "model.gguf"


def _file_entry(entry: dict[str, Any]) -> dict[str, Any] | None:
    path = str(entry.get("Path") or entry.get("Name") or "")
    if str(entry.get("Type") or "blob") != "blob" or not path.lower().endswith(".gguf"):
        return None
    try:
        size = int(entry.get("Size") or 0)
    except (TypeError, ValueError):
        size = 0
    name = Path(path).name
    shard = shard_info(name)
    return {
        "name": _flat_name(path),
        "path": path,
        "size": size,
        "sha256": (str(entry.get("Sha256") or "").strip().lower() or None),
        "quant": quant_label(path),
        "is_mmproj": "mmproj" in name.lower(),
        "split": bool(shard),
        "shard": shard,
    }


def file_download_url(repo: str, path: str, revision: str = REVISION) -> str:
    safe_repo = validate_repo(repo)
    clean = str(Path(path))
    if not clean or ".." in Path(clean).parts:
        raise ModelScopeError("Invalid ModelScope file path.")
    return (
        ENDPOINT
        + "/api/v1/models/"
        + urllib.parse.quote(safe_repo, safe="/")
        + "/repo?Revision="
        + urllib.parse.quote(revision, safe="")
        + "&FilePath="
        + urllib.parse.quote_plus(clean)
    )


class ModelScopeSource(BaseModelSource):
    id = "modelscope"
    name = "ModelScope"
    version = "1.0.0"
    description = "Search GGUF repositories on ModelScope and download models."
    storage_subdir = "modelscope"
    config_schema = [
        {
            "key": "token",
            "label": "Access token",
            "type": "secret",
            "optional": True,
            "placeholder": "ModelScope API token",
        },
    ]

    def search(
        self,
        query: str = "",
        sort: str = "downloads",
        skip: int = 0,
        limit: int = 30,
        config: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        limit = max(1, min(int(limit or 30), 60))
        skip = max(0, int(skip or 0))
        sort_map = {"downloads": "downloads", "likes": "likes", "recent": "last_modified"}
        params = {
            "library": "gguf",
            "page_size": str(limit),
            "page_number": str(skip // limit + 1),
            "sort": sort_map.get(sort, "downloads"),
        }
        if query.strip():
            params["search"] = query.strip()[:120]
        url = ENDPOINT + "/openapi/v1/models?" + urllib.parse.urlencode(params)
        payload = _get_json(url, config)
        data = payload.get("data") if isinstance(payload, dict) else None
        if not isinstance(data, dict) or not isinstance(data.get("models"), list):
            raise ModelScopeError("Unexpected ModelScope search response.")
        total = int(data.get("total_count") or 0)
        results = []
        for item in data["models"]:
            if not isinstance(item, dict) or not item.get("id"):
                continue
            repo_id = str(item["id"])
            tasks = item.get("tasks") or []
            results.append(
                {
                    "id": repo_id,
                    "author": repo_id.split("/")[0],
                    "downloads": item.get("downloads") or 0,
                    "likes": item.get("likes") or 0,
                    "pipeline_tag": str(tasks[0]) if tasks else "",
                    "tags": item.get("tags") or [],
                    "last_modified": item.get("last_modified") or "",
                    "gated": bool(item.get("gated")),
                    "private": bool(item.get("private")),
                    "library": "gguf",
                }
            )
        return {
            "models": results,
            "skip": skip,
            "limit": limit,
            "has_more": bool(total) and skip + len(results) < total,
        }

    def model_detail(
        self, repo_id: str, config: dict[str, Any] | None = None
    ) -> dict[str, Any]:
        repo = validate_repo(repo_id)
        url = (
            f"{ENDPOINT}/api/v1/models/{urllib.parse.quote(repo, safe='/')}"
            f"/repo/files?Revision={REVISION}&Recursive=true"
        )
        payload = _get_json(url, config)
        data = payload.get("Data") if isinstance(payload, dict) else None
        entries = data.get("Files") if isinstance(data, dict) else None
        if not isinstance(entries, list):
            raise ModelScopeError("Unexpected ModelScope model response.")
        files = [entry for entry in (_file_entry(item) for item in entries) if entry]
        files.sort(key=lambda item: (item["split"], -_score_file(item), item["name"].lower()))
        recommended = None
        for file in files:
            if not file["is_mmproj"] and not file["split"]:
                recommended = file["name"]
                break
        return {
            "id": repo,
            "author": str(repo).split("/")[0],
            "downloads": 0,
            "likes": 0,
            "pipeline_tag": "",
            "license": "",
            "gated": False,
            "private": False,
            "last_modified": "",
            "tags": [],
            "files": files,
            "recommended": recommended,
            "url": f"{ENDPOINT}/models/{repo}",
            "token_set": bool(token(config)),
        }

    def download_plan(
        self,
        repo_id: str,
        filename: str,
        config: dict[str, Any] | None = None,
    ) -> list[dict[str, Any]]:
        repo = validate_repo(repo_id)
        detail = self.model_detail(repo, config)
        selected = next((file for file in detail["files"] if file["name"] == filename), None)
        if selected is None:
            raise ModelScopeError("That file is not part of this model.")
        if selected["is_mmproj"]:
            raise ModelScopeError("This is a vision projector file, not a standalone model.")
        files = _shard_group(detail["files"], selected)
        plan = []
        for index, file in enumerate(files):
            plan.append(
                {
                    "url": file_download_url(repo, file["path"]),
                    "filename": file["name"],
                    "size": int(file["size"] or 0),
                    "sha256": file.get("sha256"),
                    "primary": index == 0,
                }
            )
        return plan


MODEL_SOURCE = ModelScopeSource()
