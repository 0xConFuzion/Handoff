import { createStore } from './store';
import type { QueueFile, Step } from '../types/api';

type QueueEntry = QueueFile & { steps?: Step[] };

export type QueueStateData = {
  filesByRunner: Map<string, QueueEntry[]>;
  activeRunnerId: string;
  loading: boolean;
  error: string | null;
};

export const initialQueueState: QueueStateData = {
  filesByRunner: new Map<string, QueueEntry[]>(),
  activeRunnerId: 'default',
  loading: false,
  error: null,
};

/**
 * Queue files per runner, backed by the shared Store like every other state
 * module. The `queueState` facade below preserves the previous public API
 * (methods + directly-readable fields) so queue-panel and reset keep working;
 * writes always go through the store so subscribers see fresh snapshots.
 */
export const queueStore = createStore<QueueStateData>({
  ...initialQueueState,
  filesByRunner: new Map<string, QueueEntry[]>(),
});

export const queueState = {
  subscribe(fn: () => void): () => void {
    return queueStore.subscribe(() => fn());
  },
  setLoading(v: boolean): void {
    queueStore.patch({ loading: v });
  },
  setError(msg: string | null): void {
    queueStore.patch({ error: msg });
  },
  setFiles(files: QueueEntry[], runnerId = 'default'): void {
    const filesByRunner = new Map(queueStore.get().filesByRunner);
    filesByRunner.set(runnerId, files);
    queueStore.patch({ filesByRunner });
  },
  getFiles(runnerId?: string): QueueEntry[] {
    const state = queueStore.get();
    const id = runnerId ?? state.activeRunnerId;
    return state.filesByRunner.get(id) ?? [];
  },
  setActiveRunner(id: string): void {
    queueStore.patch({ activeRunnerId: id });
  },
  get filesByRunner(): Map<string, QueueEntry[]> {
    return queueStore.get().filesByRunner;
  },
  get activeRunnerId(): string {
    return queueStore.get().activeRunnerId;
  },
  get loading(): boolean {
    return queueStore.get().loading;
  },
  get error(): string | null {
    return queueStore.get().error;
  },
};
