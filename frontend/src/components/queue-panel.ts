import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { api } from '../services/api';
import { queueState } from '../state/queue-state';
import type { QueueFile, Step } from '../types/api';
import { demoQueue } from '../data/demo-queue';

@customElement('queue-panel')
export class QueuePanel extends LitElement {
  static styles = css`
    :host { display:block; padding:16px; }
    .toolbar { display:flex; gap:8px; margin-bottom:12px; flex-wrap:wrap; align-items:center; }
    .toolbar button { padding:6px 10px; border-radius:6px; border:1px solid var(--border); background:var(--bg); cursor:pointer; }
    .toolbar select { padding:4px 6px; border-radius:4px; border:1px solid var(--border); background:var(--bg); }
    .filter { width:20%; margin:8px 0 12px; padding:6px 8px; border-radius:6px; border:1px solid var(--border); background:var(--bg); }
    .tree { font-family: ui-monospace, monospace; font-size:13px; min-height:40px; }
    .tree.dragover { outline:2px dashed var(--accent); }
    .empty { color:var(--muted); padding:12px; }
    .warning { background:var(--warn-bg, #fff3cd); border:1px solid var(--warn-border, #ffeeba); color:var(--warn-fg, #856404); padding:8px 10px; border-radius:6px; margin-bottom:10px; font-size:13px; }
    .error { color:var(--error, #c00); background:#fee; border:1px solid #fcc; padding:8px 10px; border-radius:6px; margin-bottom:10px; font-size:13px; }
  `;
  @state() loading = true;
  @state() runActive = false;
  @state() filter = '';
  @state() dragOver = false;
  @state() runners = ['default', 'runner-1'];
  @state() runnerMenuOpen = false;
  private unsubscribe?: () => void;
  private pollId?: number;

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribe = queueState.subscribe(() => this.requestUpdate());
    this.pollRunState();
    this.pollId = window.setInterval(() => this.pollRunState(), 2000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribe?.();
    if (this.pollId) window.clearInterval(this.pollId);
  }

  private async pollRunState() {
    try {
      const runner = await api.getRunner();
      const active = runner.runs.some(r => r.status === 'running');
      if (active !== this.runActive) {
        this.runActive = active;
        this.requestUpdate();
      }
    } catch {}
  }

  async firstUpdated() {
    queueState.setLoading(true);
    queueState.setError(null);
    try {
      const { items } = await api.getQueue();
      const files = items;
      const withSteps = await Promise.all(files.map(async f => {
        try {
          const steps = await api.getFileSteps(f.filename);
          return { ...f, steps, stepsError: null };
        } catch (e) {
          return { ...f, steps: [], stepsError: 'Failed to load steps' };
        }
      }));
      queueState.setFiles(withSteps, 'default');
      const runner = await api.getRunner();
      this.runActive = runner.runs.some(r => r.status === 'running');
      this.requestUpdate();
    } catch (e) {
      // Fallback to demo data for preview
      const demoFiles = demoQueue.map(f => ({
        ...f,
        // Expand subSteps into 8 synthetic steps for preview demo
        steps: [
          ...(f.steps || []),
          ...(f.subSteps ? f.subSteps.map((s, i) => ({
            index: i + 1,
            title: s.title,
            key: `sub-${i}`,
            kind: s.kind,
            completed: false,
            start_line: s.start_line,
            end_line: s.end_line,
            section: 'Demo Sub-steps',
            excerpt: ''
          })) : [])
        ],
        stepsError: null
      }));
      queueState.setFiles(demoFiles, 'default');
      queueState.setFiles(demoFiles.map(f => ({ ...f, runnerId: 'runner-1' })), 'runner-1');
      this.toast('Using demo data');
    }
    finally {
      queueState.setLoading(false);
      this.loading = false;
    }
  }

  private async handleMove(e: CustomEvent) {
    const { dir, filename } = e.detail as { dir: 'up'|'down'; filename: string };
    const files = [...queueState.getFiles()];
    const idx = files.findIndex(f => f.filename === filename);
    if (idx === -1) return;
    const newIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (newIdx < 0 || newIdx >= files.length) return;
    [files[idx], files[newIdx]] = [files[newIdx], files[idx]];
    await this.applyReorder(files);
  }

