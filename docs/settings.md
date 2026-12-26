# Settings and safety

Settings are saved explicitly. The sticky bar at the top of the Settings screen
shows **All changes saved** or **Unsaved changes**, with **Discard** and **Save
settings** actions.

Changes are guarded:

- Switching tabs with unsaved settings opens a Save / Discard / Cancel dialog.
- Closing or reloading the page triggers the browser's unsaved-changes prompt.
- Starting a run asks whether to save first.
- `Ctrl`/`Cmd` + `S` saves.

`Discard` restores the last saved values.

## Execution engine

### Model profiles

A profile is a named set of engine and model settings kept in a file that git
ignores, so every machine can use its own paths without touching the repo:

```text
data/model-profiles.json
```

Set `HANDOFF_MODEL_PROFILES` to an absolute path to keep the file elsewhere
(for example a dotfiles checkout). Start from
[`docs/model-profiles.example.json`](model-profiles.example.json). The file is
optional; without it the engine and model fields work as before.

```json
{
  "active": "local-16gb",
  "profiles": {
    "local-16gb": {
      "label": "Radeon 16 GB",
      "engine": "local",
      "settings": {
        "model_path": "/models/coder-14b.gguf",
        "local_plan_model": "/models/planner-8b.gguf",
        "llama_ctx": 16384,
        "llama_extra_args": "-fa on --cache-reuse 256"
      }
    }
  }
}
```

- The **Model profile** selector at the top of Execution engine fills the form
  from a profile; nothing is saved until you press **Save settings**, and
  **Reload profiles** re-reads the file without restarting the app.
- An `active` profile is applied at startup whenever the file's content changed
  since the last start. Later UI edits stick until the file changes again. This
  is how one checkout can serve, for example, a 16 GB desktop and a CPU-only
  laptop with separate files.
- Profiles may set the engine plus model, plan-model, binary, context, GPU
  layer, thread, and generation fields. Workspace, safety, and secret settings
  (including `api_key`) are ignored, so the file is safe to keep out of git and
  to share between machines.
- Unknown keys, invalid numbers, and undefined `active` names are reported by
  `GET /api/model-profiles` and shown under the selector; the app still starts.

### OpenCode Go

| Setting | Meaning |
| --- | --- |
| `opencode` binary | Command or absolute path |
| Go model | `provider/model` from `opencode models` |
| Agent | Agent used for the code pass |
| Plan agent | Agent used for the read-only planning pass |
| Plan model | Optional `provider/model` used only for the planning pass |
| Auto-approve tool actions | Adds `--auto` |
| Attach file instead of inlining | Uses `--file` |
| Show thinking blocks | Adds `--thinking` so model reasoning appears in output |

**Refresh models** reports success or failure honestly. If the account is not
signed in, the note explains what to run.

**Auto-approve** is the highest-risk setting. Turning it on requires

1. an explicit confirmation dialog, and
2. a persistent amber warning in the panel.

The switch itself uses an amber track when enabled.

**Plan agent** and **Plan model** are only shown when **Plan first, then code**
is on.

### Custom CLI

Enter a command template. Placeholders are shell-quoted. Presets are offered for
each detected CLI plus a safe `cat {file}` preview.

**Preview command** shows the exact command for the first queued handoff
without executing it.

### Local llama.cpp

The toolchain card detects the platform/GPU and offers compatible llama.cpp
variants:

- CPU
- Vulkan (NVIDIA/AMD/Intel)
- CUDA 12/13 (NVIDIA), with optional bundled runtime
- ROCm (AMD)
- Metal (macOS)

**Download llama.cpp** installs into `data/tools/llama.cpp/`, verifies the
release SHA-256, tests the binary, and selects it automatically. GPU installs
set GPU layers to `99`; CPU installs set `0`.

**Browse models** opens the **Models** tab: local GGUF inventory with sizes,
the GGUF browser for every enabled model source, and download progress.
Downloaded models go under the configured models folder
(`models/<source>/<author>/<repo>/`; Hugging Face uses `models/huggingface/`).
Downloads support resume and checksum verification, and show a VRAM fit
estimate when GPU memory is known.

Set the binary and model, then start the server from the status card.

Basic fields:

