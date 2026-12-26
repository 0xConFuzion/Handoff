import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { formatBytes, formatDuration, formatTokenCount, relativeTime } from '../../utils/format';
import { prefGet } from '../../utils/prefs';

export function perfPct(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return Math.round(Number(value)) + '%';
}

export function perfWatts(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return Number(value).toFixed(1) + ' W';
}

export function perfTemp(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return Number(value).toFixed(0) + ' °C';
}

export function perfRate(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  return formatBytes(value) + '/s';
}

export function perfDuration(value: unknown): string {
  if (value == null || Number.isNaN(Number(value))) return '—';
  const number = Number(value);
  if (number > 0 && number < 1) return Math.round(number * 1000) + ' ms';
  return formatDuration(number * 1000);
}

export function perfContext(tokens: unknown): string {
  if (tokens == null || !Number.isFinite(Number(tokens))) return '—';
  return formatTokenCount(tokens) + ' tok';
}

export function perfTokenRate(value: unknown): string {
  if (value == null || !Number.isFinite(Number(value))) return '—';
  const rate = Number(value);
  return (rate >= 100 ? Math.round(rate).toLocaleString() : rate.toFixed(1)) + ' tok/s';
}

export function perfCount(value: unknown): string {
  if (value == null || !Number.isFinite(Number(value))) return '—';
  return Math.round(Number(value)).toLocaleString();
}

export function perfMs(milliseconds: unknown): string {
  if (milliseconds == null || Number.isNaN(Number(milliseconds))) return '—';
  const value = Number(milliseconds);
  return value < 1000 ? Math.round(value) + ' ms' : formatDuration(value);
}

export function perfDate(iso?: string | null): string {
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

export type PerfTrend = { key: string; label: string; format: (value: unknown) => string };

export const HISTORY_LIMIT_OPTIONS = [10, 25, 50, 100];
export const HISTORY_LIMIT_DEFAULT = 10;

export function initialHistoryLimit(): number {
  const parsed = Number(prefGet('hr-perf-history-limit', String(HISTORY_LIMIT_DEFAULT)));
  return HISTORY_LIMIT_OPTIONS.includes(parsed) ? parsed : HISTORY_LIMIT_DEFAULT;
}

export const PERF_TRENDS: PerfTrend[] = [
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

export function sparkPoints(values: unknown[]): string | null {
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

export function sparkSvg(points: string) {
  return unsafeSVG(
    '<svg class="perf-spark-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' +
      points +
      '" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline>' +
      '</svg>'
  );
}

export function vramChartData(values: unknown[]): { points: string; min: number; max: number } | null {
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

export function vramSvg(points: string) {
  return unsafeSVG(
    '<svg class="perf-chart-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' +
      points +
      '" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" ' +
      'stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline>' +
      '</svg>'
  );
}
