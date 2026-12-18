import { api } from '../services/api';
import { trackAction } from '../services/diagnostics';
import { appEvents, type SSEClient, type SSEStatus } from '../services/sse';
import { createStore } from './store';
import type {
  ReviewEvent,
  RunContext,
  RunItem,
  RunLogEntry,
  RunRecord,
  RunTask,
  RunnerSnapshot,
  ToolApproval,
} from '../types/api';

export const MAX_LIVE_LOGS = 4000;
export const MAX_TASK_OUTPUT_CHARS = 200_000;

export type RunnerState = {
  connection: SSEStatus;
  state: string;
  lifecycle: string;
  operation: string | null;
  run: RunRecord | null;
  logs: RunLogEntry[];
  partialLines: Record<string, string>;
  currentItemId: number | null;
  pendingApproval: ToolApproval | null;
  pendingReview: ReviewEvent | null;
  commandReview: ReviewEvent | null;
  tasks: RunTask[];
  taskOutputs: Record<string, string>;
  context: RunContext | null;
  toolItemId: number | null;
  toolEvent: Record<string, any> | null;
  seenSnapshot: boolean;
  lastActiveItemId: number | null;
  busy: Record<string, boolean>;
  lastError: string | null;
};

export const initialRunnerState: RunnerState = {
  connection: 'idle',
  state: 'idle',
  lifecycle: 'idle',
  operation: null,
  run: null,
  logs: [],
  partialLines: {},
  currentItemId: null,
  pendingApproval: null,
  pendingReview: null,
  commandReview: null,
  tasks: [],
  taskOutputs: {},
  context: null,
  toolItemId: null,
  toolEvent: null,
  seenSnapshot: false,
  lastActiveItemId: null,
  busy: {},
  lastError: null,
};

export const runnerStore = createStore<RunnerState>(initialRunnerState);
/** Alias kept for component imports. */
export const runnerState = runnerStore;

function setBusy(key: string, value: boolean): void {
  const current = runnerStore.get();
  if (Boolean(current.busy[key]) === value) return;
  runnerStore.patch({ busy: { ...current.busy, [key]: value } });
}

function trimLogs(logs: RunLogEntry[]): RunLogEntry[] {
  return logs.length > MAX_LIVE_LOGS ? logs.slice(-MAX_LIVE_LOGS) : logs;
}

function showToast(message: string, type = 'info'): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('toast', { detail: { message, type }, bubbles: true, composed: true })
  );
}

function clearPartials(partials: Record<string, string>, itemId: number | null | undefined): Record<string, string> {
  const prefix = String(itemId) + ':';
  let changed = false;
  const next: Record<string, string> = {};
  for (const [key, value] of Object.entries(partials)) {
    if (key.startsWith(prefix)) changed = true;
    else next[key] = value;
  }
  return changed ? next : partials;
}

function nextApprovalState(
  current: RunnerState,
  approval: ToolApproval | null
): { pendingApproval: ToolApproval | null; pendingReview: ReviewEvent | null } {
  const previousId = current.pendingApproval ? current.pendingApproval.id : null;
  const nextId = approval ? approval.id : null;
  return {
    pendingApproval: approval,
    pendingReview: nextId !== previousId ? null : current.pendingReview,
  };
}

