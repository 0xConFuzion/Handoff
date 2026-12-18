import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  filterHistoryRuns,
  hasMoreHistory,
  historyActions,
  historyCounts,
  historyStore,
  itemLogKey,
  runDurationMs,
  type HistoryState,
  type HistoryStatusFilter,
} from '../state/history-state';
import { failedLeaves, runnerActions, runnerState } from '../state/runner-state';
import type { HistoryRunDetail, HistoryRunSummary, RunItem, RunLogEntry } from '../types/api';
import { formatDuration, runDate } from '../utils/format';

const ENGINE_LABELS: Record<string, string> = {
  preview: 'Preview',
  opencode: 'OpenCode',
  cli: 'Custom CLI',
  local: 'llama.cpp',
  api: 'Local API',
};

function toast(message: string, type = 'info') {
  window.dispatchEvent(new CustomEvent('toast', { detail: { message, type }, bubbles: true, composed: true }));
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

function median(values: number[]): number | null {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? sorted[middle]
    : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}

function engineLabel(run: { engine?: string; command_template?: string } | null | undefined): string {
  if (!run) return '—';
  if (run.engine) return ENGINE_LABELS[run.engine] || run.engine;
  const template = String(run.command_template || '');
  if (template.startsWith('OpenCode')) return 'OpenCode';
  if (template.startsWith('llama.cpp')) return 'llama.cpp';
  if (template.startsWith('Local API')) return 'Local API';
  if (template.startsWith('Preview')) return 'Preview';
  return 'Custom CLI';
}

function statusLabel(status: string): string {
  if (status === 'success') return 'Success';
  if (status === 'failed') return 'Failed';
  if (status === 'cancelled') return 'Cancelled';
  if (status === 'skipped') return 'Skipped';
  if (status === 'running') return 'Running';
  return status || 'idle';
}

function subtitle(run: HistoryRunSummary | HistoryRunDetail): string {
  const engine = engineLabel(run);
  const parts: string[] = [];
  if (run.runner_name) parts.push(run.runner_name);
  parts.push(engine);
  if (run.command_template && !String(run.command_template).startsWith(engine)) {
    parts.push(String(run.command_template));
  }
  return parts.filter(Boolean).join(' · ');
}

function shortModel(value?: string | null): string {
  const text = String(value || '');
  const segment = text.split(/[\\/]/).pop() || text;
  return segment.length > 24 ? segment.slice(0, 23) + '…' : segment;
}

function downloadText(filename: string, text: string, type = 'text/plain;charset=utf-8') {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

@customElement('history-panel')
export class HistoryPanel extends LitElement {
  static styles = css`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .head-actions { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:white; }
    .btn-danger { color:var(--red, #c00); }
    .search { display:flex; align-items:center; gap:6px; padding:6px 10px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); }
    .search input { border:none; background:transparent; outline:none; color:var(--text); min-width:190px; }
    .filters { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px; }
    .filter-chip { display:inline-flex; align-items:center; gap:6px; padding:5px 10px; border:1px solid var(--border); border-radius:999px; background:transparent; color:var(--text-secondary); cursor:pointer; font-size:12px; }
    .filter-chip span { font-size:11px; opacity:.8; }
    .filter-chip.is-active { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); border-color:var(--accent); }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:12px; padding:14px; box-shadow:var(--shadow-sm, none); }
    .history-list { display:grid; gap:8px; }
    .history-row { display:grid; grid-template-columns:minmax(220px, 1fr) auto auto auto; gap:14px; align-items:center; padding:12px 14px; border:1px solid var(--border); border-radius:10px; background:var(--surface-2, rgba(120,120,128,.05)); cursor:pointer; outline:none; }
    .history-row:hover { border-color:var(--accent); }
    .history-row:focus-visible { box-shadow:0 0 0 3px var(--accent-soft, rgba(59,130,246,.2)); }
    .history-main { display:flex; align-items:center; gap:10px; min-width:0; }
    .history-title { font-weight:650; font-size:14px; }
    .history-title span { color:var(--text-secondary); font-weight:450; }
    .history-sub { color:var(--text-secondary); font-size:12px; margin-top:3px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:620px; }
    .history-meta { color:var(--text-secondary); font-size:12px; white-space:nowrap; text-align:right; }
    .history-counts { display:flex; gap:5px; flex-wrap:wrap; justify-content:flex-end; max-width:260px; }
    .count-chip { padding:2px 6px; border-radius:4px; background:rgba(120,120,128,.14); font-size:11px; white-space:nowrap; }
    .count-chip.ok { color:var(--green, #16803c); background:var(--green-soft, rgba(22,128,60,.12)); }
    .count-chip.bad { color:var(--red, #c00); background:var(--red-soft, rgba(220,38,38,.12)); }
    .count-chip.warn { color:var(--amber, #b45309); background:var(--amber-soft, rgba(245,158,11,.14)); }
    .history-actions { display:flex; align-items:center; gap:5px; }
    .icon-btn { width:30px; height:30px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:7px; background:var(--bg); color:var(--text); cursor:pointer; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2); }
    .icon-btn:disabled { opacity:.4; cursor:not-allowed; }
    .icon-btn.is-danger { color:var(--red, #c00); }
    .pill { display:inline-flex; align-items:center; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:650; text-transform:capitalize; background:rgba(120,120,128,.14); color:var(--text-secondary); white-space:nowrap; }
    .pill.is-success { background:var(--green-soft, rgba(22,128,60,.14)); color:var(--green, #16803c); }
    .pill.is-failed { background:var(--red-soft, rgba(220,38,38,.14)); color:var(--red, #c00); }
    .pill.is-cancelled { background:var(--amber-soft, rgba(245,158,11,.16)); color:var(--amber, #b45309); }
    .pill.is-running { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); }
    .empty { text-align:center; padding:42px 20px; color:var(--text-secondary); display:grid; gap:8px; justify-items:center; }
    .empty h3 { color:var(--text); margin:0; }
    .error { color:var(--red, #c00); background:var(--red-soft, rgba(220,38,38,.08)); border:1px solid rgba(220,38,38,.25); padding:9px 11px; border-radius:8px; font-size:13px; }
    .load-more { display:flex; justify-content:center; padding-top:12px; }
    .failed-note { color:var(--red, #c00); font-size:12px; margin-top:3px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .modal-backdrop { position:fixed; inset:0; z-index:90; background:rgba(0,0,0,.44); display:flex; align-items:center; justify-content:center; padding:22px; }
    .modal { width:min(920px, 100%); max-height:calc(100vh - 44px); display:flex; flex-direction:column; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:14px; box-shadow:0 22px 70px rgba(0,0,0,.4); overflow:hidden; }
    .modal-head { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:16px 18px; border-bottom:1px solid var(--border); }
    .modal-head h2 { font-size:19px; margin:0; }
    .modal-sub { color:var(--text-secondary); font-size:12px; margin-top:4px; overflow-wrap:anywhere; }
    .modal-body { padding:16px 18px; overflow:auto; display:grid; gap:14px; }
    .modal-foot { display:flex; align-items:center; gap:8px; flex-wrap:wrap; padding:12px 18px; border-top:1px solid var(--border); }
    .spacer { flex:1; }
    .detail-summary { display:grid; grid-template-columns:repeat(4, minmax(120px, 1fr)); gap:10px; }
    .detail-stat { padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); display:grid; gap:3px; }
    .detail-stat span { color:var(--text-secondary); font-size:11px; text-transform:uppercase; letter-spacing:.04em; }
    .detail-stat strong { font-size:13px; overflow-wrap:anywhere; }
    .detail-path { display:flex; gap:10px; align-items:center; padding:9px 11px; border:1px solid var(--border); border-radius:8px; font-size:12px; overflow-wrap:anywhere; }
    .detail-path span { color:var(--text-secondary); flex:none; }
    .detail-path code { font-family:ui-monospace, monospace; }
    .detail-toolbar { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
    .link-btn { border:none; background:transparent; color:var(--accent); cursor:pointer; padding:2px 0; font-size:12px; }
    .link-btn:hover { text-decoration:underline; }
    .llama-issues { border:1px solid rgba(245,158,11,.35); border-radius:10px; padding:11px 12px; background:rgba(245,158,11,.06); display:grid; gap:8px; }
    .llama-issues-head { display:flex; justify-content:space-between; gap:10px; align-items:center; }
    .llama-issues-counts { color:var(--text-secondary); font-size:12px; }
    .llama-issues ul { margin:0; padding-left:18px; display:grid; gap:6px; }
    .llama-issue { font-size:12.5px; }
    .llama-issue.is-error { color:var(--red, #c00); }
    .llama-issue.is-warning { color:var(--amber, #b45309); }
    .llama-issue-msg { font-weight:600; }
    .llama-issue code { display:block; margin-top:3px; padding:5px 7px; border-radius:5px; background:rgba(0,0,0,.06); color:var(--text); font-family:ui-monospace, monospace; font-size:11px; white-space:pre-wrap; overflow-wrap:anywhere; }
    .history-items { display:grid; gap:8px; }
    .history-group { display:flex; align-items:center; gap:9px; padding:8px 4px 2px; font-weight:600; font-size:13px; }
    .history-group-count { color:var(--text-secondary); font-weight:450; font-size:12px; margin-left:auto; }
    details.history-item { border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); overflow:hidden; }
    details.history-item.is-failed { border-color:rgba(220,38,38,.35); }
    details.history-item.is-substep { margin-left:18px; }
    details.history-item summary { display:flex; align-items:center; gap:8px; padding:9px 11px; cursor:pointer; list-style:none; font-size:12.5px; }
    details.history-item summary::-webkit-details-marker { display:none; }
    details.history-item summary::after { content:'▸'; margin-left:auto; color:var(--text-secondary); }
    details.history-item[open] summary::after { content:'▾'; }
    .hi-name { font-weight:600; overflow-wrap:anywhere; }
    .hi-model { color:var(--text-secondary); font-family:ui-monospace, monospace; font-size:11px; }
    .hi-action { padding:1px 6px; border-radius:999px; background:var(--accent-soft); color:var(--accent); font-size:10px; font-weight:650; }
    .item-note { color:var(--text-secondary); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:280px; }
    .hi-duration { color:var(--text-secondary); font-size:11px; white-space:nowrap; }
    details.history-item pre { margin:0; padding:11px 12px; border-top:1px solid var(--border); background:rgba(0,0,0,.04); font-family:ui-monospace, monospace; font-size:11.5px; line-height:1.5; white-space:pre-wrap; overflow-wrap:anywhere; max-height:380px; overflow:auto; }
    .mini-check { display:inline-flex; align-items:center; gap:5px; font-size:12px; color:var(--text-secondary); cursor:pointer; }
    .spinner { color:var(--text-secondary); padding:24px; text-align:center; }
    @media (max-width: 820px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .history-row { grid-template-columns:1fr auto; }
      .history-meta, .history-counts { grid-column:1 / -1; text-align:left; justify-content:flex-start; }
      .detail-summary { grid-template-columns:repeat(2, minmax(120px, 1fr)); }
    }
  `;

  @property({ attribute: false }) initialRunId: number | null = null;
  @state() private openItemIds = new Set<number>();
  @state() private hideLlamaLogs = false;
  @state() private retryWhole = false;
  @state() private now = Date.now();
  private unsubscribeHistory?: () => void;
  private unsubscribeRunner?: () => void;
  private timer?: number;
  private lastRouteRunId: number | null | undefined = undefined;

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribeHistory = historyStore.subscribe(() => this.requestUpdate());
    this.unsubscribeRunner = runnerState.subscribe(() => this.requestUpdate());
    window.addEventListener('keydown', this.onWindowKeyDown);
    this.timer = window.setInterval(() => {
      const runner = runnerState.get();
      if (runner.state === 'running' || runner.state === 'stopping') this.now = Date.now();
    }, 1000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeHistory?.();
    this.unsubscribeRunner?.();
    window.removeEventListener('keydown', this.onWindowKeyDown);
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = undefined;
    }
  }

  async firstUpdated() {
    await historyActions.loadHistory();
    await this.syncRoute(this.initialRunId);
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has('initialRunId')) {
      void this.syncRoute(this.initialRunId);
    }
  }

  private async syncRoute(runId: number | null | undefined) {
    const normalized = runId ?? null;
    if (this.lastRouteRunId === normalized) return;
    this.lastRouteRunId = normalized;
    if (normalized == null) {
      if (historyStore.get().detailRunId != null) historyActions.closeRunDetail();
      this.openItemIds = new Set();
      return;
    }
    if (historyStore.get().detailRunId !== normalized || !historyStore.get().detail) {
      void this.openDetail(normalized, false);
    }
  }

  private onWindowKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && historyStore.get().detailRunId != null) {
      this.closeDetail();
    }
  };

  private isRunningActive(): boolean {
    const runner = runnerState.get();
    return runner.state === 'running' || runner.state === 'stopping';
  }

  private runIsActive(runId: number): boolean {
    const runner = runnerState.get();
    return (
      (runner.state === 'running' || runner.state === 'stopping') &&
      runner.run?.id === runId
    );
  }

  private duration(run: HistoryRunSummary | HistoryRunDetail | null | undefined): number | null {
    if (!run) return null;
    if (run.started_at && !run.finished_at) {
      const start = new Date(run.started_at).getTime();
      if (!Number.isNaN(start)) return Math.max(0, this.now - start);
    }
    return runDurationMs(run);
  }

  private async openDetail(runId: number, updateHash = true) {
    this.openItemIds = new Set();
    this.hideLlamaLogs = false;
    if (updateHash) {
      this.lastRouteRunId = runId;
      const hash = `#history/${runId}`;
      if (window.location.hash !== hash) {
        window.history.pushState({ tab: 'history', runId }, '', hash);
      }
    }
    await historyActions.loadRunDetail(runId, { lazy: true });
    const detail = historyStore.get().detail;
    if (!detail || detail.id !== runId) return;
    const failed = (detail.items || []).filter((item) => item.status === 'failed');
    this.openItemIds = new Set(failed.map((item) => item.id));
    await Promise.all(failed.map((item) => historyActions.loadItemLogs(detail.id, item.id)));
  }

  private closeDetail() {
    historyActions.closeRunDetail();
    this.openItemIds = new Set();
    this.lastRouteRunId = null;
    if (window.location.hash.startsWith('#history/')) {
      window.history.replaceState({ tab: 'history' }, '', '#history');
    }
  }

  private newCounts(runs: HistoryRunSummary[]) {
    return historyCounts(runs);
  }

  private renderFilters(state: HistoryState) {
    const counts = this.newCounts(state.runs);
    const items: [HistoryStatusFilter, string, number][] = [
      ['all', 'All', counts.all],
      ['success', 'Success', counts.success],
      ['failed', 'Failed', counts.failed],
      ['cancelled', 'Cancelled', counts.cancelled],
    ];
    return html`
      <div class="filters" role="group" aria-label="Filter runs by status">
        ${items.map(
          ([value, label, count]) => html`
            <button
              class="filter-chip ${state.status === value ? 'is-active' : ''}"
              type="button"
              aria-pressed=${state.status === value ? 'true' : 'false'}
              @click=${() => historyActions.setStatus(value)}
            >${label} <span>${count}</span></button>
          `
        )}
      </div>
    `;
  }

  private renderCounts(run: HistoryRunSummary) {
    const success = Number(run.success_count || 0);
    const failed = Number(run.failed_count || 0);
    const cancelled = Number(run.cancelled_count || 0);
    const skipped = Number(run.skipped_count || 0);
    const llamaErrors = Number(run.llama_errors || 0);
    const llamaWarnings = Number(run.llama_warnings || 0);
    return html`
      ${success ? html`<span class="count-chip ok">${success} ok</span>` : nothing}
      ${failed ? html`<span class="count-chip bad">${failed} failed</span>` : nothing}
      ${cancelled ? html`<span class="count-chip warn">${cancelled} stopped</span>` : nothing}
      ${skipped ? html`<span class="count-chip">${skipped} skipped</span>` : nothing}
      ${llamaErrors
        ? html`<span class="count-chip bad" title="llama.cpp errors">${llamaErrors} llama error${llamaErrors === 1 ? '' : 's'}</span>`
        : nothing}
      ${llamaWarnings
        ? html`<span class="count-chip warn" title="llama.cpp warnings">${llamaWarnings} llama warning${llamaWarnings === 1 ? '' : 's'}</span>`
        : nothing}
    `;
  }

  private renderRow(run: HistoryRunSummary) {
    const duration = this.duration(run);
    const failedNotes = (run.items || [])
      .filter((item) => item.status === 'failed')
      .map((item) => item.note || `${item.filename} failed`)
      .filter(Boolean);
    const active = this.runIsActive(run.id);
    return html`
      <div
        class="history-row"
        data-run-id=${run.id}
        tabindex="0"
        role="button"
        aria-label=${`Run #${run.id}, ${run.status}, ${run.total_items || 0} files`}
        @click=${() => this.openDetail(run.id)}
        @keydown=${(e: KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            void this.openDetail(run.id);
          }
        }}
      >
        <div class="history-main">
          <span class="pill is-${run.status}">${statusLabel(run.status)}</span>
          <div style="min-width:0">
            <div class="history-title">
              Run #${run.id} <span>· ${run.total_items || run.item_count || 0} file${(run.total_items || run.item_count || 0) === 1 ? '' : 's'}</span>
            </div>
            <div class="history-sub" title=${subtitle(run)}>${subtitle(run)}</div>
            ${failedNotes.length
              ? html`<div class="failed-note" title=${failedNotes.join('\n')}>${failedNotes[0]}</div>`
              : nothing}
          </div>
        </div>
        <div class="history-meta">${runDate(run.started_at)} · ${formatDuration(duration)}</div>
        <div class="history-counts">${this.renderCounts(run)}</div>
        <div class="history-actions">
          <button
            class="icon-btn"
            type="button"
            title="Export log"
            aria-label=${`Export log for run ${run.id}`}
            @click=${(e: Event) => { e.stopPropagation(); void this.exportRun(run.id); }}
          >⇩</button>
          <button
            class="icon-btn is-danger"
            type="button"
            title=${active ? 'Stop the current run before deleting it' : 'Delete run'}
            aria-label=${`Delete run ${run.id}`}
            ?disabled=${active || historyStore.get().deletingRunId != null}
            @click=${(e: Event) => { e.stopPropagation(); void this.confirmDelete(run); }}
          >🗑</button>
        </div>
      </div>
    `;
  }

  private async confirmDelete(run: { id: number }) {
    if (this.runIsActive(run.id)) {
      toast('Stop the current run before deleting it.', 'info');
      return;
    }
    if (!confirm(`Delete run #${run.id}? This deletes the recorded run and all of its output. Handoff files are untouched.`)) {
      return;
    }
    const ok = await historyActions.deleteRun(run.id);
    if (ok) {
      if (historyStore.get().detailRunId === run.id) this.closeDetail();
      toast(`Run #${run.id} deleted.`, 'success');
    } else {
      toast(historyStore.get().lastError || 'Could not delete the run.', 'error');
    }
  }

  private async clearHistory() {
    if (this.isRunningActive()) {
      toast('Stop the current run before clearing history.', 'info');
      return;
    }
    if (!historyStore.get().runs.length) return;
    if (!confirm('Clear all run history? This deletes every recorded run and its output. Handoff files are untouched.')) {
      return;
    }
    const ok = await historyActions.clearHistory();
    if (ok) {
      this.closeDetail();
      this.openItemIds = new Set();
      toast('History cleared.', 'success');
    } else {
      toast(historyStore.get().lastError || 'Could not clear history.', 'error');
    }
  }

  private async exportRun(runId: number) {
    let run = historyStore.get().detail && historyStore.get().detail?.id === runId
      ? historyStore.get().detail
      : null;
    if (!run || !run.logs || !run.logs.length) {
      run = await historyActions.getFullRun(runId);
    }
    if (!run) {
      toast(historyStore.get().lastError || 'Could not load the run for export.', 'error');
      return;
    }
    const lines = [
      `Handoff Runner — Run #${run.id}`,
      `Status: ${run.status}`,
      `Started: ${run.started_at}`,
      `Finished: ${run.finished_at || '—'}`,
      `Runner: ${run.runner_name || 'Default'}`,
      `Engine: ${engineLabel(run)}`,
      `Command: ${run.command_template || ''}`,
      `Workdir: ${run.workdir || ''}`,
      '',
    ];
    for (const item of run.items || []) {
      const label = item.parent_id
        ? `${item.filename} step ${item.step_index || 0}: ${item.title || ''}`.trim()
        : item.filename;
      lines.push(`=== ${label} [${item.status}] ===`);
      if (item.note) lines.push(`Note: ${item.note}`);
      if (item.exit_code != null) lines.push(`Exit code: ${item.exit_code}`);
      const logs = (run.logs || []).filter((log) => log.item_id === item.id);
      for (const log of logs) lines.push(`[${clock(log.ts)}] ${log.text}`);
      lines.push('');
    }
    downloadText(`handoff-run-${run.id}.log`, lines.join('\n'));
    toast('Log exported.', 'success');
  }

  private async onItemToggle(itemId: number, e: Event) {
    const open = (e.currentTarget as HTMLDetailsElement).open;
    const next = new Set(this.openItemIds);
    if (open) next.add(itemId);
    else next.delete(itemId);
    this.openItemIds = next;
    const detail = historyStore.get().detail;
    if (open && detail) {
      await historyActions.loadItemLogs(detail.id, itemId);
    }
  }

  private failedIds(run: HistoryRunDetail): number[] {
    return (run.items || []).filter((item) => item.status === 'failed').map((item) => item.id);
  }

  private async expandFailed() {
    const detail = historyStore.get().detail;
    if (!detail) return;
    const ids = this.failedIds(detail);
    this.openItemIds = new Set([...this.openItemIds, ...ids]);
    await Promise.all(ids.map((id) => historyActions.loadItemLogs(detail.id, id)));
  }

  private collapseAll() {
    this.openItemIds = new Set();
  }

  private async jumpToFailure() {
    const detail = historyStore.get().detail;
    if (!detail) return;
    const failed = failedLeaves(detail);
    if (!failed.length) {
      toast('This run has no failed steps.', 'info');
      return;
    }
    const id = failed[0].id;
    this.openItemIds = new Set([...this.openItemIds, id]);
    await historyActions.loadItemLogs(detail.id, id);
    await this.updateComplete;
    const target = this.renderRoot.querySelector(`[data-item-id="${id}"]`) as HTMLElement | null;
    target?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  private async retryFailed() {
    const detail = historyStore.get().detail;
    if (!detail) return;
    const failed = failedLeaves(detail);
    if (!failed.length) {
      toast('There are no failed handoffs to retry.', 'info');
      return;
    }
    if (this.isRunningActive()) {
      toast('A run is already in progress. Stop it before starting a new one.', 'error');
      return;
    }
    const snapshot = await runnerActions.retryItems(
      detail.id,
      failed.map((item) => item.id),
      this.retryWhole
    );
    if (snapshot) {
      this.closeDetail();
      toast('Retry started.', 'success');
      this.dispatchEvent(new CustomEvent('navigate-tab', { detail: 'runner', bubbles: true, composed: true }));
    } else {
      toast(runnerState.get().lastError || 'Could not retry the run.', 'error');
    }
  }

  private formatLogs(runId: number, itemId: number, logs: RunLogEntry[]): string {
    const visible = this.hideLlamaLogs ? logs.filter((log) => log.stream !== 'llama') : logs;
    if (!logs.length) return '(no output recorded)';
    if (this.hideLlamaLogs && !visible.length) return '(llama.cpp output hidden)';
    return visible.map((log) => `[${clock(log.ts)}] ${log.text}`).join('\n');
  }

  private renderItemLogs(run: HistoryRunDetail, item: RunItem) {
    const state = historyStore.get();
    const key = itemLogKey(run.id, item.id);
    if (state.itemLogsLoading[key]) return html`Loading output…`;
    if (state.itemLogsError[key]) return html`(could not load output: ${state.itemLogsError[key]})`;
    const logs = state.itemLogs[key];
    if (!logs) return html`Expand to load output.`;
    return html`${this.formatLogs(run.id, item.id, logs)}`;
  }

  private renderItem(run: HistoryRunDetail, item: RunItem, totalSteps: number) {
    const open = this.openItemIds.has(item.id);
    const duration =
      item.started_at && item.finished_at
        ? formatDuration(new Date(item.finished_at).getTime() - new Date(item.started_at).getTime())
        : '';
    const label = totalSteps
      ? `${item.step_index || 0}/${totalSteps} · ${item.title || item.filename}`
      : item.filename;
    return html`
      <details
        class="history-item is-${item.status} ${totalSteps ? 'is-substep' : ''}"
        data-item-id=${item.id}
        ?open=${open}
        @toggle=${(e: Event) => this.onItemToggle(item.id, e)}
      >
        <summary>
          <span class="pill is-${item.status}">${statusLabel(item.status)}</span>
          <span class="hi-name">${label}</span>
          ${item.kind === 'action'
            ? html`<span class="hi-action">Action</span>`
            : nothing}
          ${item.model
            ? html`<span class="hi-model" title=${item.model}>${shortModel(item.model)}</span>`
            : nothing}
          <span class="item-note" title=${item.note || ''}>
            ${item.note || (item.exit_code != null ? `exit ${item.exit_code}` : '')}
          </span>
          <span class="hi-duration">${duration}</span>
        </summary>
        <pre>${this.renderItemLogs(run, item)}</pre>
      </details>
    `;
  }

  private renderIssues(detail: HistoryRunDetail) {
    const issues = Array.isArray(detail.llama_issues) ? detail.llama_issues : [];
    if (!issues.length) return nothing;
    const occurrences = (severity: string) =>
      issues
        .filter((issue: any) => issue.severity === severity)
        .reduce((total: number, issue: any) => total + (Number(issue.count) || 1), 0);
    const errors = occurrences('error');
    const warnings = occurrences('warning');
    return html`
      <div class="llama-issues">
        <div class="llama-issues-head">
          <strong>llama.cpp issues</strong>
          <span class="llama-issues-counts">
            ${[
              errors ? `${errors} error${errors === 1 ? '' : 's'}` : '',
              warnings ? `${warnings} warning${warnings === 1 ? '' : 's'}` : '',
            ].filter(Boolean).join(' · ')}
          </span>
        </div>
        <ul>
          ${issues.map((issue: any) => html`
            <li class="llama-issue is-${issue.severity || 'info'}">
              <span class="llama-issue-msg">${issue.message || issue.category || 'Issue'}${Number(issue.count) > 1 ? ` ×${issue.count}` : ''}</span>
              ${issue.line ? html`<code>${issue.line}</code>` : nothing}
            </li>
          `)}
        </ul>
      </div>
    `;
  }

  private renderDetail() {
    const state = historyStore.get();
    if (state.detailRunId == null && !state.detail && !state.detailLoading && !state.detailError) {
      return nothing;
    }
    const detail = state.detail;
    const run = detail;
    return html`
      <div class="modal-backdrop" @mousedown=${(e: Event) => { if (e.target === e.currentTarget) this.closeDetail(); }}>
        <div class="modal" role="dialog" aria-modal="true" aria-label=${run ? `Run #${run.id}` : 'Run detail'}>
          <div class="modal-head">
            <div>
              <h2>${run ? `Run #${run.id}` : state.detailLoading ? 'Loading run…' : 'Run detail'}</h2>
              ${run
                ? html`<p class="modal-sub">${run.command_template || ''}${run.workdir ? ` · ${run.workdir}` : ''}</p>`
                : nothing}
            </div>
            <button class="btn" type="button" @click=${() => this.closeDetail()} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${state.detailLoading
              ? html`<div class="spinner">Loading run details…</div>`
              : state.detailError
                ? html`<div class="error">${state.detailError}</div>`
                : run
                  ? html`
                      <div class="detail-summary">
                        <div class="detail-stat"><span>Status</span><strong>${statusLabel(run.status)}</strong></div>
                        <div class="detail-stat"><span>Started</span><strong>${runDate(run.started_at)}</strong></div>
                        <div class="detail-stat"><span>Duration</span><strong>${formatDuration(this.duration(run))}</strong></div>
                        <div class="detail-stat"><span>Engine</span><strong>${engineLabel(run)}</strong></div>
                      </div>
                      <div class="detail-path">
                        <span>Working directory</span>
                        <code>${run.workdir || '—'}</code>
                      </div>
                      <div class="detail-toolbar">
                        <button class="link-btn" type="button" @click=${() => this.expandFailed()}>Expand failed</button>
                        <button class="link-btn" type="button" @click=${() => this.collapseAll()}>Collapse all</button>
                        <button class="link-btn" type="button" @click=${() => this.jumpToFailure()}>Jump to first failure</button>
                        ${Number(run.llama_log_lines || 0) > 0
                          ? html`
                              <button
                                class="link-btn"
                                type="button"
                                aria-pressed=${this.hideLlamaLogs ? 'true' : 'false'}
                                @click=${() => { this.hideLlamaLogs = !this.hideLlamaLogs; }}
                              >${this.hideLlamaLogs ? 'Show llama.cpp logs' : 'Hide llama.cpp logs'}</button>
                            `
                          : nothing}
                      </div>
                      ${this.renderIssues(run)}
                      ${this.renderDetailItems(run)}
                    `
                  : nothing}
          </div>
          ${run
            ? html`
                <div class="modal-foot">
                  <button class="btn" type="button" @click=${() => this.exportRun(run.id)}>Export log</button>
                  <button
                    class="btn"
                    type="button"
                    ?disabled=${!failedLeaves(run).length || this.isRunningActive()}
                    @click=${() => this.retryFailed()}
                  >Retry failed${failedLeaves(run).length ? ` (${failedLeaves(run).length})` : ''}</button>
                  <label class="mini-check" title="Retry the whole handoff instead of only the failed steps">
                    <input
                      type="checkbox"
                      .checked=${this.retryWhole}
                      @change=${(e: Event) => { this.retryWhole = (e.target as HTMLInputElement).checked; }}
                    >Whole handoff
                  </label>
                  <button
                    class="btn btn-danger"
                    type="button"
                    ?disabled=${this.runIsActive(run.id) || historyStore.get().deletingRunId != null}
                    @click=${() => this.confirmDelete(run)}
                  >Delete run</button>
                  <span class="spacer"></span>
                  <button class="btn" type="button" @click=${() => this.closeDetail()}>Close</button>
                </div>
              `
            : nothing}
        </div>
      </div>
    `;
  }

  private renderDetailItems(run: HistoryRunDetail) {
    const items = run.items || [];
    const parents = items.filter((item) => !item.parent_id);
    const children = new Map<number, RunItem[]>();
    for (const item of items) {
      if (item.parent_id != null) {
        if (!children.has(item.parent_id)) children.set(item.parent_id, []);
        children.get(item.parent_id)!.push(item);
      }
    }
    if (!parents.length) return html`<p class="spinner">This run has no recorded items.</p>`;
    return html`
      <div class="history-items">
        ${parents.map((parent) => {
          const steps = children.get(parent.id) || [];
          if (!steps.length) return this.renderItem(run, parent, 0);
          return html`
            <div class="history-group">
              <span class="pill is-${parent.status}">${statusLabel(parent.status)}</span>
              <span class="hi-name">${parent.filename}</span>
              <span class="history-group-count">${steps.length} steps</span>
            </div>
            ${steps.map((step) => this.renderItem(run, step, steps.length))}
          `;
        })}
      </div>
    `;
  }

  render() {
    const state = historyStore.get();
    const filtered = filterHistoryRuns(state.runs, state.status, state.filter);
    const counts = historyCounts(state.runs);
    const totalHandoffs = state.runs.reduce((sum, run) => sum + Number(run.total_items || 0), 0);
    const successItems = state.runs.reduce((sum, run) => sum + Number(run.success_count || 0), 0);
    const durations = state.runs
      .filter((run) => run.finished_at)
      .map((run) => runDurationMs(run))
      .filter((value): value is number => value != null);
    const rate = totalHandoffs ? Math.round((successItems / totalHandoffs) * 100) : 0;
    const medianDuration = median(durations);
    const query = state.filter.trim();
    let summary = 'Every run, with full output.';
    if (state.runs.length) {
      if (state.status !== 'all' || query) {
        summary = `${filtered.length} of ${state.runs.length} runs shown`;
      } else {
        summary =
          `${state.runs.length} run${state.runs.length === 1 ? '' : 's'} · ` +
          `${totalHandoffs} handoff${totalHandoffs === 1 ? '' : 's'} · ${rate}% success` +
          (medianDuration != null ? ` · median ${formatDuration(medianDuration)}` : '');
      }
    }
    const running = this.isRunningActive();
    const showMore = hasMoreHistory(state);
    return html`
      <div class="page-head">
        <div>
          <p class="eyebrow">History</p>
          <h1>Runs</h1>
          <p class="page-sub">${summary}</p>
        </div>
        <div class="head-actions">
          <div class="search">
            <span aria-hidden="true">🔍</span>
            <input
              placeholder="Search runs"
              aria-label="Search runs"
              .value=${state.filter}
              @input=${(e: Event) => historyActions.setFilter((e.target as HTMLInputElement).value)}
            >
          </div>
          <button class="btn" type="button" ?disabled=${state.loading} @click=${() => historyActions.loadHistory({ force: true })}>
            ${state.loading ? 'Refreshing…' : 'Refresh'}
          </button>
          <button
            class="btn btn-danger"
            type="button"
            title=${running ? 'Stop the current run before clearing history' : 'Delete every recorded run'}
            ?disabled=${running || !state.runs.length || state.clearing}
            @click=${() => this.clearHistory()}
          >${state.clearing ? 'Clearing…' : 'Clear history'}</button>
        </div>
      </div>

      ${this.renderFilters(state)}
      ${state.error ? html`<div class="error" style="margin-bottom:12px">${state.error}</div>` : nothing}
      ${state.lastError ? html`<div class="error" style="margin-bottom:12px">${state.lastError}</div>` : nothing}

      <section class="card">
        ${state.loading && !state.loaded
          ? html`<div class="spinner">Loading history…</div>`
          : !state.runs.length
            ? html`
                <div class="empty">
                  <h3>No runs yet</h3>
                  <p>Queue a handoff and press Run. Results land here.</p>
                </div>
              `
            : !filtered.length
              ? html`
                  <div class="empty">
                    <h3>No runs match${query ? ` “${query}”` : ''}</h3>
                    <p>Try another search or status filter.</p>
                    <button
                      class="btn"
                      type="button"
                      @click=${() => historyActions.clearFilters()}
                    >Clear filters</button>
                  </div>
                `
              : html`
                  <div class="history-list">
                    ${filtered.slice(0, 500).map((run) => this.renderRow(run))}
                  </div>
                  ${showMore
                    ? html`
                        <div class="load-more">
                          <button
                            class="btn"
                            type="button"
                            ?disabled=${state.loadingMore}
                            @click=${() => historyActions.loadMoreHistory()}
                          >${state.loadingMore
                            ? 'Loading more…'
                            : `Load more (${state.runs.length} of up to 500)`}</button>
                        </div>
                      `
                    : nothing}
                `}
      </section>
      ${this.renderDetail()}
    `;
  }
}
