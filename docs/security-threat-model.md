# Security threat model

Handoff Runner executes untrusted handoff content through local agents that
can read, write, and run commands. This note records the trust boundary so
operators can decide what to enable.

## Trust zones

- **Operator browser + Flask process (trusted).** Holds settings, API keys,
  plugin tokens, and the SQLite history. Never exposed to agent commands
  except through explicitly exported `HANDOFF_*` variables.
- **Agent commands / tool calls (untrusted).** Handoff text, model output,
  tool arguments, and every byte an MCP server returns are untrusted. They
  are rendered with `textContent`, never as HTML, and confined to the
  working directory by `sandbox.safe_join` / `ensure_inside`.
- **Plugins (administrator-installed, operator-enabled).** Plugin code runs
  inside the Flask process with full privileges. Install only plugins you
  trust; review their `permissions` / `capabilities` in the Plugins view
  before enabling. Enabling a tool source lets model output invoke its tools
  through the same approval gate as built-in tools.
- **Model sources (untrusted network).** Search results, file sizes, and
  checksums are validated before use; downloads are checksummed, confined to
  the models folder, and resumable via `.part` files plus a persisted
  `.handoff-download.json` manifest.

## Boundaries

- **Environment allowlist** (`handoff_runner/envpolicy.py`): every helper
  subprocess (agent commands, OpenCode CLI, llama-server, installer probes)
  gets only a fixed allowlist plus `HANDOFF_` / `OPENCODE_` / `LLAMA_`
  variables, with `HANDOFF_PASSWORD` explicitly withheld. Parent-process
  secrets never leak into agent-visible processes.
- **Bound host paths** (`handoff_runner/sandbox.py`): when bubblewrap is
  available and confinement is on, the run sees the host read-only and only
  the working directory (plus the tool's own config dirs) writable. App code,
  plugins, templates, and static assets are re-mounted read-only so an agent
  cannot patch its supervisor. During read-only planning passes the tool
  config dirs are mounted read-only (or omitted when missing).
- **Optional network isolation**: `sandbox_unshare_net` adds
  `bwrap --unshare-net` to read-only / preview passes (`plan_only`) or every
  run (`all_runs`). The legacy `HANDOFF_UNSHARE_NET=1` environment flag still
  isolates read-only passes. Best-effort: requires user namespaces.
- **Resource limits** (`handoff_runner/sandbox.py`): optional `prlimit` limits
  (`RLIMIT_AS`, `RLIMIT_FSIZE`, `RLIMIT_CPU`, `RLIMIT_NPROC`, `RLIMIT_NOFILE`,
  plus a capped private `/tmp`) applied to every agent process tree. `0`/off
  is the default. A requested limit without `prlimit`, like a requested
  sandbox without `bwrap`, refuses the run instead of running unconfined.
- **Binary policy** (`handoff_runner/binary_policy.py`): helper binaries must
  not live under app-controlled folders (workdir, handoff dir, data, models),
  except the managed llama.cpp builds the installer verifies.
- **Run lifecycle mutex**: run start, backup restore, and workspace import
  share one operation gate. Restore rechecks `is_running` under the gate and
  exposes an explicit `restoring` lifecycle state; plugin reload/enable/config
  return 409 while a run is active so agents cannot be steered mid-flight.
- **Output bounds**: per-line truncation, per-task 2 MiB cap, per-run 10 MiB
  quota, bounded line/SSE queues with lagging-consumer disconnect, and
  bounded model scans keep a chatty agent from exhausting memory or disk.

## Operator guidance

- Keep confinement on; install `bwrap` (and `prlimit` when using limits) where
  missing.
- Review plugin permissions before enabling; disable what you do not use.
- Prefer `--file` attachments over inline content (the app now always uses
  `--file` for OpenCode runs); treat process lists as observable.
- Back up before risky runs; restores require explicit confirmation.
