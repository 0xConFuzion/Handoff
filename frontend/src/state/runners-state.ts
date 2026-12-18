import { api } from '../services/api';
import { createStore } from './store';
import type { RunnerSummary } from '../types/api';

export type RunnersState = {
  runners: RunnerSummary[];
  activeRunnerId: string;
  loaded: boolean;
  loading: boolean;
  error: string | null;
  busy: Record<string, boolean>;
};

const STORAGE_KEY = 'hr-active-runner';

function initialActiveRunner(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) || 'default';
  } catch {
    return 'default';
  }
}

export const initialRunnersState: RunnersState = {
  runners: [],
  activeRunnerId: initialActiveRunner(),
  loaded: false,
  loading: false,
  error: null,
  busy: {},
};

export const runnersStore = createStore<RunnersState>(initialRunnersState);
/** Alias kept for component imports. */
export const runnersState = runnersStore;

function setActiveLocally(runnerId: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, runnerId);
  } catch {
    /* ignore */
  }
  runnersStore.patch({ activeRunnerId: runnerId });
}

export function activeRunner(state: RunnersState = runnersStore.get()): RunnerSummary | null {
  return state.runners.find((runner) => runner.id === state.activeRunnerId) || null;
}

export async function loadRunners(): Promise<RunnerSummary[]> {
  const current = runnersStore.get();
  if (current.loading) return current.runners;
  runnersStore.patch({ loading: true, error: null });
  try {
    const data = await api.getRunners();
    const runners = Array.isArray(data?.runners) ? data.runners : [];
    const activeExists = runners.some((runner) => runner.id === runnersStore.get().activeRunnerId);
    const activeRunnerId = activeExists ? runnersStore.get().activeRunnerId : 'default';
    if (activeRunnerId !== runnersStore.get().activeRunnerId) setActiveLocally(activeRunnerId);
    runnersStore.patch({ runners, loaded: true, loading: false, error: null });
    return runners;
  } catch (error: any) {
    runnersStore.patch({
      loaded: true,
      loading: false,
      error: error?.message || 'Could not load runners.',
    });
    return runnersStore.get().runners;
  }
}

export function selectRunner(runnerId: string): void {
  const exists = runnersStore.get().runners.some((runner) => runner.id === runnerId);
  if (!exists && runnerId !== 'default') return;
  setActiveLocally(runnerId);
}

export async function createRunner(name: string, copyFrom?: string): Promise<RunnerSummary | null> {
  if (runnersStore.get().busy.create) return null;
  runnersStore.patch({ busy: { ...runnersStore.get().busy, create: true }, error: null });
  try {
    const source = copyFrom || runnersStore.get().activeRunnerId || 'default';
    const data = await api.createRunner(name, source);
    const runners = Array.isArray(data?.runners) ? data.runners : [];
    runnersStore.patch({ runners, activeRunnerId: data.runner.id, error: null });
    setActiveLocally(data.runner.id);
    return data.runner;
  } catch (error: any) {
    runnersStore.patch({ error: error?.message || 'Could not create runner.' });
    throw error;
  } finally {
    runnersStore.patch({ busy: { ...runnersStore.get().busy, create: false } });
  }
}

export async function renameRunner(runnerId: string, name: string): Promise<RunnerSummary | null> {
  runnersStore.patch({ error: null });
  try {
    const data = await api.renameRunner(runnerId, name);
    const runners = Array.isArray(data?.runners) ? data.runners : [];
    runnersStore.patch({ runners, error: null });
    return data.runner;
  } catch (error: any) {
    runnersStore.patch({ error: error?.message || 'Could not rename runner.' });
    throw error;
  }
}

export async function deleteRunner(runnerId: string): Promise<boolean> {
  runnersStore.patch({ error: null });
  try {
    const data = await api.deleteRunner(runnerId);
    const runners = Array.isArray(data?.runners) ? data.runners : [];
    const previousActive = runnersStore.get().activeRunnerId;
    const nextActive = previousActive === runnerId ? 'default' : previousActive;
    runnersStore.patch({ runners, activeRunnerId: nextActive, error: null });
    if (nextActive !== previousActive) setActiveLocally(nextActive);
    return true;
  } catch (error: any) {
    runnersStore.patch({ error: error?.message || 'Could not remove runner.' });
    throw error;
  }
}
