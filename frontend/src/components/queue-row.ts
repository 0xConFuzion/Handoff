import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { ModelSuggestion, QueueFile, Step, StepAction } from '../types/api';

const ICONS: Record<string, string> = {
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  more: '<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="2.6"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
};

function icon(name: string) {
  return unsafeSVG(
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || '') +
      '</svg>'
  );
}

function statusLabel(status?: string): string {
  if (status === 'success') return 'Success';
  if (status === 'failed') return 'Failed';
  if (status === 'cancelled') return 'Cancelled';
  if (status === 'running') return 'Running';
  if (status === 'skipped') return 'Skipped';
  return status || '';
}

function stepActionSummary(action?: StepAction): string {
  if (!action) return '';
  if (action.type === 'backup') return 'backup checkpoint';
  if (action.type === 'agent') {
    return `change agent${action.engine ? ` · ${action.engine}` : ''}${action.model ? ` · ${action.model}` : ''}`;
  }
  if (action.type === 'command') {
    const command = String(action.command || '').split('\n')[0].slice(0, 60);
    return `custom command${command ? ` · ${command}` : ''}`;
  }
  return String((action as any).type || 'action');
}

function defaultModelForEngine(settings: Record<string, any>): string {
  const engine = String(settings?.engine || '');
  if (engine === 'api') return String(settings?.api_model || 'server default');
  if (engine === 'opencode') return String(settings?.opencode_model || 'default model');
  if (engine === 'local') {
    const path = String(settings?.model_path || '');
    return path ? path.split(/[\\/]/).pop() || path : 'no model selected';
  }
  if (engine === 'cli') return String(settings?.cli_model || 'engine default');
  return 'not configurable';
}

