import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { HistoryRunSummary } from '../types/api';
import { formatDuration, runDate } from '../utils/format';
import { runDurationMs } from '../state/history-state';

/** Compact run summary card for embedding a single history run. */
@customElement('history-card')
export class HistoryCard extends LitElement {
  static styles = css`
    :host { display:block; }
    .card {
      display:flex;
      align-items:center;
      gap:10px;
      padding:10px 12px;
      border:1px solid var(--border);
      border-radius:9px;
      background:var(--surface-2, rgba(120,120,128,.05));
      font-size:13px;
    }
    .title { font-weight:650; }
    .meta { color:var(--text-secondary); font-size:12px; margin-left:auto; white-space:nowrap; }
    .pill {
      padding:2px 8px;
      border-radius:999px;
      font-size:11px;
      font-weight:650;
      text-transform:capitalize;
      background:rgba(120,120,128,.14);
    }
    .pill.is-success { color:var(--green, #16803c); background:var(--green-soft, rgba(22,128,60,.14)); }
    .pill.is-failed { color:var(--red, #c00); background:var(--red-soft, rgba(220,38,38,.14)); }
    .pill.is-cancelled { color:var(--amber, #b45309); background:var(--amber-soft, rgba(245,158,11,.16)); }
  `;

  @property({ type: Object }) run: HistoryRunSummary | null = null;

  render() {
    const run = this.run;
    if (!run) return html``;
    const files = run.total_items || run.item_count || 0;
    return html`
      <div class="card">
        <span class="pill is-${run.status}">${run.status}</span>
        <span class="title">Run #${run.id} · ${files} file${files === 1 ? '' : 's'}</span>
        <span class="meta">${runDate(run.started_at)} · ${formatDuration(runDurationMs(run))}</span>
      </div>
    `;
  }
}
