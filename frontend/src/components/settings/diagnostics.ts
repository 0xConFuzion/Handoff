import { html, nothing } from 'lit';
import type { SettingsPanel } from '../settings-panel';
import { icon } from './icons';
import { formatBytes, formatDuration, runDate } from '../../utils/format';

function diagMs(value: unknown): string {
  if (value == null || !Number.isFinite(Number(value))) return '—';
  const ms = Math.max(0, Number(value));
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return formatDuration(ms);
}

function diagTime(ts: unknown): string {
  const value = Number(ts);
  if (!Number.isFinite(value) || value <= 0) return '—';
  try {
    return runDate(new Date(value * 1000).toISOString());
  } catch {
    return '—';
  }
}

export function renderDiagnosticsSection(host: SettingsPanel) {
  const diag = host.diagnostics;
  const enabled = diag?.enabled === true && host._checked('diagnostics_enabled');
  const totals = diag?.totals || {};
  const js = diag?.js || {};
  const apiInfo = diag?.api || {};
  const tabs = diag?.tabs || {};
  const sessions = diag?.sessions || {};
  const actions = diag?.actions || {};
  const timings = diag?.timings || {};
  const perf = diag?.performance;
  const privacy = diag?.privacy || 'Stored only on this machine in data/diagnostics.db. No prompts, file contents, request bodies, query strings, or model data are recorded.';
  const statusCounts = apiInfo.errors_by_status || {};
  const statusKeys = Array.from(new Set(['401', '404', '409', '500', ...Object.keys(statusCounts).sort()]));
  const jsRecent = Array.isArray(js.recent) ? js.recent : [];
  const apiRecent = Array.isArray(apiInfo.recent_errors) ? apiInfo.recent_errors : [];
  const actionRecent = Array.isArray(actions.recent_failures) ? actions.recent_failures : [];
  const actionRows = Array.isArray(actions.by_name) ? actions.by_name : [];
  const tabViews = tabs.views || {};
  const tabDurations = tabs.durations || {};
  const tabNames = Array.from(new Set([...Object.keys(tabViews), ...Object.keys(tabDurations)]));
  const pageLoad = timings.page_load?.latest || null;
  const perfEnabled = perf?.enabled === true;
  const perfAverages = perf?.averages || {};
  const perfToday = perf?.totals?.today || {};
  return html`
    <settings-section class="card settings-card" id="settings-diagnostics">
      <div class="card-head">
        <div>
          <h2>Diagnostics</h2>
          <p class="muted">Local, opt-in product diagnostics. Nothing is sent off this machine.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-small btn-secondary" type="button" ?disabled=${host.diagnosticsLoading} @click=${() => host._loadDiagnostics()}>
            ${icon('refresh')}Refresh
          </button>
          <button class="btn btn-small btn-secondary" type="button" ?disabled=${!enabled} @click=${() => host._exportDiagnostics()}>
            ${icon('download')}Export JSON
          </button>
          <button class="btn btn-small btn-danger" type="button" ?disabled=${!enabled} @click=${() => host._resetDiagnostics()}>
            Reset
          </button>
        </div>
      </div>
      ${host._renderSwitch(
        'diagnostics_enabled',
        'Save local diagnostics',
        'Opt-in, local-only collection of JavaScript errors, API error counts, tab/session usage, action failures, and timing summaries. Off by default; no database is created until enabled.'
      )}
      <div class="diag-note">
        <strong>Privacy:</strong> ${privacy}
        Diagnostics never include prompts, handoff contents, file contents, request bodies, query strings, cookies, or model payloads. Turning this off stops collection and clears unsent client diagnostics.
      </div>
      ${host.diagnosticsLoading && !diag
        ? html`<p class="hint">Loading diagnostics…</p>`
        : host.diagnosticsError
          ? html`<div class="app-error"><span>${host.diagnosticsError}</span><button class="btn btn-small" type="button" @click=${() => host._loadDiagnostics()}>Retry</button></div>`
          : !enabled
            ? html`<p class="hint">Local diagnostics are off. Enable them above and save settings to start collecting.</p>`
            : diag
              ? html`
                  <div class="diag-grid">
                    <div class="system-row">
                      <span>JS errors</span>
                      <strong>${Number(js.total || 0)} total</strong>
                    </div>
                    <div class="system-row">
                      <span>API errors</span>
                      <strong>${Number(apiInfo.error_total || 0)} total</strong>
                    </div>
                    <div class="system-row">
                      <span>Action failures</span>
                      <strong>${Number(actions.failure || 0)} / ${Number(actions.total || 0)}</strong>
                    </div>
                    <div class="system-row">
                      <span>Sessions</span>
                      <strong>${Number(sessions.starts || 0)} · ${diagMs(sessions.avg_ms)} avg</strong>
                    </div>
                  </div>
                  <div class="diag-grid">
                    <div class="diag-block">
                      <h3>JS errors <em>${Number(js.errors || 0)} errors · ${Number(js.rejections || 0)} rejections</em></h3>
                      <div class="diag-list">
                        ${jsRecent.length
                          ? jsRecent.map((entry: any) => html`
                              <div class="diag-item">
                                <strong>${entry.name || entry.kind}</strong>
                                <span>${entry.message || '(no message)'}</span>
                                <span>${diagTime(entry.ts)} · ${entry.kind}</span>
                              </div>
                            `)
                          : html`<span class="hint">No JavaScript errors recorded.</span>`}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>API errors <em>${Number(apiInfo.error_total || 0)} total</em></h3>
                      <div class="diag-statuses">
                        ${statusKeys.map((status) => html`
                          <span class="diag-status ${Number(statusCounts[status] || 0) ? 'is-bad' : ''}">
                            ${status}: ${Number(statusCounts[status] || 0)}
                          </span>
                        `)}
                      </div>
                      <div class="diag-list">
                        ${apiRecent.length
                          ? apiRecent.map((entry: any) => html`
                              <div class="diag-item">
                                <strong>${entry.method} ${entry.route} → ${entry.status}</strong>
                                <span>${diagTime(entry.ts)}${entry.duration_ms != null ? ` · ${diagMs(entry.duration_ms)}` : ''}</span>
                              </div>
                            `)
                          : html`<span class="hint">No API errors recorded.</span>`}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>Tab &amp; session usage <em>${Number(sessions.starts || 0)} sessions</em></h3>
                      <div class="diag-row"><span>Completed session time</span><strong>${diagMs(sessions.total_ms)}</strong></div>
                      <div class="diag-row"><span>Average session</span><strong>${diagMs(sessions.avg_ms)}</strong></div>
                      <div class="diag-list">
                        ${tabNames.length
                          ? tabNames.map((tab) => html`
                              <div class="diag-row">
                                <span>${tab}</span>
                                <strong>${Number(tabViews[tab] || 0)} views · ${diagMs(tabDurations[tab]?.total_ms)}</strong>
                              </div>
                            `)
                          : html`<span class="hint">No tab usage recorded yet.</span>`}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>Action failures <em>${Number(actions.success || 0)} ok · ${Number(actions.failure || 0)} failed</em></h3>
                      <div class="diag-list">
                        ${actionRows.length
                          ? actionRows.map((entry: any) => html`
                              <div class="diag-row">
                                <span>${entry.name}</span>
                                <strong>${Number(entry.failure || 0)} failed / ${Number(entry.total || 0)} · ${diagMs(entry.avg_ms)} avg</strong>
                              </div>
                            `)
                          : html`<span class="hint">No actions recorded yet.</span>`}
                      </div>
                      ${actionRecent.length
                        ? html`
                            <div class="diag-list">
                              ${actionRecent.slice(0, 6).map((entry: any) => html`
                                <div class="diag-item">
                                  <strong>${entry.name}: ${entry.message || 'failed'}</strong>
                                  <span>${diagTime(entry.ts)}${entry.duration_ms != null ? ` · ${diagMs(entry.duration_ms)}` : ''}</span>
                                </div>
                              `)}
                            </div>
                          `
                        : nothing}
                    </div>
                  </div>
                  <div class="diag-block">
                    <h3>Performance summary timings</h3>
                    <div class="diag-grid" style="margin:0">
                      <div class="diag-row"><span>API requests</span><strong>${diagMs(timings.api?.avg_ms)} avg · ${diagMs(timings.api?.max_ms)} max (${Number(timings.api?.count || 0)})</strong></div>
                      <div class="diag-row"><span>Client actions</span><strong>${diagMs(timings.actions?.avg_ms)} avg · ${diagMs(timings.actions?.max_ms)} max (${Number(timings.actions?.count || 0)})</strong></div>
                      <div class="diag-row"><span>Tab dwell</span><strong>${diagMs(timings.tabs?.avg_ms)} avg · ${diagMs(timings.tabs?.max_ms)} max (${Number(timings.tabs?.count || 0)})</strong></div>
                      <div class="diag-row"><span>Page load</span><strong>${pageLoad ? `${diagMs(pageLoad.duration_ms)} load · ${diagMs(pageLoad.ttfb_ms)} TTFB · ${diagMs(pageLoad.dom_ms)} DOM` : '—'}</strong></div>
                    </div>
                    ${perfEnabled
                      ? html`
                          <div class="diag-note">
                            Performance sampler: ${perf?.running ? 'running' : 'not running'} ·
                            ${Number(perf?.status?.samples || 0)} samples ·
                            today ${Number(perfToday.runs || 0)} run${Number(perfToday.runs || 0) === 1 ? '' : 's'} ·
                            avg CPU ${perfAverages.cpu_pct != null ? Number(perfAverages.cpu_pct).toFixed(1) + '%' : '—'} ·
                            avg app RAM ${perfAverages.rss_bytes != null ? formatBytes(perfAverages.rss_bytes) : '—'} ·
                            avg GPU ${perfAverages.gpu_util != null ? Number(perfAverages.gpu_util).toFixed(0) + '%' : '—'} ·
                            avg KV ${perfAverages.kv_cache_pct != null ? Number(perfAverages.kv_cache_pct).toFixed(1) + '%' : '—'}
                          </div>
                        `
                      : html`<p class="hint">Performance tracking is off. Enable it in Settings → Performance to include sampler timings here.</p>`}
                  </div>
                  <p class="hint">
                    Stored events: ${Number(totals.events || 0)} · database ${formatBytes(Number(totals.db_bytes || 0))}${totals.last_event_at ? ` · last event ${diagTime(totals.last_event_at)}` : ''}
                  </p>
                `
              : nothing}
    </settings-section>
  `;
}

