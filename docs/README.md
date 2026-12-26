# Handoff Runner documentation

Handoff Runner is a local Flask + SQLite app for running ordered markdown
handoffs through an AI coding agent. It has no accounts, no hosted service, and
the Lit frontend ships prebuilt in `frontend/dist/`.

This documentation is organised by what you are trying to do.

## Start here

- **[Getting started](getting-started.md)** — install, configure a workdir, add
  handoffs, and run the safe preview.
- **[Running in Docker](docker.md)** — container vs bare-metal setup, GPU options,
  and what changes inside a container.
- **[Engines](engines.md)** — OpenCode Go, arbitrary CLI commands, and a local
  llama.cpp model.
- **[Queue, runner, and history](queue-and-runs.md)** — the day-to-day workflow,
  queue context, terminal controls, and run history.
- **[Settings and safety](settings.md)** — every setting, backups, bubblewrap,
  `--auto`, and the System panel.
- **[Performance tracking](performance.md)** — the opt-in Performance tab, what it
  samples, retention, `/healthz`, and Docker sensor mounts.
- **[Keyboard shortcuts](keyboard-shortcuts.md)** — the full shortcut list.
- **[Plugins and extension API](plugins.md)** — provider/importer/workflow contracts, manifests, configuration, and security.

## Reference

- **[API reference](api.md)** — JSON endpoints, request bodies, and SSE events.
- **[Architecture](architecture.md)** — components, data model, execution flow,
  and design decisions.
- **[Troubleshooting](troubleshooting.md)** — common setup, engine, and UI
  problems.

## What changed recently

The recent UI and engine pass added:

- a compact, contextual shell with sidebar navigation and the Run controls in the Queue/Runner panels;
- a viewport-bound runner terminal with internal scrolling;
- queue rows that show the last run and “changed since run” state;
- a mobile queue that is readable and reorderable;
- real history filters, search across handoff filenames, and per-run actions;
- labelled dialogs, with the session-expired modal built on a native `<dialog>` (focus trapping and safe initial focus);
- guarded settings with a sticky save bar and save-before-run handling;
- honest refresh/save feedback, toast actions, and undo for handoff delete;
- GPU-aware llama.cpp installation (CPU/Vulkan/CUDA/ROCm/Metal);
- a Hugging Face GGUF browser with download, resume, checksum, and VRAM fit
  estimates;
- a fourth **Local API** engine for existing OpenAI-compatible servers;
- an opt-in **Performance** tab with app/AI/GPU metrics, model throughput,
  run history, retention, `/healthz`, Docker sensor mounts, and a scheduled
  exporter/alert service;
- a modular provider/importer/workflow registry with bundled OpenCode, Markdown
  Tasks, and Plan-then-code plugins;
- **Import tasks**: preview a markdown plan or checklist as individual queue
  items, then add one or many, with optional URL loading;
- **Sub-steps and actions**: run a handoff as sequential tasks, insert backup
  checkpoint / change-agent / custom-command actions in the markdown editor,
  import a plan as one combined
  handoff, preview the task list, and override models per handoff or task;
- a Plugins view for enable/config/status, with manifest-based external extensions;
- MCP read-only tools now require explicit per-server or per-tool trust before
  they skip approval, so Context7/Tavily/GitHub read tools prompt in
  `auto_safe` until you opt in;
- lazy history item logs, per-run history deletion, `/api/system`, and
  `PUT /api/files/<name>`.

The detailed audit that drove the UI pass lives outside the app source; the
resulting behaviour is documented here.
