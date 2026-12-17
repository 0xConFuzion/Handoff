import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { QueueFile, Step } from '../types/api';

@customElement('queue-row')
export class QueueRow extends LitElement {
  static styles = css`
    :host { display:block; }
    .task { margin:10px 0; opacity:1; transition:opacity .2s, box-shadow .15s; border:1px solid var(--border); border-radius:8px; padding:8px 10px; background:var(--bg); }
    .task.paused { opacity:.6; }
    .task.running { opacity:.85; }
    .task.dragging { opacity:.35; }
    .task.dragover { box-shadow:0 0 0 2px var(--accent, #3b82f6) inset; }
    .task:focus-within { outline:2px solid var(--focus, #3b82f6); outline-offset:2px; }
    .task-head { display:flex; align-items:center; gap:6px; font-weight:600; flex-wrap:wrap; }
    .task-title { flex:1 1 220px; min-width:160px; }
    .badge { padding:2px 6px; border-radius:4px; background:var(--muted); font-size:11px; white-space:nowrap; }
    .handle { cursor:grab; user-select:none; padding:0 6px; }
    .handle[aria-disabled="true"] { cursor:not-allowed; opacity:.5; }
    .steps { margin-left:20px; border-left:1px solid var(--border); padding-left:12px; }
    .step { display:flex; gap:8px; padding:4px 0; }
    .step-connector { width:12px; text-align:center; color:var(--muted); }
    .step-body { flex:1; }
    .step-title { font-weight:500; }
    .step-meta { font-size:11px; color:var(--muted); }
    .empty { color:var(--muted); }
    .preview { margin:8px 0 0 20px; font-size:13px; }
    .preview-section { margin:6px 0; }
    .preview-section-title { font-weight:600; font-size:12px; text-transform:uppercase; letter-spacing:.03em; color:var(--muted); margin:6px 0 4px; }
    .preview-item { padding:3px 0; display:flex; gap:10px; align-items:baseline; }
    .preview-item.indent { margin-left:16px; color:var(--muted); }
    .preview-title { font-weight:500; }
    .preview-meta { color:var(--muted); font-size:11px; }
    .error { color:var(--error, #c00); font-size:12px; margin-bottom:4px; }
    .parser-select { font-size:12px; padding:2px 6px; border-radius:4px; border:1px solid var(--border); background:var(--bg); }
    button { padding:2px 6px; border-radius:4px; border:1px solid var(--border); background:var(--bg); cursor:pointer; }
    button:disabled { opacity:.5; cursor:not-allowed; }
    .switch { position:relative; display:inline-block; width:36px; height:20px; }
    .switch input { opacity:0; width:0; height:0; }
    .slider { position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0; background:#ccc; transition:.2s; border-radius:20px; }
    .slider:before { position:absolute; content:""; height:16px; width:16px; left:2px; bottom:2px; background:white; transition:.2s; border-radius:50%; }
    input:checked + .slider { background:var(--accent, #3b82f6); }
    input:checked + .slider:before { transform:translateX(16px); }
    .switch input:disabled + .slider { opacity:.5; cursor:not-allowed; }
  `;

  @property({ type: Object }) file!: QueueFile & { steps?: Step[] };
  @property({ type: Number }) index = 0;
  @property({ type: Number }) total = 0;
  @property({ type: Boolean }) isRunning = false;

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

  updated(changedProperties: Map<string, unknown>) {
    if (changedProperties.has('file')) {
      this.stepsLocal = (this.file.steps || []).map(s => ({ ...s }));
    }
  }

