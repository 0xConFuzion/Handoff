import type { QueueFile, Step } from '../types/api';

type Listener = () => void;

type QueueState = {
  filesByRunner: Map<string, (QueueFile & { steps?: Step[] })[]>;
  activeRunnerId: string;
  loading: boolean;
  error: string | null;
  privateListeners: Listener[];
  subscribe(fn: Listener): () => void;
  setLoading(v: boolean): void;
  setError(msg: string | null): void;
  setFiles(files: (QueueFile & { steps?: Step[] })[], runnerId?: string): void;
  getFiles(runnerId?: string): (QueueFile & { steps?: Step[] })[];
  setActiveRunner(id: string): void;
};

export const queueState: QueueState = {
  filesByRunner: new Map<string, (QueueFile & { steps?: Step[] })[]>(),
  activeRunnerId: 'default',
  loading: false,
  error: null as string | null,
  privateListeners: [] as Listener[],
  subscribe(fn: Listener) {
    this.privateListeners.push(fn);
    return () => {
      this.privateListeners = this.privateListeners.filter(l => l !== fn);
    };
  },
  setLoading(v: boolean) {
    this.loading = v;
    this.privateListeners.forEach(l => l());
  },
  setError(msg: string | null) {
    this.error = msg;
    this.privateListeners.forEach(l => l());
  },
  setFiles(files: (QueueFile & { steps?: Step[] })[], runnerId = 'default') {
    this.filesByRunner.set(runnerId, files);
    this.privateListeners.forEach(l => l());
  },
  getFiles(runnerId?: string) {
    const id = runnerId ?? this.activeRunnerId;
    return this.filesByRunner.get(id) ?? [];
  },
  setActiveRunner(id: string) {
    this.activeRunnerId = id;
    this.privateListeners.forEach(l => l());
  }
};