function applyStatusOrSnapshot(snapshot: Partial<RunnerSnapshot>, options: { rebuildLogs?: boolean } = {}): void {
  if (!snapshot) return;
  const current = runnerStore.get();
  const previousRunId = current.run ? current.run.id : null;
  const state = String(snapshot.state || 'idle');
  const run = (snapshot.run as RunRecord | null) ?? null;
  const runId = run ? run.id : null;
  const newRun = Boolean(run && previousRunId !== null && runId !== previousRunId) ||
    Boolean(run && previousRunId === null);
  const runningNewRun = state === 'running' && Boolean(run) && previousRunId !== runId;
  const tasks = Array.isArray(snapshot.tasks) ? snapshot.tasks : current.tasks;

  let logs = current.logs;
  let partialLines = current.partialLines;
  if (options.rebuildLogs) {
    logs = trimLogs(Array.isArray(snapshot.logs) ? snapshot.logs : []);
    partialLines = {};
  } else if (runningNewRun || (newRun && state === 'running')) {
    logs = [];
    partialLines = {};
  }
  if (!options.rebuildLogs && logs.length === 0 && Array.isArray(snapshot.logs) && snapshot.logs.length) {
    logs = trimLogs(snapshot.logs);
  }
  if (state === 'idle') {
    partialLines = {};
  }

  const approval = nextApprovalState(current, snapshot.pending_approval ?? null);
  runnerStore.set({
    ...current,
    state,
    lifecycle: String(snapshot.lifecycle || state),
    operation: snapshot.operation ?? null,
    run,
    logs,
    partialLines,
    currentItemId: snapshot.current_item_id ?? null,
    pendingApproval: approval.pendingApproval,
    pendingReview: approval.pendingReview,
    tasks,
    taskOutputs: runningNewRun ? {} : current.taskOutputs,
    context: (snapshot.context as RunContext | null) ?? null,
    seenSnapshot: true,
    lastActiveItemId: runningNewRun ? null : current.lastActiveItemId,
  });
}

export function applySnapshot(snapshot: RunnerSnapshot, options: { rebuildLogs?: boolean } = {}): void {
  applyStatusOrSnapshot(snapshot, { rebuildLogs: options.rebuildLogs ?? true });
}

export function applyStatus(status: RunnerSnapshot): void {
  applyStatusOrSnapshot(status, { rebuildLogs: false });
}

export function applyRunFinished(run: RunRecord | null | undefined): void {
  if (!run) return;
  const current = runnerStore.get();
  runnerStore.set({
    ...current,
    state: 'idle',
    lifecycle: 'idle',
    run,
    currentItemId: null,
    pendingApproval: null,
    pendingReview: null,
    tasks: Array.isArray(run.tasks) ? run.tasks : current.tasks,
    context: null,
    partialLines: {},
  });
}

export function upsertTask(task: RunTask | null | undefined): void {
  if (!task || !task.id) return;
  const current = runnerStore.get();
  const tasks = [...current.tasks];
  const index = tasks.findIndex((entry) => entry.id === task.id);
  if (index >= 0) tasks[index] = { ...tasks[index], ...task };
  else tasks.push(task);
  runnerStore.patch({ tasks });
}

export function appendLogEntry(entry: RunLogEntry | null | undefined): void {
  if (!entry) return;
  const current = runnerStore.get();
  const partialLines = clearPartials(current.partialLines, entry.item_id ?? null);
  const logs = trimLogs([...current.logs, entry]);
  runnerStore.patch({ logs, partialLines });
}

export function applyLogPartial(data: { item_id?: number | null; stream?: string; text?: string } | null): void {
  if (!data || !data.text) return;
  const key = String(data.item_id ?? '') + ':' + String(data.stream || 'stdout');
  const current = runnerStore.get();
  runnerStore.patch({ partialLines: { ...current.partialLines, [key]: String(data.text) } });
}

export function applyApproval(approval: ToolApproval | null | undefined): void {
  const current = runnerStore.get();
  const next = nextApprovalState(current, approval ?? null);
  runnerStore.patch(next);
}

export function applyReview(event: ReviewEvent | null | undefined): void {
  if (!event || !event.approval_id) return;
  const current = runnerStore.get();
  if (event.kind === 'command-review') {
    runnerStore.patch({ commandReview: event });
    return;
  }
  if (event.kind !== 'approval') return;
  const pending = current.pendingApproval;
  if (!pending || pending.id !== event.approval_id) return;
  runnerStore.patch({ pendingReview: event });
}

export function applyContext(context: RunContext | null | undefined): void {
  if (!context) return;
  runnerStore.patch({ context });
}

