import { LitElement, html, css, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { sharedStyles } from './styles/shared';
import { api } from './services/api';
import { setDiagnosticsEnabled, trackTab } from './services/diagnostics';
import { appEvents } from './services/sse';
import { toast } from './services/toast';
import { resetClientStores } from './state/reset';

type Tab = 'queue' | 'runner' | 'history' | 'models' | 'performance' | 'settings';
type RouteTarget = { tab: Tab; section?: string; runId?: number | null };

const TABS: Tab[] = ['queue', 'runner', 'history', 'models', 'performance', 'settings'];
const SETTINGS_SECTIONS: Record<string, string> = {
  engine: 'settings-engine',
  workspace: 'settings-workspace',
  sandbox: 'settings-sandbox',
  data: 'settings-data',
  performance: 'settings-performance',
  plugins: 'settings-plugins',
  mcps: 'settings-mcps',
  system: 'settings-system',
  diagnostics: 'settings-diagnostics',
};
const VALID_SETTINGS_SECTIONS = new Set(Object.values(SETTINGS_SECTIONS));

/** Panels load on first navigation to their tab (code-split chunks). */
const PANEL_LOADERS: Record<Tab, () => Promise<unknown>> = {
  queue: () => import('./components/queue-panel'),
  runner: () => import('./components/runner-panel'),
  history: () => import('./components/history-panel'),
  models: () => import('./components/models-panel'),
  performance: () => import('./components/performance-panel'),
  settings: () => import('./components/settings-panel'),
};

@customElement('app-shell')
export class AppShell extends LitElement {
  static styles = [sharedStyles, css`
    :host { display:block; height:100vh; }
    .shell { display:flex; flex-direction:row; height:100%; }
    .sidebar {
      width:240px;
      background:var(--surface);
      border-right:1px solid var(--border);
      display:flex; flex-direction:column;
      transition:width 200ms var(--ease);
    }
    .sidebar.collapsed { width:72px; }
    .sidebar-header {
      display:flex; align-items:center; gap:12px;
      padding:12px 16px; border-bottom:1px solid var(--border);
    }
    .sidebar-header .brand { font-weight:600; white-space:nowrap; }
    .sidebar-header .logo { width:28px; height:28px; flex-shrink:0; }
    .sidebar-header .actions { margin-left:auto; display:flex; gap:8px; align-items:center; }
    .sidebar-header .actions button { background:transparent; border:1px solid var(--border); padding:4px 8px; border-radius:6px; cursor:pointer; color:inherit; font:inherit; }
    .session-menu-wrap { position:relative; }
    .sidebar-footer {
      margin-top:auto; padding:10px 12px; border-top:1px solid var(--border);
    }
    .sidebar-footer .session-menu-wrap > button {
      width:100%; background:transparent; border:1px solid var(--border);
      padding:6px 9px; border-radius:7px; cursor:pointer; color:inherit;
      font:inherit; font-size:12.5px; text-align:left;
    }
    .sidebar-footer .session-menu-wrap > button:hover:not(:disabled) {
      background:var(--surface-2, rgba(120,120,128,.1));
    }
    .sidebar-footer .session-menu {
      position:absolute; bottom:calc(100% + 6px); left:0; z-index:80;
      min-width:170px; display:grid; gap:2px; padding:5px;
      background:var(--surface, #ffffff); color:var(--text, #1d1d1f);
      border:1px solid var(--border);
      border-radius:9px; box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18));
    }
    :host-context([data-theme="dark"]) .sidebar-footer .session-menu {
      background:var(--surface, #1c1c1e); color:var(--text, #f5f5f7);
    }
    .sidebar-footer .session-menu button {
      width:100%; text-align:left; padding:7px 10px; border:none;
      border-radius:6px; background:transparent; color:var(--text);
      font-size:12.5px; white-space:nowrap;
    }
    .sidebar-footer .session-menu button:hover:not(:disabled) {
      background:var(--surface-2, rgba(120,120,128,.12));
    }
    .sidebar-footer .session-menu button:disabled { opacity:.5; cursor:not-allowed; }
    .sidebar.collapsed .sidebar-footer { padding:8px 6px; }
    .sidebar.collapsed .sidebar-footer .session-menu-wrap > button {
      padding:6px 0; text-align:center; font-size:11px;
    }
    .sidebar.collapsed .sidebar-footer .session-menu { left:calc(100% + 6px); bottom:0; }
    .sidebar.collapsed .sidebar-header {
      flex-direction:column; align-items:center; gap:8px; padding:10px 6px;
    }
    .sidebar.collapsed .brand { display:block; font-size:12px; }
    .sidebar.collapsed .actions { margin-left:0; flex-direction:column; width:100%; gap:6px; }
    .sidebar.collapsed .actions button { width:100%; padding:4px 0; font-size:11px; text-align:center; }
    .main-col { flex:1; display:flex; flex-direction:column; min-width:0; }
    .content { flex:1; overflow:auto; }
    .session-card {
      width:min(500px, 100%);
      background:var(--surface, var(--bg));
      color:var(--text);
      border:1px solid var(--border);
      border-radius:14px;
      padding:22px;
      box-shadow:0 24px 80px rgba(0,0,0,.42);
      display:grid; gap:12px;
    }
    .session-card h2 { margin:0; font-size:20px; }
    .session-card p { margin:0; color:var(--text-secondary); line-height:1.55; font-size:13px; }
    .session-card code { font-family:ui-monospace, monospace; font-size:12px; }
    .session-actions { display:flex; justify-content:flex-end; gap:8px; flex-wrap:wrap; margin-top:4px; }
    .session-actions button {
      padding:8px 13px; border:1px solid var(--border); border-radius:8px;
      background:var(--bg); color:var(--text); cursor:pointer; font:inherit; font-size:13px;
    }
    .session-actions button.primary {
      background:var(--accent); border-color:var(--accent); color:white;
    }
  `];
  @state() tab: Tab = 'queue';
  @state() collapsed = false;
  @state() perfEnabled = false;
  @state() settingsSection = 'settings-engine';
  @state() historyRunId: number | null = null;
  @state() sessionExpired = false;
  @state() sessionExpiredMessage = '';
  @state() sessionMenuOpen = false;
  @state() loggingOut = false;
  private lastHandledHash = '';
  private routeReady = false;
  private _loadedPanels = new Set<Tab>();
  private _navSeq = 0;

  /**
   * Load a panel's chunk on first use. Returns false (and toasts) when the
   * chunk cannot be fetched, so callers abort the navigation and the user
   * stays on the current tab with a working retry on the next click.
   */
  private async _ensurePanel(tab: Tab): Promise<boolean> {
    if (this._loadedPanels.has(tab)) return true;
    try {
      await PANEL_LOADERS[tab]();
    } catch {
      toast(`Could not load the ${tab} panel. Check your connection and try again.`, 'error');
      this.requestUpdate();
      return false;
    }
    this._loadedPanels.add(tab);
    // The tab may already be current (initial route), so ask for a render
    // rather than relying on the tab state change to trigger one.
    this.requestUpdate();
    return true;
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('hashchange', this._onLocationChange);
    window.addEventListener('popstate', this._onLocationChange);
    window.addEventListener('session-expired', this._onSessionExpired as EventListener);
    document.addEventListener('click', this._onDocumentClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('hashchange', this._onLocationChange);
    window.removeEventListener('popstate', this._onLocationChange);
    window.removeEventListener('session-expired', this._onSessionExpired as EventListener);
    document.removeEventListener('click', this._onDocumentClick);
  }

  private _onDocumentClick = (e: Event) => {
    if (!this.sessionMenuOpen) return;
    if (
      e
        .composedPath()
        .some((node: any) => node?.classList?.contains?.('session-menu-wrap'))
    ) {
      return;
    }
    this.sessionMenuOpen = false;
  };

  private _parseHash(value = window.location.hash): RouteTarget {
    let raw = String(value || '').replace(/^#\/?/, '');
    try {
      raw = decodeURIComponent(raw);
    } catch {
      /* keep raw */
    }
    const parts = raw.split('/').filter(Boolean);
    let head = parts[0] || 'queue';
    if (head === 'plugins') {
      head = 'settings';
      parts.splice(0, 1, 'settings', 'plugins');
    }
    if (!TABS.includes(head as Tab)) {
      return { tab: 'queue' };
    }
    if (head === 'history') {
      const runPart = parts[1] || '';
      const runId = /^\d+$/.test(runPart) ? Number(runPart) : null;
      return { tab: 'history', runId: runId && runId > 0 ? runId : null };
    }
    if (head === 'settings') {
      const rawSection = (parts[1] || '').trim();
      const section = VALID_SETTINGS_SECTIONS.has(rawSection)
        ? rawSection
        : SETTINGS_SECTIONS[rawSection] || 'settings-engine';
      return { tab: 'settings', section };
    }
    return { tab: head as Tab };
  }

  private _targetToRoute(target: string | RouteTarget): RouteTarget {
    if (typeof target === 'string') return this._parseHash('#' + target);
    const rawTab = target?.tab;
    if (!TABS.includes(rawTab as Tab)) return { tab: 'queue' };
    const tab = rawTab as Tab;
    if (tab === 'settings') {
      const rawSection = String(target.section || 'settings-engine');
      const section = VALID_SETTINGS_SECTIONS.has(rawSection)
        ? rawSection
        : SETTINGS_SECTIONS[rawSection] || 'settings-engine';
      return { tab, section };
    }
    if (tab === 'history') {
      const runId = Number(target.runId);
      return { tab, runId: Number.isFinite(runId) && runId > 0 ? runId : null };
    }
    return { tab };
  }

  private _hashFor(route: RouteTarget): string {
    if (route.tab === 'history' && route.runId) return `#history/${route.runId}`;
    if (route.tab === 'settings' && route.section && route.section !== 'settings-engine') {
      return `#settings/${route.section.replace(/^settings-/, '')}`;
    }
    return `#${route.tab}`;
  }

  private _applyRoute(route: RouteTarget) {
    this.tab = route.tab;
    trackTab(route.tab);
    if (route.tab === 'history') this.historyRunId = route.runId ?? null;
    else this.historyRunId = null;
    if (route.tab === 'settings') this.settingsSection = route.section || 'settings-engine';
    const hash = this._hashFor(route);
    this.lastHandledHash = hash;
  }

  private async _confirmLeaveSettings(nextTab: Tab): Promise<boolean> {
    if (this.tab !== 'settings' || nextTab === 'settings') return true;
    const panel = this.renderRoot.querySelector('settings-panel') as any;
    if (panel && typeof panel.confirmLeave === 'function') {
      return Boolean(await panel.confirmLeave());
    }
    return true;
  }

  private _onLocationChange = () => {
    if (!this.routeReady) return;
    const parsed = this._parseHash();
    const route: RouteTarget =
      parsed.tab === 'performance' && !this.perfEnabled ? { tab: 'queue' } : parsed;
    const targetHash = this._hashFor(route);
    const currentHash = this._hashFor({
      tab: this.tab,
      section: this.settingsSection,
      runId: this.historyRunId,
    });
    if (window.location.hash === targetHash && currentHash === targetHash) return;
    void this._syncFromLocation();
  };

  private async _syncFromLocation() {
    const seq = ++this._navSeq;
    const parsed = this._parseHash();
    let route: RouteTarget =
      parsed.tab === 'performance' && !this.perfEnabled
        ? { tab: 'queue' }
        : parsed;
    const hash = this._hashFor(route);
    if (!(await this._confirmLeaveSettings(route.tab))) {
      const current = this._hashFor({
        tab: this.tab,
        section: this.settingsSection,
        runId: this.historyRunId,
      });
      window.history.replaceState({}, '', current);
      this.lastHandledHash = current;
      return;
    }
    if (seq !== this._navSeq) return;
    if (!(await this._ensurePanel(route.tab))) return;
    if (seq !== this._navSeq) return;
    if (hash !== window.location.hash) {
      window.history.replaceState({}, '', hash);
    }
    this._applyRoute(route);
  }

  async firstUpdated() {
    let settings: Record<string, any> = {};
    try {
      settings = await api.getSettingsValues();
      this.perfEnabled = Boolean(settings.perf_enabled);
      setDiagnosticsEnabled(Boolean(settings.diagnostics_enabled));
    } catch {
      /* Settings will be checked again once the Settings tab loads. */
    }
    const parsed = this._parseHash();
    const route: RouteTarget =
      parsed.tab === 'performance' && !this.perfEnabled
        ? { tab: 'queue' }
        : parsed;
    // Even if the initial panel chunk fails, still become route-ready and
    // apply the route: the shell/nav stay usable and the next navigation
    // retries the load (see _ensurePanel).
    await this._ensurePanel(route.tab);
    this._applyRoute(route);
    this.routeReady = true;
    const hash = this._hashFor(route);
    if (window.location.hash !== hash) {
      window.history.replaceState({}, '', hash);
    }
    this.lastHandledHash = hash;
  }

  private _onPerfEnabledChanged(e: CustomEvent) {
    const enabled = Boolean(e.detail);
    this.perfEnabled = enabled;
    if (!enabled && this.tab === 'performance') {
      void this._select('queue');
    }
  }

  private _onSessionExpired = (e: CustomEvent) => {
    this.sessionExpired = true;
    this.sessionExpiredMessage =
      e.detail?.message ||
      'The operator session is no longer valid. Sign in again to continue.';
  };

  private _reloadSession = () => {
    window.location.reload();
  };

  private _openLogin = () => {
    window.location.assign('/login');
  };

  private _toggleSessionMenu = () => {
    if (this.loggingOut) return;
    this.sessionMenuOpen = !this.sessionMenuOpen;
  };

  private _logout = async () => {
    if (this.loggingOut) return;
    this.loggingOut = true;
    this.sessionMenuOpen = false;
    try {
      await api.logout();
      appEvents.disconnect();
      resetClientStores();
      window.location.replace('/login');
    } catch (error: any) {
      this.loggingOut = false;
      window.dispatchEvent(
        new CustomEvent('toast', {
          detail: {
            message: error?.message || 'Could not log out.',
            type: 'error',
          },
          bubbles: true,
          composed: true,
        })
      );
    }
  };

  private toggleTheme() {
    const root = document.documentElement;
    const current = root.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch {}
  }

  private toggleSidebar() {
    this.collapsed = !this.collapsed;
  }

  async _select(target: string | RouteTarget) {
    const seq = ++this._navSeq;
    let route = this._targetToRoute(target);
    if (route.tab === 'performance' && !this.perfEnabled) route = { tab: 'queue' };
    if (!(await this._confirmLeaveSettings(route.tab))) return;
    if (seq !== this._navSeq) return;
    const hash = this._hashFor(route);
    const currentHash = this._hashFor({
      tab: this.tab,
      section: this.settingsSection,
      runId: this.historyRunId,
    });
    const sameRoute =
      route.tab === this.tab &&
      (route.tab !== 'settings' || route.section === this.settingsSection) &&
      (route.tab !== 'history' || (route.runId ?? null) === (this.historyRunId ?? null));
    if (!(await this._ensurePanel(route.tab))) return;
    if (seq !== this._navSeq) return;
    this._applyRoute(route);
    if (hash !== window.location.hash) {
      window.history.pushState({ tab: route.tab }, '', hash);
    } else if (hash !== currentHash) {
      window.history.replaceState({ tab: route.tab }, '', hash);
    }
    this.lastHandledHash = hash;
    if (sameRoute && route.tab === 'history' && route.runId) {
      // Clicking the same run link again should still ensure its detail is open.
    }
  }

  render() {
    return html`
      <div
        class="shell"
        @navigate-tab=${(e: CustomEvent) => this._select(e.detail)}
        @perf-enabled-changed=${(e: CustomEvent) => this._onPerfEnabledChanged(e)}
      >
        <aside class="sidebar ${this.collapsed ? 'collapsed' : ''}">
          <div class="sidebar-header">
            <img class="logo" src="/logo-96.png" alt="">
            <div class="brand">Handoff</div>
            <div class="actions">
              <button @click=${this.toggleTheme} title="Toggle theme">Theme</button>
              <button @click=${this.toggleSidebar} title=${this.collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-label=${this.collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded=${!this.collapsed}>≡</button>
            </div>
          </div>
          <side-nav .value=${this.tab} .perfEnabled=${this.perfEnabled} ?collapsed=${this.collapsed} @select=${(e: any) => this._select(e.detail)}></side-nav>
          <div class="sidebar-footer">
            <div class="session-menu-wrap">
              <button
                id="sessionMenuBtn"
                type="button"
                title="Session menu"
                aria-haspopup="menu"
                aria-expanded=${this.sessionMenuOpen ? 'true' : 'false'}
                ?disabled=${this.loggingOut}
                @click=${this._toggleSessionMenu}
              >${this.loggingOut ? '…' : 'Session'}</button>
              ${this.sessionMenuOpen
                ? html`
                    <div class="session-menu" role="menu" aria-label="Session menu">
                      <button
                        id="logoutBtn"
                        type="button"
                        role="menuitem"
                        ?disabled=${this.loggingOut}
                        @click=${this._logout}
                      >${this.loggingOut ? 'Logging out…' : 'Log out'}</button>
                    </div>
                  `
                : nothing}
            </div>
          </div>
        </aside>
        <div class="main-col">
          <main class="content">
            ${this.tab === 'queue' && this._loadedPanels.has('queue') ? html`<queue-panel></queue-panel>` : nothing}
            ${this.tab === 'runner' && this._loadedPanels.has('runner') ? html`<runner-panel></runner-panel>` : nothing}
            ${this.tab === 'history' && this._loadedPanels.has('history') ? html`<history-panel .initialRunId=${this.historyRunId}></history-panel>` : nothing}
            ${this.tab === 'models' && this._loadedPanels.has('models') ? html`<models-panel></models-panel>` : nothing}
            ${this.tab === 'performance' && this._loadedPanels.has('performance') ? html`<performance-panel></performance-panel>` : nothing}
            ${this.tab === 'settings' && this._loadedPanels.has('settings') ? html`<settings-panel .initialSection=${this.settingsSection}></settings-panel>` : nothing}
          </main>
          <toast-notif></toast-notif>
        </div>
      </div>
      <modal-dialog
        .open=${this.sessionExpired}
        .dismissible=${false}
        label="Operator session expired"
        @modal-close=${() => {
          this.sessionExpired = false;
        }}
      >
        ${this.sessionExpired
          ? html`
              <div class="session-card" role="alertdialog" aria-modal="true" aria-labelledby="sessionExpiredTitle" aria-describedby="sessionExpiredBody">
                <h2 id="sessionExpiredTitle">Operator session expired</h2>
                <p id="sessionExpiredBody">
                  Your browser session is no longer authorized, so live updates and actions have
                  stopped. Sign in again with the operator password to continue — the app does
                  not need to be restarted. Nothing is lost; running processes continue on the
                  server.
                </p>
                ${this.sessionExpiredMessage
                  ? html`<p><code>${this.sessionExpiredMessage}</code></p>`
                  : nothing}
                <div class="session-actions">
                  <button type="button" @click=${this._reloadSession}>Reload</button>
                  <button type="button" class="primary" @click=${this._openLogin}>Sign in again</button>
                </div>
              </div>
            `
          : nothing}
      </modal-dialog>
    `;
  }
}
