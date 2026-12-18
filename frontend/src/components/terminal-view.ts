import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { runnerState, MAX_LIVE_LOGS } from '../state/runner-state';
import type { RunnerState } from '../state/runner-state';
import type { RunContext, RunItem, RunLogEntry, RunRecord } from '../types/api';
import { formatElapsed, formatTokenCount } from '../utils/format';

function icon(name: string) {
  const glyphs: Record<string, string> = {
    terminal: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
  };
  return unsafeSVG(
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (glyphs[name] || '') +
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

function clock(iso?: string | null): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

function currentItemOf(run: RunRecord | null): RunItem | null {
  if (!run || !Array.isArray(run.items)) return null;
  const running = run.items.filter((item) => item.status === 'running');
  return running.find((item) => item.parent_id) || running[0] || null;
}

@customElement('terminal-view')
export class TerminalView extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      position: relative;
    }
    .terminal-pane {
      display: flex;
      flex-direction: column;
      flex: 1 1 58%;
      min-height: 0;
      position: relative;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    .terminal-head {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px 10px;
      min-height: 46px;
      padding: 7px 12px;
      background: var(--terminal-head);
      border-bottom: 1px solid var(--terminal-line);
      flex: none;
    }
    .terminal-dots { display: flex; gap: 6px; }
    .terminal-dots span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #3a3d44;
    }
    .terminal-dots span:nth-child(1) { background: #ff5f57; }
    .terminal-dots span:nth-child(2) { background: #febc2e; }
    .terminal-dots span:nth-child(3) { background: #28c840; }
    .terminal-title {
      flex: 1;
      min-width: 90px;
      font-size: 11.5px;
      font-weight: 550;
      color: #9aa1ad;
      letter-spacing: 0.01em;
    }
    .terminal-tools {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      margin-left: auto;
    }
    .term-tool {
      height: 24px;
      padding: 0 8px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.05);
      color: #9aa1ad;
      font-size: 10px;
      font-weight: 600;
      transition: background 0.15s, color 0.15s;
    }
    .term-tool:hover { background: rgba(255, 255, 255, 0.12); color: #e7ebf1; }
    .term-tool[aria-pressed="false"] { opacity: 0.55; }
    .mini-check {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: #8b929e;
      cursor: pointer;
      user-select: none;
    }
    .mini-check input {
      width: 13px;
      height: 13px;
      accent-color: var(--accent);
      cursor: pointer;
    }
    .terminal {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 14px 17px 20px;
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.62;
      color: var(--terminal-text);
      scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
    }
    .llama-window {
      display: flex;
      flex-direction: column;
      flex: 1 1 34%;
      min-height: 150px;
      border-top: 1px solid var(--terminal-line);
      background: var(--terminal-bg);
    }
    .llama-window[hidden] { display: none; }
    .llama-head {
      min-height: 36px;
      padding: 5px 12px;
      background: rgba(255, 255, 255, 0.025);
    }
    .llama-meta {
      font-size: 10px;
      color: #7f8794;
      font-variant-numeric: tabular-nums;
    }
    .llama-terminal {
      padding: 10px 17px 14px;
      font-size: 11.5px;
    }
    .llama-window .terminal-empty {
      min-height: 0;
      padding: 10px;
      gap: 4px;
      font-size: 11.5px;
    }
    .llama-window .terminal-empty svg { display: none; }
    .terminal-empty {
      height: 100%;
      min-height: 360px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 7px;
      color: #69707d;
      font-family: var(--font);
      font-size: 12.5px;
      line-height: 1.5;
    }
    .terminal-empty strong { color: #9ba3b0; font-size: 13.5px; font-weight: 600; }
    .terminal-empty svg { width: 26px; height: 26px; margin-bottom: 4px; opacity: 0.55; }
    .log-line {
      display: flex;
      gap: 12px;
      padding: 1px 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      animation: log-in 0.16s ease-out both;
    }
    .log-time {
      flex: none;
      width: 58px;
      color: var(--terminal-dim);
      font-size: 10.5px;
      padding-top: 1px;
      user-select: none;
    }
    .log-text { min-width: 0; flex: 1; }
    .log-system .log-text { color: #8fb7ff; }
    .log-system .log-time { color: #42506a; }
    .log-error .log-text { color: #ff8b84; }
    .log-meta .log-text { color: #8b929e; font-style: italic; }
    .log-llama .log-text { color: #7d8aa0; }
    .log-tool .log-text { color: #c9a7ff; }
    .log-tool .log-time { color: #5e5473; }
    .log-tool.log-tool-start .log-text { color: #8fb7ff; }
    .log-tool.log-tool-result .log-text { color: #9be7b0; }
    .terminal.hide-time .log-time { display: none; }
    .terminal.nowrap .log-line { white-space: pre; }
    .terminal.nowrap .log-text { white-space: pre; overflow-wrap: normal; }
    .log-more .log-text { color: #c7a96b; }
    .log-partial { opacity: 0.75; }
    .terminal::-webkit-scrollbar { width: 10px; }
    .terminal::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.14);
      border-radius: 99px;
      border: 3px solid transparent;
      background-clip: padding-box;
    }
    .jump-latest {
      position: absolute;
      right: 18px;
      bottom: 12px;
      z-index: 2;
      height: 30px;
      padding: 0 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 999px;
      background: rgba(20, 21, 24, 0.92);
      color: #dbe1ea;
      font-size: 11px;
      font-weight: 600;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(10px);
    }
    .jump-latest span {
      display: inline-grid;
      place-items: center;
      min-width: 18px;
      height: 18px;
      margin-left: 4px;
      padding: 0 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      font-size: 10px;
      font-variant-numeric: tabular-nums;
    }
    .runner-status-bar {
      background: var(--surface-2);
      border-top: 1px solid var(--border);
      padding: 8px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-secondary);
      flex: none;
    }
    .status-bar-content {
      display: flex;
      align-items: center;
      gap: 16px;
      width: 100%;
      flex-wrap: wrap;
    }
    .status-item { display: flex; align-items: center; gap: 4px; }
    .status-label { white-space: nowrap; }
    .status-value {
      font-family: var(--mono);
      font-size: 11px;
      color: var(--text);
      font-variant-numeric: tabular-nums;
    }
    @keyframes log-in {
      from { opacity: 0; transform: translateY(2px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .log-line { animation: none; }
    }
    @media (max-width: 760px) {
      .terminal-dots { display: none; }
      .terminal-tools { gap: 3px; }
      .term-tool { height: 22px; padding: 0 6px; font-size: 9px; }
      .mini-check { width: 100%; justify-content: flex-end; margin-top: 2px; }
      .terminal { padding: 12px 12px 16px; font-size: 11.5px; }
      .log-time { width: 56px; font-size: 9.5px; }
      .runner-status-bar { padding: 6px 12px; font-size: 11px; }
      .status-bar-content { gap: 8px; }
      .status-item { flex-direction: column; align-items: flex-start; gap: 0; }
      .status-label { font-size: 9px; color: var(--text-tertiary); }
      .status-value { font-size: 10px; }
    }
  `;

  @property({ type: String }) engineLabel = '—';
  @property({ type: Boolean }) showLlamaLogs = true;

  @state() private logs: RunLogEntry[] = [];
  @state() private partialLines: Record<string, string> = {};
  @state() private run: RunRecord | null = null;
  @state() private runState = 'idle';
  @state() private context: RunContext | null = null;
  @state() private showTime = prefGet('hr-term-time', window.innerWidth < 600 ? '0' : '1') === '1';
  @state() private wrap = prefGet('hr-term-wrap', '1') === '1';
  @state() private autoScroll = prefGet('hr-auto-scroll', '1') === '1';
  @state() private pinned = true;
  @state() private unseen = 0;
  @state() private clearedCount = 0;
  @state() private hiddenPartials: Record<string, string> = {};
  @state() private llamaPinned = true;
  @state() private llamaUnseen = 0;
  @state() private llamaScrollPending = true;
  @state() private now = Date.now();

  private unsubscribe?: () => void;
  private timer?: number;
  private previousRunId: number | null = null;
  private scrollPending = true;

  connectedCallback() {
    super.connectedCallback();
    this._sync(runnerState.get());
    this.unsubscribe = runnerState.subscribe((state) => this._sync(state));
    this.timer = window.setInterval(() => {
      if (this.runState === 'running' || this.runState === 'stopping') {
        this.now = Date.now();
      }
    }, 1000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribe?.();
    this.unsubscribe = undefined;
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = undefined;
    }
  }

  private _sync(state: RunnerState) {
    const prevLogs = this.logs;
    const nextLogs = state.logs || [];
    const prevMain = prevLogs.filter((entry) => entry.stream !== 'llama');
    const nextMain = nextLogs.filter((entry) => entry.stream !== 'llama');
    const prevLlama = prevLogs.filter((entry) => entry.stream === 'llama');
    const nextLlama = nextLogs.filter((entry) => entry.stream === 'llama');
    const nextRun = state.run;
    const nextRunId = nextRun ? nextRun.id : null;
    const runChanged = nextRunId !== this.previousRunId;
    const prevPartialRef = this.partialLines;
    let cleared = this.clearedCount;
    let unseen = this.unseen;
    let pinned = this.pinned;
    let hiddenPartials = this.hiddenPartials;
    let llamaPinned = this.llamaPinned;
    let llamaUnseen = this.llamaUnseen;
    let llamaScrollPending = this.llamaScrollPending;

    if (runChanged) {
      cleared = 0;
      unseen = 0;
      pinned = true;
      hiddenPartials = {};
      this.scrollPending = true;
      llamaPinned = true;
      llamaUnseen = 0;
      llamaScrollPending = true;
    } else if (nextLogs.length < prevLogs.length) {
      cleared = 0;
      unseen = 0;
      pinned = true;
      hiddenPartials = {};
      this.scrollPending = true;
      llamaPinned = true;
      llamaUnseen = 0;
      llamaScrollPending = true;
    } else {
      if (nextMain.length < prevMain.length) {
        cleared = 0;
        unseen = 0;
        pinned = true;
        hiddenPartials = {};
        this.scrollPending = true;
      } else if (nextMain.length > prevMain.length) {
        const added = nextMain.length - prevMain.length;
        if (this.autoScroll && pinned) this.scrollPending = true;
        else unseen += added;
      } else if (
        prevMain.length > 0 &&
        nextMain.length > 0 &&
        nextMain[0] !== prevMain[0]
      ) {
        cleared = 0;
        unseen = 0;
        pinned = true;
        hiddenPartials = {};
        this.scrollPending = true;
      }

      if (nextLlama.length < prevLlama.length) {
        llamaPinned = true;
        llamaUnseen = 0;
        llamaScrollPending = true;
      } else if (nextLlama.length > prevLlama.length) {
        const added = nextLlama.length - prevLlama.length;
        if (llamaPinned) llamaScrollPending = true;
        else llamaUnseen += added;
      } else if (
        prevLlama.length > 0 &&
        nextLlama.length > 0 &&
        nextLlama[0] !== prevLlama[0]
      ) {
        llamaPinned = true;
        llamaUnseen = 0;
        llamaScrollPending = true;
      }
    }

    if (state.partialLines !== prevPartialRef && this.autoScroll && pinned) {
      this.scrollPending = true;
    }

    this.previousRunId = nextRunId;
    this.logs = nextLogs;
    this.partialLines = state.partialLines || {};
    this.run = nextRun;
    this.runState = state.state;
    this.context = state.context;
    this.clearedCount = cleared;
    this.unseen = unseen;
    this.pinned = pinned;
    this.hiddenPartials = hiddenPartials;
    this.llamaPinned = llamaPinned;
    this.llamaUnseen = llamaUnseen;
    this.llamaScrollPending = llamaScrollPending;
  }

  protected updated() {
    if (this.scrollPending) {
      const container = this.shadowRoot?.querySelector('#terminal') as HTMLElement | null;
      if (container) {
        container.scrollTop = container.scrollHeight;
        this.scrollPending = false;
      }
    }
    if (this.llamaScrollPending) {
      const container = this.shadowRoot?.querySelector('#llamaTerminal') as HTMLElement | null;
      if (container) {
        container.scrollTop = container.scrollHeight;
        this.llamaScrollPending = false;
      }
    }
  }

  private _visibleLogs(): RunLogEntry[] {
    const start = Math.min(this.clearedCount, this.logs.length);
    return this.logs.slice(start);
  }

  private _visibleMainLogs(): RunLogEntry[] {
    return this._visibleLogs().filter((entry) => entry.stream !== 'llama');
  }

  private _visibleLlamaLogs(): RunLogEntry[] {
    return this._visibleLogs().filter((entry) => entry.stream === 'llama');
  }

  private _visiblePartials(llama = false): Array<[string, string]> {
    return Object.entries(this.partialLines || {}).filter(([key, text]) => {
      if (this.hiddenPartials[key] === text) return false;
      const stream = key.split(':').slice(1).join(':') || 'stdout';
      return (stream === 'llama') === llama;
    });
  }

  private _terminalText(): string {
    return this._visibleMainLogs()
      .map((entry) => (entry.ts ? `[${clock(entry.ts)}] ` : '') + entry.text)
      .join('\n');
  }

  private _runDurationMs(): number | null {
    const run = this.run;
    if (!run || !run.started_at) return null;
    const start = new Date(run.started_at).getTime();
    const end = run.finished_at ? new Date(run.finished_at).getTime() : this.now;
    if (Number.isNaN(start) || Number.isNaN(end)) return null;
    return Math.max(0, end - start);
  }

  private _onScroll(e: Event) {
    const el = e.currentTarget as HTMLElement;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    if (nearBottom) {
      this.pinned = true;
      this.unseen = 0;
    } else {
      this.pinned = false;
    }
  }

  private _onLlamaScroll(e: Event) {
    const el = e.currentTarget as HTMLElement;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
    if (nearBottom) {
      this.llamaPinned = true;
      this.llamaUnseen = 0;
    } else {
      this.llamaPinned = false;
    }
  }

  private _jumpLlamaLatest() {
    this.llamaPinned = true;
    this.llamaUnseen = 0;
    this.llamaScrollPending = true;
  }

  private _toggleTime() {
    this.showTime = !this.showTime;
    prefSet('hr-term-time', this.showTime ? '1' : '0');
  }

  private _toggleWrap() {
    this.wrap = !this.wrap;
    prefSet('hr-term-wrap', this.wrap ? '1' : '0');
  }

  private _onAutoScroll(e: Event) {
    const checked = (e.target as HTMLInputElement).checked;
    this.autoScroll = checked;
    prefSet('hr-auto-scroll', checked ? '1' : '0');
    if (checked) {
      this.pinned = true;
      this.unseen = 0;
      this.scrollPending = true;
    }
  }

  private _jumpLatest() {
    this.autoScroll = true;
    prefSet('hr-auto-scroll', '1');
    this.pinned = true;
    this.unseen = 0;
    this.scrollPending = true;
  }

  private async _copy() {
    const text = this._terminalText();
    if (!text) {
      toast('There is no output to copy yet.', 'info');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast('Output copied.', 'success');
    } catch {
      toast('Could not copy the output.', 'error');
    }
  }

  private _download() {
    const text = this._terminalText();
    if (!text) {
      toast('There is no output to save yet.', 'info');
      return;
    }
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'handoff-run-' + (this.run ? this.run.id : 'output') + '.log';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Output saved.', 'success');
  }

  private _clear() {
    this.clearedCount = this.logs.length;
    this.hiddenPartials = { ...this.partialLines };
    this.unseen = 0;
    this.llamaUnseen = 0;
    this.llamaPinned = true;
    toast('Visible output cleared. New output will keep streaming.', 'info');
  }

  private _streamClass(entry: RunLogEntry): string {
    const stream = entry.stream || 'stdout';
    const text = String(entry.text || '');
    let extra = '';
    if (stream === 'tool') {
      if (text.startsWith('→')) extra = ' log-tool-start';
      else if (text.startsWith('←')) extra = ' log-tool-result';
    }
    return `log-line log-${stream}${extra}`;
  }

  private _renderStatusBar() {
    const running = this.runState === 'running' || this.runState === 'stopping';
    const show = running && Boolean(this.run);
    const context = this.context || {};
    const used = context.context_tokens;
    const windowSize = context.context_window;
    const hasUsed = used != null && Number.isFinite(Number(used));
    const hasWindow = windowSize != null && Number.isFinite(Number(windowSize)) && Number(windowSize) > 0;
    let contextLabel = '—';
    if (hasUsed) {
      const tokens = Math.max(0, Math.round(Number(used)));
      contextLabel = hasWindow
        ? formatTokenCount(tokens) + ' / ' + formatTokenCount(Math.round(Number(windowSize)))
        : formatTokenCount(tokens) + ' tok';
    }
    const kv = context.kv_cache_pct;
    const kvLabel =
      kv != null && Number.isFinite(Number(kv))
        ? Math.round(Math.max(0, Math.min(100, Number(kv)))) + '%'
        : '—';
    const item = currentItemOf(this.run);
    let stepLabel = '—';
    if (item) stepLabel = item.filename || '—';
    else if (this.runState === 'stopping') stepLabel = 'Stopping…';
    else if (show) stepLabel = 'Starting…';
    return html`
      <div class="runner-status-bar ${show ? 'is-active' : ''}" id="runnerStatusBar" ?hidden=${!show}>
        <div class="status-bar-content">
          <div class="status-item">
            <span class="status-label">Context</span>
            <span class="status-value" id="statusContext">${contextLabel}</span>
          </div>
          <div class="status-item">
            <span class="status-label">KV Cache</span>
            <span class="status-value" id="statusKv">${kvLabel}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Engine</span>
            <span class="status-value" id="statusEngine">${this.engineLabel}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Elapsed</span>
            <span class="status-value" id="statusElapsed">${formatElapsed(this._runDurationMs())}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Step</span>
            <span class="status-value" id="statusStep">${stepLabel}</span>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    const title = this.run ? `Live output · Run #${this.run.id}` : 'Live output';
    const logs = this._visibleMainLogs();
    const llamaLogs = this._visibleLlamaLogs();
    const partials = this._visiblePartials(false);
    const llamaPartials = this._visiblePartials(true);
    const running = this.runState === 'running' || this.runState === 'stopping';
    const item = currentItemOf(this.run);
    let emptyTitle = 'Waiting for a run';
    let emptySub = 'Output will stream here line by line.';
    if (running) {
      emptyTitle = item ? `Starting ${item.filename}…` : 'Preparing the run…';
      emptySub = 'Output will appear as soon as the engine writes to the log.';
    }
    const truncated = this.logs.length >= MAX_LIVE_LOGS && this.clearedCount === 0;
    const terminalClasses = `${this.showTime ? '' : 'hide-time'} ${this.wrap ? '' : 'nowrap'}`;
    return html`
      <div class="terminal-pane main-pane">
        <div class="terminal-head">
          <div class="terminal-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="terminal-title" id="termTitle">${title}</span>
          <div class="terminal-tools">
            <button
              class="term-tool"
              id="termTimeBtn"
              type="button"
              title="Show timestamps"
              aria-pressed=${this.showTime ? 'true' : 'false'}
              @click=${this._toggleTime}
            >12:00</button>
            <button
              class="term-tool"
              id="termWrapBtn"
              type="button"
              title="Toggle line wrapping"
              aria-pressed=${this.wrap ? 'true' : 'false'}
              @click=${this._toggleWrap}
            >Wrap</button>
            <button class="term-tool" id="termCopyBtn" type="button" title="Copy all output" @click=${this._copy}>Copy</button>
            <button class="term-tool" id="termDownloadBtn" type="button" title="Download output" @click=${this._download}>Save</button>
            <button class="term-tool" id="termClearBtn" type="button" title="Clear the visible output" @click=${this._clear}>Clear</button>
            <label class="mini-check">
              <input
                type="checkbox"
                id="autoScroll"
                .checked=${this.autoScroll}
                @change=${this._onAutoScroll}
              ><span>Auto-scroll</span>
            </label>
          </div>
        </div>

        <div
          class="terminal ${terminalClasses}"
          id="terminal"
          role="log"
          aria-live="off"
          aria-relevant="additions"
          @scroll=${this._onScroll}
        >
          ${logs.length === 0 && partials.length === 0
            ? html`
                <div class="terminal-empty">
                  ${icon('terminal')}
                  <strong>${emptyTitle}</strong>
                  <span>${emptySub}</span>
                </div>
              `
            : html`
                ${truncated
                  ? html`<div class="log-line log-meta log-more">
                      <span class="log-time"></span>
                      <span class="log-text">Earlier output omitted — open History for the full log.</span>
                    </div>`
                  : nothing}
                ${logs.map(
                  (entry) => html`<div class=${this._streamClass(entry)}>
                    <span class="log-time" ?hidden=${!entry.ts}>${entry.ts ? clock(entry.ts) : ''}</span>
                    <span class="log-text">${entry.text}</span>
                  </div>`
                )}
                ${partials.map(([key, text]) => {
                  const stream = key.split(':').slice(1).join(':') || 'stdout';
                  return html`<div class="log-line log-${stream} log-partial" data-partial=${key}>
                    <span class="log-time"></span>
                    <span class="log-text">${text}</span>
                  </div>`;
                })}
              `}
        </div>

        <button
          class="jump-latest"
          id="jumpLatestBtn"
          type="button"
          ?hidden=${this.unseen <= 0}
          @click=${this._jumpLatest}
        >Jump to latest <span id="jumpLatestCount">${this.unseen}</span></button>
      </div>

      <div class="llama-window" id="llamaLogWindow" ?hidden=${!this.showLlamaLogs}>
        <div class="terminal-head llama-head">
          <div class="terminal-dots" aria-hidden="true"><span></span><span></span></div>
          <span class="terminal-title" id="llamaTitle">llama.cpp logs</span>
          <div class="terminal-tools">
            <span class="llama-meta" id="llamaLogCount">
              ${llamaLogs.length} line${llamaLogs.length === 1 ? '' : 's'}
            </span>
            ${this.llamaUnseen > 0
              ? html`<button
                  class="term-tool"
                  id="llamaJumpLatestBtn"
                  type="button"
                  @click=${this._jumpLlamaLatest}
                >Latest (${this.llamaUnseen})</button>`
              : nothing}
          </div>
        </div>
        <div
          class="terminal llama-terminal ${terminalClasses}"
          id="llamaTerminal"
          role="log"
          aria-live="off"
          aria-relevant="additions"
          aria-label="llama.cpp logs"
          @scroll=${this._onLlamaScroll}
        >
          ${llamaLogs.length === 0 && llamaPartials.length === 0
            ? html`
                <div class="terminal-empty">
                  <strong>No llama.cpp output yet</strong>
                  <span>llama-server logs will stream here during local model runs.</span>
                </div>
              `
            : html`
                ${llamaLogs.map(
                  (entry) => html`<div class=${this._streamClass(entry)}>
                    <span class="log-time" ?hidden=${!entry.ts}>${entry.ts ? clock(entry.ts) : ''}</span>
                    <span class="log-text">${entry.text}</span>
                  </div>`
                )}
                ${llamaPartials.map(([key, text]) => html`<div class="log-line log-llama log-partial" data-partial=${key}>
                  <span class="log-time"></span>
                  <span class="log-text">${text}</span>
                </div>`)}
              `}
        </div>
      </div>

      ${this._renderStatusBar()}
    `;
  }
}
