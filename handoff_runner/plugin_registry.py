"""Discovery and lifecycle for built-in providers, workflows, and plugins."""
from __future__ import annotations

import importlib.util
import json
import re
import sys
from pathlib import Path
from typing import Any

from handoff_runner import config

PLUGIN_ID_RE = re.compile(r"^[a-z0-9][a-z0-9_.-]{0,63}$")
API_VERSION = 1

KINDS = ("provider", "workflow", "importer", "service", "model_source", "tool_source")


def _truthy(value: Any) -> bool:
    return str(value).strip().lower() in {"1", "true", "on", "yes"}


SECRET_FIELD_TYPES = {"secret", "secret_textarea"}


def is_secret_field(field: dict[str, Any]) -> bool:
    """Whether a config-schema field holds a value the API must mask."""
    return str(field.get("type") or "") in SECRET_FIELD_TYPES


def _str_list(value: object) -> list[str]:
    if not isinstance(value, list):
        return []
    return [str(item) for item in value if isinstance(item, str) and str(item).strip()][:32]


class PluginRegistry:
    def __init__(
        self,
        plugins_dir: str | Path | None = None,
        settings: dict[str, Any] | None = None,
    ) -> None:
        self.plugins_dir = Path(plugins_dir or (config.BASE_DIR / "plugins"))
        self.providers: dict[str, Any] = {}
        self.workflows: dict[str, Any] = {}
        self.importers: dict[str, Any] = {}
        self.services: dict[str, Any] = {}
        self.model_sources: dict[str, Any] = {}
        self.tool_sources: dict[str, Any] = {}
        self.descriptors: list[dict[str, Any]] = []
        self.errors: list[dict[str, str]] = []
        self._manifests: dict[str, dict[str, Any]] = {}
        self._entries: dict[str, dict[str, Any]] = {}
        self._loaded: set[str] = set()
        self._failed: dict[str, str] = {}
        self.last_probes: dict[str, dict[str, Any]] = {}
        self.reload(settings)

    def reload(self, settings: dict[str, Any] | None = None) -> None:
        self.providers = {}
        self.workflows = {}
        self.importers = {}
        self.services = {}
        self.model_sources = {}
        self.tool_sources = {}
        self.descriptors = []
        self.errors = []
        self._manifests = {}
        self._entries = {}
        self._loaded = set()
        self._failed = {}
        self.last_probes = {}
        self._load_builtin_providers()
        self._load_plugins()
        # Only plugins enabled for the current settings are imported. Disabled
        # plugins keep their manifest descriptor and are loaded on demand.
        self.ensure_enabled_loaded(settings if settings is not None else {})

    def _mapping(self, kind: str) -> dict[str, Any]:
        return {
            "provider": self.providers,
            "workflow": self.workflows,
            "importer": self.importers,
            "service": self.services,
            "model_source": self.model_sources,
            "tool_source": self.tool_sources,
        }[kind]

    # -- built-ins -------------------------------------------------------
    def _load_builtin_providers(self) -> None:
        from handoff_runner.providers.cli import CliProvider
        from handoff_runner.providers.local_api import LocalApiProvider
        from handoff_runner.providers.local_llama import LocalLlamaProvider
        from handoff_runner.providers.preview import PreviewProvider

        for provider in (PreviewProvider(), CliProvider(), LocalLlamaProvider(), LocalApiProvider()):
            self.providers[provider.id] = provider
            self.descriptors.append(
                {
                    "id": provider.id,
                    "name": provider.name,
                    "version": provider.version,
                    "kind": "provider",
                    "description": provider.description,
                    "builtin": True,
                    "bundled": True,
                    "enabled": True,
                    "healthy": True,
                    "error": "",
                    "config_schema": provider.config_schema,
                    "permissions": list(getattr(provider, "permissions", []) or []),
                    "capabilities": list(getattr(provider, "capabilities", []) or []),
                }
            )

    # -- plugin discovery ------------------------------------------------
    def _load_plugins(self) -> None:
        if not self.plugins_dir.is_dir():
            return
        seen: set[str] = set()
        for folder in sorted(self.plugins_dir.iterdir()):
            if not folder.is_dir() or folder.name.startswith("."):
                continue
            manifest_path = folder / "plugin.json"
            if not manifest_path.is_file():
                continue
            manifest: dict[str, Any] | None = None
            try:
                manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
                if not isinstance(manifest, dict):
                    raise ValueError("plugin.json must contain an object")
                plugin_id = str(manifest.get("id") or "")
                if not PLUGIN_ID_RE.match(plugin_id):
                    raise ValueError("invalid plugin id")
                if plugin_id in seen:
                    raise ValueError("duplicate plugin id")
                seen.add(plugin_id)
                if any(plugin_id in self._mapping(kind) for kind in KINDS):
                    raise ValueError("plugin id collides with a built-in")
                if int(manifest.get("api_version") or 0) != API_VERSION:
                    raise ValueError(f"unsupported plugin api_version (expected {API_VERSION})")
                kind = str(manifest.get("kind") or "")
                if kind not in KINDS:
                    raise ValueError(
                        "kind must be provider, workflow, importer, service, "
                        "model_source, or tool_source"
                    )
                entry_name = str(manifest.get("entry") or "plugin.py")
                entry = (folder / entry_name).resolve()
                try:
                    entry.relative_to(folder.resolve())
                except ValueError as exc:
                    raise ValueError("entry path escapes the plugin folder") from exc
                if not entry.is_file():
                    raise ValueError("entry file not found")
                # Static metadata lets disabled plugins be described without
                # importing (executing) their module. Plugins may omit these
                # fields; the descriptor is refreshed when the module loads.
                config_schema = manifest.get("config_schema") or []
                if not isinstance(config_schema, list) or not all(
                    isinstance(field, dict) for field in config_schema
                ):
                    raise ValueError("config_schema must be a list of objects")
                config_actions = manifest.get("config_actions") or []
                if not isinstance(config_actions, list) or not all(
                    isinstance(action, dict) for action in config_actions
                ):
                    raise ValueError("config_actions must be a list of objects")
                hooks = _str_list(manifest.get("hooks"))
                descriptor = {
                    "id": plugin_id,
                    "name": str(manifest.get("name") or plugin_id),
                    "version": str(manifest.get("version") or ""),
                    "kind": kind,
                    "description": str(manifest.get("description") or ""),
                    "builtin": False,
                    "bundled": plugin_id in {
                        "opencode",
                        "plan-then-code",
                        "markdown-tasks",
                        "huggingface",
                        "modelscope",
                        "mcp-context7",
                        "mcp-tavily",
                        "mcp-github",
                        "mcp-playwright",
                        "mcp-taskmanager",
                    },
                    "enabled": True,
                    "healthy": True,
                    "error": "",
                    "config_schema": config_schema,
                    "config_actions": config_actions,
                    "hooks": hooks,
                    # SEC-10: permission/capability declarations. Manifests
                    # may declare what a plugin can do (network, filesystem,
                    # subprocess, ...). Surfaced in the API so the operator can
                    # review the trust boundary before enabling.
                    "permissions": _str_list(manifest.get("permissions")),
                    "capabilities": _str_list(manifest.get("capabilities")),
                    "manifest": manifest,
                    "path": str(folder),
                }
                self._manifests[plugin_id] = manifest
                self._entries[plugin_id] = {
                    "plugin_id": plugin_id,
                    "folder": folder,
                    "manifest": manifest,
                    "kind": kind,
                    "entry": entry,
                    "module_name": "handoff_plugin_" + re.sub(r"[^a-z0-9_]", "_", plugin_id),
                    "descriptor": descriptor,
                }
                self.descriptors.append(descriptor)
            except Exception as exc:  # noqa: BLE001 - a bad plugin must not break the app
                safe_manifest = manifest if isinstance(manifest, dict) else {}
                plugin_id = str(safe_manifest.get("id") or folder.name)
                message = str(exc)
                self.errors.append({"id": plugin_id, "error": message})
                self.descriptors.append(
                    {
                        "id": plugin_id,
                        "name": str(safe_manifest.get("name") or plugin_id),
                        "version": str(safe_manifest.get("version") or ""),
                        "kind": str(safe_manifest.get("kind") or "unknown"),
                        "description": "",
                        "builtin": False,
                        "bundled": False,
                        "enabled": False,
                        "healthy": False,
                        "error": message,
                        "config_schema": [],
                    }
                )

    # -- lazy loading ----------------------------------------------------
    def _mark_failed(self, entry: dict[str, Any], exc: Exception) -> None:
        plugin_id = entry["plugin_id"]
        message = str(exc)
        self._loaded.discard(plugin_id)
        if plugin_id not in self._failed:
            self._failed[plugin_id] = message
            self.errors.append({"id": plugin_id, "error": message})
        descriptor = entry["descriptor"]
        descriptor.update(
            {
                "description": "",
                "builtin": False,
                "bundled": False,
                "enabled": False,
                "healthy": False,
                "error": message,
                "config_schema": [],
                "config_actions": [],
                "hooks": [],
            }
        )

    def _ensure_loaded(self, plugin_id: str) -> bool:
        """Import a plugin module on first use. Disabled plugins stay untouched."""
        if plugin_id in self._loaded:
            return True
        if plugin_id in self._failed:
            return False
        entry = self._entries.get(plugin_id)
        if entry is None:
            return False
        manifest = entry["manifest"]
        kind = entry["kind"]
        module_name = entry["module_name"]
        try:
            spec = importlib.util.spec_from_file_location(module_name, entry["entry"])
            if spec is None or spec.loader is None:
                raise ValueError("could not create an import spec")
            module = importlib.util.module_from_spec(spec)
            # Register before exec: dataclasses (and pickling) look the
            # owning module up in sys.modules while the class is created.
            sys.modules[module_name] = module
            try:
                spec.loader.exec_module(module)
            except BaseException:
                sys.modules.pop(module_name, None)
                raise
            if kind == "importer":
                instance = getattr(module, "IMPORTER", None)
                if instance is None:
                    raise ValueError("plugin.py must export IMPORTER for an importer plugin")
            elif kind == "service":
                instance = getattr(module, "SERVICE", None)
                if instance is None:
                    raise ValueError("plugin.py must export SERVICE for a service plugin")
            elif kind == "model_source":
                instance = getattr(module, "MODEL_SOURCE", None)
                if instance is None:
                    raise ValueError("plugin.py must export MODEL_SOURCE for a model source plugin")
            elif kind == "tool_source":
                instance = getattr(module, "TOOL_SOURCE", None)
                if instance is None:
                    raise ValueError("plugin.py must export TOOL_SOURCE for a tool source plugin")
            else:
                instance = getattr(module, "PROVIDER", None) or getattr(module, "WORKFLOW", None)
                if instance is None:
                    raise ValueError("plugin.py must export PROVIDER or WORKFLOW")
            object_id = str(getattr(instance, "id", ""))
            if object_id != plugin_id:
                raise ValueError(f"plugin object id “{object_id}” does not match manifest id “{plugin_id}”")
            config_schema = getattr(instance, "config_schema", []) or []
            if not isinstance(config_schema, list) or not all(
                isinstance(field, dict) for field in config_schema
            ):
                raise ValueError("config_schema must be a list of objects")
            config_actions = getattr(instance, "config_actions", []) or []
            if not isinstance(config_actions, list) or not all(
                isinstance(action, dict) for action in config_actions
            ):
                raise ValueError("config_actions must be a list of objects")
            hooks = _str_list(getattr(instance, "hooks", []))
        except Exception as exc:  # noqa: BLE001 - report, never crash the app
            sys.modules.pop(module_name, None)
            self._mark_failed(entry, exc)
            return False

        descriptor = entry["descriptor"]
        # For loaded modules the instance is authoritative; the static manifest
        # copy only carries hidden-plugin metadata before this point.
        descriptor["config_schema"] = config_schema
        descriptor["config_actions"] = config_actions
        descriptor["hooks"] = hooks
        if not manifest.get("name"):
            descriptor["name"] = str(getattr(instance, "name", plugin_id))
        if not manifest.get("version"):
            descriptor["version"] = str(getattr(instance, "version", ""))
        if not manifest.get("description"):
            descriptor["description"] = str(getattr(instance, "description", ""))
        self._mapping(kind)[plugin_id] = instance
        self._loaded.add(plugin_id)
        return True

    def ensure_enabled_loaded(self, settings: dict[str, Any]) -> None:
        """Load every enabled plugin once; disabled code is never imported."""
        for plugin_id in list(self._entries):
            if plugin_id in self._loaded or plugin_id in self._failed:
                continue
            if self.is_enabled(plugin_id, settings):
                self._ensure_loaded(plugin_id)

    # -- lookup ----------------------------------------------------------
    def _instance(self, kind: str, plugin_id: str) -> Any | None:
        mapping = self._mapping(kind)
        if plugin_id in mapping:
            return mapping[plugin_id]
        entry = self._entries.get(plugin_id)
        if entry is None or entry["kind"] != kind:
            return None
        self._ensure_loaded(plugin_id)
        return mapping.get(plugin_id)

    def provider(self, provider_id: str) -> Any | None:
        return self._instance("provider", provider_id)

    def workflow(self, workflow_id: str) -> Any | None:
        return self._instance("workflow", workflow_id)

    def importer(self, importer_id: str) -> Any | None:
        return self._instance("importer", importer_id)

    def service(self, service_id: str) -> Any | None:
        return self._instance("service", service_id)

    def model_source(self, source_id: str) -> Any | None:
        return self._instance("model_source", source_id)

    def tool_source(self, source_id: str) -> Any | None:
        return self._instance("tool_source", source_id)

    def has_plugin(self, plugin_id: str, kind: str | None = None) -> bool:
        """Whether a plugin is known without importing its module."""
        if plugin_id in self._failed:
            return False
        mapping = self._mapping(kind) if kind in KINDS else None
        if mapping is not None and plugin_id in mapping:
            return True
        if plugin_id in self._loaded:
            # Once loaded, the mapping is authoritative. Tests and callers
            # remove entries from it to simulate an unavailable plugin.
            if kind is None:
                return any(plugin_id in self._mapping(name) for name in KINDS)
            return False
        entry = self._entries.get(plugin_id)
        if entry is not None and (kind is None or entry["kind"] == kind):
            return True
        if kind is None:
            return any(plugin_id in self._mapping(name) for name in KINDS)
        return False

    def provider_known(self, provider_id: str) -> bool:
        return self.has_plugin(provider_id, "provider")

    def importer_known(self, importer_id: str) -> bool:
        return self.has_plugin(importer_id, "importer")

    def is_enabled(self, plugin_id: str, settings: dict[str, Any]) -> bool:
        if plugin_id in {"preview", "cli", "local", "api"}:
            return True
        if plugin_id in self._failed:
            return False
        # The runner derives this map from the saved settings, so it already
        # reflects every UI toggle (including the special plan_then_code key).
        states = settings.get("plugin_states")
        if isinstance(states, dict) and plugin_id in states:
            return bool(states[plugin_id])
        if plugin_id == "plan-then-code":
            return _truthy(settings.get("plan_then_code", "0"))
        key = f"plugin.{plugin_id}.enabled"
        if key in settings:
            return _truthy(settings[key])
        manifest = self._manifests.get(plugin_id) or {}
        return bool(manifest.get("enabled_by_default", False))

    def provider_enabled(self, provider_id: str, settings: dict[str, Any]) -> bool:
        return self.is_enabled(provider_id, settings)

    def enabled_provider(self, provider_id: str, settings: dict[str, Any]) -> Any | None:
        """Return a provider only when enabled, loading it at most once."""
        if not self.provider_enabled(provider_id, settings):
            return None
        return self.provider(provider_id)

    def _enabled_instances(self, kind: str, settings: dict[str, Any]) -> list[Any]:
        self.ensure_enabled_loaded(settings)
        mapping = self._mapping(kind)
        ids = [
            plugin_id
            for plugin_id, entry in self._entries.items()
            if entry["kind"] == kind
        ]
        for plugin_id in mapping:
            if plugin_id not in ids and plugin_id not in self._failed:
                ids.append(plugin_id)
        enabled: list[Any] = []
        for plugin_id in ids:
            if not self.is_enabled(plugin_id, settings):
                continue
            instance = mapping.get(plugin_id)
            if instance is None and plugin_id in self._entries:
                if self._ensure_loaded(plugin_id):
                    instance = mapping.get(plugin_id)
            if instance is not None:
                enabled.append(instance)
        return enabled

    def enabled_workflows(self, settings: dict[str, Any]) -> list[Any]:
        workflows = self._enabled_instances("workflow", settings)
        workflows.sort(key=lambda item: int((self._manifests.get(item.id) or {}).get("order", 0)))
        return workflows

    def enabled_services(self, settings: dict[str, Any]) -> list[Any]:
        services = self._enabled_instances("service", settings)
        services.sort(key=lambda item: int((self._manifests.get(item.id) or {}).get("order", 0)))
        return services

    def enabled_model_sources(self, settings: dict[str, Any]) -> list[Any]:
        return self._enabled_instances("model_source", settings)

    def enabled_tool_sources(
        self, settings: dict[str, Any]
    ) -> list[tuple[Any, dict[str, Any]]]:
        """Return ``(source, config)`` pairs for enabled tool-source plugins.

        ``settings`` is either the raw settings table or the runner's options
        dict. The runner carries a ``plugin_states`` map so a toggle saved in
        the UI is honoured without copying every ``plugin.*.enabled`` key into
        the options.
        """
        output: list[tuple[Any, dict[str, Any]]] = []
        for source in self._enabled_instances("tool_source", settings):
            output.append((source, self.config_for(source.id, settings)))
        return output

    def close_tool_sources(self) -> None:
        """Stop MCP server children owned by tool-source plugins."""
        for source in list(self.tool_sources.values()):
            close = getattr(source, "close", None)
            if not callable(close):
                continue
            try:
                close()
            except Exception:  # noqa: BLE001 - shutdown must never fail
                pass

    # -- settings/config -------------------------------------------------
    def _namespace_key(self, plugin_id: str, key: str) -> str:
        if self._manifests.get(plugin_id, {}).get("builtin_config") or plugin_id == "opencode":
            return key
        return f"plugin.{plugin_id}.{key}"

    def setting_key(self, plugin_id: str, key: str) -> str:
        return self._namespace_key(plugin_id, key)

    def config_for(self, plugin_id: str, settings: dict[str, Any]) -> dict[str, Any]:
        self.ensure_enabled_loaded(settings)
        descriptor = next((item for item in self.descriptors if item["id"] == plugin_id), None)
        if not descriptor:
            return {}
        # Callers either pass the raw settings table (flat
        # ``plugin.<id>.<field>`` keys) or the runner's options dict, which
        # carries the same values in a nested ``plugin_config`` map.
        nested = settings.get("plugin_config")
        plugin_config = nested.get(plugin_id) if isinstance(nested, dict) else None
        if not isinstance(plugin_config, dict):
            plugin_config = {}
        config: dict[str, Any] = {}
        for field in descriptor.get("config_schema", []):
            key = str(field.get("key") or "")
            if not key:
                continue
            setting_key = self._namespace_key(plugin_id, key)
            value = settings.get(setting_key)
            if value is None:
                value = plugin_config.get(key)
            if value is None:
                value = field.get("default")
            config[key] = value if value is not None else ""
        # Tool-source defaults may reference the run workdir ({workdir}).
        if self._manifests.get(plugin_id, {}).get("kind") == "tool_source":
            workdir = settings.get("workdir")
            if workdir:
                config["workdir"] = workdir
        return config

    def config_map(self, settings: dict[str, Any]) -> dict[str, dict[str, Any]]:
        self.ensure_enabled_loaded(settings)
        return {item["id"]: self.config_for(item["id"], settings) for item in self.descriptors}

    def config_keys(self) -> set[str]:
        keys: set[str] = set()
        for descriptor in self.descriptors:
            plugin_id = descriptor["id"]
            if descriptor.get("builtin"):
                continue
            keys.add(f"plugin.{plugin_id}.enabled")
            for field in descriptor.get("config_schema", []):
                key = str(field.get("key") or "")
                if key:
                    keys.add(self._namespace_key(plugin_id, key))
        return keys

    def secret_keys(self) -> set[str]:
        keys: set[str] = set()
        for descriptor in self.descriptors:
            for field in descriptor.get("config_schema", []):
                if is_secret_field(field):
                    key = str(field.get("key") or "")
                    if key:
                        keys.add(self._namespace_key(descriptor["id"], key))
        return keys

    def descriptors_for(self, settings: dict[str, Any], kind: str | None = None) -> list[dict[str, Any]]:
        self.ensure_enabled_loaded(settings)
        output = []
        for descriptor in self.descriptors:
            if kind and descriptor.get("kind") != kind:
                continue
            item = dict(descriptor)
            item["enabled"] = self.is_enabled(item["id"], settings) if not item.get("builtin") else True
            if item.get("kind") == "tool_source":
                item["last_probe"] = self.last_probes.get(item["id"])
            output.append(item)
        return output

    def workflow_config(self, workflow_id: str, settings: dict[str, Any]) -> dict[str, Any]:
        return self.config_for(workflow_id, settings)
