import { LitElement, html, css, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { api } from '../services/api';
import { appEvents } from '../services/sse';
import {
  failedLeaves,
  runnerActions,
  runnerState,
  type RunnerState,
} from '../state/runner-state';
import type {
  ApprovalVerdict,
  PluginDescriptor,
  RunItem,
  RunRecord,
  RunTask,
  ToolApproval,
} from '../types/api';
import { basename, formatDuration, formatElapsed } from '../utils/format';

const ICONS: Record<string, string> = {
  stop: '<rect x="6" y="6" width="12" height="12" rx="2.6" fill="currentColor" stroke="none"/>',
  refresh: '<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',
  history: '<path d="M3 12a9 9 0 1 0 2.6-6.3"/><path d="M3 4.5V9h4.5"/><path d="M12 8v4.5l3 1.8"/>',
};

function icon(name: string) {
  return unsafeSVG(
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || '') +
      '</svg>'
  );
}

function toast(message: string, type = 'info') {
  window.dispatchEvent(
    new CustomEvent('toast', { detail: { message, type }, bubbles: true, composed: true })
  );
}

function prefGet(key: string, fallback: string): string {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function prefSet(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

const RUNNER_ENGINE_LABELS: Record<string, string> = {
  preview: 'Preview',
  opencode: 'OpenCode',
  cli: 'Custom CLI',
  local: 'llama.cpp',
  api: 'Local API',
};

@customElement('runner-panel')
export class RunnerPanel extends LitElement {
  static styles = css`
    :host {
      display: block;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 28px 88px;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    h1, h2, h3, p { margin: 0; }
    .muted { color: var(--text-secondary); }
    .mono { font-family: var(--mono); }
    .page-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;
      padding: 30px 0 22px;
      flex-wrap: wrap;
    }
    .eyebrow {
      font-size: 11.5px;
      font-weight: 650;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 7px;
    }
    .page-head h1 {
      font-size: 27px;
      line-height: 1.15;
      font-weight: 700;
      letter-spacing: -0.035em;
    }
    .page-sub {
      margin-top: 6px;
      font-size: 13px;
      color: var(--text-secondary);
      max-width: 720px;
    }
    .page-head-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
      flex-wrap: wrap;
    }
    .mini-check {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: var(--text-secondary);
      cursor: pointer;
      user-select: none;
    }
    .mini-check input {
      width: 13px;
      height: 13px;
      accent-color: var(--accent);
      cursor: pointer;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      height: 40px;
      padding: 0 19px;
      border: 0;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      white-space: nowrap;
      transition: background 0.2s var(--ease), color 0.2s var(--ease),
        transform 0.15s var(--ease), box-shadow 0.2s var(--ease), opacity 0.2s;
      outline: none;
    }
    .btn svg { width: 15px; height: 15px; flex: none; }
    .btn:active { transform: scale(0.97); }
    .btn:focus-visible { box-shadow: 0 0 0 4px var(--accent-soft); }
    .btn:disabled { opacity: 0.38; pointer-events: none; }
    .btn-primary { background: var(--brand-gradient); color: var(--brand-surface); }
    .btn-secondary { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .btn-secondary:hover { background: rgba(120, 120, 128, 0.2); }
    .btn-danger { background: var(--red-soft); color: var(--red); }
    .btn-danger:hover { background: rgba(255, 59, 48, 0.2); }
    .btn-small { height: 32px; padding: 0 13px; font-size: 12.5px; }

    .card {
      position: relative;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
      padding: 24px;
    }
    .grid { display: grid; gap: 20px; }
    .runner-grid {
      grid-template-columns: 370px minmax(0, 1fr);
      align-items: stretch;
      height: calc(100dvh - 221px);
      min-height: 520px;
    }
    .run-card {
      display: flex;
      flex-direction: column;
      min-height: 0;
      min-width: 0;
      overflow: hidden;
    }
    .run-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 15px;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 24px;
      padding: 0 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 650;
      letter-spacing: 0.015em;
      background: rgba(120, 120, 128, 0.13);
      color: var(--text-secondary);
    }
    .pill.is-running { background: var(--live-soft); color: var(--live); }
    .pill.is-stopping { background: var(--amber-soft); color: var(--amber); }
    .pill.is-success { background: var(--green-soft); color: var(--green); }
    .pill.is-failed { background: var(--red-soft); color: var(--red); }
    .pill.is-cancelled { background: var(--amber-soft); color: var(--amber); }
    .run-card h2 {
      font-size: 21px;
      font-weight: 650;
      letter-spacing: -0.03em;
      line-height: 1.2;
      overflow-wrap: anywhere;
    }
    .run-card > .muted {
      margin-top: 5px;
      font-size: 12.5px;
      line-height: 1.5;
    }
    .progress-track {
      height: 6px;
      border-radius: 99px;
      background: rgba(120, 120, 128, 0.18);
      overflow: hidden;
      margin: 22px 0 18px;
    }
    .progress-fill {
      height: 100%;
      width: 0;
      border-radius: inherit;
      background: var(--brand-gradient);
      transition: width 0.5s var(--spring);
      box-shadow: 0 0 12px rgba(16, 185, 129, 0.28);
    }
    .run-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
      gap: 10px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border);
    }
    .run-stats div { min-width: 0; }
    .run-stats span {
      display: block;
      font-size: 10.5px;
      font-weight: 550;
      color: var(--text-tertiary);
      letter-spacing: 0.02em;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .run-stats strong {
      display: block;
      font-size: 12.5px;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .run-controls { display: flex; gap: 9px; margin-top: 18px; }
    .run-controls .btn { flex: 1; }
    .llama-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 14px;
      padding: 11px 13px;
      border-radius: 13px;
      background: var(--surface-2);
      border: 1px solid var(--border);
    }
    .llama-strip-main { display: flex; align-items: flex-start; gap: 9px; min-width: 0; }
    .llama-strip-main .status-dot { margin-top: 6px; }
    .llama-strip-main strong { display: block; font-size: 12px; font-weight: 650; }
    .llama-strip-main p {
      font-size: 10.5px;
      color: var(--text-tertiary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 190px;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--text-tertiary);
      flex: none;
      transition: background 0.25s, box-shadow 0.25s;
    }
    .status-dot.is-warning {
      background: #f5a524;
      box-shadow: 0 0 0 4px rgba(245, 165, 36, 0.15);
    }
    .status-dot.is-running {
      background: var(--green-bright);
      box-shadow: 0 0 0 3px var(--green-soft);
    }
    .status-dot.is-loading {
      background: var(--amber-bright);
      box-shadow: 0 0 0 3px var(--amber-soft);
      animation: pulse 1.4s infinite;
    }
    .status-dot.is-error {
      background: var(--red-bright);
      box-shadow: 0 0 0 3px var(--red-soft);
    }
    @keyframes pulse { 50% { opacity: 0.5; } }
    @keyframes spin { to { transform: rotate(360deg); } }
    .mini-spinner {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 1.6px solid var(--accent-soft);
      border-top-color: var(--accent);
      animation: spin 0.8s linear infinite;
      flex: none;
    }

    .run-items-wrap {
      margin-top: 20px;
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }
    .run-items-wrap h3,
    .run-tasks-wrap h3 {
      font-size: 10.5px;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-tertiary);
      margin-bottom: 9px;
    }
    .run-items {
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: none;
      flex: 1;
      min-height: 0;
      overflow-y: auto;
    }
    .run-items::-webkit-scrollbar { width: 10px; }
    .run-items::-webkit-scrollbar-thumb {
      background: rgba(120, 120, 128, 0.28);
      border-radius: 99px;
      border: 3px solid transparent;
      background-clip: padding-box;
    }
    .run-item {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 7px 8px;
      border-radius: 8px;
      font-size: 12px;
      color: var(--text-secondary);
      flex: none;
      min-width: 0;
    }
    .run-item.is-substep { padding-left: 28px; }
    .run-item.is-running { background: var(--accent-soft); color: var(--text); }
    .run-item.is-waiting_on_tasks {
      background: var(--amber-soft, var(--accent-soft));
      color: var(--text);
    }
    .run-item.is-waiting_on_tasks .run-item-state { color: var(--amber); }
    .run-item-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }
    .run-item-badge {
      flex: none;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--code-bg);
      color: var(--text-secondary);
      font-size: 10px;
      font-weight: 600;
      white-space: nowrap;
    }
    .run-item-badge.is-action { background: var(--accent-soft); color: var(--accent); }
    .run-item-model {
      flex: none;
      max-width: 130px;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--code-bg);
      color: var(--text-tertiary);
      font-family: var(--mono);
      font-size: 10px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .run-item-note {
      flex: 0 1 auto;
      max-width: 38%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 10.5px;
      color: var(--red);
    }
    .run-item.is-cancelled .run-item-note,
    .run-item.is-skipped .run-item-note { color: var(--amber); }
    .run-item-state {
      flex: none;
      margin-left: auto;
      font-size: 10.5px;
      color: var(--text-tertiary);
      text-transform: capitalize;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .run-item.is-success .run-item-state { color: var(--green); }
    .run-item.is-failed .run-item-state { color: var(--red); }
    .run-item.is-cancelled .run-item-state,
    .run-item.is-skipped .run-item-state { color: var(--amber); }

    .run-tasks-wrap { margin-top: 18px; }
    .run-tasks {
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: 180px;
      overflow-y: auto;
    }
    .run-task {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 7px 8px;
      border-radius: 8px;
      font-size: 12px;
      color: var(--text-secondary);
    }
    .run-task.is-running,
    .run-task.is-waiting { background: var(--accent-soft); color: var(--text); }
    .run-task-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }
    .run-task-state { flex: none; font-size: 10.5px; color: var(--text-tertiary); }
    .run-task.is-success .run-task-state { color: var(--green); }
    .run-task.is-failed .run-task-state,
    .run-task.is-interrupted .run-task-state { color: var(--red); }
    .run-task-actions { flex: none; display: flex; gap: 4px; }
    .term-tool {
      height: 24px;
      padding: 0 8px;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: var(--surface);
      color: var(--text-secondary);
      font-size: 10px;
      font-weight: 600;
    }
    .term-tool:hover { background: var(--surface-2); color: var(--text); }
    .term-tool.is-danger { color: var(--red); }

    .task-output {
      margin-top: 14px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--terminal-bg);
      overflow: hidden;
    }
    .task-output-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border-bottom: 1px solid var(--border);
      font-size: 12px;
      color: var(--terminal-text);
    }
    .task-output pre {
      margin: 0;
      padding: 10px;
      max-height: 260px;
      overflow: auto;
      font-family: var(--mono);
      font-size: 11.5px;
      line-height: 1.5;
      color: var(--terminal-text);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .terminal-card {
      display: flex;
      flex-direction: column;
      padding: 0;
      overflow: hidden;
      background: var(--terminal-bg);
      border-color: rgba(255, 255, 255, 0.08);
      box-shadow: var(--shadow-md);
      min-height: 520px;
      min-width: 0;
    }

    .approval-banner {
      margin-bottom: 16px;
      border: 1px solid rgba(245, 165, 36, 0.45);
      background: rgba(245, 165, 36, 0.07);
    }
    .approval-head { display: flex; align-items: flex-start; gap: 12px; }
    .approval-head .status-dot { margin-top: 5px; }
    .approval-head p { margin: 4px 0 0; }
    .approval-args {
      margin: 14px 0;
      padding: 12px 14px;
      max-height: 280px;
      overflow: auto;
      border-radius: 10px;
      background: rgba(0, 0, 0, 0.28);
      color: var(--text);
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.5;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .approval-verdict {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin: 0 0 14px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--code-bg);
    }
    .approval-verdict[hidden] { display: none; }
    .approval-verdict-badge {
      flex: none;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }
    .approval-verdict-badge.is-allow { color: var(--green); background: var(--green-soft); }
    .approval-verdict-badge.is-deny { color: var(--red); background: var(--red-soft); }
    .approval-verdict-badge.is-escalate { color: var(--amber); background: var(--amber-soft); }
    .approval-verdict-body { min-width: 0; }
    .approval-verdict-body p { margin: 0; }
    .approval-verdict-body .muted { margin-bottom: 2px; font-size: 11px; }
    .approval-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }

    @media (max-width: 980px) {
      .runner-grid { grid-template-columns: minmax(0, 1fr); height: auto; min-height: 0; }
      .terminal-card { min-height: 420px; }
    }
    @media (max-width: 760px) {
      :host { padding: 0 14px 64px; }
      .page-head { align-items: flex-start; flex-direction: column; gap: 14px; padding: 22px 0 18px; }
      .page-head h1 { font-size: 24px; }
      .page-head-actions { width: 100%; }
      .runner-grid { display: flex; flex-direction: column; }
      .terminal-card { order: 1; min-height: 60dvh; }
      .run-card { order: 2; }
      .run-item { flex-wrap: wrap; row-gap: 2px; }
      .run-item-note { max-width: 52%; }
      .run-item-state { font-size: 9.5px; }
      .card { padding: 18px; }
      .terminal-card { padding: 0; }
    }
  `;

  @state() private now = Date.now();
  @state() private settings: Record<string, any> = {};
  @state() private showLlamaLogs = true;
  @state() private llama: Record<string, any> = {};
  @state() private llamaLastLog = '';
  @state() private plugins: PluginDescriptor[] = [];
  @state() private taskOutputTaskId: string | null = null;
  @state() private switchingLlama = false;
  @state() private retryWhole = prefGet('hr-retry-whole', '0') === '1';

  private unsubscribe?: () => void;
  private timer?: number;
  private offs: Array<() => void> = [];
  private lastActiveItemId: number | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribe = runnerState.subscribe(() => this.requestUpdate());
    this.offs.push(
      appEvents.on('llama', (data) => {
        this.llama = data && typeof data === 'object' ? data : {};
      })
    );
    this.offs.push(
      appEvents.on('llama_log', (data) => {
        if (data && data.text != null) this.llamaLastLog = String(data.text);
      })
    );
    this.timer = window.setInterval(() => {
      const state = runnerState.get();
      const running = state.state === 'running' || state.state === 'stopping';
      const activeTasks = state.tasks.some(
        (task) => task.status === 'running' || task.status === 'waiting'
      );
      if (running || activeTasks) this.now = Date.now();
    }, 1000);
    this._loadInitial();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = undefined;
    }
    for (const off of this.offs) {
      try {
        off();
      } catch {
        /* ignore */
      }
    }
    this.offs = [];
  }

  private async _loadInitial() {
    const [settingsRes, llamaRes, pluginsRes] = await Promise.allSettled([
      api.getSettingsValues(),
      api.getLlamaStatus(),
      api.getPlugins(),
    ]);
    if (settingsRes.status === 'fulfilled') {
      this.settings = settingsRes.value || {};
      const raw = this.settings.llama_log_window;
      this.showLlamaLogs =
        raw === undefined || raw === null
          ? true
          : !['0', '', 'false', 'no', 'off'].includes(String(raw).trim().toLowerCase());
    }
    if (llamaRes.status === 'fulfilled') this.llama = llamaRes.value || {};
    if (pluginsRes.status === 'fulfilled') {
      this.plugins = Array.isArray(pluginsRes.value?.plugins) ? pluginsRes.value.plugins : [];
    }
    if (!runnerState.get().seenSnapshot) await runnerActions.refreshSnapshot();
    await runnerActions.refreshTasks();
  }

  protected updated() {
    const state = runnerState.get();
    const run = state.run;
    const active = this._currentItem(run);
    if (active && this.lastActiveItemId !== active.id) {
      this.lastActiveItemId = active.id;
      const container = this.shadowRoot?.querySelector('#runItems') as HTMLElement | null;
      const row = this.shadowRoot?.querySelector(
        `#runItems [data-item-id="${active.id}"]`
      ) as HTMLElement | null;
      if (container && row) {
        const bounds = container.getBoundingClientRect();
        const rowBounds = row.getBoundingClientRect();
        if (rowBounds.top < bounds.top || rowBounds.bottom > bounds.bottom) {
          container.scrollTop += rowBounds.top - bounds.top - (container.clientHeight - rowBounds.height) / 2;
        }
      }
    } else if (!run) {
      this.lastActiveItemId = null;
    }
  }

  private _engineLabel(value: string | undefined | null): string {
    if (!value) return '—';
    if (RUNNER_ENGINE_LABELS[value]) return RUNNER_ENGINE_LABELS[value];
    const plugin = this.plugins.find((entry) => entry.kind === 'provider' && entry.id === value);
    return plugin ? plugin.name : value;
  }

  private _runEngineLabel(run: RunRecord | null): string {
    if (!run) return '—';
    if (run.engine) return this._engineLabel(run.engine);
    const template = String(run.command_template || '');
    if (template.startsWith('OpenCode')) return 'OpenCode';
    if (template.startsWith('llama.cpp')) return 'llama.cpp';
    if (template.startsWith('Local API')) return 'Local API';
    return 'Custom CLI';
  }

  private _currentItem(run: RunRecord | null): RunItem | null {
    if (!run || !Array.isArray(run.items)) return null;
    const running = run.items.filter((item) => item.status === 'running');
    return running.find((item) => item.parent_id) || running[0] || null;
  }

  private _shortModel(value: string | undefined | null): string {
    const text = String(value || '');
    const segment = text.split(/[\\/]/).pop() || text;
    return segment.length > 24 ? segment.slice(0, 23) + '…' : segment;
  }

  private _durationOf(run: RunRecord | null): number | null {
    if (!run || !run.started_at) return null;
    const start = new Date(run.started_at).getTime();
    const end = run.finished_at ? new Date(run.finished_at).getTime() : this.now;
    if (Number.isNaN(start) || Number.isNaN(end)) return null;
    return Math.max(0, end - start);
  }

  private _taskElapsed(task: RunTask): string {
    const start = task.started_at || task.created_at;
    if (!start) return '';
    const end = task.finished_at ? new Date(task.finished_at).getTime() : this.now;
    const startMs = new Date(start).getTime();
    if (Number.isNaN(startMs) || Number.isNaN(end)) return '';
    return formatDuration(Math.max(0, end - startMs));
  }

  private _formatApprovalDetail(pending: ToolApproval): string {
    const tool = pending.tool_name || 'tool';
    const args =
      pending.arguments && typeof pending.arguments === 'object' ? pending.arguments : {};
    let detail = '';
    if (tool === 'run_command') {
      detail = String(args.command || pending.summary || '');
    } else if (tool === 'write_file') {
      detail = 'Path: ' + String(args.path || '') + '\n\n' + String(args.content || '');
    } else if (tool === 'edit_file') {
      detail =
        'Path: ' +
        String(args.path || '') +
        '\n\n--- old ---\n' +
        String(args.old_text || '') +
        '\n\n+++ new +++\n' +
        String(args.new_text || '');
    } else {
      try {
        detail = JSON.stringify(args, null, 2);
      } catch {
        detail = String(args);
      }
    }
    if (detail.length > 8000) detail = detail.slice(0, 8000) + '\n…';
    return detail;
  }

  private _approvalVerdict(pending: ToolApproval | null, state: RunnerState): ApprovalVerdict | null {
    if (!pending) return null;
    const review = state.pendingReview;
    if (!review || review.approval_id !== pending.id || !review.verdict) return null;
    return review.verdict;
  }

  private _verdictLabel(verdict: ApprovalVerdict): string {
    const labels: Record<string, string> = {
      allow: 'Review says: safe to allow',
      deny: 'Review says: do not run',
      escalate: 'Review says: your call',
    };
    return labels[String(verdict.decision || '')] || 'Review verdict';
  }

  private _verdictClass(verdict: ApprovalVerdict): string {
    const decision = String(verdict.decision || '');
    if (decision === 'allow' || decision === 'deny' || decision === 'escalate') {
      return 'is-' + decision;
    }
    return '';
  }

  private _verdictMeta(verdict: ApprovalVerdict): string {
    return [
      verdict.risk + ' risk',
      verdict.confidence + ' confidence',
      verdict.source === 'model' ? 'local model' : 'deterministic judge',
    ].join(' · ');
  }

  private async _stopRun() {
    if (runnerState.get().busy.stop) return;
    const ok = await runnerActions.stopRun();
    if (ok) toast('Stopping the run…', 'info');
    else toast(runnerState.get().lastError || 'Could not stop the run.', 'error');
  }

  private async _rerun() {
    const run = runnerState.get().run;
    if (!run || !Array.isArray(run.items) || !run.items.length) return;
    const files = [
      ...new Set(run.items.filter((item) => !item.parent_id).map((item) => item.filename)),
    ];
    if (!files.length) return;
    let existing = new Set<string>();
    try {
      const queue = await api.getQueue();
      existing = new Set((queue.items || []).map((item) => item.filename));
    } catch {
      existing = new Set();
    }
    const names = files.filter((name) => existing.has(name));
    if (!names.length) {
      toast('Those handoff files are no longer in the folder.', 'error');
      return;
    }
    if (names.length < files.length) {
      toast((files.length - names.length) + ' missing file(s) will be skipped.', 'info');
    }
    const snapshot = await runnerActions.startRun(names);
    if (!snapshot) {
      toast(runnerState.get().lastError || 'Could not start the run.', 'error');
    }
  }

  private async _retryFailed() {
    const state = runnerState.get();
    const run = state.run;
    if (!run) return;
    const failed = failedLeaves(run);
    if (!failed.length) {
      toast('There are no failed handoffs to retry.', 'info');
      return;
    }
    const snapshot = await runnerActions.retryFailed(this.retryWhole);
    if (!snapshot) {
      toast(runnerState.get().lastError || 'Could not retry the run.', 'error');
    }
  }

  private _onRetryWholeChange(e: Event) {
    this.retryWhole = (e.target as HTMLInputElement).checked;
    prefSet('hr-retry-whole', this.retryWhole ? '1' : '0');
  }

  private _goHistory() {
    this.dispatchEvent(
      new CustomEvent('navigate-tab', { detail: 'history', bubbles: true, composed: true })
    );
  }

  private async _decideApproval(decision: 'allow' | 'allow_all_run' | 'deny') {
    const ok = await runnerActions.decideApproval(decision);
    if (!ok) toast(runnerState.get().lastError || 'Could not answer the approval.', 'error');
  }

  private async _showTaskOutput(taskId: string) {
    this.taskOutputTaskId = taskId;
    const data = await runnerActions.loadTaskOutput(taskId, { offset: 0 });
    if (!data) toast(runnerState.get().lastError || 'Could not load task output.', 'error');
  }

  private async _refreshTaskOutput() {
    if (!this.taskOutputTaskId) return;
    const data = await runnerActions.loadTaskOutput(this.taskOutputTaskId, { offset: 0 });
    if (!data) toast(runnerState.get().lastError || 'Could not load task output.', 'error');
  }

  private _closeTaskOutput() {
    this.taskOutputTaskId = null;
  }

  private async _stopTask(taskId: string) {
    const ok = await runnerActions.stopTask(taskId);
    toast(
      ok ? 'Stopping background task…' : runnerState.get().lastError || 'Could not stop the task.',
      ok ? 'info' : 'error'
    );
  }

  private async _toggleLlama() {
    if (this.switchingLlama) return;
    const state = String(this.llama?.state || 'stopped');
    const busy = state === 'running' || state === 'loading' || state === 'stopping';
    this.switchingLlama = true;
    try {
      if (busy) {
        const data = await api.llamaStop();
        if (data) this.llama = data;
        toast('Stopping the local model…', 'info');
      } else {
        const data = await api.llamaStart(String(this.settings.model_path || ''));
        if (data?.status) this.llama = data.status;
        toast('Loading the local model…', 'info');
      }
    } catch (error: any) {
      toast(error?.message || 'Could not control the local model.', 'error');
    } finally {
      this.switchingLlama = false;
    }
  }

  private _renderApproval(state: RunnerState) {
    const pending = state.pendingApproval;
    if (!pending) {
      return html`<section class="card approval-banner" id="approvalBanner" hidden aria-live="assertive"></section>`;
    }
    const tool = pending.tool_name || 'tool';
    const verdict = this._approvalVerdict(pending, state);
    const disabled = Boolean(state.busy.approval);
    return html`
      <section class="card approval-banner" id="approvalBanner" aria-live="assertive">
        <div class="approval-head">
          <span class="status-dot is-warning" aria-hidden="true"></span>
          <div>
            <strong id="approvalTitle">Approval needed · ${tool}</strong>
            <p class="muted" id="approvalSub">
              ${pending.summary
                ? 'Requested: ' + pending.summary
                : 'The local model wants to use a tool that can change the workspace.'}
            </p>
          </div>
        </div>
        <pre class="approval-args" id="approvalArgs">${this._formatApprovalDetail(pending)}</pre>
        <div class="approval-verdict" id="approvalVerdict" ?hidden=${!verdict}>
          ${verdict
            ? html`
                <span class="approval-verdict-badge ${this._verdictClass(verdict)}" id="approvalVerdictBadge">${this._verdictLabel(verdict)}</span>
                <div class="approval-verdict-body">
                  <p class="muted" id="approvalVerdictMeta">${this._verdictMeta(verdict)}</p>
                  <p id="approvalVerdictReason">${verdict.reason || ''}</p>
                </div>
              `
            : nothing}
        </div>
        <div class="approval-actions">
          <button
            class="btn btn-danger btn-small"
            id="approvalDenyBtn"
            type="button"
            ?disabled=${disabled}
            @click=${() => this._decideApproval('deny')}
          >Deny</button>
          <button
            class="btn btn-secondary btn-small"
            id="approvalRunBtn"
            type="button"
            ?disabled=${disabled}
            @click=${() => this._decideApproval('allow_all_run')}
          >Allow for this run</button>
          <button
            class="btn btn-primary btn-small"
            id="approvalAllowBtn"
            type="button"
            ?disabled=${disabled}
            @click=${() => this._decideApproval('allow')}
          >Allow</button>
        </div>
      </section>
    `;
  }

  private _renderLlamaStrip() {
    const llama = this.llama || {};
    const state = String(llama.state || 'stopped');
    const isLocal =
      this.settings.engine === 'local' || runnerState.get().run?.engine === 'local';
    const dotClass =
      state === 'running'
        ? 'is-running'
        : state === 'loading'
        ? 'is-loading'
        : state === 'error'
        ? 'is-error'
        : '';
    const title =
      state === 'running'
        ? 'Local model ready'
        : state === 'loading'
        ? 'Loading model…'
        : state === 'error'
        ? 'Model error'
        : state === 'stopping'
        ? 'Stopping model…'
        : 'Local model idle';
    const line =
      this.llamaLastLog ||
      llama.message ||
      basename(this.settings.model_path) ||
      'No model loaded';
    const busy = state === 'running' || state === 'loading' || state === 'stopping';
    return html`
      <div class="llama-strip" id="llamaStrip" ?hidden=${!isLocal}>
        <div class="llama-strip-main">
          <span class="status-dot ${dotClass}" id="llamaDot"></span>
          <div>
            <strong id="llamaTitle">${title}</strong>
            <p id="llamaLine" title=${line}>${line}</p>
          </div>
        </div>
        <button
          class="btn btn-small btn-secondary"
          id="llamaToggle"
          type="button"
          aria-label="Start local model"
          ?disabled=${this.switchingLlama}
          @click=${this._toggleLlama}
        >${busy ? 'Stop model' : 'Start model'}</button>
      </div>
    `;
  }

  private _renderRunItemRow(item: RunItem, sub: boolean, total: number, active: RunItem | null) {
    const status = item.status;
    const runningLike = status === 'running' || status === 'waiting_on_tasks';
    const marker = runningLike
      ? html`<span class="mini-spinner"></span>`
      : html`<span
          class="status-dot ${status === 'success' ? 'is-running' : status === 'failed' ? 'is-error' : ''}"
        ></span>`;
    let timing = '';
    if (item.started_at && item.finished_at) {
      const start = new Date(item.started_at).getTime();
      const end = new Date(item.finished_at).getTime();
      if (!Number.isNaN(start) && !Number.isNaN(end)) timing = ' · ' + formatDuration(end - start);
    }
    const note = item.note && status !== 'success' ? String(item.note) : '';
    const hideState = Boolean(note) && (status === 'skipped' || status === 'cancelled');
    const label = sub
      ? (item.step_index || 0) + '/' + total + ' · ' + (item.title || item.filename)
      : item.filename;
    const isActive = Boolean(active && active.id === item.id && (sub || total === 0));
    return html`
      <div
        class="run-item ${sub ? 'is-substep' : ''} is-${status}"
        data-item-id=${item.id}
        aria-current=${isActive ? 'step' : nothing}
        title=${item.note || ''}
      >
        ${marker}
        <span class="run-item-name">${label}</span>
        ${item.kind === 'action'
          ? html`<span class="run-item-badge is-action">Action</span>`
          : nothing}
        ${!sub && total
          ? html`<span class="run-item-badge">${total} step${total === 1 ? '' : 's'}</span>`
          : nothing}
        ${item.model
          ? html`<span class="run-item-model" title=${item.model}>${this._shortModel(item.model)}</span>`
          : nothing}
        ${note ? html`<span class="run-item-note" title=${note}>${note}</span>` : nothing}
        <span class="run-item-state">
          ${hideState ? '' : status + timing}
        </span>
      </div>
    `;
  }

  private _renderRunItems(run: RunRecord | null, active: RunItem | null) {
    if (!run || !Array.isArray(run.items) || !run.items.length) {
      return html`<div class="run-item"><span class="run-item-name muted">No steps yet</span></div>`;
    }
    const parents = run.items.filter((item) => !item.parent_id);
    const children = new Map<number, RunItem[]>();
    for (const item of run.items) {
      if (item.parent_id != null) {
        const list = children.get(item.parent_id) || [];
        list.push(item);
        children.set(item.parent_id, list);
      }
    }
    return parents.map((item) => {
      const steps = children.get(item.id) || [];
      return html`
        ${this._renderRunItemRow(item, false, steps.length, active)}
        ${steps.map((step) => this._renderRunItemRow(step, true, steps.length, active))}
      `;
    });
  }

  private _renderTaskRow(task: RunTask) {
    const status = task.status;
    const runningLike = status === 'running' || status === 'waiting';
    const marker = runningLike
      ? html`<span class="mini-spinner"></span>`
      : html`<span
          class="status-dot ${status === 'success' ? 'is-running' : status === 'failed' || status === 'interrupted' ? 'is-error' : ''}"
        ></span>`;
    const elapsed = this._taskElapsed(task);
    return html`
      <div class="run-task is-${status}" data-task-id=${task.id}>
        ${marker}
        <span class="run-task-name" title=${task.title || task.id}>${task.title || task.id}</span>
        <span class="run-task-state">${status}${elapsed ? ' · ' + elapsed : ''}</span>
        <span class="run-task-actions">
          <button class="term-tool" type="button" @click=${() => this._showTaskOutput(task.id)}>Output</button>
          ${runningLike
            ? html`<button class="term-tool is-danger" type="button" @click=${() => this._stopTask(task.id)}>Stop</button>`
            : nothing}
        </span>
      </div>
    `;
  }

  private _renderTaskOutput(state: RunnerState) {
    const taskId = this.taskOutputTaskId;
    const task = taskId ? state.tasks.find((entry) => entry.id === taskId) : null;
    const text = taskId ? state.taskOutputs[taskId] || '(no output yet)' : '';
    return html`
      <div class="task-output" id="taskOutput" ?hidden=${!taskId}>
        <div class="task-output-head">
          <strong id="taskOutputTitle">
            ${task ? task.title || taskId : taskId ? 'Task ' + taskId : 'Task output'}
          </strong>
          <div>
            <button class="term-tool" id="taskOutputRefresh" type="button" @click=${this._refreshTaskOutput}>Refresh</button>
            <button class="term-tool" id="taskOutputClose" type="button" @click=${this._closeTaskOutput}>Close</button>
          </div>
        </div>
        <pre id="taskOutputText">${text}</pre>
      </div>
    `;
  }

  render() {
    const state = runnerState.get();
    const run = state.run;
    const runnerStateName = state.state;
    const running = runnerStateName === 'running' || runnerStateName === 'stopping';
    const item = this._currentItem(run);
    const status = running
      ? runnerStateName === 'stopping'
        ? 'stopping'
        : 'running'
      : run
      ? run.status
      : 'idle';
    const statusText = status.charAt(0).toUpperCase() + status.slice(1);
    const pillClass = running
      ? status === 'stopping'
        ? 'is-stopping'
        : 'is-running'
      : run
      ? 'is-' + run.status
      : '';
    const durationMs = this._durationOf(run);
    const engineLabel = this._runEngineLabel(run);

    let runTitle = 'No active run';
    let runSubtitle = 'Start the queue and every handoff will stream here.';
    if (run) {
      runTitle = running
        ? item
          ? item.filename
          : runnerStateName === 'stopping'
          ? 'Stopping…'
          : 'Starting…'
        : 'Run #' + run.id;
      const completedSteps = run.completed_steps ?? run.completed_items ?? 0;
      const totalSteps = run.total_steps ?? run.total_items ?? 0;
      const completedItems = run.completed_items ?? 0;
      const totalItems = run.total_items ?? 0;
      const hasSteps = run.total_steps != null && run.total_steps !== run.total_items;
      const waitingTasks = (state.tasks || []).filter(
        (task) => task.status === 'running' || task.status === 'waiting'
      );
      const waitingItem =
        Array.isArray(run.items) && run.items.some((entry) => entry.status === 'waiting_on_tasks');
      runSubtitle = running
        ? waitingItem && waitingTasks.length
          ? 'Agent finished · waiting for ' +
            waitingTasks.length +
            ' background task' +
            (waitingTasks.length === 1 ? '' : 's') +
            '.'
          : hasSteps
          ? 'Working through ' +
            completedSteps +
            ' of ' +
            totalSteps +
            ' steps · ' +
            completedItems +
            ' of ' +
            totalItems +
            ' files.'
          : 'Working through ' + completedItems + ' of ' + totalItems + ' handoffs.'
        : run.status === 'success'
        ? 'Everything finished cleanly.'
        : run.status === 'cancelled'
        ? 'Stopped before the queue finished.'
        : run.status === 'failed'
        ? 'One or more handoffs failed. Open history for the full output.'
        : 'Run finished.';
    }

    let headSub = 'Start the queue and every handoff will stream here.';
    if (running && run) {
      headSub =
        'Running ' +
        (run.completed_items || 0) +
        ' of ' +
        run.total_items +
        (item ? ' · ' + item.filename : ' · preparing');
    } else if (run) {
      headSub =
        'Last run #' + run.id + ' · ' + run.status + ' · ' + formatDuration(durationMs) +
        (run.runner_name ? ' · ' + run.runner_name : '');
    }

    const completed = run ? run.completed_steps ?? run.completed_items ?? 0 : 0;
    const total = run ? run.total_steps ?? run.total_items ?? 0 : 0;
    const progress = total ? Math.min(100, Math.round((completed / total) * 100)) : 0;
    const currentLabel = running ? (item ? item.filename : '…') : '—';
    const failedCount = failedLeaves(run).length;

    const context = state.context || {};
    const kv = context.kv_cache_pct;
    const hasKv = kv != null && Number.isFinite(Number(kv));
    const kvValue = hasKv ? Math.max(0, Math.min(100, Number(kv))) : 0;

    const tasks = state.tasks || [];
    const activeTasks = tasks.filter(
      (task) => task.status === 'running' || task.status === 'waiting'
    ).length;

    return html`
      <div class="page-head">
        <div>
          <p class="eyebrow">Runner</p>
          <h1>Live output</h1>
          <p class="page-sub" id="runnerHeadSub">${headSub}</p>
        </div>
        <div class="page-head-actions">
          <button
            class="btn btn-small btn-secondary"
            id="runnerRetryBtn"
            type="button"
            ?disabled=${running || failedCount === 0 || Boolean(state.busy.retry)}
            title=${failedCount ? `Retry ${failedCount} failed item(s)` : 'No failed items'}
            aria-label="Retry failed steps"
            @click=${this._retryFailed}
          >${icon('refresh')}<span>Retry failed${failedCount ? ` (${failedCount})` : ''}</span></button>
          <label class="mini-check" title="Retry the whole handoff instead of only the failed steps">
            <input
              type="checkbox"
              id="retryWholeHandoff"
              .checked=${this.retryWhole}
              @change=${this._onRetryWholeChange}
            ><span>Whole handoff</span>
          </label>
          <button
            class="btn btn-small btn-secondary"
            id="runnerHistoryBtn"
            type="button"
            aria-label="Open history"
            @click=${this._goHistory}
          >${icon('history')}<span>Open history</span></button>
        </div>
      </div>

      ${this._renderApproval(state)}

      <div class="grid runner-grid">
        <section class="card run-card">
          <div class="run-head">
            <span class="pill ${pillClass}" id="runPill">${statusText}</span>
            <span class="mono muted" id="runElapsed">${formatElapsed(durationMs)}</span>
          </div>
          <h2 id="runTitle">${runTitle}</h2>
          <p class="muted" id="runSubtitle">${runSubtitle}</p>

          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" id="runProgress" style=${`width:${progress}%`}></div>
          </div>

          <div class="run-stats">
            <div>
              <span>Current</span>
              <strong id="runCurrent" title=${item ? item.filename : ''}>${currentLabel}</strong>
            </div>
            <div>
              <span>Completed</span>
              <strong id="runCount">${completed} / ${total}</strong>
            </div>
            <div>
              <span>Engine</span>
              <strong id="runEngine">${engineLabel}</strong>
            </div>
            ${run?.runner_name
              ? html`<div>
                  <span>Runner</span>
                  <strong id="runRunner">${run.runner_name}</strong>
                </div>`
              : nothing}
            ${hasKv
              ? html`<div id="runKvStat" title=${`llama.cpp KV cache ${Number(kv).toFixed(1)}% full`}>
                  <span>KV cache</span>
                  <strong id="runKv">${Math.round(kvValue)}%</strong>
                </div>`
              : nothing}
          </div>

          <div class="run-controls">
            <button
              class="btn btn-danger"
              id="stopBtn"
              type="button"
              ?disabled=${!running || Boolean(state.busy.stop)}
              aria-label="Stop current run"
              @click=${this._stopRun}
            >${icon('stop')}<span>Stop</span></button>
            <button
              class="btn btn-secondary"
              id="rerunBtn"
              type="button"
              ?disabled=${running || !run || !run.items || !run.items.length || Boolean(state.busy.start)}
              aria-label="Run again"
              @click=${this._rerun}
            >${icon('refresh')}<span>Run again</span></button>
          </div>

          ${this._renderLlamaStrip()}

          <div class="run-items-wrap">
            <h3>Steps</h3>
            <div class="run-items" id="runItems">${this._renderRunItems(run, item)}</div>
          </div>

          <div class="run-tasks-wrap" id="runTasksWrap" ?hidden=${tasks.length === 0}>
            <h3>
              Background tasks
              <span class="muted" id="runTasksCount">
                ${activeTasks ? `(${activeTasks} active)` : `(${tasks.length})`}
              </span>
            </h3>
            <div class="run-tasks" id="runTasks">${tasks.map((task) => this._renderTaskRow(task))}</div>
          </div>

          ${this._renderTaskOutput(state)}
        </section>

        <section class="card terminal-card">
          <terminal-view
            .engineLabel=${engineLabel}
            .showLlamaLogs=${this.showLlamaLogs}
          ></terminal-view>
        </section>
      </div>
    `;
  }
}