- llama-server binary
- Model file
- Plan model (optional, plan-then-code only; a smaller GGUF that is loaded for
  the planning pass and swapped back out for coding)
- Models folder
- Port

**Thinking** controls reasoning for chat templates that support it:

| Setting | Meaning |
| --- | --- |
| Thinking | `auto` (template/server default), `on` (`--reasoning on`), or `off` (`--reasoning off`) |
| Thinking effort | Optional `--reasoning-effort`: `minimal`, `low`, `medium`, `high`, `xhigh`, or `max` |
| Thinking budget | Optional `--reasoning-budget` token cap; `-1` is unrestricted, `0` ends thinking immediately |
| Thinking format | Optional `--reasoning-format`: `none`, `deepseek`, or `deepseek-legacy` |

Unsupported flags are skipped automatically for older llama.cpp builds.

**Advanced model options** contains threads, extra args, the system prompt,
temperature, max tokens, and sampling (seed, top-k, top-p, repeat penalty).
**Server tuning** contains the launch flags: flash attention, KV cache types,
batch/micro-batch, parallel slots, Jinja, mmap/mlock, split placement, and
prefix cache.

Changing the binary, model, port, context, or thinking flags stops a running
server so the next run starts with the new configuration.

### Local API

| Setting | Meaning |
| --- | --- |
| Base URL | OpenAI-compatible server root; `/v1` is added when missing |
| Model | Id from `/v1/models` or typed manually |
| Plan model | Optional id used for the planning pass; the server must serve it |
| API key | Optional bearer token; stored server-side, never returned to the browser |
| System prompt | Sent with every handoff |
| Temperature / Max tokens | Generation controls |
| Thinking | `auto` leaves the server default; `on`/`off` sends `chat_template_kwargs.enable_thinking` |
| Thinking effort | `default` omits the field; otherwise sends `reasoning_effort` (`none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`) |

Press **Load models** to query the server. Works with LM Studio, Ollama, vLLM,
and existing llama.cpp servers.

## Workspace

| Setting | Meaning |
| --- | --- |
| Handoff folder | Where `.md` files are discovered |
| Working directory | Where commands and agents execute |
| Workspace root | Folder repository imports are placed under; blank uses the working directory |
| Stop on failure | Stop the queue after a failed item |
| Plan first, then code | Run a read-only planning pass first |
| Max tool steps | Local engines: tool-call steps per handoff (0 = unlimited, default 25) |
| Tool approval | Local engines: `auto_safe` (default), `always`, `never`, or `command_review` |
| Back up before each handoff | Snapshots the workdir before every item |
| Back up before each sub-step | `backup_per_substep` (default on): also snapshot before every task in a steps handoff |
| Per-step model overrides | `enable_step_models` (default off): let a handoff and its sub-steps choose a different model |
| Suggest models from every engine | `step_models_all_engines` (default off): include all engine model lists in the suggestions |
| Live output detail | `quiet`, `normal`, or `verbose`: how much agent activity is shown |

Absolute paths are recommended. Relative paths resolve against the project
folder.

## Sandbox & limits

Confinement and resource limits are grouped in their own Settings category. All
limits default to `0` (off), so an existing install behaves exactly as before
until you opt in.

| Setting | Meaning |
| --- | --- |
| Confine agents to the working directory | `sandbox_runs` (default on): run every command under bubblewrap |
| Network isolation | `off` (default), `plan_only` (read-only planning and preview passes), or `all_runs` |
| Per-file timeout | Wall-clock seconds one handoff command may run; `0` disables |
| Isolate process IDs | `sandbox_unshare_pid`: give the sandbox its own PID namespace |
| Memory limit | `sandbox_memory_limit_mb`: `RLIMIT_AS` per process, in MB |
| Max file size | `sandbox_max_file_size_mb`: `RLIMIT_FSIZE` per file, in MB |
| CPU time limit | `sandbox_cpu_seconds`: `RLIMIT_CPU` in CPU-seconds, not wall time |
| Max processes | `sandbox_max_procs`: `RLIMIT_NPROC`, which also stops fork bombs |
| Max open files | `sandbox_max_open_files`: `RLIMIT_NOFILE`; `0` keeps the server default |
| Scratch space size | `sandbox_tmpfs_size_mb`: cap on the sandbox's private `/tmp` |

