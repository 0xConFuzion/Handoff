import { api } from '../services/api';
import { trackAction } from '../services/diagnostics';
import { appEvents, type SSEClient } from '../services/sse';
import { createStore } from './store';
import { runDate } from '../utils/format';
import type { HistoryRunDetail, HistoryRunSummary, RunLogEntry } from '../types/api';

export const HISTORY_PAGE_SIZE = 50;
export const HISTORY_MAX_ROWS = 500;

export type HistoryStatusFilter = 'all' | 'success' | 'failed' | 'cancelled' | string;

export type HistoryState = {
  runs: HistoryRunSummary[];
  loaded: boolean;
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  limit: number;
  filter: string;
  status: HistoryStatusFilter;
  detail: HistoryRunDetail | null;
  detailRunId: number | null;
  detailLoading: boolean;
  detailError: string | null;
  itemLogs: Record<string, RunLogEntry[]>;
  itemLogsLoading: Record<string, boolean>;
  itemLogsError: Record<string, string | null>;
  deletingRunId: number | null;
  clearing: boolean;
  lastError: string | null;
};

export const initialHistoryState: HistoryState = {
  runs: [],
  loaded: false,
  loading: false,
  loadingMore: false,
  error: null,
  limit: HISTORY_PAGE_SIZE,
  filter: '',
  status: 'all',
  detail: null,
  detailRunId: null,
  detailLoading: false,
  detailError: null,
  itemLogs: {},
  itemLogsLoading: {},
  itemLogsError: {},
  deletingRunId: null,
  clearing: false,
  lastError: null,
};

export const historyStore = createStore<HistoryState>(initialHistoryState);
/** Alias kept for component imports. */
export const historyState = historyStore;

export function itemLogKey(runId: number, itemId: number): string {
  return `${runId}:${itemId}`;
}

export function hasMoreHistory(state: HistoryState = historyStore.get()): boolean {
  return (
    state.runs.length >= state.limit &&
    state.limit < HISTORY_MAX_ROWS &&
    state.runs.length >= HISTORY_PAGE_SIZE
  );
}

export function runDurationMs(run: Pick<HistoryRunSummary, 'started_at' | 'finished_at'> | null | undefined): number | null {
  if (!run || !run.started_at) return null;
  const start = new Date(run.started_at).getTime();
  const end = run.finished_at ? new Date(run.finished_at).getTime() : Date.now();
  if (Number.isNaN(start) || Number.isNaN(end)) return null;
  return Math.max(0, end - start);
}

