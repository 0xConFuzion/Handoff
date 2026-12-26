"""Hugging Face GGUF model search and download planning.

The plugin only talks to the Hugging Face API and describes what to fetch;
the core owns destination paths, resume, checksums, and progress.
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

API_BASE = "https://huggingface.co/api"
USER_AGENT = "HandoffRunner/1.4"


class HuggingFaceError(ModelSourceError):
    """A Hugging Face request failed."""


def token(config: dict[str, Any] | None = None) -> str:
    configured = str((config or {}).get("token") or "").strip()
    if configured:
        return configured
    return str(
        os.environ.get("HF_TOKEN")
        or os.environ.get("HUGGING_FACE_HUB_TOKEN")
        or ""
    ).strip()


def _get_json(url: str, config: dict[str, Any] | None = None, timeout: int = 20) -> Any:
    return get_json(
        url,
        auth_token=token(config),
        error_cls=HuggingFaceError,
        source_name="Hugging Face",
        user_agent=USER_AGENT,
        timeout=timeout,
    )


def validate_repo(repo_id: str) -> str:
    return _validate_repo(repo_id, HuggingFaceError, "Hugging Face")


def _file_entry(sibling: dict[str, Any]) -> dict[str, Any] | None:
    name = str(sibling.get("rfilename") or "")
    if not name.lower().endswith(".gguf"):
        return None
    lfs = sibling.get("lfs") or {}
    size = sibling.get("size") or lfs.get("size") or 0
    try:
        size = int(size)
    except (TypeError, ValueError):
        size = 0
    shard = shard_info(name)
    return {
        "name": name,
        "size": size,
        "sha256": (lfs.get("sha256") or "").lower() or None,
        "quant": quant_label(name),
        "is_mmproj": "mmproj" in name.lower(),
        "split": bool(shard),
        "shard": shard,
    }


def _safe_name(name: str) -> str:
    clean = Path(str(name)).name
    clean = re.sub(r"[^A-Za-z0-9 ._()+-]+", "-", clean).strip(" .-")
    return clean or "model.gguf"


def _resolve_url(repo: str, filename: str, revision: str = "main") -> str:
    safe_repo = validate_repo(repo)
    clean = _safe_name(filename)
    if clean != filename:
        raise HuggingFaceError("Invalid model filename.")
    return (
        "https://huggingface.co/"
        + urllib.parse.quote(safe_repo, safe="/")
        + "/resolve/"
        + urllib.parse.quote(revision or "main", safe="")
        + "/"
        + urllib.parse.quote(clean, safe="")
    )


class HuggingFaceSource(BaseModelSource):
    id = "huggingface"
    name = "Hugging Face"
    version = "1.0.0"
    description = "Search public GGUF repositories on Hugging Face and download models."
    storage_subdir = "huggingface"
    config_schema = [
        {
            "key": "token",
            "label": "Access token",
            "type": "secret",
            "optional": True,
            "placeholder": "hf_…",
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
        sort_map = {"downloads": "downloads", "likes": "likes", "recent": "lastModified"}
        params = {
            "filter": "gguf",
            "limit": str(limit),
            "skip": str(skip),
            "sort": sort_map.get(sort, "downloads"),
            "direction": "-1",
        }
        if query.strip():
            params["search"] = query.strip()[:120]
        url = API_BASE + "/models?" + urllib.parse.urlencode(params)
        data = _get_json(url, config)
        if not isinstance(data, list):
            raise HuggingFaceError("Unexpected Hugging Face search response.")
        results = []
        for item in data:
            if not isinstance(item, dict):
                continue
            repo_id = item.get("id") or item.get("modelId")
            if not repo_id:
                continue
            results.append(
                {
                    "id": repo_id,
                    "author": item.get("author") or str(repo_id).split("/")[0],
                    "downloads": item.get("downloads") or 0,
                    "likes": item.get("likes") or 0,
                    "pipeline_tag": item.get("pipeline_tag") or "",
                    "tags": item.get("tags") or [],
                    "last_modified": item.get("lastModified") or "",
                    "gated": item.get("gated") or False,
                    "private": bool(item.get("private")),
                    "library": item.get("library_name") or "",
                }
            )
        return {"models": results, "skip": skip, "limit": limit, "has_more": len(results) == limit}

    def model_detail(
        self, repo_id: str, config: dict[str, Any] | None = None
    ) -> dict[str, Any]:
        repo = validate_repo(repo_id)
        data = _get_json(
            f"{API_BASE}/models/{urllib.parse.quote(repo, safe='/')}?blobs=true", config
        )
        if not isinstance(data, dict):
            raise HuggingFaceError("Unexpected Hugging Face model response.")
        if data.get("private"):
            raise HuggingFaceError("This model is private.")
        gated = data.get("gated") or False
        if gated and not token(config):
            raise HuggingFaceError("This model is gated. Set a Hugging Face token to browse and download it.")
        files = [entry for entry in (_file_entry(item) for item in data.get("siblings", [])) if entry]
        files.sort(key=lambda item: (item["split"], -_score_file(item), item["name"].lower()))
        recommended = None
        for file in files:
            if not file["is_mmproj"] and not file["split"]:
                recommended = file["name"]
                break
        card = data.get("cardData") or {}
        license_name = card.get("license") or ""
        if isinstance(license_name, list):
            license_name = ", ".join(str(part) for part in license_name)
        tags = data.get("tags") or []
        return {
            "id": repo,
            "author": str(repo).split("/")[0],
            "downloads": data.get("downloads") or 0,
            "likes": data.get("likes") or 0,
            "pipeline_tag": data.get("pipeline_tag") or "",
            "license": str(license_name),
            "gated": gated,
            "private": bool(data.get("private")),
            "last_modified": data.get("lastModified") or "",
            "tags": tags[:40],
            "files": files,
            "recommended": recommended,
            "url": f"https://huggingface.co/{repo}",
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
            raise HuggingFaceError("That file is not part of this model.")
        if selected["is_mmproj"]:
            raise HuggingFaceError("This is a vision projector file, not a standalone model.")
        files = _shard_group(detail["files"], selected)
        plan = []
        for index, file in enumerate(files):
            plan.append(
                {
                    "url": _resolve_url(repo, file["name"]),
                    "filename": file["name"],
                    "size": int(file["size"] or 0),
                    "sha256": file.get("sha256"),
                    "primary": index == 0,
                }
            )
        return plan


MODEL_SOURCE = HuggingFaceSource()