The filesystem boundary is bubblewrap. Resource limits are applied with
`prlimit` from util-linux, prefixed in front of bubblewrap, so they cover the
whole process tree the agent starts. When any limit is active `RLIMIT_CORE` is
set to `0`, so a crashing agent cannot drop a core file. Limits still apply
when confinement is off.

If a requested layer cannot be built the run is **refused** rather than run
unconfined: with `sandbox_runs` on and no bubblewrap, or with any limit above
`0` and no `prlimit`. Install the missing tool or set the relevant setting back
to `0`/off.

`RLIMIT_FSIZE` caps a single file, not the total size of the working directory;
there is no total-disk quota in this version.

### Sandbox status

The status note under the confinement switch reflects what was detected:

- Green: **bubblewrap detected** (and **prlimit detected** when limits are on).
  Runs are confined and limited.
- Amber: a required tool is missing. Runs are refused until it is installed or
  the switch/limits are turned off.

The switch and status apply inside Docker as well: the image includes
bubblewrap and `compose.yaml` lifts the seccomp and AppArmor profiles it
needs (see [docker](docker.md)).

### Importing a repository

**Import a repository** clones a GitHub repository into
`<workspace root>/<repo>`, replaces that folder, and makes it the working
directory (the handoff folder is unchanged). The workspace root defaults to the
working directory; set it explicitly in Settings to import several repositories
side by side. Git must be installed. An HTTPS clone uses the PAT configured for
the GitHub MCP tool source through the environment, never through the URL or
the repo's `.git/config`, and the repository list on that token limits what it
can reach. SSH URLs require an SSH client and key on the server; the container
includes the client but has no key, so use HTTPS there unless you mount one.

Before the folder is cleared it is zipped under `data/tmp/workspace-import/`.
The zip is kept for three days and the same panel lists the backups with
**Restore** and **Delete**. Restoring first backs up the current contents, so an
undo can itself be undone. Cache and temp folders (`__pycache__`,
`node_modules`, `tmp`, …) are left out of the zip. The import is refused while a
run or a backup restore is active.

### Per-step models

**Per-step model overrides** shows a model field on a handoff row and on each
previewed sub-step. A blank field means "use the model from Settings"; an
override applies only to that handoff or task and is saved in the queue.

A **Plan model** is separate from per-step overrides: it replaces the model
only for the read-only planning pass, and the coding pass still uses the run or
step model.

- Overrides are available for engines that expose a model setting (OpenCode Go,
  Custom CLI, Local API, and Local llama.cpp). Other engines hide the fields.
- Turning the setting off hides the fields but keeps stored overrides; they are
  ignored while it is off.
- Task overrides are keyed to a fingerprint of the task's title and body, so
  editing that task detaches its old override instead of applying it to a
  different task.
- **Suggest models from every engine** only changes the dropdown suggestions. It
  includes OpenCode, Local API, and llama.cpp model ids so you can pre-configure
  a file for another engine. Each override remembers the engine its model came
  from; an override saved for a different engine is ignored (with a log line)
  instead of being handed to the running engine. A step shows an
  `ignored · <engine>` badge in that case.
- Model names are limited to 200 characters.

### Per-step timing

At the **Normal** and **Verbose** live-output levels the local engines log a
timing line after every model turn:

```text
⏱ step 2 · 2.4s · 1.2k→180 tok · prefill 900ms · 62 tok/s · ttft 1.5s
```

- Wall time and time to first output are measured by the app.
- llama.cpp also reports prefill and decode time; other OpenAI-compatible
  servers report token usage, and the app derives rates from those counts.
- A handoff ends with a total such as `⏱ 5 steps · 18.2s · …`, and a managed
  llama.cpp model reload logs `Model loaded in Xs` first, so model swaps can be
  told apart from generation time.
- **Quiet** suppresses all of these lines.

### Sub-step backups

**Back up before each sub-step** controls backup granularity for a handoff in
**Steps** mode:

- On (default) - a fresh snapshot before every task, with the step number in
  the archive name (for example `01-02-plan.zip`).
- Off - one snapshot before the handoff's first step.