@customElement('queue-row')
export class QueueRow extends LitElement {
  static styles = css`
    :host { display:block; position:relative; }
    :host([data-menu-open]) { z-index:50; }
    .task {
      position:relative;
      padding:12px 14px;
      border:1px solid var(--border);
      border-radius:12px;
      background:var(--surface-2, rgba(120,120,128,.05));
      transition:border-color .18s var(--ease, ease), box-shadow .18s var(--ease, ease), opacity .18s ease;
    }
    .task:hover { border-color:var(--border-strong, var(--border)); }
    .task.paused { opacity:.68; }
    .task.running { border-color:var(--accent); }
    .task.dragging { opacity:.38; }
    .task.dragover { box-shadow:0 0 0 2px var(--accent) inset; }
    .task:focus-within { outline:2px solid var(--accent-soft, rgba(4,120,87,.18)); outline-offset:2px; }
    .task-head { display:flex; align-items:center; gap:10px; }
    .handle { cursor:grab; user-select:none; color:var(--text-tertiary); font-size:15px; line-height:1; padding:0 2px; letter-spacing:-2px; flex:none; }
    .handle[aria-disabled="true"] { cursor:not-allowed; opacity:.4; }
    .index { flex:none; width:28px; height:28px; display:grid; place-items:center; border-radius:8px; background:var(--surface, var(--bg)); border:1px solid var(--border); color:var(--text-secondary); font-family:var(--mono, ui-monospace, monospace); font-size:11px; font-weight:600; }
    .task-main { flex:1; min-width:0; display:grid; gap:4px; }
    .title-row { display:flex; align-items:center; gap:6px; flex-wrap:wrap; min-width:0; }
    .task-title { font-size:13.5px; font-weight:650; letter-spacing:-.01em; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:100%; }
    .task-sub { display:flex; align-items:center; gap:8px; flex-wrap:wrap; min-width:0; }
    .filename { color:var(--text-secondary); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .badge { padding:2px 6px; border-radius:5px; background:rgba(120,120,128,.14); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-on { background:var(--green-soft, rgba(52,199,89,.14)); color:var(--green, #248a3d); }
    .badge.is-steps { background:var(--accent-soft, rgba(4,120,87,.12)); color:var(--accent); }
    .badge.is-warn { background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); }
    .badge.is-live { background:var(--live-soft, rgba(14,116,144,.12)); color:var(--live, #0e7490); }
    .badge.is-success { background:var(--green-soft, rgba(52,199,89,.14)); color:var(--green, #248a3d); }
    .badge.is-failed { background:var(--red-soft, rgba(255,59,48,.12)); color:var(--red, #d70015); }
    .badge.is-cancelled { background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); }
    .task-actions { display:flex; align-items:center; gap:6px; flex:none; }
    .icon-btn { width:32px; height:32px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; padding:0; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .icon-btn:disabled { opacity:.4; cursor:not-allowed; }
    .icon-btn svg { width:15px; height:15px; }
    .icon-btn.run-btn { background:var(--accent); border-color:var(--accent); color:var(--accent-ink, #fff); }
    .icon-btn.run-btn:hover:not(:disabled) { background:var(--accent-hover, var(--accent)); }
    .icon-btn.run-btn:disabled { background:var(--surface, var(--bg)); color:var(--text-secondary); }
    .parser-select, .model-input { font-size:11.5px; padding:4px 7px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); }
    .switch { position:relative; display:inline-block; width:36px; height:20px; flex:none; }
    .switch input { opacity:0; width:0; height:0; }
    .slider { position:absolute; cursor:pointer; inset:0; background:rgba(120,120,128,.32); transition:.2s; border-radius:20px; }
    .slider:before { position:absolute; content:""; height:16px; width:16px; left:2px; bottom:2px; background:white; transition:.2s; border-radius:50%; box-shadow:0 1px 2px rgba(0,0,0,.2); }
    input:checked + .slider { background:var(--switch-on, var(--accent)); }
    input:checked + .slider:before { transform:translateX(16px); }
    .switch input:disabled + .slider { opacity:.5; cursor:not-allowed; }
    .row-menu-wrap { position:relative; display:inline-block; }
    .row-menu {
      position:fixed;
      inset:auto;
      margin:0;
      z-index:999;
      background:var(--surface, #ffffff);
      color:var(--text, #1d1d1f);
      border:1px solid var(--border);
      border-radius:10px;
      padding:5px 0;
      min-width:205px;
      max-height:min(70dvh, 360px);
      overflow-y:auto;
      box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18));
      display:grid;
    }
    .row-menu:not(:popover-open) { display:none; }
    :host-context([data-theme="dark"]) .row-menu {
      background:var(--surface, #1c1c1e);
      color:var(--text, #f5f5f7);
    }
    .row-menu button { display:block; width:100%; text-align:left; padding:8px 12px; border:none; border-radius:0; background:transparent; color:var(--text); white-space:nowrap; font-size:12.5px; cursor:pointer; }
    .row-menu button:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.1)); }
    .row-menu button:disabled { opacity:.42; cursor:not-allowed; }
    .row-menu button.is-danger { color:var(--red, #d70015); }
    .subpanel { margin-top:12px; padding-top:12px; border-top:1px solid var(--border); display:grid; gap:10px; }
    .subpanel-head { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .subpanel-head strong { font-size:12.5px; }
    .subpanel-meta { color:var(--text-secondary); font-size:11.5px; margin-left:6px; }
    .btn-small { display:inline-flex; align-items:center; gap:5px; padding:4px 8px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); cursor:pointer; font-size:11.5px; }
    .btn-small:hover:not(:disabled) { background:var(--surface-2); }
    .btn-small svg { width:12px; height:12px; }
    .model-config { display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:9px 10px; border:1px solid var(--border); border-radius:9px; background:var(--surface, var(--bg)); }
    .model-field { display:flex; align-items:center; gap:6px; font-size:11.5px; color:var(--text-secondary); min-width:0; }
    .model-field input { width:220px; max-width:100%; }
    .model-field.step-model input { width:190px; }
    .model-hint { color:var(--text-tertiary); font-size:11px; }
    .model-badge { padding:2px 6px; border-radius:5px; background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .preview-section { display:grid; gap:4px; }
    .preview-section-title { font-size:10.5px; font-weight:650; text-transform:uppercase; letter-spacing:.05em; color:var(--text-tertiary); margin-top:2px; }
    .preview-item { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:6px 0; border-bottom:1px solid var(--border); font-size:12px; }
    .preview-item:last-child { border-bottom:none; }
    .preview-item-main { min-width:0; display:grid; gap:2px; }
    .preview-title { font-weight:550; }
    .preview-meta { color:var(--text-secondary); font-size:11px; }
    .done-tag { color:var(--green, #248a3d); font-size:10.5px; font-weight:600; margin-left:4px; }
    .empty { color:var(--text-secondary); font-size:12px; padding:4px 0; }
    .error { color:var(--red, #d70015); font-size:12px; }
    @media (max-width: 760px) {
      .task-head { flex-wrap:wrap; align-items:flex-start; }
      .task-main { flex-basis:calc(100% - 80px); }
      .task-actions { width:100%; justify-content:flex-end; padding-top:2px; }
      .model-config { align-items:stretch; }
      .model-field { flex-direction:column; align-items:flex-start; }
      .model-field input { width:100%; }
      .preview-item { align-items:flex-start; flex-direction:column; }
    }
  `;