export function applyToolEvent(data: Record<string, any> | null | undefined): void {
  if (!data) return;
  runnerStore.patch({
    toolItemId: data.item_id ?? null,
    toolEvent: data,
  });
}

export function isStaleStartSnapshot(snapshot: RunnerSnapshot | null | undefined): boolean {
  if (!snapshot) return false;
  const current = runnerStore.get();
  const run = snapshot.run;
  if (!current.run || !run) return false;
  return Boolean(
    current.run.id > run.id ||
      (current.run.id === run.id && current.state === 'idle' && snapshot.state === 'running') ||
      (current.run.id === run.id && (current.state === 'running' || current.state === 'stopping'))
  );
}

export function failedLeaves(run: RunRecord | null | undefined): RunItem[] {
  if (!run || !Array.isArray(run.items)) return [];
  const items = run.items;
  const failedChildren = new Set<number>();
  for (const item of items) {
    if (item.parent_id != null && item.status === 'failed') failedChildren.add(item.parent_id);
  }
  return items.filter((item) => {
    if (item.status !== 'failed') return false;
    if (item.parent_id == null && failedChildren.has(item.id)) return false;
    return true;
  });
}

let boundEvents: { client: SSEClient; offs: Array<() => void> } | null = null;

export function bindRunnerEvents(client: SSEClient = appEvents): () => void {
  if (boundEvents && boundEvents.client === client) return unbindRunnerEvents;
  unbindRunnerEvents();
  const offs: Array<() => void> = [];
  let sawConnected = false;
  let reconnectPending = false;
  offs.push(
    client.onStatus((status) => {
      runnerStore.patch({ connection: status });
      if (status === 'disconnected') {
        if (sawConnected) reconnectPending = true;
      } else if (status === 'connected') {
        sawConnected = true;
        if (reconnectPending) {
          reconnectPending = false;
          // Background-task events may have been missed while the stream was
          // down; reconcile the active run's task list from its own endpoint.
          void refreshTasks();
        }
      }
    })
  );
  offs.push(
    client.on('snapshot', (data) => {
      if (data && typeof data === 'object') applySnapshot(data as RunnerSnapshot, { rebuildLogs: true });
    })
  );
  offs.push(
    client.on('status', (data) => {
      if (data && typeof data === 'object') applyStatus(data as RunnerSnapshot);
    })
  );
  offs.push(
    client.on('item', (data) => {
      if (!data || !data.item) return;
      const current = runnerStore.get();
      const run = current.run;
      if (!run) return;
      const items = Array.isArray(run.items) ? [...run.items] : [];
      const index = items.findIndex((entry) => entry.id === data.item.id);
      if (index >= 0) items[index] = { ...items[index], ...data.item };
      else {
        items.push(data.item);
        items.sort(
          (a, b) =>
            (a.position || 0) - (b.position || 0) ||
            ((a.step_index || 0) - (b.step_index || 0)) ||
            (a.id - b.id)
        );
      }
      const nextRun: RunRecord = {
        ...run,
        items,
        completed_items: data.completed_items ?? run.completed_items,
        completed_steps: data.completed_steps != null ? data.completed_steps : run.completed_steps,
      };
      runnerStore.patch({
        run: nextRun,
        currentItemId: data.current_item_id ?? null,
      });
    })
  );
  offs.push(
    client.on('log', (data) => {
      if (data && typeof data === 'object') appendLogEntry(data as RunLogEntry);
    })
  );
  offs.push(
    client.on('log_partial', (data) => {
      applyLogPartial(data);
    })
  );
  offs.push(
    client.on('approval', (data) => {
      applyApproval(data);
    })
  );
  offs.push(
    client.on('review', (data) => {
      applyReview(data);
    })
  );
  offs.push(
    client.on('tool', (data) => {
      applyToolEvent(data);
    })
  );
  offs.push(
    client.on('context', (data) => {
      applyContext(data);
    })
  );
  offs.push(
    client.on('run', (data) => {
      if (!data || typeof data !== 'object') return;
      const run = data.run as RunRecord | undefined;
      applyRunFinished(run);
      if (!run) return;
      if (run.status === 'success') {
        showToast(`Run #${run.id} finished successfully.`, 'success');
      } else if (run.status === 'cancelled') {
        showToast(`Run #${run.id} was stopped.`, 'info');
      } else {
        showToast(`Run #${run.id} failed. Open history for details.`, 'error');
      }
    })
  );
  offs.push(
    client.on('task_spawned', (data) => {
      upsertTask(data);
    })
  );
  offs.push(
    client.on('task_status', (data) => {
      upsertTask(data);
    })
  );
  offs.push(
    client.on('task_exit', (data) => {
      upsertTask(data);
      if (!data) return;
      const label = data.title || data.id;
      if (data.status === 'success') {
        showToast(`Background task finished · ${label}`, 'success');
      } else if (data.status === 'failed' || data.status === 'interrupted') {
        showToast(`Background task failed · ${label}`, 'error');
      }
    })
  );
  offs.push(
    client.on('task_output', (data) => {
      if (!data || !data.id) return;
      const current = runnerStore.get();
      const tasks = current.tasks.map((task) =>
        task.id === data.id ? { ...task, last_activity: data.ts ?? task.last_activity } : task
      );
      let output = (current.taskOutputs[data.id] || '') + (data.text ?? '') + '\n';
      if (output.length > MAX_TASK_OUTPUT_CHARS) {
        output = output.slice(-MAX_TASK_OUTPUT_CHARS);
      }
      runnerStore.patch({
        tasks,
        taskOutputs: { ...current.taskOutputs, [data.id]: output },
      });
    })
  );
  boundEvents = { client, offs };
  return unbindRunnerEvents;
}