export function historyMatches(run: HistoryRunSummary, filter: string): boolean {
  if (!filter) return true;
  const haystack = [
    String(run.id),
    run.status,
    run.engine || '',
    run.command_template || '',
    runDate(run.started_at),
    ...(run.items || []).flatMap((item) => [item.filename, item.note || '']),
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(filter);
}

export function filterHistoryRuns(
  runs: HistoryRunSummary[],
  status: HistoryStatusFilter = 'all',
  query = ''
): HistoryRunSummary[] {
  const filter = query.trim().toLowerCase();
  return runs.filter((run) => {
    if (status !== 'all' && run.status !== status) return false;
    return historyMatches(run, filter);
  });
}

export function historyCounts(runs: HistoryRunSummary[]): {
  all: number;
  success: number;
  failed: number;
  cancelled: number;
} {
  return {
    all: runs.length,
    success: runs.filter((run) => run.status === 'success').length,
    failed: runs.filter((run) => run.status === 'failed').length,
    cancelled: runs.filter((run) => run.status === 'cancelled').length,
  };
}

let listRequestId = 0;
let detailRequestId = 0;

async function loadHistory(
  options: { limit?: number; force?: boolean } = {}
): Promise<boolean> {
  const current = historyStore.get();
  const limit = Math.max(
    1,
    Math.min(HISTORY_MAX_ROWS, Math.trunc(options.limit ?? current.limit) || HISTORY_PAGE_SIZE)
  );
  const stamp = ++listRequestId;
  historyStore.patch({ loading: true, error: null, limit });
  try {
    const data = await api.getHistoryRuns(limit);
    if (stamp !== listRequestId) return false;
    historyStore.patch({
      runs: Array.isArray(data?.runs) ? data.runs : [],
      loaded: true,
      loading: false,
      loadingMore: false,
      error: null,
    });
    return true;
  } catch (error: any) {
    if (stamp !== listRequestId) return false;
    historyStore.patch({
      loaded: true,
      loading: false,
      loadingMore: false,
      error: error?.message || 'Could not load history.',
    });
    return false;
  }
}

async function loadMoreHistory(): Promise<boolean> {
  const current = historyStore.get();
  if (current.loading || current.loadingMore) return false;
  if (!hasMoreHistory(current)) return false;
  const limit = Math.min(HISTORY_MAX_ROWS, current.limit + HISTORY_PAGE_SIZE);
  const stamp = ++listRequestId;
  historyStore.patch({ loadingMore: true, error: null });
  try {
    const data = await api.getHistoryRuns(limit);
    if (stamp !== listRequestId) return false;
    historyStore.patch({
      runs: Array.isArray(data?.runs) ? data.runs : [],
      limit,
      loadingMore: false,
      loaded: true,
      error: null,
    });
    return true;
  } catch (error: any) {
    if (stamp !== listRequestId) return false;
    historyStore.patch({
      loadingMore: false,
      error: error?.message || 'Could not load more history.',
    });
    return false;
  }
}

async function loadRunDetail(
  runId: number,
  options: { lazy?: boolean } = {}
): Promise<HistoryRunDetail | null> {
  const lazy = options.lazy !== false;
  const stamp = ++detailRequestId;
  historyStore.patch({
    detailRunId: runId,
    detailLoading: true,
    detailError: null,
    detail: null,
  });
  try {
    const data = await api.getHistoryRun(runId, lazy);
    if (stamp !== detailRequestId) return null;
    const run = (data?.run as HistoryRunDetail) || null;
    historyStore.patch({
      detail: run,
      detailRunId: runId,
      detailLoading: false,
      detailError: null,
    });
    return run;
  } catch (error: any) {
    if (stamp !== detailRequestId) return null;
    historyStore.patch({
      detail: null,
      detailRunId: runId,
      detailLoading: false,
      detailError: error?.message || 'Could not load the run.',
    });
    return null;
  }
}

function closeRunDetail(): void {
  detailRequestId += 1;
  historyStore.patch({
    detail: null,
    detailRunId: null,
    detailLoading: false,
    detailError: null,
  });
}

async function loadItemLogs(
  runId: number,
  itemId: number,
  options: { force?: boolean } = {}
): Promise<RunLogEntry[] | null> {
  const key = itemLogKey(runId, itemId);
  const current = historyStore.get();
  if (!options.force && (current.itemLogs[key] || current.itemLogsLoading[key])) {
    return current.itemLogs[key] ?? null;
  }
  historyStore.patch({
    itemLogsLoading: { ...current.itemLogsLoading, [key]: true },
    itemLogsError: { ...current.itemLogsError, [key]: null },
  });
  try {
    const data = await api.getHistoryItemLogs(runId, itemId);
    const logs = Array.isArray(data?.logs) ? data.logs : [];
    const latest = historyStore.get();
    historyStore.patch({
      itemLogs: { ...latest.itemLogs, [key]: logs },
      itemLogsLoading: { ...latest.itemLogsLoading, [key]: false },
      itemLogsError: { ...latest.itemLogsError, [key]: null },
    });
    return logs;
  } catch (error: any) {
    const latest = historyStore.get();
    historyStore.patch({
      itemLogsLoading: { ...latest.itemLogsLoading, [key]: false },
      itemLogsError: {
        ...latest.itemLogsError,
        [key]: error?.message || 'Could not load output.',
      },
    });
    return null;
  }
}

async function getFullRun(runId: number): Promise<HistoryRunDetail | null> {
  try {
    const data = await api.getHistoryRun(runId, false);
    return (data?.run as HistoryRunDetail) || null;
  } catch (error: any) {
    historyStore.patch({ lastError: error?.message || 'Could not load the run.' });
    return null;
  }
}

async function deleteRun(runId: number): Promise<boolean> {
  if (historyStore.get().deletingRunId != null) return false;
  const started = Date.now();
  historyStore.patch({ deletingRunId: runId, lastError: null });
  try {
    await api.deleteHistoryRun(runId);
    const current = historyStore.get();
    historyStore.patch({
      runs: current.runs.filter((run) => run.id !== runId),
      deletingRunId: null,
      lastError: null,
    });
    if (current.detailRunId === runId) closeRunDetail();
    trackAction('delete_run', { ok: true, duration_ms: Date.now() - started });
    return true;
  } catch (error: any) {
    trackAction('delete_run', { ok: false, duration_ms: Date.now() - started, error });
    historyStore.patch({
      deletingRunId: null,
      lastError: error?.message || 'Could not delete the run.',
    });
    return false;
  }
}

async function clearHistory(): Promise<boolean> {
  if (historyStore.get().clearing) return false;
  const started = Date.now();
  historyStore.patch({ clearing: true, lastError: null });
  try {
    await api.clearHistoryRuns();
    closeRunDetail();
    historyStore.patch({
      runs: [],
      limit: HISTORY_PAGE_SIZE,
      loaded: true,
      loading: false,
      loadingMore: false,
      clearing: false,
      error: null,
      lastError: null,
    });
    trackAction('clear_history', { ok: true, duration_ms: Date.now() - started });
    return true;
  } catch (error: any) {
    trackAction('clear_history', { ok: false, duration_ms: Date.now() - started, error });
    historyStore.patch({
      clearing: false,
      lastError: error?.message || 'Could not clear history.',
    });
    return false;
  }
}

function setFilter(filter: string): void {
  historyStore.patch({ filter });
}

function setStatus(status: HistoryStatusFilter): void {
  historyStore.patch({ status });
}

function clearFilters(): void {
  historyStore.patch({ filter: '', status: 'all' });
}

let boundEvents: { client: SSEClient; offs: Array<() => void>; timer?: number; wasRunning: boolean } | null =
  null;

function unbindHistoryEvents(): void {
  if (!boundEvents) return;
  if (boundEvents.timer != null) window.clearTimeout(boundEvents.timer);
  for (const off of boundEvents.offs) {
    try {
      off();
    } catch {
      /* ignore */
    }
  }
  boundEvents = null;
}

export function bindHistoryEvents(client: SSEClient = appEvents): () => void {
  if (boundEvents && boundEvents.client === client) return unbindHistoryEvents;
  unbindHistoryEvents();
  const scheduled = () => {
    if (!boundEvents || boundEvents.timer != null) return;
    boundEvents.timer = window.setTimeout(() => {
      if (!boundEvents) return;
      boundEvents.timer = undefined;
      void loadHistory();
    }, 150);
  };
  const offs: Array<() => void> = [];
  const isRunningState = (value: unknown) => value === 'running' || value === 'stopping';
  offs.push(
    client.on('snapshot', (data) => {
      if (boundEvents) boundEvents.wasRunning = isRunningState(data?.state);
    })
  );
  offs.push(
    client.on('run', () => {
      if (boundEvents) boundEvents.wasRunning = false;
      scheduled();
    })
  );
  offs.push(
    client.on('status', (data) => {
      const state = String(data?.state || 'idle');
      const running = isRunningState(state);
      if (boundEvents) {
        const was = boundEvents.wasRunning;
        boundEvents.wasRunning = running;
        if (was && state === 'idle') scheduled();
      }
    })
  );
  boundEvents = {
    client,
    offs,
    wasRunning: false,
  };
  return unbindHistoryEvents;
}

export const historyActions = {
  loadHistory,
  loadMoreHistory,
  loadRunDetail,
  closeRunDetail,
  loadItemLogs,
  getFullRun,
  deleteRun,
  clearHistory,
  setFilter,
  setStatus,
  clearFilters,
};
