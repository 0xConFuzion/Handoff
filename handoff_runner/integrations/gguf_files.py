"""Shared GGUF file helpers for model-source plugins (Hugging Face, ModelScope).

Both sources talk to a different hub API, but once a file list is normalised
into entry dicts (``name``/``size``/``sha256``/``quant``/``is_mmproj``/
``split``/``shard``) the interpretation is identical: repo-id validation,
quantisation scoring, shard-family grouping, and the JSON GET error mapping.
This module owns that shared half; each plugin keeps its endpoint shapes,
token lookup, and error class.
"""
from __future__ import annotations

import json
import re
import urllib.error
import urllib.request
from typing import Any

REPO_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_.-]{0,95}/[A-Za-z0-9][A-Za-z0-9_.-]{0,95}$")
SHARD_RE = re.compile(r"^(?P<prefix>.+)-(?P<index>\d{5})-of-(?P<count>\d{5})\.gguf$", re.I)
QUANT_RE = re.compile(r"(IQ\d+_[A-Z0-9]+|Q\d+_K_[SML]|Q\d+_K|Q\d+_\d|Q\d+_[A-Z0-9]+)", re.I)

_QUANT_SCORES = {
    "Q4_K_M": 100,
    "Q5_K_M": 95,
    "Q4_K_S": 90,
    "Q5_K_S": 85,
    "Q4_0": 80,
    "Q6_K": 75,
    "Q8_0": 60,
    "IQ4_XS": 88,
    "IQ4_NL": 86,
    "IQ3_XXS": 50,
    "Q3_K_M": 40,
    "Q2_K": 20,
}


def validate_repo(repo_id: str, error_cls: type[Exception], source_name: str) -> str:
    """Normalise a ``owner/repo`` id or raise ``error_cls``."""
    repo = str(repo_id or "").strip().strip("/")
    if not REPO_RE.match(repo):
        raise error_cls(f"Invalid {source_name} repository id.")
    return repo


def get_json(
    url: str,
    *,
    auth_token: str,
    error_cls: type[Exception],
    source_name: str,
    user_agent: str,
    timeout: int = 20,
) -> Any:
    """GET ``url`` as JSON with the source's bearer token and error mapping."""
    headers = {"User-Agent": user_agent, "Accept": "application/json"}
    if auth_token:
        headers["Authorization"] = f"Bearer {auth_token}"
    request = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            return json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        if exc.code == 401:
            raise error_cls(f"This model requires a {source_name} token.") from exc
        if exc.code == 404:
            raise error_cls(f"Model or file not found on {source_name}.") from exc
        if exc.code == 429:
            raise error_cls(f"{source_name} rate limit reached. Try again shortly.") from exc
        raise error_cls(f"{source_name} returned HTTP {exc.code}.") from exc
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        raise error_cls(f"Could not reach {source_name}: {exc}") from exc
    except json.JSONDecodeError as exc:
        raise error_cls(f"{source_name} returned invalid JSON.") from exc


def quant_label(text: str) -> str:
    """Best-effort quantisation label (e.g. ``Q4_K_M``) found in a filename."""
    match = QUANT_RE.search(text)
    return match.group(1).upper() if match else ""


def shard_info(name: str) -> dict[str, str] | None:
    """Shard family info for split-GGUF names like ``m-00001-of-00002.gguf``."""
    match = SHARD_RE.match(name)
    return match.groupdict() if match else None


def score_file(file: dict[str, Any]) -> int:
    """Preference score for a normalised file entry (higher is better)."""
    if file["is_mmproj"] or file["split"]:
        return -1000
    quant = file["quant"].upper()
    return _QUANT_SCORES.get(quant, 10)


def shard_group(files: list[dict[str, Any]], selected: dict[str, Any]) -> list[dict[str, Any]]:
    """All shards of ``selected``'s family in index order (or just itself)."""
    shard = selected.get("shard")
    if not shard:
        return [selected]
    prefix = shard["prefix"]
    count = shard["count"]
    group = [
        item for item in files
        if item.get("shard")
        and item["shard"].get("prefix") == prefix
        and item["shard"].get("count") == count
    ]
    group.sort(key=lambda item: item["shard"].get("index") or "")
    return group