export function unbindRunnerEvents(): void {
  if (!boundEvents) return;
  for (const off of boundEvents.offs) {
    try {
      off();
    } catch {
      /* ignore */
    }
  }
  boundEvents = null;
}

async function startRun(filenames?: string[], runnerId?: string): Promise<RunnerSnapshot | null> {
  if (runnerStore.get().busy.start) return null;
  const started = Date.now();
  setBusy('start', true);
  runnerStore.patch({ lastError: null });
  try {
    const snapshot = (await api.startRun(filenames, runnerId)) as RunnerSnapshot;
    if (snapshot && !isStaleStartSnapshot(snapshot)) {
      applySnapshot(snapshot, { rebuildLogs: false });
    }
    trackAction('run_start', { ok: true, duration_ms: Date.now() - started });
    return snapshot || null;
  } catch (error: any) {
    trackAction('run_start', { ok: false, duration_ms: Date.now() - started, error });
    runnerStore.patch({ lastError: error?.message || 'Could not start the run.' });
    return null;
  } finally {
    setBusy('start', false);
  }
}

async function stopRun(): Promise<boolean> {
  if (runnerStore.get().busy.stop) return false;
  const started = Date.now();
  setBusy('stop', true);
  runnerStore.patch({ lastError: null });
  try {
    await api.stopRun();
    trackAction('run_stop', { ok: true, duration_ms: Date.now() - started });
    return true;
  } catch (error: any) {
    trackAction('run_stop', { ok: false, duration_ms: Date.now() - started, error });
    runnerStore.patch({ lastError: error?.message || 'Could not stop the run.' });
    return false;
  } finally {
    setBusy('stop', false);
  }
}

async function decideApproval(decision: 'allow' | 'allow_all_run' | 'deny'): Promise<boolean> {
  const pending = runnerStore.get().pendingApproval;
  if (!pending) return false;
  if (runnerStore.get().busy.approval) return false;
  const started = Date.now();
  setBusy('approval', true);
  runnerStore.patch({ lastError: null });
  try {
    // The SSE stream owns the pending-approval state; do not apply the POST
    // response snapshot here (it can be captured before the worker advances).
    await api.decideApproval(pending.id, decision);
    trackAction('approval_decide', { ok: true, duration_ms: Date.now() - started });
    return true;
  } catch (error: any) {
    trackAction('approval_decide', { ok: false, duration_ms: Date.now() - started, error });
    runnerStore.patch({ lastError: error?.message || 'Could not answer the approval.' });
    return false;
  } finally {
    setBusy('approval', false);
  }
}

