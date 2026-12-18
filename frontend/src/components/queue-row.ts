import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import type { QueueFile, Step } from '../types/api';

const ICONS: Record<string, string> = {
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  steps: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  more: '<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="2.6"/>',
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

@customElement('queue-row')
export class QueueRow extends LitElement {
  static styles = css`
    :host { display:block; }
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
    .parser-select { font-size:11.5px; padding:3px 6px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); }
    .switch { position:relative; display:inline-block; width:36px; height:20px; flex:none; }
    .switch input { opacity:0; width:0; height:0; }
    .slider { position:absolute; cursor:pointer; inset:0; background:rgba(120,120,128,.32); transition:.2s; border-radius:20px; }
    .slider:before { position:absolute; content:""; height:16px; width:16px; left:2px; bottom:2px; background:white; transition:.2s; border-radius:50%; box-shadow:0 1px 2px rgba(0,0,0,.2); }
    input:checked + .slider { background:var(--switch-on, var(--accent)); }
    input:checked + .slider:before { transform:translateX(16px); }
    .switch input:disabled + .slider { opacity:.5; cursor:not-allowed; }
    .row-menu-wrap { position:relative; display:inline-block; }
    .row-menu { position:absolute; right:0; top:calc(100% + 5px); z-index:30; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:10px; padding:5px 0; min-width:200px; box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18)); display:grid; }
    .row-menu button { display:block; width:100%; text-align:left; padding:8px 12px; border:none; border-radius:0; background:transparent; color:var(--text); white-space:nowrap; font-size:12.5px; cursor:pointer; }
    .row-menu button:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.1)); }
    .row-menu button:disabled { opacity:.42; cursor:not-allowed; }
    .row-menu button.is-danger { color:var(--red, #d70015); }
    .subpanel { margin-top:12px; padding-top:12px; border-top:1px solid var(--border); display:grid; gap:10px; }
    .subpanel-head { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .subpanel-head strong { font-size:12.5px; }
    .subpanel-meta { color:var(--text-secondary); font-size:11.5px; margin-left:6px; }
    .btn-small { padding:4px 8px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); cursor:pointer; font-size:11.5px; }
    .btn-small:hover:not(:disabled) { background:var(--surface-2); }
    .preview-section { display:grid; gap:4px; }
    .preview-section-title { font-size:10.5px; font-weight:650; text-transform:uppercase; letter-spacing:.05em; color:var(--text-tertiary); margin-top:2px; }
    .preview-item { display:flex; align-items:baseline; justify-content:space-between; gap:10px; padding:5px 0; border-bottom:1px solid var(--border); font-size:12px; }
    .preview-item:last-child { border-bottom:none; }
    .preview-title { font-weight:550; }
    .preview-meta { color:var(--text-secondary); font-size:11px; white-space:nowrap; }
    .empty { color:var(--text-secondary); font-size:12px; padding:4px 0; }
    .error { color:var(--red, #d70015); font-size:12px; }
    .steps-editor { display:grid; grid-template-columns:170px minmax(0, 1fr); gap:12px; }
    .actions-palette { border:1px solid var(--border); border-radius:9px; padding:8px; background:var(--surface, var(--bg)); display:grid; gap:6px; align-content:start; }
    .actions-palette-title { font-weight:650; font-size:11.5px; color:var(--text-secondary); margin-bottom:2px; }
    .actions-palette .btn-small { width:100%; text-align:left; }
    .edit-steps-list { border:1px dashed var(--border-strong, var(--border)); border-radius:9px; padding:8px; min-height:80px; display:grid; gap:6px; align-content:start; }
    .step-edit-row { padding:7px 9px; border:1px solid var(--border); border-radius:7px; margin:0; background:var(--bg); cursor:grab; }
    .step-edit-title { font-weight:600; font-size:12px; }
    .step-edit-meta { font-size:11px; color:var(--text-secondary); margin-top:2px; }
    .danger-zone { margin-top:4px; padding:7px 9px; border:1px dashed rgba(215,0,21,.4); border-radius:7px; background:var(--red-soft, rgba(255,59,48,.08)); color:var(--red, #d70015); font-weight:600; font-size:11.5px; text-align:center; }
    .steps-panel { gap:12px; }
    .steps-section { display:grid; gap:6px; }
    .steps-section-title { font-size:10.5px; font-weight:650; text-transform:uppercase; letter-spacing:.05em; color:var(--text-tertiary); }
    .steps-list { display:grid; gap:6px; }
    .step-row { display:flex; align-items:flex-start; gap:9px; padding:7px 9px; border-radius:8px; background:var(--surface, var(--bg)); border:1px solid var(--border); }
    .step-dot { width:7px; height:7px; border-radius:50%; background:var(--accent); margin-top:5px; flex:none; opacity:.8; }
    .step-body { flex:1; min-width:0; }
    .step-title { font-weight:600; font-size:12px; }
    .step-meta { font-size:11px; color:var(--text-secondary); margin-top:2px; }
    .step-excerpt { margin-top:6px; padding-left:9px; border-left:2px solid var(--border); color:var(--text-secondary); font-size:11px; display:grid; gap:2px; overflow-wrap:anywhere; }
    @media (max-width: 760px) {
      .task-head { flex-wrap:wrap; align-items:flex-start; }
      .task-main { flex-basis:calc(100% - 80px); }
      .task-actions { width:100%; justify-content:flex-end; padding-top:2px; }
      .steps-editor { grid-template-columns:1fr; }
    }
  `;

  @property({ type: Object }) file!: QueueFile & { steps?: Step[] };
  @property({ type: Number }) index = 0;
  @property({ type: Number }) total = 0;
  @property({ type: Boolean }) isRunning = false;

  @state() private menuOpen = false;
  private showSteps = false;
  private showPreview = false;
  private dragging = false;
  private dragOver = false;
  private editStepsMode = false;
  private stepsLocal: Step[] = [];

  private relTime(ts?: string) {
    if (!ts) return '';
    const d = new Date(ts);
    const diff = Date.now() - d.getTime();
    const s = Math.floor(diff/1000);
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s/60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m/60);
    if (h < 24) return `${h}h ago`;
    const day = Math.floor(h/24);
    return `${day}d ago`;
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this.onDocumentClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('click', this.onDocumentClick);
  }

  private onDocumentClick = (e: Event) => {
    if (!this.menuOpen) return;
    if (e.composedPath().includes(this)) return;
    this.menuOpen = false;
    this.requestUpdate();
  };

  updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has('file')) {
      this.stepsLocal = (this.file.steps || []).map((s) => ({ ...s }));
    }
  }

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

  private openMenu() {
    this.menuOpen = !this.menuOpen;
    this.requestUpdate();
    this.dispatchEvent(new CustomEvent('queue-row-menu', { detail: { filename: this.file.filename, open: this.menuOpen }, bubbles: true, composed: true }));
  }

  private menuAction(action: 'preview' | 'edit' | 'github-readonly' | 'up' | 'down' | 'delete') {
    this.menuOpen = false;
    this.requestUpdate();
    const detail = { filename: this.file.filename };
    if (action === 'preview') {
      this.dispatchEvent(new CustomEvent('queue-row-preview', { detail, bubbles: true, composed: true }));
    } else if (action === 'edit') {
      this.dispatchEvent(new CustomEvent('queue-row-edit', { detail, bubbles: true, composed: true }));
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

  private toggleSteps() {
    this.showSteps = !this.showSteps;
    this.requestUpdate();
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

  private toggleEditSteps() {
    this.editStepsMode = !this.editStepsMode;
    this.requestUpdate();
  }

  private onStepDragStart(e: DragEvent, key: string) {
    e.stopPropagation();
    e.dataTransfer!.effectAllowed = 'move';
    e.dataTransfer!.setData('text/plain', `step:${key}`);
  }

  private onStepDragOver(e: DragEvent) {
    e.stopPropagation();
    e.preventDefault();
    e.dataTransfer!.dropEffect = 'move';
  }

  private onStepDrop(e: DragEvent, targetKey?: string, insertBefore = true) {
    e.preventDefault();
    e.stopPropagation();
    const data = e.dataTransfer?.getData('text/plain') || '';
    if (data.startsWith('action:')) {
      const actionId = data.split(':')[1];
      this.insertAction(actionId, targetKey, insertBefore);
    } else if (data.startsWith('step:')) {
      const fromKey = data.split(':')[1];
      if (targetKey && fromKey !== targetKey) {
        this.reorderSteps(fromKey, targetKey);
      }
    }
    this.requestUpdate();
  }

  private onDangerDrop(e: DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    const data = e.dataTransfer?.getData('text/plain') || '';
    if (data.startsWith('step:')) {
      const key = data.split(':')[1];
      const step = this.stepsLocal.find((s) => s.key === key);
      const title = step?.title || 'this step';
      if (confirm(`Remove "${title}"? This cannot be undone.`)) {
        this.removeStep(key);
      }
    }
    this.requestUpdate();
  }

  private removeStep(key: string) {
    const arr = this.stepsLocal.filter((s) => s.key !== key);
    this.stepsLocal = arr;
    this.dispatchEvent(new CustomEvent('queue-row-steps-update', { detail: { filename: this.file.filename, steps: this.stepsLocal }, bubbles: true, composed: true }));
    window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Step removed' }, bubbles: true, composed: true }));
  }

  private insertAction(actionId: string, targetKey?: string, insertBefore = true) {
    const newStep: Step = {
      index: 0,
      title: actionId === 'backup' ? 'Backup checkpoint' : actionId === 'agent-change' ? 'Change Agent' : 'Custom Action',
      key: `action-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      kind: 'action',
      completed: false,
      start_line: 0,
      end_line: 0,
      section: 'Actions',
      excerpt: '',
      modelOverride: actionId === 'agent-change' ? 'agent' : undefined,
    };
    const arr = [...this.stepsLocal];
    if (!targetKey) {
      arr.push(newStep);
    } else {
      const idx = arr.findIndex((s) => s.key === targetKey);
      const insertIdx = insertBefore ? idx : idx + 1;
      if (idx !== -1) arr.splice(insertIdx >= 0 ? insertIdx : 0, 0, newStep);
      else arr.push(newStep);
    }
    this.stepsLocal = arr;
    this.dispatchEvent(new CustomEvent('queue-row-steps-update', { detail: { filename: this.file.filename, steps: this.stepsLocal }, bubbles: true, composed: true }));
  }

  private reorderSteps(fromKey: string, targetKey: string) {
    const arr = [...this.stepsLocal];
    const fromIdx = arr.findIndex((s) => s.key === fromKey);
    const toIdx = arr.findIndex((s) => s.key === targetKey);
    if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;
    const [moved] = arr.splice(fromIdx, 1);
    const insertIdx = fromIdx < toIdx ? toIdx - 1 : toIdx;
    arr.splice(insertIdx, 0, moved);
    this.stepsLocal = arr;
    this.dispatchEvent(new CustomEvent('queue-row-steps-update', { detail: { filename: this.file.filename, steps: this.stepsLocal }, bubbles: true, composed: true }));
  }

  private renderPreview(sections: [string, Step[]][], steps: Step[]) {
    return html`
      <div class="subpanel preview">
        <div class="subpanel-head">
          <div>
            <strong>Task preview</strong>
            ${this.file.runnerId ? html`<span class="subpanel-meta">Runner: ${this.file.runnerId}</span>` : nothing}
          </div>
          <button class="btn-small" type="button" @click=${this.toggleEditSteps}>${this.editStepsMode ? 'Done' : 'Edit steps'}</button>
        </div>
        ${(this.file as any).stepsError ? html`<div class="error">Error: ${(this.file as any).stepsError}</div>` : nothing}
        ${this.editStepsMode
          ? html`
              <div class="steps-editor">
                <div class="actions-palette">
                  <div class="actions-palette-title">Insert actions</div>
                  ${['backup', 'agent-change', 'custom'].map((id) => html`
                    <button
                      class="btn-small"
                      type="button"
                      draggable="true"
                      @dragstart=${(e: DragEvent) => {
                        e.stopPropagation();
                        e.dataTransfer!.effectAllowed = 'move';
                        e.dataTransfer!.setData('text/plain', `action:${id}`);
                      }}
                      @click=${() => this.insertAction(id)}
                    >${id === 'backup' ? 'Backup checkpoint' : id === 'agent-change' ? 'Change agent' : 'Custom action'}</button>
                  `)}
                </div>
                <div class="edit-steps-list" @dragover=${this.onStepDragOver} @drop=${(e: DragEvent) => this.onStepDrop(e)}>
                  ${this.stepsLocal.length
                    ? this.stepsLocal.map((s) => html`
                        <div
                          class="step-edit-row"
                          draggable="true"
                          @dragstart=${(e: DragEvent) => this.onStepDragStart(e, s.key)}
                          @dragover=${this.onStepDragOver}
                          @drop=${(e: DragEvent) => this.onStepDrop(e, s.key, true)}
                        >
                          <div class="step-edit-title">${s.title}</div>
                          <div class="step-edit-meta">${s.kind} · lines ${s.start_line}–${s.end_line}${s.modelOverride ? ` · model: ${s.modelOverride}` : ''}</div>
                        </div>
                      `)
                    : html`<div class="empty">No steps detected</div>`}
                  <div class="danger-zone" @dragover=${this.onStepDragOver} @drop=${this.onDangerDrop}>Drop a step here to remove it</div>
                </div>
              </div>
            `
          : steps.length
            ? sections.map(([sectionName, secSteps]) => html`
                <div class="preview-section">
                  <div class="preview-section-title">${sectionName}</div>
                  ${secSteps.map((s) => html`
                    <div class="preview-item">
                      <span class="preview-title">${s.title}</span>
                      <span class="preview-meta">lines ${s.start_line}–${s.end_line} · ${s.kind}${s.modelOverride ? ` · model: ${s.modelOverride}` : ''}</span>
                    </div>
                  `)}
                </div>
              `)
            : html`<div class="empty">No steps detected</div>`}
      </div>
    `;
  }

  private renderSteps(sections: [string, Step[]][]) {
    return html`
      <div class="subpanel steps">
        <div class="subpanel-head">
          <strong>Parsed steps</strong>
          <span class="subpanel-meta">${this.file.stepsMode ? `Parser: ${this.file.stepParser || 'auto'}` : 'Single handoff'}</span>
        </div>
        ${sections.map(([sectionName, secSteps]) => html`
          <div class="steps-section">
            <div class="steps-section-title">${sectionName}</div>
            <div class="steps-list">
              ${secSteps.map((s) => {
                const excerptLines = (s.excerpt || '').split('\n').filter((line) => line.trim());
                return html`
                  <div class="step-row">
                    <span class="step-dot"></span>
                    <div class="step-body">
                      <div class="step-title">${s.title}${s.completed ? ' ✓' : ''}</div>
                      <div class="step-meta">${s.kind} · lines ${s.start_line}–${s.end_line}</div>
                      ${excerptLines.length
                        ? html`<div class="step-excerpt">${excerptLines.map((line) => html`<div>${line}</div>`)}</div>`
                        : nothing}
                    </div>
                  </div>
                `;
              })}
            </div>
          </div>
        `)}
      </div>
    `;
  }

  render() {
    if (!this.file) return html``;
    const steps = this.file.steps || [];
    const sectionMap = new Map<string, Step[]>();
    for (const s of steps) {
      const key = s.section?.trim() || 'General';
      if (!sectionMap.has(key)) sectionMap.set(key, []);
      sectionMap.get(key)!.push(s);
    }
    const sections = Array.from(sectionMap.entries());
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
              @click=${this.toggleSteps}
              title="Toggle steps"
              aria-label="Toggle steps"
              aria-expanded=${this.showSteps ? 'true' : 'false'}
            >${icon('steps')}</button>
            <button
              class="icon-btn"
              type="button"
              @click=${this.togglePreview}
              title="Preview tasks"
              aria-label="Preview tasks"
              aria-expanded=${this.showPreview ? 'true' : 'false'}
            >${icon('eye')}</button>
            <span class="row-menu-wrap">
              <button
                class="icon-btn"
                type="button"
                @click=${this.openMenu}
                title="More actions"
                aria-label="More actions"
                aria-haspopup="menu"
                aria-expanded=${this.menuOpen ? 'true' : 'false'}
              >${icon('more')}</button>
              ${this.menuOpen
                ? html`
                    <div class="row-menu" role="menu">
                      <button role="menuitem" type="button" @click=${() => this.menuAction('preview')}>Preview</button>
                      <button role="menuitem" type="button" @click=${() => this.menuAction('edit')} ?disabled=${this.isRunning}>Edit</button>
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
        ${this.showPreview ? this.renderPreview(sections, steps) : nothing}
        ${this.showSteps ? this.renderSteps(sections) : nothing}
      </div>
    `;
  }
}
