"""Best-effort inventory of Windows security products.

Used only for diagnostics: when a llama-server bind fails in a way that
points at per-process blocking, naming the installed products turns "your
antivirus is doing it" into an exact allowlist target.  Everything here is
wrapped to never raise — detection must not break the error path it
explains.  Returns ``[]`` off Windows.
"""
from __future__ import annotations

import subprocess
import sys


def _run(query: list[str], timeout: float = 8) -> str:
    try:
        proc = subprocess.run(
            query,
            capture_output=True,
            text=True,
            timeout=timeout,
            check=False,
        )
    except (OSError, subprocess.SubprocessError):
        return ""
    if proc.returncode != 0:
        return ""
    return proc.stdout or ""


def _parse_names(output: str) -> list[str]:
    names: list[str] = []
    for line in output.splitlines():
        text = line.strip().strip("\ufeff")
        if not text:
            continue
        lowered = text.lower()
        if lowered in {"displayname", "name"}:
            continue
        if "=" in text and lowered.split("=", 1)[0].strip() in {"displayname", "name"}:
            text = text.split("=", 1)[1].strip()
            if not text:
                continue
        if text not in names:
            names.append(text)
    return names


def windows_security_products() -> list[str]:
    """Display names of registered antivirus/firewall products, or ``[]``.

    Queries WMI SecurityCenter2 (the same source Windows Security uses for
    its provider list): first via PowerShell CIM (wmic is removed from
    current Windows 11), falling back to wmic itself.  Any failure — no
    PowerShell, locked-down CIM, non-Windows host — yields ``[]``.
    """
    if sys.platform != "win32":
        return []
    cim = _run(
        [
            "powershell",
            "-NoProfile",
            "-NonInteractive",
            "-Command",
            "Get-CimInstance -Namespace root/SecurityCenter2"
            " -ClassName AntiVirusProduct |"
            " Select-Object -ExpandProperty displayName;"
            " Get-CimInstance -Namespace root/SecurityCenter2"
            " -ClassName FirewallProduct |"
            " Select-Object -ExpandProperty displayName",
        ]
    )
    names = _parse_names(cim)
    if names:
        return names
    wmic = _run(
        [
            "wmic",
            r"/namespace:\\root\SecurityCenter2",
            "path",
            "AntiVirusProduct",
            "get",
            "displayName",
            "/format:list",
        ]
    )
    return _parse_names(wmic)