async function retryItems(runId: number, itemIds: number[], whole = false): Promise<RunnerSnapshot | null> {
  if (!itemIds.length) return null;
  if (runnerStore.get().busy.retry) return null;
  const started = Date.now();
  setBusy('retry', true);
  runnerStore.patch({ lastError: null });
  try {
    const snapshot = (await api.retryRun(runId, itemIds, whole)) as RunnerSnapshot;
    if (snapshot && !isStaleStartSnapshot(snapshot)) {
      applySnapshot(snapshot, { rebuildLogs: false });
    }
    trackAction('run_retry', { ok: true, duration_ms: Date.now() - started });
    return snapshot || null;
  } catch (error: any) {
    trackAction('run_retry', { ok: false, duration_ms: Date.now() - started, error });
    runnerStore.patch({ lastError: error?.message || 'Could not retry the run.' });
    return null;
  } finally {
    setBusy('retry', false);
  }
}

async function retryFailed(whole = false): Promise<RunnerSnapshot | null> {
  const run = runnerStore.get().run;
  if (!run) return null;
  const failed = failedLeaves(run);
  if (!failed.length) return null;
  return retryItems(run.id, failed.map((item) => item.id), whole);
}

async function loadTaskOutput(
  taskId: string,
  options: { offset?: number; limit?: number } = {}
): Promise<any | null> {
  const run = runnerStore.get().run;
  if (!run) return null;
  const offset = options.offset ?? 0;
  try {
    const data = await api.getTaskOutput(run.id, taskId, offset, options.limit ?? 200 * 1024);
    const current = runnerStore.get();
    const existing = current.taskOutputs[taskId] || '';
    const text = offset > 0 ? existing + (data.text || '') : data.text || '';
    runnerStore.patch({
      taskOutputs: { ...current.taskOutputs, [taskId]: text },
    });
    return data;
  } catch (error: any) {
    runnerStore.patch({ lastError: error?.message || 'Could not load task output.' });
    return null;
  }
}

async function stopTask(taskId: string): Promise<boolean> {
  const run = runnerStore.get().run;
  if (!run) return false;
  try {
    await api.stopTask(run.id, taskId);
    return true;
  } catch (error: any) {
    runnerStore.patch({ lastError: error?.message || 'Could not stop the task.' });
    return false;
  }
}

async function refreshSnapshot(): Promise<RunnerSnapshot | null> {
  try {
    const state = await api.getState();
    const snapshot = state?.runner as RunnerSnapshot | undefined;
    if (snapshot) applySnapshot(snapshot, { rebuildLogs: true });
    return snapshot || null;
  } catch (error: any) {
    runnerStore.patch({ lastError: error?.message || 'Could not load the runner state.' });
    return null;
  }
}

async function refreshTasks(): Promise<RunTask[] | null> {
  const run = runnerStore.get().run;
  if (!run) return null;
  const runId = run.id;
  try {
    const data = await api.getRunTasks(runId);
    const tasks = Array.isArray(data?.tasks) ? (data.tasks as RunTask[]) : [];
    const current = runnerStore.get();
    // Ignore a late response from a previous run.
    if (!current.run || current.run.id !== runId) return null;
    runnerStore.patch({ tasks });
    return tasks;
  } catch {
    // Fallback only: keep the last known task list and let SSE recover.
    return null;
  }
}

export const runnerActions = {
  startRun,
  stopRun,
  decideApproval,
  retryItems,
  retryFailed,
  loadTaskOutput,
  stopTask,
  refreshSnapshot,
  refreshTasks,
};