  private move(dir: 'up'|'down') {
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
    this.dispatchEvent(new CustomEvent('queue-row-menu', { detail: { filename: this.file.filename }, bubbles: true, composed: true }));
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
      const step = this.stepsLocal.find(s => s.key === key);
      const title = step?.title || 'this step';
      if (confirm(`Remove "${title}"? This cannot be undone.`)) {
        this.removeStep(key);
      }
    }
    this.requestUpdate();
  }

  private removeStep(key: string) {
    const arr = this.stepsLocal.filter(s => s.key !== key);
    this.stepsLocal = arr;
    this.dispatchEvent(new CustomEvent('queue-row-steps-update', { detail: { filename: this.file.filename, steps: this.stepsLocal }, bubbles: true, composed: true }));
    window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Step removed' }, bubbles: true, composed: true }));
  }

  private toast(msg: string) {
    window.dispatchEvent(new CustomEvent('toast', { detail: { message: msg }, bubbles: true, composed: true }));
  }

  private insertAction(actionId: string, targetKey?: string, insertBefore = true) {
    const newStep: Step = {
      index: 0,
      title: actionId === 'backup' ? 'Backup checkpoint' : actionId === 'agent-change' ? 'Change Agent' : 'Custom Action',
      key: `action-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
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
      const idx = arr.findIndex(s => s.key === targetKey);
      const insertIdx = insertBefore ? idx : idx + 1;
      if (idx !== -1) arr.splice(insertIdx >= 0 ? insertIdx : 0, 0, newStep);
      else arr.push(newStep);
    }
    this.stepsLocal = arr;
    this.dispatchEvent(new CustomEvent('queue-row-steps-update', { detail: { filename: this.file.filename, steps: this.stepsLocal }, bubbles: true, composed: true }));
  }

  private reorderSteps(fromKey: string, targetKey: string) {
    const arr = [...this.stepsLocal];
    const fromIdx = arr.findIndex(s => s.key === fromKey);
    const toIdx = arr.findIndex(s => s.key === targetKey);
    if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return;
    const [moved] = arr.splice(fromIdx, 1);
    const insertIdx = fromIdx < toIdx ? toIdx - 1 : toIdx;
    arr.splice(insertIdx, 0, moved);
    this.stepsLocal = arr;
    this.dispatchEvent(new CustomEvent('queue-row-steps-update', { detail: { filename: this.file.filename, steps: this.stepsLocal }, bubbles: true, composed: true }));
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

    return html`
      <div class=${['task', !this.file.enabled ? 'paused' : '', this.isRunning ? 'running' : '', this.dragging ? 'dragging' : '', this.dragOver ? 'dragover' : ''].filter(Boolean).join(' ')} draggable=${!this.isRunning && !this.showPreview} tabindex="0" @keydown=${this.onKeyDown} @dragstart=${this.onDragStart} @dragover=${this.onDragOver} @dragleave=${this.onDragLeave} @drop=${this.onDrop} @dragend=${this.onDragEnd} role="listitem" aria-grabbed=${this.isRunning ? 'true' : 'false'}>
        <div class="task-head">
          <span class="handle" title="Drag to reorder" ?aria-disabled=${this.isRunning} aria-label="Drag handle">☰</span>
          <span>├─</span>
          <button @click=${() => this.move('up')} ?disabled=${this.index===0 || this.isRunning}>↑</button>
          <button @click=${() => this.move('down')} ?disabled=${this.index===this.total-1 || this.isRunning}>↓</button>
          <label class="switch" title=${this.file.enabled ? 'Pause' : 'Enable'}>
            <input type="checkbox" ?checked=${this.file.enabled} ?disabled=${this.isRunning} @change=${this.toggleEnabled}>
            <span class="slider"></span>
          </label>
          <button @click=${this.runFile} ?disabled=${this.isRunning || !this.file.enabled} title=${this.isRunning ? 'Running' : !this.file.enabled ? 'Enable handoff to run' : ''}>▶</button>
          <button @click=${this.deleteFile} ?disabled=${this.isRunning}>🗑️</button>
          <button @click=${this.toggleSteps} title="Toggle steps">${this.showSteps ? '✨' : '⋯'}</button>
          <button @click=${this.togglePreview} title="Preview tasks">${this.showPreview ? '▼' : '▶'}</button>
          <button @click=${this.openMenu} title="Menu">⋮</button>
          <span class="task-title">${this.file.title}</span>
          <span class="badge">${this.file.enabled ? 'enabled' : 'Paused'}</span>
          ${this.file.githubReadonly ? html`<span class="badge">GitHub RO</span>` : ''}
          ${this.file.stepsMode ? html`<span class="badge">Steps</span>` : ''}
          ${this.file.changedSinceRun ? html`<span class="badge">Changed</span>` : ''}
          ${this.file.lastRun ? html`<span class="badge">${this.file.lastRun.status} ${this.relTime(this.file.lastRun.finished_at)}</span>` : ''}
          <span class="badge">#${this.index + 1}/${this.total}</span>
          <span class="badge">${this.isRunning ? 'running' : 'idle'}</span>
          ${this.file.stepsMode ? html`
            <select class="parser-select" ?disabled=${this.isRunning} @change=${(e: Event) => this.dispatchEvent(new CustomEvent('queue-row-parser-change', { detail: { filename: this.file.filename, parser: (e.target as HTMLSelectElement).value }, bubbles: true, composed: true }))} .value=${this.file.stepParser || 'auto'}>
              <option value="auto">auto</option>
              <option value="checkbox">checkbox</option>
              <option value="numbered">numbered</option>
              <option value="headings">headings</option>
            </select>
          ` : ''}
        </div>
        ${this.showPreview ? html`
          <div class="preview">
            <div class="preview-header" style="display:flex;gap:8px;align-items:center;margin-bottom:6px">
              ${this.file.runnerId ? html`<div class="preview-meta">Runner: ${this.file.runnerId}</div>` : ''}
              <button @click=${this.toggleEditSteps} style="margin-left:auto;font-size:11px;padding:2px 6px">${this.editStepsMode ? 'Done' : 'Edit steps'}</button>
            </div>
            ${(this.file as any).stepsError ? html`<div class="error">Error: ${(this.file as any).stepsError}</div>` : ''}
            ${this.editStepsMode ? html`
              <div class="steps-editor" style="display:grid;grid-template-columns:180px 1fr;gap:12px">
                <div class="actions-palette" style="border:1px solid var(--border);border-radius:6px;padding:6px;background:var(--bg)">
                  <div style="font-weight:600;font-size:12px;margin-bottom:6px">Insert actions</div>
                  ${['backup','agent-change','custom'].map(id => html`
                    <button @click=${() => this.insertAction(id)} style="width:100%;text-align:left;padding:6px 8px;border:1px solid var(--border);border-radius:4px;margin-bottom:6px;background:var(--bg);cursor:pointer">${id === 'backup' ? 'Backup checkpoint' : id === 'agent-change' ? 'Change Agent' : 'Custom Action'}</button>
                  `)}
                </div>
                <div class="steps-list" @dragover=${this.onStepDragOver} @drop=${(e: DragEvent) => this.onStepDrop(e)} style="border:1px dashed var(--border);border-radius:6px;padding:6px;min-height:80px">
                  ${this.stepsLocal.length ? this.stepsLocal.map(s => html`
                    <div draggable="true" @dragstart=${(e: DragEvent) => this.onStepDragStart(e, s.key)} @dragover=${this.onStepDragOver} @drop=${(e: DragEvent) => this.onStepDrop(e, s.key, true)} style="padding:6px 8px;border:1px solid var(--border);border-radius:4px;margin-bottom:6px;background:var(--bg);cursor:grab">
                      <div style="font-weight:500">${s.title}</div>
                      <div style="font-size:11px;color:var(--muted)">${s.kind} · lines ${s.start_line}-${s.end_line}${s.modelOverride ? ' · model: '+s.modelOverride : ''}</div>
                    </div>
                  `) : html`<div class="empty">No steps detected</div>`}
                  <div style="margin-top:12px;padding:6px 8px;border:1px dashed #c00;border-radius:4px;background:#fee;color:#900;font-weight:600;text-align:center" @dragover=${this.onStepDragOver} @drop=${this.onDangerDrop}>Danger Zone</div>
                </div>
              </div>
            ` : html`
              ${steps.length ? sections.map(([sectionName, secSteps]) => html`
                <div class="preview-section">
                  <div class="preview-section-title">${sectionName}</div>
                  ${secSteps.map(s => html`
                    <div class="preview-item ${s.kind === 'substep' ? 'indent' : ''}">
                      <span class="preview-title">${s.title}</span>
                      <span class="preview-meta">lines ${s.start_line}-${s.end_line} · ${s.kind}${s.modelOverride ? ` · model: ${s.modelOverride}` : ''}</span>
                    </div>
                  `)}
                </div>
              `) : html`<div class="empty">No steps detected</div>`}
            `}
          </div>
        ` : ''}
        ${this.showSteps && steps.length ? html`
          <div class="steps">
            ${sections.map(([sectionName, secSteps], si) => {
              const isLastSection = si === sections.length - 1;
              return html`
                <div class="section">
                  <div class="step">
                    <span class="step-connector">${isLastSection ? '└─' : '├─'}</span>
                    <div class="step-body">
                      <div class="step-title">${sectionName}</div>
                    </div>
                  </div>
                  <div class="substeps">
                    ${secSteps.map((s, i) => {
                      const isLastStep = i === secSteps.length - 1;
                      const excerptLines = (s.excerpt || '').split('\n').filter(l => l.trim());
                      return html`
                        <div class="step">
                          <span class="step-connector">${isLastSection && isLastStep ? '   ' : '│  '}${isLastStep ? '└─' : '├─'}</span>
                          <div class="step-body">
                            <div class="step-title">${s.title} ${s.completed ? '✓' : ''}</div>
                            <div class="step-meta">${s.kind} · lines ${s.start_line}-${s.end_line}</div>
                            ${excerptLines.length ? html`
                              <div class="substeps">
                                ${excerptLines.map((line, li) => {
                                  const isLastLine = li === excerptLines.length - 1;
                                  return html`
                                    <div class="step">
                                      <span class="step-connector">${isLastSection && isLastStep && isLastLine ? '   ' : '│   '}${isLastLine ? '└─' : '├─'}</span>
                                      <div class="step-body">
                                        <div class="step-meta">${line}</div>
                                      </div>
                                    </div>
                                  `;
                                })}
                              </div>
                            ` : ''}
                          </div>
                        </div>
                      `;
                    })}
                  </div>
                </div>
              `;
            })}
          </div>
        ` : ''}
      </div>
    `;
  }
}