  @property({ type: Object }) file!: QueueFile & { steps?: Step[] };
  @property({ type: Number }) index = 0;
  @property({ type: Number }) total = 0;
  @property({ type: Boolean }) isRunning = false;
  @property({ attribute: false }) modelSettings: Record<string, any> = {};
  @property({ attribute: false }) modelSuggestions: ModelSuggestion[] = [];

  @state() private menuOpen = false;
  private showPreview = false;
  private dragging = false;
  private dragOver = false;

  private relTime(ts?: string) {
    if (!ts) return '';
    const d = new Date(ts);
    const diff = Date.now() - d.getTime();
    const s = Math.floor(diff / 1000);
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const day = Math.floor(h / 24);
    return `${day}d ago`;
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this.onDocumentClick);
    window.addEventListener('resize', this.repositionMenu);
    window.addEventListener('scroll', this.repositionMenu, true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('click', this.onDocumentClick);
    window.removeEventListener('resize', this.repositionMenu);
    window.removeEventListener('scroll', this.repositionMenu, true);
  }

  protected updated() {
    if (!this.menuOpen) return;
    const menu = this.shadowRoot?.querySelector('.row-menu') as HTMLElement | null;
    if (!menu) return;
    if (typeof (menu as any).showPopover === 'function') {
      try {
        if (!menu.matches(':popover-open')) (menu as any).showPopover();
      } catch {
        /* Older browsers keep the fixed-position fallback. */
      }
    }
    this.positionMenu(menu);
  }

  private positionMenu(menu: HTMLElement) {
    const trigger = this.shadowRoot?.querySelector('.row-menu-trigger') as HTMLElement | null;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const width = menuRect.width || 207;
    const height = menuRect.height || 222;
    const margin = 8;
    const left = Math.max(
      margin,
      Math.min(rect.right - width, window.innerWidth - width - margin)
    );
    let top = rect.bottom + 5;
    if (top + height > window.innerHeight - margin) {
      const above = rect.top - height - 5;
      top = above >= margin ? above : Math.max(margin, window.innerHeight - height - margin);
    }
    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
  }

  private repositionMenu = () => {
    if (!this.menuOpen) return;
    const menu = this.shadowRoot?.querySelector('.row-menu') as HTMLElement | null;
    if (menu) this.positionMenu(menu);
  };

  private setMenuOpen(open: boolean) {
    this.menuOpen = open;
    if (open) this.setAttribute('data-menu-open', '');
    else this.removeAttribute('data-menu-open');
    this.requestUpdate();
  }

  private onDocumentClick = (e: Event) => {
    if (!this.menuOpen) return;
    if (e.composedPath().includes(this)) return;
    this.setMenuOpen(false);
  };