  private async handleDropRow(e: CustomEvent) {
    const { from, to } = e.detail as { from: string; to: string };
    if (!from || !to || from === to) return;
    const files = [...queueState.getFiles()];
    const fromIdx = files.findIndex(f => f.filename === from);
    const toIdx = files.findIndex(f => f.filename === to);
    if (fromIdx === -1 || toIdx === -1) return;
    const [moved] = files.splice(fromIdx, 1);
    const insertIdx = fromIdx < toIdx ? toIdx - 1 : toIdx;
    files.splice(insertIdx, 0, moved);
    await this.applyReorder(files);
  }

  private async applyReorder(files: (QueueFile & { steps?: Step[] })[]) {
    const order = files.map(f => f.filename);
    try {
      await api.reorderQueue(order);
      queueState.setFiles(files, queueState.activeRunnerId);
      this.toast('Queue reordered');
    } catch {
      queueState.setError('Failed to reorder queue');
      this.toast('Reorder failed');
    }
  }

  private async handleToggle(e: CustomEvent) {
    const { filename, enabled } = e.detail as { filename: string; enabled: boolean };
    try {
      await api.setFileEnabled(filename, enabled);
      const files = queueState.getFiles().map(f => f.filename === filename ? { ...f, enabled } : f);
      queueState.setFiles(files, queueState.activeRunnerId);
      this.toast(enabled ? 'Handoff enabled' : 'Handoff paused');
    } catch {
      queueState.setError('Failed to toggle handoff');
      this.toast('Toggle failed');
    }
  }

  private async handleDelete(e: CustomEvent) {
    const { filename } = e.detail as { filename: string };
    try {
      await api.deleteFile(filename);
      const files = queueState.getFiles().filter(f => f.filename !== filename);
      queueState.setFiles(files, queueState.activeRunnerId);
      this.toast('Handoff deleted');
    } catch {
      queueState.setError('Failed to delete handoff');
      this.toast('Delete failed');
    }
  }

  private async handleParserChange(e: CustomEvent) {
    const { filename, parser } = e.detail as { filename: string; parser: string };
    try {
      // Persist parser choice – for demo just update local state
      const files = queueState.getFiles().map(f => f.filename === filename ? { ...f, stepParser: parser } : f);
      queueState.setFiles(files, queueState.activeRunnerId);
      this.toast('Parser updated');
    } catch {
      this.toast('Parser update failed');
    }
  }

  private async handleStepsUpdate(e: CustomEvent) {
    const { filename, steps } = e.detail as { filename: string; steps: Step[] };
    const files = queueState.getFiles().map(f => f.filename === filename ? { ...f, steps } : f);
    queueState.setFiles(files, queueState.activeRunnerId);
    this.toast('Steps updated');
  }

  private toast(msg: string) {
    window.dispatchEvent(new CustomEvent('toast', { detail: { message: msg }, bubbles: true, composed: true }));
  }

  private async handleRun(e: CustomEvent) {
    const { filename } = e.detail as { filename: string };
    try {
      const files = queueState.getFiles();
      const file = files.find(f => f.filename === filename);
      await api.runFile(filename, { stepParser: file?.stepParser });
    } catch {}
  }

  private async handleRunnerChange(e: Event) {
    const sel = e.target as HTMLSelectElement;
    queueState.setActiveRunner(sel.value);
    // In real impl, re-fetch queue for this runner
    // For stub, just update UI
  }

  private addRunner() {
    const name = window.prompt('Runner name');
    if (!name) return;
    if (this.runners.includes(name)) { this.toast('Runner already exists'); return; }
    this.runners = [...this.runners, name];
    queueState.setActiveRunner(name);
    queueState.setFiles([], name);
    this.requestUpdate();
    this.toast('Runner added');
  }

  private renameRunner() {
    const current = queueState.activeRunnerId;
    if (current === 'default') return;
    const name = window.prompt('New runner name', current);
    if (!name || name === current) return;
    if (this.runners.includes(name)) { this.toast('Runner already exists'); return; }
    const idx = this.runners.indexOf(current);
    const newRunners = [...this.runners];
    newRunners[idx] = name;
    this.runners = newRunners;
    // move files
    const files = queueState.filesByRunner.get(current) ?? [];
    queueState.filesByRunner.set(name, files);
    queueState.filesByRunner.delete(current);
    queueState.setActiveRunner(name);
    this.requestUpdate();
    this.toast('Runner renamed');
  }

