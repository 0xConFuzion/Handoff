import { notifySessionExpired } from './session';

/**
 * Local-only, opt-in diagnostics.
 *
 * Events are buffered in memory, persisted to localStorage only while waiting
 * to be delivered, and posted to the local Flask app. Nothing leaves the
 * machine. Only allow-listed metadata is recorded: no prompts, file contents,
 * request bodies, query strings, cookies, or model data.
 */

const PENDING_KEY = 'hr-diagnostics-pending';
const MAX_QUEUE = 150;
const MAX_EARLY = 20;
const FLUSH_INTERVAL = 5000;

type DiagnosticEvent = Record<string, unknown>;

let installed = false;
let configured = false;
let enabled = false;
let queue: DiagnosticEvent[] = [];
let early: DiagnosticEvent[] = [];
let flushTimer: number | undefined;
let flushing = false;
let authPause = false;
let sessionId = '';
let sessionStartedAt = 0;
let currentTab = '';
let currentTabSince = 0;
let pageLoadSent = false;

function randomId(): string {
  try {
    const bytes = new Uint8Array(8);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (value) => value.toString(16).padStart(2, '0')).join('');
  } catch {
    return Math.random().toString(16).slice(2, 14);
  }
}

function messageFrom(value: any): { name: string; message: string } {
  if (value instanceof Error) {
    return { name: value.name || 'Error', message: String(value.message || '') };
  }
  if (value && typeof value === 'object') {
    const name = String((value as any).name || 'Error');
    const message = String((value as any).message || (value as any).reason || '');
    return { name, message };
  }
  if (value == null) return { name: 'Error', message: '' };
  return { name: 'Error', message: String(value) };
}

function cleanMessage(value: string): string {
  return String(value || '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 300);
}

function persistQueue(): void {
  try {
    if (!enabled || !queue.length) {
      localStorage.removeItem(PENDING_KEY);
      return;
    }
    localStorage.setItem(PENDING_KEY, JSON.stringify(queue.slice(-MAX_QUEUE)));
  } catch {
    /* localStorage unavailable: keep buffering in memory only */
  }
}

function restoreQueue(): void {
  try {
    const raw = localStorage.getItem(PENDING_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      queue = [...parsed.filter((item) => item && typeof item === 'object'), ...queue].slice(-MAX_QUEUE);
    }
    localStorage.removeItem(PENDING_KEY);
  } catch {
    try { localStorage.removeItem(PENDING_KEY); } catch { /* ignore */ }
  }
}

function enqueue(event: DiagnosticEvent): void {
  if (!enabled) {
    // Before settings load we do not yet know whether opt-in is on; keep a
    // tiny in-memory buffer of early JS errors only, and discard everything
    // once an explicit "off" has been received.
    if (
      !configured &&
      (event.kind === 'js_error' || event.kind === 'unhandled_rejection') &&
      early.length < MAX_EARLY
    ) {
      early.push(event);
    }
    return;
  }
  queue.push(event);
  if (queue.length > MAX_QUEUE) queue = queue.slice(-MAX_QUEUE);
  persistQueue();
}

function flushDiagnostics(keepalive = false): void {
  if (!enabled || flushing || authPause || !queue.length) return;
  const batch = queue.splice(0, 100);
  if (!batch.length) return;
  flushing = true;
  const body = JSON.stringify({ events: batch });
  fetch('/api/diagnostics/events', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive,
  })
    .then((response) => {
      if (response.status === 401) {
        // Keep the batch (including the 401 observation) locally; after the
        // operator re-authenticates, the next session will send it.
        authPause = true;
        queue = [...batch, ...queue].slice(-MAX_QUEUE);
        persistQueue();
        notifySessionExpired('Your operator session expired while sending diagnostics.');
        return;
      }
      if (!response.ok) {
        queue = [...batch, ...queue].slice(-MAX_QUEUE);
      }
      persistQueue();
    })
    .catch(() => {
      queue = [...batch, ...queue].slice(-MAX_QUEUE);
      persistQueue();
    })
    .finally(() => {
      flushing = false;
    });
}

function sendPageLoad(): void {
  if (!enabled || pageLoadSent) return;
  pageLoadSent = true;
  try {
    const entries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
    const entry = entries && entries[0];
    if (!entry) return;
    const start = Number(entry.startTime || 0);
    const duration = Number(entry.loadEventEnd || entry.domContentLoadedEventEnd || performance.now() - start);
    const ttfb = entry.responseStart ? Math.max(0, entry.responseStart - start) : 0;
    const dom = entry.domContentLoadedEventEnd ? Math.max(0, entry.domContentLoadedEventEnd - start) : 0;
    enqueue({
      kind: 'page_load',
      duration_ms: duration,
      ttfb_ms: ttfb,
      dom_ms: dom,
    });
  } catch {
    /* Navigation Timing unavailable */
  }
}

