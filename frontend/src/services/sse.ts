import { notifySessionExpired } from './session';

/**
 * Shared SSE connection to the app event stream.
 *
 * The backend multiplexes every live event (run status, logs, approvals,
 * tasks, llama.cpp, workspace import, model downloads, performance, services,
 * alerts) over one `/api/run/stream` EventSource. One shared client keeps the
 * browser connection count down and lets the runner/history/models stores (and
 * any future panel) subscribe to named events.
 */

export type SSEStatus = 'idle' | 'connecting' | 'connected' | 'disconnected';
export type SSEEventHandler = (data: any) => void;
export type SSEStatusHandler = (status: SSEStatus) => void;

export const SSE_EVENT_NAMES = [
  'snapshot',
  'status',
  'approval',
  'review',
  'tool',
  'context',
  'item',
  'log',
  'log_partial',
  'run',
  'task_spawned',
  'task_status',
  'task_exit',
  'task_output',
  'llama',
  'llama_log',
  'llama_install',
  'workspace_import',
  'model_download',
  'service',
  'perf',
  'alert',
] as const;

export type SSEEventName = (typeof SSE_EVENT_NAMES)[number];

function parseData(raw: string): any {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

export class SSEClient {
  private url: string;
  private source?: EventSource;
  private handlers = new Map<string, Set<SSEEventHandler>>();
  private statusHandlers = new Set<SSEStatusHandler>();
  private status: SSEStatus = 'idle';
  private reconnectTimer?: number;
  private reconnectAttempts = 0;
  private shouldConnect = false;

  constructor(url = '/api/run/stream') {
    this.url = url;
  }

  getStatus(): SSEStatus {
    return this.status;
  }

  connect(): void {
    this.shouldConnect = true;
    if (this.source) return;
    this._open();
  }

  disconnect(): void {
    this.shouldConnect = false;
    if (this.reconnectTimer != null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = undefined;
    }
    this.reconnectAttempts = 0;
    if (this.source) {
      const source = this.source;
      this.source = undefined;
      source.close();
    }
    this._setStatus('disconnected');
  }

  close(): void {
    this.disconnect();
  }

  reconnect(): void {
    if (this.reconnectTimer != null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = undefined;
    }
    if (this.source) {
      const source = this.source;
      this.source = undefined;
      source.close();
    }
    this.reconnectAttempts = 0;
    this.shouldConnect = true;
    this._open();
  }

  on(event: string, handler: SSEEventHandler): () => void {
    let set = this.handlers.get(event);
    if (!set) {
      set = new Set<SSEEventHandler>();
      this.handlers.set(event, set);
    }
    set.add(handler);
    return () => {
      const current = this.handlers.get(event);
      if (!current) return;
      current.delete(handler);
      if (current.size === 0) this.handlers.delete(event);
    };
  }

  onStatus(handler: SSEStatusHandler): () => void {
    this.statusHandlers.add(handler);
    handler(this.status);
    return () => {
      this.statusHandlers.delete(handler);
    };
  }

  private _setStatus(status: SSEStatus): void {
    if (this.status === status) return;
    this.status = status;
    for (const handler of [...this.statusHandlers]) {
      try {
        handler(status);
      } catch (error) {
        console.error('SSE status handler failed', error);
      }
    }
  }

  private _open(): void {
    if (typeof EventSource === 'undefined') {
      this._setStatus('disconnected');
      return;
    }
    this._setStatus('connecting');
    let source: EventSource;
    try {
      source = new EventSource(this.url);
    } catch {
      this._setStatus('disconnected');
      this._scheduleReconnect();
      return;
    }
    this.source = source;

    source.onopen = () => {
      if (this.source !== source) return;
      this.reconnectAttempts = 0;
      this._setStatus('connected');
    };

    source.onerror = () => {
      if (this.source !== source) return;
      this._setStatus('disconnected');
      // EventSource auto-reconnects while CONNECTING; only recreate ourselves
      // once the browser has given up (CLOSED, e.g. a 401/503 response).
      if (source.readyState === EventSource.CLOSED) {
        this.source = undefined;
        source.close();
        void this._checkSession();
        this._scheduleReconnect();
      }
    };

    for (const eventName of SSE_EVENT_NAMES) {
      source.addEventListener(eventName, (event: MessageEvent) => {
        if (this.source !== source) return;
        this._dispatch(eventName, parseData(String(event.data ?? '')));
      });
    }
    source.onmessage = (event: MessageEvent) => {
      if (this.source !== source) return;
      this._dispatch('message', parseData(String(event.data ?? '')));
    };
  }

  private async _checkSession(): Promise<void> {
    try {
      const response = await fetch('/api/state', { method: 'HEAD', cache: 'no-store' });
      if (response.status === 401) notifySessionExpired();
    } catch {
      /* offline or server restarting: normal reconnect will handle it */
    }
  }

  private _scheduleReconnect(): void {
    if (!this.shouldConnect || this.reconnectTimer != null) return;
    const delay = Math.min(30_000, 1_000 * 2 ** Math.min(this.reconnectAttempts, 5));
    this.reconnectAttempts += 1;
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = undefined;
      if (this.shouldConnect && !this.source) this._open();
    }, delay);
  }

  private _dispatch(event: string, data: any): void {
    const handlers = this.handlers.get(event);
    if (handlers) {
      for (const handler of [...handlers]) {
        try {
          handler(data);
        } catch (error) {
          console.error(`SSE handler for ${event} failed`, error);
        }
      }
    }
    window.dispatchEvent(
      new CustomEvent('app-sse', { detail: { event, data }, bubbles: false })
    );
  }
}

export const appEvents = new SSEClient('/api/run/stream');