  private removeRunner() {
    const current = queueState.activeRunnerId;
    if (current === 'default') return;
    if (!confirm(`Remove runner "${current}"?`)) return;
    const newRunners = this.runners.filter(r => r !== current);
    this.runners = newRunners;
    queueState.filesByRunner.delete(current);
    queueState.setActiveRunner(newRunners[0] || 'default');
    this.requestUpdate();
    this.toast('Runner removed');
  }

  private handleMenu(e: CustomEvent) {
    // stub for row menu
  }

  private onChooseFiles() {
    // stub: open file picker
  }

  private onNewHandoff() {
    // stub: open new handoff dialog
  }

  private onImportTasks() {
    // stub: open import dialog
  }

  private handleDrop(e: DragEvent) {
    // stub: handle dropped files
  }

  render() {
    const files = queueState.getFiles().filter(f => !this.filter || f.filename.toLowerCase().includes(this.filter.toLowerCase()) || f.title.toLowerCase().includes(this.filter.toLowerCase()));
    const hasEnabled = files.some(f => f.enabled);
    return html`
      <h2>Queue</h2>
      <div class="toolbar">
        <div style="display:flex;align-items:center;gap:6px">
          <label>Runner:
            <select @change=${this.handleRunnerChange} .value=${queueState.activeRunnerId}>
              ${this.runners.map(r => html`<option value=${r}>${r}</option>`)}
            </select>
          </label>
          <button @click=${() => this.runnerMenuOpen = !this.runnerMenuOpen} title="Runner settings" style="padding:4px 8px">⚙️</button>
          ${this.runnerMenuOpen ? html`
            <div style="position:absolute;background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:4px 0;box-shadow:0 4px 12px rgba(0,0,0,.15);margin-top:32px">
              <button @click=${() => { this.runnerMenuOpen = false; this.addRunner(); }} style="display:block;width:100%;text-align:left;padding:6px 12px;background:transparent;border:none;cursor:pointer">Add runner</button>
              <button @click=${() => { this.runnerMenuOpen = false; this.renameRunner(); }} ?disabled=${queueState.activeRunnerId === 'default'} style="display:block;width:100%;text-align:left;padding:6px 12px;background:transparent;border:none;cursor:pointer">Rename runner</button>
              <button @click=${() => { this.runnerMenuOpen = false; this.removeRunner(); }} ?disabled=${queueState.activeRunnerId === 'default'} style="display:block;width:100%;text-align:left;padding:6px 12px;background:transparent;border:none;cursor:pointer">Remove runner</button>
            </div>
          ` : ''}
        </div>
        <div style="display:flex;gap:8px;margin-left:auto">
          <button @click=${this.onChooseFiles}>Choose files</button>
          <button @click=${this.onNewHandoff}>+ New handoff</button>
          <button @click=${this.onImportTasks}>Import tasks</button>
        </div>
      </div>
      ${!hasEnabled && files.length ? html`<div class="warning">No handoff enabled — enable at least one file to run</div>` : ''}
      ${queueState.error ? html`<div class="error">Error: ${queueState.error}</div>` : ''}
      <input class="filter" placeholder="Filter handoffs" .value=${this.filter} @input=${(e: Event) => this.filter = (e.target as HTMLInputElement).value} />
      <div class="tree ${this.dragOver ? 'dragover' : ''}"
        @queue-row-move=${this.handleMove}
        @queue-row-toggle=${this.handleToggle}
        @queue-row-delete=${this.handleDelete}
        @queue-row-run=${this.handleRun}
        @queue-row-menu=${this.handleMenu}
        @queue-row-parser-change=${this.handleParserChange}
        @queue-row-drop=${this.handleDropRow}
        @queue-row-steps-update=${this.handleStepsUpdate}
        @dragover=${(e: DragEvent) => { e.preventDefault(); this.dragOver = true; }}
        @dragleave=${() => this.dragOver = false}
        @drop=${(e: DragEvent) => { e.preventDefault(); this.dragOver = false; this.handleDrop(e); }}>
        ${queueState.loading ? html`<div>Loading…</div>` : 
          files.length ? files.map((f, i) => html`<queue-row .file=${f} .index=${i} .total=${files.length} .isRunning=${this.runActive}></queue-row>`) :
          html`<div class="empty">Queue empty</div>`}
      </div>
    `;
  }
}