  private move(dir: 'up' | 'down') {
    this.dispatchEvent(new CustomEvent('queue-row-move', { detail: { dir, filename: this.file.filename }, bubbles: true, composed: true }));
  }

  private toggleEnabled(e?: Event) {
    const enabled = (e?.target as HTMLInputElement)?.checked ?? !this.file.enabled;
    this.dispatchEvent(new CustomEvent('queue-row-toggle', { detail: { filename: this.file.filename, enabled }, bubbles: true, composed: true }));
  }

  private deleteFile() {
    this.dispatchEvent(new CustomEvent('queue-row-delete', { detail: { filename: this.file.filename }, bubbles: true, composed: true }));
  }

  private runFile() {
    this.dispatchEvent(new CustomEvent('queue-row-run', { detail: { filename: this.file.filename }, bubbles: true, composed: true }));
  }

  private editFile() {
    this.dispatchEvent(new CustomEvent('queue-row-edit', { detail: { filename: this.file.filename }, bubbles: true, composed: true }));
  }

  private openMenu() {
    this.setMenuOpen(!this.menuOpen);
    this.dispatchEvent(new CustomEvent('queue-row-menu', { detail: { filename: this.file.filename, open: this.menuOpen }, bubbles: true, composed: true }));
  }

  private menuAction(action: 'preview' | 'edit' | 'mode' | 'github-readonly' | 'up' | 'down' | 'delete') {
    this.setMenuOpen(false);
    const detail = { filename: this.file.filename };
    if (action === 'preview') {
      this.dispatchEvent(new CustomEvent('queue-row-preview', { detail, bubbles: true, composed: true }));
    } else if (action === 'edit') {
      this.dispatchEvent(new CustomEvent('queue-row-edit', { detail, bubbles: true, composed: true }));
    } else if (action === 'mode') {
      this.dispatchEvent(new CustomEvent('queue-row-set-mode', {
        detail: { ...detail, mode: this.file.mode === 'steps' ? 'single' : 'steps' },
        bubbles: true,
        composed: true,
      }));
    } else if (action === 'github-readonly') {
      this.dispatchEvent(new CustomEvent('queue-row-github-readonly', {
        detail: { ...detail, enabled: !this.file.githubReadonly },
        bubbles: true,
        composed: true,
      }));
    } else if (action === 'up') {
      this.move('up');
    } else if (action === 'down') {
      this.move('down');
    } else if (action === 'delete') {
      this.deleteFile();
    }
  }

  private togglePreview() {
    this.showPreview = !this.showPreview;
    this.requestUpdate();
  }