Single-file handoffs always snapshot once. The master **Back up before each
handoff** switch still disables all backups, including explicit
`[action:backup]` checkpoint steps (those actions fail with a clear note).
Custom command step actions follow **Tool approval mode** and Command Review
exactly like agent `run_command` calls and run under the same sandbox and
resource limits.

### Local tool loop

The Local API and Local llama.cpp engines execute the handoff through a bounded
agent loop. The model can call these tools:

- `read_file`, `list_dir`, `search_files` — read-only access inside the working
  directory (and the handoff folder).
- `write_file`, `edit_file` — atomic writes confined to the working directory.
  The handoff folder is read-only.
- `run_command` — a shell command in the working directory, using the same
  sandbox and per-file timeout as the queue.
- MCP tools from enabled **tool source** plugins (for example Context7, Tavily,
  GitHub, Playwright, Taskmanager), named `mcp__<server>__<tool>`. They go
  through the same approval flow; tools a server marks read-only may also run in
  planning passes. See [Plugins](plugins.md#tool-source-manifest).

`tool_approval_mode` controls prompts:

| Mode | Behaviour |
| --- | --- |
| `auto_safe` (default) | Reads run automatically; writes and commands ask first |
| `always` | Every tool call asks first |
| `never` | No prompts — the model can write and run commands unattended |
| `command_review` | Shell commands go through the Command Review service first (see below); everything else prompts like `auto_safe` |

Selecting `command_review` enables the Command Review service in `auto` mode:
its deterministic judge may allow proven-safe commands or deny
proven-dangerous ones (bounded by `auto_max_per_run`), trusted read-only MCP
tools are auto-allowed, and anything uncertain still prompts you — with an
`auto_timeout_seconds` backstop (default 30s, `0` disables) after which an
undecided approval is allowed and logged. Denials carry the judge's reason back
to the agent. Details: [Command Review](../plugins/command-review/README.md).

When a tool needs approval, the Runner shows a banner with the tool name, the
pretty-printed arguments or command, and three actions: **Allow**, **Allow for
this run**, and **Deny**. **Allow for this run** switches the active run to
no-prompt mode in memory only; it never changes the saved setting. A denial is
returned to the model as `Denied by user.`; if no later tool succeeds, the item
fails with `tool call denied`.

The plan-then-code planning pass runs with `read_only=True`: `write_file` and
`edit_file` are rejected, and commands run under the sandbox's read-only mode.
`run_command` still honours `auto_safe`, so a planning model that asks to run a
command prompts before anything executes. Command Review sees the same state:
the read-only flag travels with the approval, and during a read-only pass it
escalates commands that would write or build, so its auto mode cannot let a
planning model past the boundary.

`never` is the highest-risk setting. It gets the same amber warning treatment as
OpenCode auto-approve, and should only be used on handoffs you trust.

### Plan-then-code

When enabled, each handoff gets a read-only planning pass. The generated
`plan-*.md` is added to the queue disabled and immediately executed. Disable or
delete generated handoffs you no longer need.

## System

**Data & backups** also controls run history and llama.cpp output: **Show
llama.cpp log window** toggles the separate llama.cpp log window below Live
output. llama-server logs are always saved in the background with the run
(up to **llama.cpp log lines**), whether or not that window is shown.

The System card shows:

- App version
- Sandbox availability
- Backup snapshot count and total size
- Data folder path with a copy button
- Backups folder path with a copy button
- **Refresh** to reload the numbers

### Backup retention

The **Backup retention** card controls automatic pruning:

- **Never prune** (`keep_all`, default) keeps every snapshot.
- **Keep last N runs** keeps the newest `max_backups` run folders.
- **Keep snapshots for N days** deletes snapshots older than
  `backup_retention_days`.

`keep_last` requires at least one run and `keep_days` requires at least one day.
The counter that the selected mode does not use is disabled. The active run's
backup folder is always protected, and **Apply policy now** runs the policy
without waiting for the next run. Backups are never pruned until you choose a
policy.

### Backups panel

The **Backups** panel lists one expandable row per run with its date, size, and
snapshot count. Each snapshot shows its format (`.zip`, legacy `.tar.gz`, or
folder), inner file count, timestamp, and size. Use the checkboxes to select
snapshots and **Delete selected**, or **Delete run** for the whole folder.
**Copy path** copies the run or snapshot path. The Restore… action prompts for
explicit confirmation, warns that files are overwritten, and creates a
pre-restore backup in `data/backups/restore-<timestamp>/`. Legacy `.tar.gz`
snapshots and uncompressed snapshot folders remain supported.

For manual cleanup, copy the desired path with the buttons above and remove it
from the filesystem. For a manual restore, unzip the snapshot over the working
directory with `unzip <snapshot>.zip -d /path/to/workdir`.

## Performance

The **Performance** card controls opt-in telemetry. It is off by default; no
sampling happens and no database is created until you enable it.

- **Track performance** (`perf_enabled`) starts a background sampler and shows
  the **Performance** tab. The tab is hidden while tracking is off.
- **Sample every N seconds** (`perf_sample_seconds`, 1–3600, default 5).
- **Keep N days of history** (`perf_history_days`, 1–3650, default 14).
- **Storage cap MB** (`perf_max_mb`, default 512; `0` disables the cap).
- **What to sample**: AI processes, GPU, power, temperatures, and disk I/O can
  each be turned off independently.

History lives in its own `data/perf.db` and is pruned automatically. The
Performance tab shows live stats, a 15-minute trend strip, model aggregates,
run history, a health card, **Export** (JSON), and **Reset**. For scheduled JSON
snapshots, webhook pushes, and thermal/memory alerts, enable the bundled
**Performance exporter** service in Plugins. See
[Performance tracking](performance.md) for the metrics, Docker mounts for
sensors, and `/healthz`.

## Diagnostics

The **Diagnostics** card is an explicit, local-only, opt-in diagnostics view.

- **Save local diagnostics** (`diagnostics_enabled`) is off by default. No
  database is created until enabled.
- When enabled, the app records JavaScript errors and unhandled rejections,
  API response/error counts (including 401/404/409/500), tab views and session
  duration, action success/failure counts with timings, page-load/API timing
  summaries, and a compact performance sampler summary when performance
  tracking is also enabled.
- Data lives only in `data/diagnostics.db` on this machine. It never includes
  prompts, handoff or file contents, request bodies, query strings, cookies, or
  model payloads.
- The card provides **Refresh**, **Export JSON**, and **Reset**. Turning the
  switch off stops collection and discards unsent client diagnostics.

## Plugins

The **Plugins** view lists providers, workflows, model sources, services, and
tool sources:

- Built-in providers are locked on.
- Bundled OpenCode and Plan-then-code can be enabled/disabled.
- External plugins loaded from `plugins/` show status/config/errors.
- Provider/workflow configuration is schema-driven.
- Tool-source plugins (MCP servers: Context7, Tavily, GitHub, Playwright,
  Taskmanager) are configured per server and feed the local agent tool loop.
- **Reload plugins** rescans manifests; **Plugins folder** copies the folder path.

Provider settings for built-in engines (including the bundled OpenCode panel)
remain in Settings. External provider configuration opens from the Plugins view.
Queue order remains core-owned.

See [Plugins](plugins.md) for the extension contract.

## Appearance

The **Theme** button in the sidebar header toggles between light and dark;
the choice is stored in `localStorage` (`theme`). With no stored choice, the
app follows the operating system's preference on first load. The page declares
`color-scheme: light dark`, so browser chrome follows the selected theme.

## Notifications

On the first run, the app may request browser notification permission. If
granted, a notification is shown when a run finishes while the tab is in the
background. The permission is requested once; no popup is shown again if it was
dismissed.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| `Ctrl/Cmd` + `Enter` | Run enabled handoffs |
| `Ctrl/Cmd` + `.` | Stop active run |
| `Ctrl/Cmd` + `S` | Save settings |
| `Alt` + `↑` / `↓` | Reorder focused handoff |
| `Enter` / `Space` | Preview focused handoff |
| `R` | Run focused handoff |
| `Delete` | Delete focused handoff (confirmation) |
| `?` | Shortcuts dialog |
| `Esc` | Close dialog |

## Safety defaults

The default settings choose a detected CLI when possible. The **Preview (cat)**
preset is the safest way to test the queue.

Treat `--auto`, custom command templates, and handoffs themselves as executable
code. The app is designed for `127.0.0.1` and a single operator: the control
API still requires the operator password sign-in (see
[architecture](architecture.md)), so do not expose it to other users.