function endSession(): void {
  if (!enabled || !sessionId) return;
  if (currentTab && currentTabSince) {
    enqueue({
      kind: 'tab_time',
      tab: currentTab,
      duration_ms: Math.max(0, Date.now() - currentTabSince),
    });
    currentTabSince = 0;
  }
  enqueue({
    kind: 'session',
    name: 'end',
    session_id: sessionId,
    duration_ms: Math.max(0, Date.now() - sessionStartedAt),
  });
  sessionId = '';
  flushDiagnostics(true);
}

export function installDiagnostics(): void {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  window.addEventListener('error', (event) => {
    // Ignore resource load errors (images/scripts) that carry no JS error.
    if (!event.error && !event.message) return;
    const info = messageFrom(event.error || event.message);
    enqueue({
      kind: 'js_error',
      name: info.name || 'Error',
      message: cleanMessage(info.message || event.message || ''),
    });
  });
  window.addEventListener('unhandledrejection', (event) => {
    const info = messageFrom(event.reason);
    enqueue({
      kind: 'unhandled_rejection',
      name: info.name || 'UnhandledRejection',
      message: cleanMessage(info.message || ''),
    });
  });
  window.addEventListener('pagehide', () => endSession());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushDiagnostics(true);
  });
}

export function setDiagnosticsEnabled(next: boolean): void {
  const value = Boolean(next);
  configured = true;
  if (value === enabled) {
    if (value) flushDiagnostics();
    return;
  }
  if (!value) {
    enabled = false;
    if (flushTimer != null) {
      window.clearInterval(flushTimer);
      flushTimer = undefined;
    }
    queue = [];
    early = [];
    persistQueue();
    sessionId = '';
    sessionStartedAt = 0;
    currentTabSince = 0;
    pageLoadSent = false;
    authPause = false;
    return;
  }
  enabled = true;
  authPause = false;
  restoreQueue();
  if (early.length) {
    queue = [...early, ...queue].slice(-MAX_QUEUE);
    early = [];
  }
  sessionId = randomId();
  sessionStartedAt = Date.now();
  enqueue({ kind: 'session', name: 'start', session_id: sessionId });
  if (currentTab) {
    enqueue({ kind: 'tab_view', tab: currentTab, from_tab: '' });
    currentTabSince = Date.now();
  }
  sendPageLoad();
  flushTimer = window.setInterval(() => flushDiagnostics(), FLUSH_INTERVAL);
  flushDiagnostics();
}

export function isDiagnosticsEnabled(): boolean {
  return enabled;
}

export function trackTab(tab: string): void {
  const next = String(tab || '').trim();
  if (!next) return;
  const now = Date.now();
  if (currentTab && currentTab !== next) {
    if (currentTabSince) {
      enqueue({
        kind: 'tab_time',
        tab: currentTab,
        duration_ms: Math.max(0, now - currentTabSince),
      });
    }
    enqueue({ kind: 'tab_view', tab: next, from_tab: currentTab });
    currentTabSince = now;
  } else if (!currentTab) {
    enqueue({ kind: 'tab_view', tab: next, from_tab: '' });
    currentTabSince = now;
  }
  currentTab = next;
}

export function trackApiRequest(input: {
  method?: string;
  path: string;
  status: number;
  duration_ms: number;
}): void {
  enqueue({
    kind: 'api_request',
    method: input.method || 'GET',
    route: input.path || '/',
    status: Number(input.status) || 0,
    duration_ms: Math.max(0, Number(input.duration_ms) || 0),
  });
}

export function trackAction(
  name: string,
  outcome: { ok: boolean; duration_ms?: number; error?: unknown }
): void {
  let message = '';
  if (!outcome.ok && outcome.error != null) {
    const info = messageFrom(outcome.error);
    message = cleanMessage(info.message || info.name);
  }
  enqueue({
    kind: 'action',
    name,
    ok: Boolean(outcome.ok),
    duration_ms:
      outcome.duration_ms == null ? undefined : Math.max(0, Number(outcome.duration_ms) || 0),
    message,
  });
}

export function flushPendingDiagnostics(): void {
  flushDiagnostics();
}

export const diagnostics = {
  install: installDiagnostics,
  setEnabled: setDiagnosticsEnabled,
  isEnabled: isDiagnosticsEnabled,
  trackTab,
  trackApiRequest,
  trackAction,
  flush: flushPendingDiagnostics,
};
