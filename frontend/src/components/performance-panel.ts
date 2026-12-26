import { LitElement, html, css, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { api } from '../services/api';
import {
  basename,
  formatBytes,
  formatDuration,
  formatTokenCount,
  relativeTime,
} from '../utils/format';

const ICONS: Record<string, string> = {
  refresh: '<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',
  trash: '<path d="M4 7h16M9.5 7V5h5v2M18 7l-1 13H7L6 7"/><path d="M10 11v5M14 11v5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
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

function perfPct(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return Math.round(Number(value)) + '%';
}

function perfWatts(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return Number(value).toFixed(1) + ' W';
}

function perfTemp(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return Number(value).toFixed(0) + ' °C';
}

function perfRate(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return formatBytes(value) + '/s';
}

function perfDuration(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  const number = Number(value);
  if (number > 0 && number < 1) return Math.round(number * 1000) + ' ms';
  return formatDuration(number * 1000);
}

function perfContext(tokens: unknown): string {
  if (tokens == null || !Number.isFinite(Number(tokens))) return '—';
  return formatTokenCount(tokens) + ' tok';
}

function perfTokenRate(value: unknown): string {
  if (value == null || !Number.isFinite(Number(value))) return '—';
  const rate = Number(value);
  return (rate >= 100 ? Math.round(rate).toLocaleString() : rate.toFixed(1)) + ' tok/s';
}

function perfCount(value: unknown): string {
  if (value == null || !Number.isFinite(Number(value))) return '—';
  return Math.round(Number(value)).toLocaleString();
}

function perfMs(milliseconds: unknown): string {
  if (milliseconds == null || Number.isNaN(Number(milliseconds))) return '—';
  const value = Number(milliseconds);
  return value < 1000 ? Math.round(value) + ' ms' : formatDuration(value);
}

function perfDate(iso?: string | null): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

type PerfTrend = { key: string; label: string; format: (value: unknown) => string };

const HISTORY_LIMIT_OPTIONS = [10, 25, 50, 100];
const HISTORY_LIMIT_DEFAULT = 10;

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

function initialHistoryLimit(): number {
  const parsed = Number(prefGet('hr-perf-history-limit', String(HISTORY_LIMIT_DEFAULT)));
  return HISTORY_LIMIT_OPTIONS.includes(parsed) ? parsed : HISTORY_LIMIT_DEFAULT;
}

const PERF_TRENDS: PerfTrend[] = [
  { key: 'cpu', label: 'System CPU', format: perfPct },
  { key: 'rss', label: 'App RAM', format: formatBytes },
  { key: 'gpu', label: 'GPU', format: perfPct },
  { key: 'power', label: 'GPU power', format: perfWatts },
  { key: 'cpu_temp', label: 'CPU temp', format: perfTemp },
  { key: 'gpu_temp', label: 'GPU temp', format: perfTemp },
  { key: 'disk_read', label: 'Disk read', format: perfRate },
  { key: 'disk_write', label: 'Disk write', format: perfRate },
  { key: 'kv_cache', label: 'KV cache', format: perfPct },
  { key: 'prompt_tps', label: 'Prompt tok/s', format: perfTokenRate },
  { key: 'decode_tps', label: 'Decode tok/s', format: perfTokenRate },
  { key: 'requests', label: 'Active requests', format: perfCount },
  { key: 'context_tokens', label: 'Context', format: perfContext },
  { key: 'gpu_mem_used', label: 'VRAM Used', format: formatBytes },
];

function sparkPoints(values: unknown[]): string | null {
  const points = (values || [])
    .map((value, index) => [index, Number(value)] as [number, number])
    .filter(([, value]) => value != null && Number.isFinite(value));
  if (points.length < 2) return null;
  let min = Math.min(...points.map((point) => point[1]));
  let max = Math.max(...points.map((point) => point[1]));
  if (max - min < 1e-9) {
    max = min + 1;
    min = Math.max(0, min - 1);
  }
  const last = Math.max(1, (values || []).length - 1);
  return points
    .map(([index, value]) => {
      const x = (index / last) * 100;
      const y = 30 - ((value - min) / (max - min)) * 28;
      return x.toFixed(2) + ',' + y.toFixed(2);
    })
    .join(' ');
}

function sparkSvg(points: string) {
  return unsafeSVG(
    '<svg class="perf-spark-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' +
      points +
      '" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline>' +
      '</svg>'
  );
}

function vramChartData(values: unknown[]): { points: string; min: number; max: number } | null {
  const points = (values || [])
    .map((value, index) => [index, Number(value)] as [number, number])
    .filter(([, value]) => value != null && Number.isFinite(value));
  if (points.length < 2) return null;
  const actualMin = Math.min(...points.map((point) => point[1]));
  const actualMax = Math.max(...points.map((point) => point[1]));
  let low = actualMin;
  let high = actualMax;
  if (high - low < 1e-9) {
    const pad = Math.max(1, Math.abs(low) * 0.05);
    low = Math.max(0, low - pad);
    high = high + pad;
    if (high - low < 1e-9) high = low + 1;
  } else {
    const pad = (high - low) * 0.08;
    low = Math.max(0, low - pad);
    high += pad;
  }
  const last = Math.max(1, points.length - 1);
  const coords = points
    .map(([index, value]) => {
      const x = (index / last) * 100;
      const y = 32 - ((value - low) / (high - low)) * 28;
      return x.toFixed(2) + ',' + y.toFixed(2);
    })
    .join(' ');
  return { points: coords, min: actualMin, max: actualMax };
}

function vramSvg(points: string) {
  return unsafeSVG(
    '<svg class="perf-chart-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' +
      points +
      '" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline>' +
      '</svg>'
  );
}

@customElement('performance-panel')
export class PerformancePanel extends LitElement {
  static styles = css`
    :host {
      display: block;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 28px 88px;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    h1, h2, p { margin: 0; }
    .muted { color: var(--text-secondary); }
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
    .btn-secondary { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .btn-secondary:hover { background: rgba(120, 120, 128, 0.2); }
    .btn-danger { background: var(--red-soft); color: var(--red); }
    .btn-danger:hover { background: rgba(255, 59, 48, 0.2); }
    .btn-small { height: 32px; padding: 0 13px; font-size: 12.5px; }
    .link-btn {
      border: 0;
      background: none;
      padding: 0;
      color: var(--accent);
      font-size: 11.5px;
      font-weight: 600;
      border-radius: 4px;
      text-decoration: none;
    }
    .link-btn:hover { opacity: 0.72; }

    .card {
      position: relative;
      min-width: 0;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
      padding: 24px;
    }
    .card-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 18px;
      margin-bottom: 18px;
    }
    .card-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.025em; }
    .card-head p { margin-top: 4px; font-size: 12.5px; }

    .perf-status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 11px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface-2);
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: -0.005em;
      color: var(--text-secondary);
      white-space: nowrap;
    }
    .perf-status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--text-tertiary);
    }
    .perf-status.is-live { color: var(--green); }
    .perf-status.is-live .perf-status-dot {
      background: var(--green-bright);
      box-shadow: 0 0 0 3px var(--green-soft);
      animation: perf-pulse 2.4s ease-in-out infinite;
    }
    @keyframes perf-pulse {
      50% { box-shadow: 0 0 0 5px rgba(52, 199, 89, 0.04); }
    }

    .perf-stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 14px;
      margin-bottom: 18px;
    }
    .perf-stat {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
      min-height: 104px;
      padding: 16px 18px;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
    }
    .perf-stat-label {
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }
    .perf-stat strong {
      font-size: 26px;
      font-weight: 650;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
    }
    .perf-stat-sub {
      margin-top: auto;
      font-size: 11.5px;
      line-height: 1.45;
      color: var(--text-secondary);
      overflow-wrap: anywhere;
    }

    .activity-stats {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      margin-top: -4px;
    }
    .perf-trends-card { margin-bottom: 18px; }
    .perf-window {
      flex: none;
      font-size: 11.5px;
      color: var(--text-tertiary);
      white-space: nowrap;
    }
    .perf-card-controls {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }
    .perf-select {
      height: 30px;
      padding: 0 8px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      color: var(--text);
      font: inherit;
      font-size: 11.5px;
    }
    .perf-sparks {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 26px;
    }
    .perf-spark-row {
      display: grid;
      grid-template-columns: 92px 72px minmax(0, 1fr) 96px;
      align-items: center;
      gap: 8px;
      padding: 7px 0;
      border-top: 1px solid var(--border);
      min-width: 0;
    }
    .perf-spark-row:first-child,
    .perf-spark-row:nth-child(2) { border-top: 0; }
    .perf-spark-label {
      font-size: 11.5px;
      color: var(--text-secondary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .perf-spark-value {
      font-size: 12px;
      font-weight: 600;
      text-align: right;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .perf-spark-plot { height: 32px; min-width: 0; color: var(--accent); opacity: 0.9; }
    .perf-spark-svg { display: block; width: 100%; height: 32px; }
    .perf-spark-empty { font-size: 10.5px; color: var(--text-tertiary); }
    .perf-spark-bounds {
      display: grid;
      gap: 2px;
      min-width: 0;
      font-variant-numeric: tabular-nums;
    }
    .perf-spark-bounds span {
      display: flex;
      align-items: baseline;
      justify-content: flex-end;
      gap: 4px;
      font-size: 10px;
      line-height: 1.25;
      color: var(--text-secondary);
      white-space: nowrap;
    }
    .perf-spark-bounds small {
      font-size: 8.5px;
      font-weight: 650;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }
    .perf-spark-bounds b { font-weight: 600; }

    .perf-columns {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
      gap: 18px;
      margin-bottom: 18px;
    }
    .perf-columns > * { min-width: 0; }
    .perf-health { display: flex; flex-direction: column; }
    .perf-health-row {
      display: flex;
      justify-content: space-between;
      gap: 14px;
      padding: 8px 0;
      border-top: 1px solid var(--border);
      font-size: 12px;
    }
    .perf-health-row:first-child { border-top: 0; }
    .perf-health-row span { color: var(--text-secondary); flex: none; }
    .perf-health-row strong {
      font-weight: 600;
      text-align: right;
      word-break: break-word;
      min-width: 0;
    }

    .perf-pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid var(--border);
    }
    .perf-pagination-info {
      font-size: 11.5px;
      color: var(--text-secondary);
      font-variant-numeric: tabular-nums;
    }
    .perf-pagination-actions { display: flex; align-items: center; gap: 6px; }
    .perf-page-size { display: inline-flex; align-items: center; gap: 6px; }

    .table-wrap { overflow-x: auto; margin: 0 -4px; }
    .perf-table {
      width: 100%;
      min-width: 640px;
      border-collapse: collapse;
      font-size: 11.5px;
    }
    .perf-table th {
      padding: 0 10px 8px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-align: left;
      text-transform: uppercase;
      color: var(--text-tertiary);
      white-space: nowrap;
    }
    .perf-table td {
      padding: 9px 10px;
      border-top: 1px solid var(--border);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .perf-table th:first-child,
    .perf-table td:first-child { padding-left: 0; }
    .perf-table th:last-child,
    .perf-table td:last-child { padding-right: 0; }
    .perf-model-name { font-weight: 600; }
    .perf-run-models {
      display: inline-block;
      max-width: 260px;
      overflow: hidden;
      text-overflow: ellipsis;
      vertical-align: bottom;
    }
    .perf-result {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 600;
    }
    .perf-result.is-ok { background: var(--green-soft); color: var(--green); }
    .perf-result.is-failed { background: var(--red-soft); color: var(--red); }
    .perf-result.is-cancelled { background: var(--surface-2); color: var(--text-secondary); }

    .perf-chart-card { margin: 16px 0 18px; }
    .perf-chart-container {
      position: relative;
      height: 140px;
      display: grid;
      grid-template-columns: 72px minmax(0, 1fr);
      gap: 10px;
      align-items: stretch;
    }
    .perf-chart-container > .muted,
    .perf-chart-container > .perf-spark-empty {
      grid-column: 1 / -1;
      align-self: center;
    }
    .perf-chart-plot {
      grid-column: 2;
      grid-row: 1;
      position: relative;
      min-width: 0;
      min-height: 0;
      border-left: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      background-image:
        linear-gradient(to bottom, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px);
      background-size: 100% 1px, 100% 1px, 100% 1px;
      background-position: 0 25%, 0 50%, 0 75%;
      background-repeat: no-repeat;
    }
    .perf-chart-svg {
      display: block;
      width: 100%;
      height: 100%;
      color: var(--accent);
    }
    .perf-chart-label {
      grid-column: 1;
      grid-row: 1;
      font-size: 10px;
      line-height: 1.2;
      color: var(--text-tertiary);
      text-align: right;
      padding-right: 2px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .perf-chart-max { align-self: start; }
    .perf-chart-min { align-self: end; }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: grid;
      place-items: center;
      padding: 24px;
      background: rgba(0, 0, 0, 0.28);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    .modal {
      width: min(620px, 100%);
      max-height: min(86vh, 860px);
      display: flex;
      flex-direction: column;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px;
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      outline: none;
    }
    .modal-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 20px;
      padding: 22px 24px 0;
      flex: none;
    }
    .modal-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.03em; line-height: 1.25; }
    .modal-close {
      width: 30px;
      height: 30px;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: 50%;
      background: rgba(120, 120, 128, 0.13);
      color: var(--text-secondary);
      flex: none;
    }
    .modal-close:hover { background: rgba(120, 120, 128, 0.22); color: var(--text); }
    .modal-close svg { width: 14px; height: 14px; }
    .modal-body { padding: 20px 24px 6px; overflow-y: auto; flex: 1; min-height: 0; }
    .modal-body p.modal-text { font-size: 13.5px; line-height: 1.6; color: var(--text-secondary); }
    .modal-foot {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 9px;
      padding: 16px 24px 20px;
      flex: none;
    }

    @media (max-width: 1080px) {
      .perf-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .perf-columns { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 760px) {
      :host { padding: 0 14px 64px; }
      .page-head { flex-direction: column; align-items: flex-start; gap: 14px; padding: 22px 0 18px; }
      .page-head h1 { font-size: 24px; }
      .page-head-actions { width: 100%; flex-wrap: wrap; }
      .card { padding: 18px; }
      .card-head { flex-wrap: wrap; gap: 10px; }
      .card-head > * { min-width: 0; }
      .perf-card-controls { justify-content: flex-start; max-width: 100%; width: 100%; }
      .perf-window { flex: 0 1 auto; min-width: 0; white-space: normal; }
      .perf-sparks { grid-template-columns: minmax(0, 1fr); gap: 0; }
      .perf-spark-row { grid-template-columns: 84px 62px minmax(0, 1fr) 86px; gap: 6px; }
      .perf-spark-row:nth-child(2) { border-top: 1px solid var(--border); }
      .perf-spark-bounds span { font-size: 9px; gap: 3px; }
      .perf-spark-bounds small { font-size: 8px; }
      .perf-chart-container { height: 120px; grid-template-columns: 62px minmax(0, 1fr); gap: 8px; }
      .perf-table { min-width: 560px; }
    }
    @media (max-width: 480px) {
      .perf-stats { grid-template-columns: minmax(0, 1fr); }
      .perf-stat strong { font-size: 22px; }
    }
  `;

  @state() summary: any = null;
  @state() series: Record<string, any> = {};
  @state() runs: any[] = [];
  @state() models: any[] = [];
  @state() seriesError = '';
  @state() historyError = '';
  @state() modelsError = '';
  @state() seriesRange = 900;
  @state() historyDays = 14;
  @state() historyLimit = initialHistoryLimit();
  @state() historyPage = 1;
  @state() historyTotal = 0;
  @state() modelDays = 30;
  @state() settings: Record<string, any> = {};
  @state() llama: any = {};
  @state() error = '';
  @state() loaded = false;
  @state() busy: Record<string, boolean> = {};
  @state() resetOpen = false;
  @state() resetPending = false;

  private pollTimer?: number;
  private pollTick = 0;
  private requestId = 0;
  private seriesRequestId = 0;
  private historyRequestId = 0;
  private modelsRequestId = 0;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this._onWindowKey);
    document.addEventListener('visibilitychange', this._onVisibilityChange);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this._onWindowKey);
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    if (this.pollTimer) {
      window.clearInterval(this.pollTimer);
      this.pollTimer = undefined;
    }
  }

  async firstUpdated() {
    await Promise.allSettled([
      this._loadSettings(),
      this._loadLlamaStatus(),
      this._loadSummary(),
      this._loadSeries(),
      this._loadHistory(),
      this._loadModels(),
    ]);
    this._startPolling();
  }

  private _busy(key: string): boolean {
    return Boolean(this.busy[key]);
  }

  private _setBusy(key: string, value: boolean) {
    if (Boolean(this.busy[key]) === value) return;
    this.busy = { ...this.busy, [key]: value };
  }

  private _startPolling() {
    if (this.pollTimer) return;
    this.pollTimer = window.setInterval(() => this._poll(), 4000);
  }

  private async _poll(forceDetails = false) {
    if (document.hidden) return;
    this.pollTick += 1;
    const tasks = [this._loadSummary(), this._loadSeries(), this._loadLlamaStatus()];
    if (forceDetails || this.pollTick % 3 === 0) {
      tasks.push(this._loadHistory(), this._loadModels());
    }
    await Promise.allSettled(tasks);
  }

  private _onVisibilityChange = () => {
    if (!document.hidden) void this._poll(true);
  };

  private async _loadSettings() {
    try {
      this.settings = await api.getSettingsValues();
    } catch {
      /* Meta still renders without the sample interval. */
    }
  }

  private async _loadLlamaStatus() {
    try {
      this.llama = await api.getLlamaStatus();
    } catch {
      /* Health still renders without llama details. */
    }
  }

  private async _loadSummary() {
    const stamp = ++this.requestId;
    try {
      // The core summary is fetched without the heavy trend/history/model
      // sections; those load from their dedicated ranged endpoints.
      const data = await api.getPerformanceSummary({ light: true });
      if (stamp !== this.requestId) return;
      if (!data || !data.enabled) {
        this.summary = null;
        this.error = '';
        this.loaded = true;
        this.dispatchEvent(
          new CustomEvent('perf-enabled-changed', {
            detail: false,
            bubbles: true,
            composed: true,
          })
        );
        this.dispatchEvent(
          new CustomEvent('navigate-tab', { detail: 'queue', bubbles: true, composed: true })
        );
        return;
      }
      this.summary = data;
      this.error = '';
      this.loaded = true;
    } catch (error: any) {
      if (stamp !== this.requestId) return;
      this.error = error?.message || 'Could not load performance data.';
      this.loaded = true;
    }
  }

  private async _loadSeries() {
    const stamp = ++this.seriesRequestId;
    const seconds = this.seriesRange;
    try {
      const data = await api.getPerformanceSeries(seconds, 60);
      if (stamp !== this.seriesRequestId) return;
      this.series =
        data && data.enabled !== false && data.series && typeof data.series === 'object'
          ? data.series
          : {};
      this.seriesError = '';
    } catch (error: any) {
      if (stamp !== this.seriesRequestId) return;
      this.seriesError = error?.message || 'Could not load performance trends.';
    }
  }

  private async _loadHistory() {
    const stamp = ++this.historyRequestId;
    const days = this.historyDays;
    const limit = this.historyLimit;
    const offset = Math.max(0, (this.historyPage - 1) * limit);
    try {
      const data = await api.getPerformanceHistory(days, limit, offset);
      if (stamp !== this.historyRequestId) return;
      const runs =
        data && data.enabled !== false && Array.isArray(data.runs) ? data.runs : [];
      const rawTotal = Number(data?.total);
      const total = Number.isFinite(rawTotal) ? Math.max(0, rawTotal) : runs.length;
      const pages = Math.max(1, Math.ceil(total / limit));
      if (this.historyPage > pages) {
        this.historyTotal = total;
        this.historyPage = pages;
        void this._loadHistory();
        return;
      }
      this.runs = runs;
      this.historyTotal = total;
      this.historyError = '';
    } catch (error: any) {
      if (stamp !== this.historyRequestId) return;
      this.historyError = error?.message || 'Could not load run history.';
    }
  }

  private async _loadModels() {
    const stamp = ++this.modelsRequestId;
    const days = this.modelDays;
    try {
      const data = await api.getPerformanceModels(days);
      if (stamp !== this.modelsRequestId) return;
      this.models =
        data && data.enabled !== false && Array.isArray(data.models) ? data.models : [];
      this.modelsError = '';
    } catch (error: any) {
      if (stamp !== this.modelsRequestId) return;
      this.modelsError = error?.message || 'Could not load model aggregates.';
    }
  }

  private _onSeriesRangeChange = (e: Event) => {
    this.seriesRange = Number((e.target as HTMLSelectElement).value) || 900;
    void this._loadSeries();
  };

  private _onHistoryRangeChange = (e: Event) => {
    this.historyDays = Number((e.target as HTMLSelectElement).value) || 14;
    this.historyPage = 1;
    void this._loadHistory();
  };

  private _onHistoryLimitChange = (e: Event) => {
    const next = Number((e.target as HTMLSelectElement).value) || HISTORY_LIMIT_DEFAULT;
    this.historyLimit = HISTORY_LIMIT_OPTIONS.includes(next)
      ? next
      : HISTORY_LIMIT_DEFAULT;
    prefSet('hr-perf-history-limit', String(this.historyLimit));
    this.historyPage = 1;
    void this._loadHistory();
  };

  private _goHistoryPage(page: number) {
    const pages = Math.max(1, Math.ceil(this.historyTotal / this.historyLimit));
    const next = Math.max(1, Math.min(pages, page));
    if (next === this.historyPage) return;
    this.historyPage = next;
    void this._loadHistory();
  }

  private _onModelsRangeChange = (e: Event) => {
    this.modelDays = Number((e.target as HTMLSelectElement).value) || 30;
    void this._loadModels();
  };

  private _seriesRangeLabel(): string {
    const labels: Record<number, string> = {
      900: 'Last 15 minutes',
      3600: 'Last hour',
      21600: 'Last 6 hours',
      86400: 'Last 24 hours',
    };
    return labels[this.seriesRange] || `Last ${Math.round(this.seriesRange / 60)} minutes`;
  }

  private _refresh = async () => {
    if (this._busy('refresh')) return;
    this._setBusy('refresh', true);
    try {
      await Promise.allSettled([
        this._loadSettings(),
        this._loadLlamaStatus(),
        this._loadSummary(),
        this._loadSeries(),
        this._loadHistory(),
        this._loadModels(),
      ]);
    } finally {
      this._setBusy('refresh', false);
    }
  };

  private _exportPerformance = async () => {
    if (this._busy('export')) return;
    this._setBusy('export', true);
    try {
      const data = await api.exportPerformance();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'handoff-performance.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Performance history exported.', 'success');
    } catch (error: any) {
      toast(error?.message || 'Could not export performance history.', 'error');
    } finally {
      this._setBusy('export', false);
    }
  };

  private _openReset = () => {
    this.resetOpen = true;
    this.resetPending = false;
    this.updateComplete.then(() => {
      const cancel = (this.renderRoot as ShadowRoot).querySelector(
        '[data-focus-cancel]'
      ) as HTMLElement | null;
      cancel?.focus();
    });
  };

  private _closeReset = () => {
    if (this.resetPending) return;
    this.resetOpen = false;
    this.resetPending = false;
  };

  private _confirmReset = async () => {
    if (this.resetPending) return;
    this.resetPending = true;
    try {
      const data = await api.resetPerformance();
      this.summary = data.summary || null;
      this.error = '';
      this.historyPage = 1;
      this.historyTotal = 0;
      await Promise.allSettled([this._loadSeries(), this._loadHistory(), this._loadModels()]);
      this.resetOpen = false;
      this.resetPending = false;
      toast('Performance history reset.', 'success');
    } catch (error: any) {
      this.resetPending = false;
      toast(error?.message || 'Could not reset performance history.', 'error');
    }
  };

  private _onWindowKey = (e: KeyboardEvent) => {
    if (this.resetOpen && e.key === 'Escape') {
      e.preventDefault();
      this._closeReset();
    }
  };

  private _goToHistory(e: Event) {
    e.preventDefault();
    const target = e.currentTarget as HTMLElement | null;
    const runId = Number(target?.dataset?.perfRun);
    this.dispatchEvent(
      new CustomEvent('navigate-tab', {
        detail:
          Number.isFinite(runId) && runId > 0
            ? { tab: 'history', runId }
            : 'history',
        bubbles: true,
        composed: true,
      })
    );
  }

  private _statusText(): string {
    if (this.error) return 'Unavailable';
    if (!this.summary) return this.loaded ? 'Paused' : 'Starting…';
    if (this.summary.enabled === false) return 'Off';
    return this.summary.status?.running ? 'Collecting' : 'Paused';
  }

  private _subText(): string {
    if (this.error) return this.error;
    if (this.summary?.error) return String(this.summary.error);
    const lastError = this.summary?.status?.last_error;
    if (lastError) return 'Sampler warning: ' + lastError;
    return 'Live app, AI, and host metrics from the background sampler.';
  }

  private _renderStats() {
    const live = this.summary?.live || {};
    const averages = this.summary?.averages || {};
    const hasSummary = Boolean(this.summary);

    const cpu = perfPct(live.cpu_pct);
    const cpuSub = !hasSummary
      ? 'Waiting for the first sample'
      : averages.cpu_pct == null
      ? 'System-wide busy time'
      : '15m avg ' +
        perfPct(averages.cpu_pct) +
        ' · load ' +
        (live.load1 == null ? '—' : Number(live.load1).toFixed(2));

    const rss = live.rss_bytes == null ? '—' : formatBytes(live.rss_bytes);
    const rssSub = !hasSummary
      ? '—'
      : averages.peak_rss_bytes == null
      ? 'App process tree'
      : '15m peak ' +
        formatBytes(averages.peak_rss_bytes) +
        ' · ' +
        (live.threads == null ? '—' : live.threads) +
        ' threads';

    const aiBusy = Number(live.ai_processes) > 0 || Number(live.ai_rss_bytes) > 0;
    const aiRss = aiBusy ? formatBytes(live.ai_rss_bytes || 0) : '—';
    const aiSub = !hasSummary
      ? '—'
      : aiBusy
      ? (live.ai_processes == null ? 0 : live.ai_processes) +
        ' processes · ' +
        perfPct(live.ai_cpu_pct) +
        ' CPU'
      : 'No AI processes running';

    const vram =
      live.gpu_mem_used != null && live.gpu_mem_total
        ? formatBytes(live.gpu_mem_used) + ' / ' + formatBytes(live.gpu_mem_total)
        : 'GPU memory unavailable';
    const gpu = live.gpu_util == null ? '—' : perfPct(live.gpu_util);
    const gpuSub = !hasSummary
      ? '—'
      : vram + ' · ' + (live.gpu_temp_c == null ? '—' : perfTemp(live.gpu_temp_c));

    return html`
      <div class="perf-stats" id="perfStats">
        <div class="perf-stat">
          <span class="perf-stat-label">System CPU</span>
          <strong id="perfCpu">${cpu}</strong>
          <span class="perf-stat-sub" id="perfCpuSub">${cpuSub}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">App memory</span>
          <strong id="perfRss">${rss}</strong>
          <span class="perf-stat-sub" id="perfRssSub">${rssSub}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">AI memory</span>
          <strong id="perfAiRss">${aiRss}</strong>
          <span class="perf-stat-sub" id="perfAiRssSub">${aiSub}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">GPU</span>
          <strong id="perfGpu">${gpu}</strong>
          <span class="perf-stat-sub" id="perfGpuSub">${gpuSub}</span>
        </div>
      </div>
    `;
  }

  private _renderActivity() {
    const live = this.summary?.live || {};
    const today = this.summary?.totals?.today || {};
    const promptRate = perfTokenRate(live.llama_prompt_tps);
    const decodeRate = perfTokenRate(live.llama_decode_tps);
    const todayOut = perfContext(today.completion_tokens);
    const todayIn = perfContext(today.prompt_tokens);
    const tokenAvailable =
      live.llama_prompt_tps != null ||
      live.llama_decode_tps != null ||
      live.llama_prompt_tokens != null ||
      live.llama_predicted_tokens != null;

    const processing = perfCount(live.llama_requests_processing);
    const deferred = perfCount(live.llama_requests_deferred);
    const callsToday = perfCount(today.requests);
    const requestAvailable =
      live.llama_requests_processing != null ||
      live.llama_requests_deferred != null ||
      today.requests != null;

    const contextTokens = perfContext(live.context_tokens);
    const contextWindow = perfContext(live.context_window);
    const contextUsed = live.context_tokens != null;
    const tokenStrong =
      live.llama_decode_tps != null
        ? decodeRate
        : live.llama_prompt_tps != null
        ? promptRate
        : live.llama_predicted_tokens != null
        ? perfContext(live.llama_predicted_tokens)
        : '—';
    const contextStrong =
      contextUsed && Number(live.context_window) > 0
        ? `${formatTokenCount(live.context_tokens)} / ${formatTokenCount(live.context_window)}`
        : contextTokens;
    const contextPct =
      contextUsed && Number(live.context_window) > 0
        ? Math.round(Math.min(100, (Number(live.context_tokens) / Number(live.context_window)) * 100)) + '% · '
        : '';
    const contextSub = contextUsed
      ? `${contextPct}KV ${perfPct(live.kv_cache_pct)} · window ${contextWindow}`
      : `KV ${perfPct(live.kv_cache_pct)} · waiting for llama-server slots`;
    const requestStrong =
      live.llama_requests_processing != null
        ? processing + ' active'
        : live.llama_requests_deferred != null
        ? deferred + ' queued'
        : '—';

    return html`
      <div class="perf-stats activity-stats" id="perfActivity">
        <div class="perf-stat">
          <span class="perf-stat-label">Token activity</span>
          <strong id="perfTokenActivity">${tokenStrong}</strong>
          <span class="perf-stat-sub" id="perfTokenSub">
            ${tokenAvailable
              ? `Decode ${decodeRate} · prompt ${promptRate} · today ${todayOut} out / ${todayIn} in`
              : 'No token telemetry yet (llama.cpp /metrics)'}
          </span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">Request activity</span>
          <strong id="perfRequestActivity">${requestStrong}</strong>
          <span class="perf-stat-sub" id="perfRequestSub">
            ${requestAvailable
              ? `${deferred === '—' ? 'queued —' : deferred + ' queued'} · ${callsToday} calls today`
              : 'No request telemetry yet (llama.cpp /metrics)'}
          </span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">Context activity</span>
          <strong id="perfContextActivity">${contextStrong}</strong>
          <span class="perf-stat-sub" id="perfContextSub">${contextSub}</span>
        </div>
      </div>
    `;
  }

  private _renderSparks() {
    if (this.error) return html`<p class="muted">${this.error}</p>`;
    if (this.seriesError) return html`<p class="muted">${this.seriesError}</p>`;
    if (!this.summary) return html`<p class="muted">Waiting for samples…</p>`;
    const series = this.series || {};
    return PERF_TRENDS.map((trend) => {
      const values = Array.isArray(series[trend.key]) ? series[trend.key] : [];
      const present = values.filter(
        (value: unknown) => value != null && Number.isFinite(Number(value))
      );
      const latest = present.length ? present[present.length - 1] : null;
      const numeric = present.map((value: unknown) => Number(value));
      const min = numeric.length ? Math.min(...numeric) : null;
      const max = numeric.length ? Math.max(...numeric) : null;
      const points = sparkPoints(values);
      return html`
        <div class="perf-spark-row" data-perf-trend=${trend.key}>
          <span class="perf-spark-label">${trend.label}</span>
          <span class="perf-spark-value" title="Latest value">${trend.format(latest)}</span>
          <span class="perf-spark-plot">
            ${points
              ? sparkSvg(points)
              : html`<span class="perf-spark-empty">not enough samples</span>`}
          </span>
          <span class="perf-spark-bounds">
            <span><small>Max</small><b id=${`perfMax-${trend.key}`}>${trend.format(max)}</b></span>
            <span><small>Min</small><b id=${`perfMin-${trend.key}`}>${trend.format(min)}</b></span>
          </span>
        </div>
      `;
    });
  }

  private _renderVramChart() {
    if (this.seriesError) return html`<p class="muted">${this.seriesError}</p>`;
    if (!this.summary) return html`<p class="muted">Waiting for samples…</p>`;
    const series = this.series || {};
    const values = Array.isArray(series.gpu_mem_used) ? series.gpu_mem_used : [];
    if (!values.length) return html`<p class="muted">Waiting for samples…</p>`;
    const chart = vramChartData(values);
    if (!chart) return html`<span class="perf-spark-empty">not enough samples</span>`;
    return html`
      <span class="perf-chart-label perf-chart-max">${formatBytes(chart.max)}</span>
      <span class="perf-chart-label perf-chart-min">${formatBytes(chart.min)}</span>
      <div class="perf-chart-plot">${vramSvg(chart.points)}</div>
    `;
  }

  private _renderHistoryPagination() {
    if (this.historyError || !this.historyTotal || !this.runs.length) return nothing;
    const pages = Math.max(1, Math.ceil(this.historyTotal / this.historyLimit));
    const page = Math.min(Math.max(1, this.historyPage), pages);
    const start = (page - 1) * this.historyLimit + 1;
    const end = Math.min(
      this.historyTotal,
      (page - 1) * this.historyLimit + this.runs.length
    );
    return html`
      <div class="perf-pagination" id="perfHistoryPagination">
        <span class="perf-pagination-info" id="perfHistoryPageInfo">
          Showing ${start}–${end} of ${this.historyTotal} run${this.historyTotal === 1 ? '' : 's'} · Page ${page} of ${pages}
        </span>
        <div class="perf-pagination-actions">
          <button
            class="btn btn-small btn-secondary"
            id="perfHistoryPrev"
            type="button"
            ?disabled=${page <= 1}
            @click=${() => this._goHistoryPage(page - 1)}
          >Previous</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfHistoryNext"
            type="button"
            ?disabled=${page >= pages}
            @click=${() => this._goHistoryPage(page + 1)}
          >Next</button>
        </div>
      </div>
    `;
  }

  private _renderModels() {
    if (this.modelsError) return html`<p class="muted">${this.modelsError}</p>`;
    const models = this.models || [];
    if (!models.length) {
      return html`<p class="muted">No model timings yet. Run a handoff with the local AI or OpenCode.</p>`;
    }
    return html`
      <div class="table-wrap">
        <table class="perf-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Runs</th>
              <th>Reqs</th>
              <th>Tokens</th>
              <th>OK</th>
              <th>Avg time</th>
              <th>Speed</th>
              <th>Peak ctx</th>
              <th>TTFT</th>
              <th>Last used</th>
            </tr>
          </thead>
          <tbody>
            ${models.map((model: any) => {
              const runs = Number(model.runs) || 0;
              const success = Number(model.success) || 0;
              const failed = Number(model.failed) || 0;
              const rate =
                success + failed ? Math.round((success / (success + failed)) * 100) + '%' : '—';
              const promptTokens = Number(model.prompt_tokens || 0);
              const completionTokens = Number(model.completion_tokens || 0);
              const totalTokens = promptTokens + completionTokens;
              return html`
                <tr>
                  <td><span class="perf-model-name">${model.model}</span></td>
                  <td>${runs}</td>
                  <td>${perfCount(model.requests)}</td>
                  <td>${totalTokens ? formatTokenCount(totalTokens) : '—'}</td>
                  <td>${rate}</td>
                  <td>${perfDuration(model.avg_wall_s)}</td>
                  <td>
                    ${model.avg_tokens_per_second == null
                      ? '—'
                      : Math.round(Number(model.avg_tokens_per_second)) + ' tok/s'}
                  </td>
                  <td>${perfContext(model.peak_context_tokens)}</td>
                  <td>${model.avg_ttft_ms == null ? '—' : perfMs(model.avg_ttft_ms)}</td>
                  <td>${relativeTime(model.last_used)}</td>
                </tr>
              `;
            })}
          </tbody>
        </table>
      </div>
    `;
  }

  private _renderHealth() {
    if (!this.summary) return html`<p class="muted">Loading…</p>`;
    const status = this.summary.status || {};
    const db = status.db || {};
    const llama = this.llama || {};
    const llamaState = llama.state
      ? llama.state + (llama.model ? ' · ' + basename(String(llama.model)) : '')
      : '—';
    const rows: [string, string][] = [
      ['Sampler', status.running ? 'Running' : 'Paused'],
      ['Last sample', status.last_sample_at ? relativeTime(status.last_sample_at) : '—'],
      ['Samples stored', db.samples == null ? '—' : Number(db.samples).toLocaleString()],
      ['Runs stored', db.runs == null ? '—' : Number(db.runs).toLocaleString()],
      ['Database', db.bytes == null ? '—' : formatBytes(db.bytes) + ' · perf.db'],
      ['llama.cpp', llamaState],
    ];
    if (status.last_error) rows.push(['Last warning', String(status.last_error)]);
    return rows.map(
      ([label, value]) =>
        html`<div class="perf-health-row"><span>${label}</span><strong>${value}</strong></div>`
    );
  }

  private _renderRuns() {
    if (this.historyError) return html`<p class="muted">${this.historyError}</p>`;
    const runs = this.runs || [];
    if (!runs.length) {
      return html`<p class="muted">No tracked runs yet. Enable tracking, then run the queue.</p>`;
    }
    return html`
      <div class="table-wrap">
        <table class="perf-table">
          <thead>
            <tr>
              <th>Run</th>
              <th>Finished</th>
              <th>Engine</th>
              <th>Result</th>
              <th>Time</th>
              <th>Reqs</th>
              <th>Tokens</th>
              <th>Peak RAM</th>
              <th>GPU mem</th>
              <th>Speed</th>
              <th>Peak ctx</th>
              <th>Models</th>
            </tr>
          </thead>
          <tbody>
            ${runs.map((run: any) => {
              const models = (run.models || [])
                .map((entry: any) => entry.model)
                .filter(Boolean);
              const result = run.failed
                ? html`<span class="perf-result is-failed">${run.failed} failed</span>`
                : run.cancelled
                ? html`<span class="perf-result is-cancelled">${run.cancelled} cancelled</span>`
                : html`<span class="perf-result is-ok">${run.success || 0} ok</span>`;
              const promptTokens = Number(run.prompt_tokens || 0);
              const completionTokens = Number(run.completion_tokens || 0);
              const totalTokens = promptTokens + completionTokens;
              return html`
                <tr>
                  <td>
                    <a
                      class="link-btn"
                      href=${'#history/' + Number(run.run_id)}
                      data-perf-run=${Number(run.run_id)}
                      @click=${this._goToHistory}
                    >#${Number(run.run_id)}</a>
                  </td>
                  <td>${perfDate(run.finished_at || run.started_at)}</td>
                  <td>${run.engine || '—'}</td>
                  <td>${result}</td>
                  <td>${perfDuration(run.wall_s)}</td>
                  <td>${perfCount(run.requests)}</td>
                  <td>${totalTokens ? formatTokenCount(totalTokens) : '—'}</td>
                  <td>${run.peak_rss_bytes == null ? '—' : formatBytes(run.peak_rss_bytes)}</td>
                  <td>${run.peak_gpu_mem == null ? '—' : formatBytes(run.peak_gpu_mem)}</td>
                  <td>
                    ${run.tokens_per_second == null
                      ? '—'
                      : Math.round(Number(run.tokens_per_second)) + ' tok/s'}
                  </td>
                  <td>${perfContext(run.peak_context_tokens)}</td>
                  <td>
                    <span class="perf-run-models">${models.join(', ') || '—'}</span>
                  </td>
                </tr>
              `;
            })}
          </tbody>
        </table>
      </div>
    `;
  }

  private _renderResetModal() {
    if (!this.resetOpen) return nothing;
    return html`
      <div
        class="modal-backdrop"
        @mousedown=${(e: MouseEvent) => {
          if (e.target === e.currentTarget) this._closeReset();
        }}
      >
        <div
          class="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="perfModalTitle"
          tabindex="-1"
        >
          <div class="modal-head">
            <div>
              <h2 id="perfModalTitle">Reset performance history?</h2>
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" @click=${this._closeReset}>
              ${icon('x')}
            </button>
          </div>
          <div class="modal-body">
            <p class="modal-text">
              Every sample, run summary, and model timing is deleted. This cannot be undone.
            </p>
          </div>
          <div class="modal-foot">
            <button
              class="btn btn-secondary"
              type="button"
              data-focus-cancel
              @click=${this._closeReset}
            >Cancel</button>
            <button
              class="btn btn-danger"
              type="button"
              ?disabled=${this.resetPending}
              @click=${this._confirmReset}
            >${this.resetPending ? 'Working…' : 'Reset history'}</button>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    const summary = this.summary;
    const status = summary?.status || {};
    const db = status.db || {};
    const running = Boolean(status.running) && !this.error;
    const statusText = this._statusText();
    const subText = this._subText();

    const sampleParts: string[] = [];
    const sampleSeconds = Number(this.settings?.perf_sample_seconds) || 0;
    if (sampleSeconds) sampleParts.push('every ' + sampleSeconds + 's');
    if (status.last_sample_at) sampleParts.push('last sample ' + relativeTime(status.last_sample_at));
    if (db.samples) sampleParts.push(Number(db.samples).toLocaleString() + ' samples');
    if (db.bytes) sampleParts.push(formatBytes(db.bytes));
    const sampleMeta = !summary
      ? '—'
      : sampleParts.join(' · ') || 'Waiting for samples…';

    const runCount = this.historyTotal || this.runs.length;
    const historyMeta = `${runCount.toLocaleString()} run${runCount === 1 ? '' : 's'} in the last ${this.historyDays} day${this.historyDays === 1 ? '' : 's'}`;
    const modelsMeta = `Last ${this.modelDays} day${this.modelDays === 1 ? '' : 's'}`;
    const seriesTitle = this._seriesRangeLabel();

    return html`
      <div class="page-head">
        <div>
          <p class="eyebrow">Performance</p>
          <h1>Performance</h1>
          <p class="page-sub" id="perfSub">${subText}</p>
        </div>
        <div class="page-head-actions">
          <span class="perf-status ${running ? 'is-live' : 'is-paused'}" id="perfStatusPill">
            <span class="perf-status-dot" aria-hidden="true"></span>
            <span id="perfStatusText">${statusText}</span>
          </span>
          <button
            class="btn btn-small btn-secondary"
            id="perfRefreshBtn"
            type="button"
            ?disabled=${this._busy('refresh')}
            @click=${this._refresh}
          >${icon('refresh')}Refresh</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfExportBtn"
            type="button"
            ?disabled=${this._busy('export')}
            @click=${this._exportPerformance}
          >${this._busy('export') ? 'Exporting…' : 'Export'}</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfResetBtn"
            type="button"
            @click=${this._openReset}
          >${icon('trash')}Reset</button>
        </div>
      </div>

      ${this._renderStats()}
      ${this._renderActivity()}

      <section class="card perf-trends-card">
        <div class="card-head">
          <div>
            <h2 id="perfSeriesTitle">${seriesTitle}</h2>
            <p class="muted">Averaged per sample. Values refresh as the collector writes new rows.</p>
          </div>
          <div class="perf-card-controls">
            <span class="perf-window" id="perfSampleMeta">${sampleMeta}</span>
            <select
              class="perf-select"
              id="perfSeriesRange"
              aria-label="Trend time range"
              .value=${String(this.seriesRange)}
              @change=${this._onSeriesRangeChange}
            >
              <option value="900">15 minutes</option>
              <option value="3600">1 hour</option>
              <option value="21600">6 hours</option>
              <option value="86400">24 hours</option>
            </select>
          </div>
        </div>
        <div class="perf-sparks" id="perfSparks">${this._renderSparks()}</div>
      </section>

      <section class="card perf-chart-card">
        <div class="card-head">
          <div>
            <h2>VRAM Usage</h2>
            <p class="muted">GPU memory usage over time</p>
          </div>
          <span class="perf-window" id="perfVramMeta">${seriesTitle}</span>
        </div>
        <div class="perf-chart-container" id="perfVramChart">${this._renderVramChart()}</div>
      </section>

      <div class="perf-columns">
        <section class="card">
          <div class="card-head">
            <div>
              <h2>Models in use</h2>
              <p class="muted">Grouped from run records and per-step timings.</p>
            </div>
            <div class="perf-card-controls">
              <span class="perf-window" id="perfModelsMeta">${modelsMeta}</span>
              <select
                class="perf-select"
                id="perfModelsRange"
                aria-label="Model aggregate range"
                .value=${String(this.modelDays)}
                @change=${this._onModelsRangeChange}
              >
                <option value="7">7 days</option>
                <option value="30">30 days</option>
                <option value="90">90 days</option>
                <option value="365">1 year</option>
              </select>
            </div>
          </div>
          <div id="perfModels">${this._renderModels()}</div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <h2>Health</h2>
              <p class="muted">Sampler, storage, and the local model server.</p>
            </div>
          </div>
          <div class="perf-health" id="perfHealth">${this._renderHealth()}</div>
        </section>
      </div>

      <section class="card">
        <div class="card-head">
          <div>
            <h2>Run history</h2>
            <p class="muted">Per-run peaks and totals captured while the sampler was enabled.</p>
          </div>
          <div class="perf-card-controls">
            <span class="perf-window" id="perfHistoryMeta">${historyMeta}</span>
            <label class="perf-page-size">
              <span class="perf-window">Max</span>
              <select
                class="perf-select"
                id="perfHistoryLimit"
                aria-label="Maximum runs per page"
                .value=${String(this.historyLimit)}
                @change=${this._onHistoryLimitChange}
              >
                ${HISTORY_LIMIT_OPTIONS.map(
                  (option) =>
                    html`<option value=${String(option)} .selected=${option === this.historyLimit}>${option}</option>`
                )}
              </select>
            </label>
            <select
              class="perf-select"
              id="perfHistoryRange"
              aria-label="Run history range"
              .value=${String(this.historyDays)}
              @change=${this._onHistoryRangeChange}
            >
              <option value="1">1 day</option>
              <option value="7">7 days</option>
              <option value="14">14 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
            </select>
          </div>
        </div>
        <div id="perfRuns">${this._renderRuns()}</div>
        ${this._renderHistoryPagination()}
      </section>

      ${this._renderResetModal()}
    `;
  }
}