  private onKeyDown(e: KeyboardEvent) {
    if (!e.altKey) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      this.move('up');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.move('down');
    }
  }

  private onDragStart(e: DragEvent) {
    if (this.isRunning || this.showPreview) { e.preventDefault(); return; }
    this.dragging = true;
    this.requestUpdate();
    e.dataTransfer!.effectAllowed = 'move';
    e.dataTransfer!.setData('text/plain', this.file.filename);
    this.dispatchEvent(new CustomEvent('queue-row-drag-start', { detail: { filename: this.file.filename }, bubbles: true, composed: true }));
  }

  private onDragOver(e: DragEvent) {
    if (this.isRunning || this.showPreview) return;
    e.preventDefault();
    e.dataTransfer!.dropEffect = 'move';
    this.dragOver = true;
    this.requestUpdate();
  }

  private onDragLeave() {
    this.dragOver = false;
    this.requestUpdate();
  }

  private onDrop(e: DragEvent) {
    if (this.isRunning) return;
    e.preventDefault();
    e.stopPropagation();
    this.dragOver = false;
    this.requestUpdate();
    const from = e.dataTransfer?.getData('text/plain');
    if (!from || from === this.file.filename) return;
    this.dispatchEvent(new CustomEvent('queue-row-drop', { detail: { from, to: this.file.filename }, bubbles: true, composed: true }));
  }

  private onDragEnd() {
    this.dragging = false;
    this.dragOver = false;
    this.requestUpdate();
    this.dispatchEvent(new CustomEvent('queue-row-drag-end', { detail: { filename: this.file.filename }, bubbles: true, composed: true }));
  }

  private modelEditingEnabled(): boolean {
    return Boolean(
      this.modelSettings?.enable_step_models &&
      this.modelSettings?.model_supported
    );
  }

  private activeEngine(): string {
    return String(this.modelSettings?.engine || '');
  }

  private engineForModel(value: string): string {
    const match = this.modelSuggestions.find((entry) => entry.value === value);
    return match ? match.engine : '';
  }

  private ignoredBadge(engine?: string) {
    const active = this.activeEngine();
    if (!engine || !active || engine === active) return nothing;
    return html`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${engine}</span>`;
  }

  private changeHandoffModel(e: Event) {
    const value = (e.target as HTMLInputElement).value.trim();
    const engine = value && value === (this.file.model || '')
      ? (this.file.modelEngine || '')
      : this.engineForModel(value);
    this.dispatchEvent(new CustomEvent('queue-row-model-change', {
      detail: { filename: this.file.filename, model: value, engine },
      bubbles: true,
      composed: true,
    }));
  }

  private changeStepModel(stepKey: string, e: Event) {
    const value = (e.target as HTMLInputElement).value.trim();
    const saved = this.file.stepModels?.[stepKey];
    const engine = value && saved && saved.model === value
      ? (saved.engine || '')
      : this.engineForModel(value);
    this.dispatchEvent(new CustomEvent('queue-row-step-model-change', {
      detail: { filename: this.file.filename, stepKey, model: value, engine },
      bubbles: true,
      composed: true,
    }));
  }

  private modelOptionsList(listId: string) {
    return html`
      <datalist id=${listId}>
        ${this.modelSuggestions.map((entry) => html`
          <option value=${entry.value}>${entry.engine ? `${entry.engine}` : ''}</option>
        `)}
      </datalist>
    `;
  }

  private renderModelConfig(steps: Step[]) {
    if (!this.modelSettings?.enable_step_models) return nothing;
    if (!this.modelSettings?.model_supported) {
      return html`<div class="model-hint">Model overrides are not available for this engine.</div>`;
    }
    const active = this.activeEngine();
    const fallback = defaultModelForEngine(this.modelSettings);
    const listId = `queue-row-models-${this.file.filename.replace(/[^a-zA-Z0-9_-]+/g, '-')}`;
    const ownValue = this.file.model || '';
    const ownEngine = this.file.modelEngine || '';
    const stepList = steps.length
      ? steps.map((step) => {
          if (step.action) {
            return html`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${step.index + 1}. ${step.title}</span>
                  <span class="preview-meta">action · ${stepActionSummary(step.action)} · lines ${step.start_line}–${step.end_line}</span>
                </div>
              </div>
            `;
          }
          const saved = this.file.stepModels?.[step.key];
          const value = saved?.model || '';
          const placeholder = `Default · ${ownValue || fallback}`;
          return html`
            <div class="preview-item">
              <div class="preview-item-main">
                <span class="preview-title">${step.index + 1}. ${step.title}</span>
                <span class="preview-meta">${step.kind} · lines ${step.start_line}–${step.end_line}${step.completed ? ' · completed' : ''}${step.modelOverride ? ` · ${step.modelOverride}` : ''}</span>
              </div>
              <label class="model-field step-model">
                <span>Model</span>
                <input
                  class="model-input"
                  type="text"
                  list=${listId}
                  spellcheck="false"
                  .value=${value}
                  placeholder=${placeholder}
                  ?disabled=${this.isRunning}
                  @change=${(e: Event) => this.changeStepModel(step.key, e)}
                >
                ${this.ignoredBadge(saved?.engine || '')}
              </label>
            </div>
          `;
        })
      : [html`<div class="empty">No tasks detected; this handoff runs as one step.</div>`];
    return html`
      <div class="model-config">
        <label class="model-field">
          <span>Handoff model</span>
          <input
            class="model-input"
            type="text"
            list=${listId}
            spellcheck="false"
            .value=${ownValue}
            placeholder=${`Default · ${fallback}`}
            ?disabled=${this.isRunning}
            @change=${this.changeHandoffModel}
          >
          ${this.ignoredBadge(ownEngine || '')}
        </label>
        <span class="model-hint">Applies to all steps unless overridden below${active ? ` · engine ${active}` : ''}.</span>
      </div>
      ${this.file.stepsError ? html`<div class="error">Error: ${this.file.stepsError}</div>` : nothing}
      ${steps.length ? html`<div class="preview-section">${stepList}</div>` : stepList[0]}
      ${this.modelOptionsList(listId)}
    `;
  }

  private renderPreview(steps: Step[]) {
    const sectionMap = new Map<string, Step[]>();
    for (const s of steps) {
      const key = s.section?.trim() || 'General';
      if (!sectionMap.has(key)) sectionMap.set(key, []);
      sectionMap.get(key)!.push(s);
    }
    const sections = Array.from(sectionMap.entries());
    const canEditModels = Boolean(this.modelSettings?.enable_step_models && this.modelSettings?.model_supported);
    const sectionsHtml = sections.length
      ? sections.map(([sectionName, secSteps]) => html`
          <div class="preview-section">
            <div class="preview-section-title">${sectionName}</div>
            ${secSteps.map((s) => html`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${s.index + 1}. ${s.title}${s.completed ? html`<span class="done-tag">Done</span>` : nothing}</span>
                  <span class="preview-meta">${s.action ? `action · ${stepActionSummary(s.action)}` : s.kind} · lines ${s.start_line}–${s.end_line}</span>
                </div>
              </div>
            `)}
          </div>
        `)
      : html`<div class="empty">No tasks detected; this handoff runs as one step.</div>`;
    return html`
      <div class="subpanel preview">
        <div class="subpanel-head">
          <div>
            <strong>Tasks &amp; models</strong>
            <span class="subpanel-meta">${steps.length} task${steps.length === 1 ? '' : 's'}</span>
          </div>
          <button class="btn-small" type="button" @click=${this.editFile} ?disabled=${this.isRunning}>
            ${icon('edit')}Edit handoff &amp; steps…
          </button>
        </div>
        ${canEditModels
          ? this.renderModelConfig(steps)
          : html`
              ${this.renderModelConfig(steps)}
              ${sectionsHtml}
            `}
      </div>
    `;
  }

  render() {
    if (!this.file) return html``;
    const steps = this.file.steps || [];
    const classes = [
      'task',
      !this.file.enabled ? 'paused' : '',
      this.isRunning ? 'running' : '',
      this.dragging ? 'dragging' : '',
      this.dragOver ? 'dragover' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <div
        class=${classes}
        draggable=${!this.isRunning && !this.showPreview}
        tabindex="0"
        @keydown=${this.onKeyDown}
        @dragstart=${this.onDragStart}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
        @dragend=${this.onDragEnd}
        role="listitem"
        aria-grabbed=${this.isRunning ? 'true' : 'false'}
      >
        <div class="task-head">
          <span class="handle" title="Drag to reorder" ?aria-disabled=${this.isRunning} aria-label="Drag handle">⋮⋮</span>
          <span class="index" title=${`Position ${this.index + 1} of ${this.total}`}>${String(this.index + 1).padStart(2, '0')}</span>
          <div class="task-main">
            <div class="title-row">
              <span class="task-title" title=${this.file.filename}>${this.file.title}</span>
              ${this.file.enabled
                ? html`<span class="badge is-on">Enabled</span>`
                : html`<span class="badge">Paused</span>`}
              ${this.file.githubReadonly ? html`<span class="badge">GitHub RO</span>` : nothing}
              ${this.file.stepsMode ? html`<span class="badge is-steps">Steps</span>` : nothing}
              ${this.file.changedSinceRun ? html`<span class="badge is-warn">Changed</span>` : nothing}
              ${this.isRunning ? html`<span class="badge is-live">Working</span>` : nothing}
              ${this.file.lastRun
                ? html`<span class="badge is-${this.file.lastRun.status}">${statusLabel(this.file.lastRun.status)} ${this.relTime(this.file.lastRun.finished_at)}</span>`
                : nothing}
            </div>
            <div class="task-sub">
              <span class="filename" title=${this.file.filename}>${this.file.filename}</span>
              ${this.file.stepsMode
                ? html`
                    <select
                      class="parser-select"
                      aria-label=${`Step parser for ${this.file.filename}`}
                      ?disabled=${this.isRunning}
                      .value=${this.file.stepParser || 'auto'}
                      @change=${(e: Event) =>
                        this.dispatchEvent(new CustomEvent('queue-row-parser-change', {
                          detail: { filename: this.file.filename, parser: (e.target as HTMLSelectElement).value },
                          bubbles: true,
                          composed: true,
                        }))}
                    >
                      <option value="auto">auto parser</option>
                      <option value="checkbox">checkbox</option>
                      <option value="numbered">numbered</option>
                      <option value="headings">headings</option>
                    </select>
                  `
                : nothing}
            </div>
          </div>
          <div class="task-actions">
            <label class="switch" title=${this.file.enabled ? 'Pause handoff' : 'Enable handoff'}>
              <input type="checkbox" ?checked=${this.file.enabled} ?disabled=${this.isRunning} @change=${this.toggleEnabled} aria-label=${`Enable ${this.file.filename}`}>
              <span class="slider"></span>
            </label>
            <button
              class="icon-btn run-btn"
              type="button"
              @click=${this.runFile}
              ?disabled=${this.isRunning || !this.file.enabled}
              title=${this.isRunning ? 'Running' : !this.file.enabled ? 'Enable handoff to run' : 'Run handoff'}
              aria-label=${`Run ${this.file.filename}`}
            >${icon('play')}</button>
            <button
              class="icon-btn"
              type="button"
              @click=${this.togglePreview}
              title="Tasks & models"
              aria-label="Tasks & models"
              aria-expanded=${this.showPreview ? 'true' : 'false'}
            >${icon('eye')}</button>
            <span class="row-menu-wrap">
              <button
                class="icon-btn row-menu-trigger"
                type="button"
                @click=${this.openMenu}
                title="More actions"
                aria-label="More actions"
                aria-haspopup="menu"
                aria-expanded=${this.menuOpen ? 'true' : 'false'}
              >${icon('more')}</button>
              ${this.menuOpen
                ? html`
                    <div class="row-menu" role="menu" popover="manual">
                      <button role="menuitem" type="button" @click=${() => this.menuAction('preview')}>Preview content</button>
                      <button role="menuitem" type="button" @click=${() => this.menuAction('edit')} ?disabled=${this.isRunning}>Edit handoff, steps &amp; models…</button>
                      <button role="menuitem" type="button" @click=${() => this.menuAction('mode')} ?disabled=${this.isRunning}>
                        ${this.file.mode === 'steps' ? 'Run as single handoff' : 'Run as steps'}
                      </button>
                      <button role="menuitem" type="button" @click=${() => this.menuAction('github-readonly')} ?disabled=${this.isRunning}>
                        GitHub read-only: ${this.file.githubReadonly ? 'on' : 'off'}
                      </button>
                      <button role="menuitem" type="button" @click=${() => this.menuAction('up')} ?disabled=${this.isRunning || this.index === 0}>Move up</button>
                      <button role="menuitem" type="button" @click=${() => this.menuAction('down')} ?disabled=${this.isRunning || this.index === this.total - 1}>Move down</button>
                      <button class="is-danger" role="menuitem" type="button" @click=${() => this.menuAction('delete')} ?disabled=${this.isRunning}>Delete</button>
                    </div>
                  `
                : nothing}
            </span>
          </div>
        </div>
        ${this.showPreview ? this.renderPreview(steps) : nothing}
      </div>
    `;
  }
}
