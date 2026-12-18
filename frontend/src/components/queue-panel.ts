import { LitElement, html, css, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { api } from '../services/api';
import { trackAction } from '../services/diagnostics';
import { queueState } from '../state/queue-state';
import {
  activeRunner,
  createRunner,
  deleteRunner,
  loadRunners,
  renameRunner,
  runnersStore,
  selectRunner,
} from '../state/runners-state';
import { runnerActions, runnerState } from '../state/runner-state';
import type { QueueFile, Step } from '../types/api';

type UploadEntry = { name: string; content: string; title: string; tasks: number | null; error: string };
type UploadDialog = {
  entries: UploadEntry[];
  asSteps: boolean;
  enabled: boolean;
  importerId: string;
  saving: boolean;
};
type NewDialog = { filename: string; content: string; saving: boolean };
type FileDialog = {
  mode: 'preview' | 'edit';
  filename: string;
  content: string;
  loading: boolean;
  saving: boolean;
  error: string;
};
type ImportTaskRow = {
  index: number;
  title: string;
  kind: string;
  completed: boolean;
  start_line: number;
  end_line: number;
  section?: string;
  excerpt?: string;
};
type ImportPreview = {
  source?: { name?: string; hash?: string; bytes?: number; lines?: number };
  mode?: string;
  preview_hash?: string;
  tasks?: ImportTaskRow[];
  completed?: number;
  warnings?: string[];
};
type ImportDialog = {
  importerId: string;
  content: string;
  sourceName: string;
  mode: string;
  url: string;
  loading: boolean;
  fetching: boolean;
  saving: boolean;
  error: string;
  preview: ImportPreview | null;
  selected: number[];
  includeCompleted: boolean;
  enabled: boolean;
  addMode: 'files' | 'substeps';
};

const NEW_HANDOFF_TEMPLATE = `# New handoff

## Context

What has already happened?

## Goal

What should the next agent accomplish?

## Constraints

- Keep changes focused.
- Leave a short summary when done.
`;

function handoffTitle(content: string): string {
  for (const line of content.split('\n', 200)) {
    const text = line.trim().replace(/^#+\s*/, '');
    if (text) return text.slice(0, 120);
  }
  return 'Untitled handoff';
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes)) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10240 ? 1 : 0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function importKindLabel(kind: string): string {
  if (kind === 'checkbox') return 'Checkbox';
  if (kind === 'numbered') return 'Numbered';
  if (kind === 'heading' || kind === 'sections') return 'Section';
  if (kind === 'document') return 'Document';
  return kind || 'Task';
}

@customElement('queue-panel')
export class QueuePanel extends LitElement {
  static styles = css`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); position:relative; }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .head-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; white-space:nowrap; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:var(--accent-ink, #fff); }
    .btn-primary:hover:not(:disabled) { background:var(--accent-hover, var(--accent)); }
    .btn-danger { color:var(--red, #c00); }
    .btn-small { padding:5px 9px; font-size:12px; }
    .icon-btn { width:34px; height:34px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:8px; background:var(--bg); color:var(--text); cursor:pointer; padding:0; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2); }
    .icon-btn:disabled { opacity:.45; cursor:not-allowed; }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:16px; padding:18px; box-shadow:var(--shadow-sm, none); display:grid; gap:14px; }
    .queue-toolbar { display:flex; align-items:flex-start; justify-content:space-between; gap:14px; flex-wrap:wrap; }
    .runner-control { display:flex; align-items:center; gap:10px; flex-wrap:wrap; position:relative; }
    .control-label { font-size:10.5px; font-weight:650; text-transform:uppercase; letter-spacing:.05em; color:var(--text-tertiary); }
    .runner-row { display:flex; align-items:center; gap:6px; position:relative; }
    select, .field select, .field input, .field textarea { padding:7px 9px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text); font:inherit; }
    .runner-select { min-width:190px; font-weight:600; }
    .runner-meta { font-size:12px; color:var(--text-secondary); }
    .runner-menu { position:absolute; top:calc(100% + 6px); left:0; z-index:40; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:10px; padding:5px 0; box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18)); min-width:220px; display:grid; }
    .runner-menu button { display:block; width:100%; text-align:left; padding:8px 12px; background:transparent; border:none; border-radius:0; cursor:pointer; color:var(--text); font-size:12.5px; }
    .runner-menu button:hover:not(:disabled) { background:var(--surface-2); }
    .runner-menu button:disabled { opacity:.45; cursor:not-allowed; }
    .toolbar-actions { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
    .list-toolbar { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
    .search { display:flex; align-items:center; gap:6px; padding:6px 10px; border:1px solid var(--border); border-radius:8px; background:var(--bg); flex:1; min-width:210px; max-width:380px; }
    .search input { border:none; background:transparent; outline:none; color:var(--text); width:100%; padding:0; }
    .search-clear { border:none; background:transparent; color:var(--text-secondary); cursor:pointer; padding:0 2px; font-size:14px; line-height:1; }
    .list-count { color:var(--text-secondary); font-size:12px; margin-left:auto; white-space:nowrap; }
    .tree { display:grid; gap:10px; min-height:60px; }
    .tree.dragover { outline:2px dashed var(--accent); outline-offset:4px; border-radius:12px; }
    .notice { display:flex; align-items:center; gap:8px; padding:9px 11px; border-radius:9px; font-size:12.5px; border:1px solid var(--border); background:var(--surface-2, rgba(120,120,128,.05)); color:var(--text-secondary); line-height:1.45; }
    .notice.is-warn { border-color:rgba(255,149,0,.35); background:var(--amber-soft, rgba(255,149,0,.12)); color:var(--amber, #b25000); }
    .notice.is-error { border-color:rgba(255,59,48,.3); background:var(--red-soft, rgba(255,59,48,.1)); color:var(--red, #d70015); }
    .empty { display:grid; justify-items:center; gap:8px; padding:44px 20px; text-align:center; color:var(--text-secondary); border:1px dashed var(--border-strong, var(--border)); border-radius:12px; background:var(--surface-2, rgba(120,120,128,.04)); }
    .empty h3 { margin:0; font-size:15px; color:var(--text); }
    .empty p { max-width:520px; font-size:12.5px; line-height:1.5; }
    .empty-actions { display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-top:2px; }
    .spinner { color:var(--text-secondary); font-size:12.5px; padding:26px; text-align:center; }
    .drop-overlay { position:fixed; inset:0; z-index:100; background:rgba(4,120,87,.12); backdrop-filter:blur(2px); border:3px dashed var(--accent); display:flex; align-items:center; justify-content:center; pointer-events:none; color:var(--text); font-size:20px; font-weight:650; }
    .drop-overlay[hidden] { display:none; }
    .modal-backdrop { position:fixed; inset:0; z-index:90; background:rgba(0,0,0,.42); display:flex; align-items:center; justify-content:center; padding:24px; }
    .modal { width:min(680px, 100%); max-height:calc(100vh - 48px); display:flex; flex-direction:column; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:16px; box-shadow:var(--shadow-lg, 0 18px 60px rgba(0,0,0,.35)); overflow:hidden; }
    .modal.is-wide { width:min(820px, 100%); }
    .modal-head { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:16px 18px; border-bottom:1px solid var(--border); }
    .modal-head h3 { margin:0; font-size:17px; }
    .modal-sub { margin:4px 0 0; color:var(--text-secondary); font-size:12.5px; }
    .modal-body { padding:16px 18px; overflow:auto; display:grid; gap:12px; }
    .modal-foot { display:flex; justify-content:flex-end; gap:8px; padding:12px 18px; border-top:1px solid var(--border); }
    .field { display:grid; gap:5px; font-size:12.5px; color:var(--text-secondary); }
    .field input, .field select, .field textarea { width:100%; color:var(--text); }
    .field textarea { resize:vertical; font-family:inherit; }
    .field textarea.code { min-height:240px; font-family:var(--mono, ui-monospace, monospace); font-size:12.5px; }
    .row-actions { display:flex; gap:8px; flex-wrap:wrap; align-items:end; }
    .upload-row, .import-row { display:flex; align-items:flex-start; gap:10px; padding:10px 11px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, var(--bg)); }
    .upload-row-main { flex:1; min-width:0; display:grid; gap:2px; }
    .upload-row-main strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .muted { color:var(--text-secondary); font-size:12px; }
    .badge { padding:2px 6px; border-radius:4px; background:var(--surface-2, rgba(120,120,128,.14)); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-steps { background:var(--accent-soft, rgba(4,120,87,.12)); color:var(--accent); }
    .preview-list { display:grid; gap:6px; max-height:270px; overflow:auto; }
    .import-row { cursor:pointer; }
    .import-row.is-disabled { opacity:.55; cursor:not-allowed; }
    .import-row input { margin-top:3px; }
    .switch-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:9px 11px; border:1px solid var(--border); border-radius:9px; }
    .switch-row strong { display:block; font-size:12.5px; }
    .switch-row p { margin:2px 0 0; color:var(--text-secondary); font-size:11.5px; }
    .switch-row label { display:inline-flex; align-items:center; gap:6px; font-size:12px; }
    pre.content { margin:0; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--surface-2, var(--bg)); white-space:pre-wrap; overflow-wrap:anywhere; max-height:55vh; overflow:auto; font-family:var(--mono, ui-monospace, monospace); font-size:12.5px; }
    .hint { font-size:12px; color:var(--text-secondary); }
    .filter { display:none; }
    @media (max-width: 760px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .card { padding:14px; border-radius:13px; }
      .queue-toolbar { align-items:stretch; }
      .runner-control, .toolbar-actions { width:100%; }
      .runner-select { flex:1; min-width:0; }
      .list-count { margin-left:0; }
      .search { max-width:none; }
    }
  `;
  @state() loading = true;
  @state() runActive = false;
  @state() filter = '';
  @state() dragOver = false;
  @state() dragOverFiles = false;
  @state() runnerMenuOpen = false;
  @state() uploadDialog: UploadDialog | null = null;
  @state() newDialog: NewDialog | null = null;
  @state() fileDialog: FileDialog | null = null;
  @state() importDialog: ImportDialog | null = null;
  private unsubscribeQueue?: () => void;
  private unsubscribeRunners?: () => void;
  private unsubscribeRunner?: () => void;
  private dragDepth = 0;

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribeQueue = queueState.subscribe(() => this.requestUpdate());
    this.unsubscribeRunners = runnersStore.subscribe(() => {
      const activeId = runnersStore.get().activeRunnerId;
      if (queueState.activeRunnerId !== activeId) queueState.setActiveRunner(activeId);
      this.requestUpdate();
    });
    this.unsubscribeRunner = runnerState.subscribe((snapshot) => {
      const active = snapshot.state === 'running' || snapshot.state === 'stopping' || Boolean(snapshot.busy.start);
      if (active !== this.runActive) {
        this.runActive = active;
        this.requestUpdate();
      }
    });
    this.runActive = runnerState.get().state === 'running' || runnerState.get().state === 'stopping';
    document.addEventListener('dragenter', this.onDocumentDragEnter);
    document.addEventListener('dragover', this.onDocumentDragOver);
    document.addEventListener('dragleave', this.onDocumentDragLeave);
    document.addEventListener('drop', this.onDocumentDrop);
    window.addEventListener('keydown', this.onWindowKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeQueue?.();
    this.unsubscribeRunners?.();
    this.unsubscribeRunner?.();
    document.removeEventListener('dragenter', this.onDocumentDragEnter);
    document.removeEventListener('dragover', this.onDocumentDragOver);
    document.removeEventListener('dragleave', this.onDocumentDragLeave);
    document.removeEventListener('drop', this.onDocumentDrop);
    window.removeEventListener('keydown', this.onWindowKeyDown);
  }

  private currentRunnerId(): string {
    return runnersStore.get().activeRunnerId || 'default';
  }

  private toast(message: string, type = 'info') {
    window.dispatchEvent(new CustomEvent('toast', { detail: { message, type }, bubbles: true, composed: true }));
  }

  private onWindowKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    if (this.runnerMenuOpen) {
      this.runnerMenuOpen = false;
      return;
    }
    if (this.uploadDialog || this.newDialog || this.fileDialog || this.importDialog) {
      this.closeDialogs();
    }
  };

  private hasDraggedFiles(e: DragEvent): boolean {
    const transfer = e.dataTransfer;
    if (!transfer) return false;
    if (transfer.files && transfer.files.length) return true;
    return Array.from(transfer.types || []).includes('Files');
  }

  private onDocumentDragEnter = (e: DragEvent) => {
    if (!this.hasDraggedFiles(e)) return;
    if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) e.preventDefault();
    this.dragDepth += 1;
    this.dragOverFiles = true;
  };

  private onDocumentDragOver = (e: DragEvent) => {
    if (!this.hasDraggedFiles(e)) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
  };

  private onDocumentDragLeave = (e: DragEvent) => {
    if (!this.hasDraggedFiles(e)) return;
    this.dragDepth = Math.max(0, this.dragDepth - 1);
    if (this.dragDepth === 0 || e.relatedTarget === null) {
      this.dragDepth = 0;
      this.dragOverFiles = false;
    }
  };

  private onDocumentDrop = (e: DragEvent) => {
    if (!this.hasDraggedFiles(e)) return;
    e.preventDefault();
    this.dragDepth = 0;
    this.dragOverFiles = false;
    const files = e.dataTransfer?.files;
    if (files && files.length) void this.handleUploadFiles(files);
  };

  private async loadQueue(runnerId: string) {
    queueState.setLoading(true);
    queueState.setError(null);
    try {
      const { items } = await api.getQueue(runnerId);
      const withSteps = await Promise.all(
        items.map(async (file) => {
          try {
            const mode = file.stepsMode ? file.stepParser || 'auto' : undefined;
            const steps = await api.getFileSteps(file.filename, mode);
            return { ...file, runnerId, steps, stepsError: null };
          } catch {
            return { ...file, runnerId, steps: [], stepsError: 'Failed to load steps' };
          }
        })
      );
      queueState.setFiles(withSteps, runnerId);
    } catch (error: any) {
      queueState.setFiles([], runnerId);
      queueState.setError(error?.message || 'Could not load the queue.');
    } finally {
      queueState.setLoading(false);
      this.loading = false;
    }
  }

  async firstUpdated() {
    await loadRunners();
    const activeId = this.currentRunnerId();
    queueState.setActiveRunner(activeId);
    await this.loadQueue(activeId);
  }

  private async refreshQueue() {
    await loadRunners();
    await this.loadQueue(this.currentRunnerId());
    this.toast('Queue refreshed.', 'info');
  }

  private closeDialogs() {
    this.uploadDialog = null;
    this.newDialog = null;
    this.fileDialog = null;
    this.importDialog = null;
  }

  private closeDialogsOnBackdrop = (e: Event) => {
    if (e.target === e.currentTarget) this.closeDialogs();
  };

  private async handleMove(e: CustomEvent) {
    const { dir, filename } = e.detail as { dir: 'up' | 'down'; filename: string };
    const runnerId = this.currentRunnerId();
    const files = [...queueState.getFiles(runnerId)];
    const idx = files.findIndex((file) => file.filename === filename);
    if (idx === -1) return;
    const newIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (newIdx < 0 || newIdx >= files.length) return;
    [files[idx], files[newIdx]] = [files[newIdx], files[idx]];
    await this.applyReorder(files, runnerId);
  }

  private async handleDropRow(e: CustomEvent) {
    const { from, to } = e.detail as { from: string; to: string };
    if (!from || !to || from === to || this.runActive) return;
    const runnerId = this.currentRunnerId();
    const files = [...queueState.getFiles(runnerId)];
    const fromIdx = files.findIndex((file) => file.filename === from);
    const toIdx = files.findIndex((file) => file.filename === to);
    if (fromIdx === -1 || toIdx === -1) return;
    const [moved] = files.splice(fromIdx, 1);
    const insertIdx = fromIdx < toIdx ? toIdx - 1 : toIdx;
    files.splice(insertIdx, 0, moved);
    await this.applyReorder(files, runnerId);
  }

  private async applyReorder(files: (QueueFile & { steps?: Step[] })[], runnerId: string) {
    const order = files.map((file) => file.filename);
    try {
      await api.reorderQueue(order, runnerId);
      queueState.setFiles(files, runnerId);
      this.toast('Queue reordered');
    } catch (error: any) {
      trackAction('queue_reorder', { ok: false, error });
      queueState.setError(error?.message || 'Failed to reorder queue');
      this.toast(error?.message || 'Reorder failed', 'error');
    }
  }

  private async handleToggle(e: CustomEvent) {
    const { filename, enabled } = e.detail as { filename: string; enabled: boolean };
    const runnerId = this.currentRunnerId();
    try {
      await api.setFileEnabled(filename, enabled, runnerId);
      const files = queueState.getFiles(runnerId).map((file) =>
        file.filename === filename ? { ...file, enabled } : file
      );
      queueState.setFiles(files, runnerId);
      await loadRunners();
      this.toast(enabled ? 'Handoff enabled' : 'Handoff paused');
    } catch (error: any) {
      trackAction('queue_toggle', { ok: false, error });
      queueState.setError(error?.message || 'Failed to toggle handoff');
      this.toast(error?.message || 'Toggle failed', 'error');
    }
  }

  private async handleGithubReadonly(e: CustomEvent) {
    const { filename, enabled } = e.detail as { filename: string; enabled: boolean };
    const runnerId = this.currentRunnerId();
    try {
      await api.setGithubReadonly(filename, enabled, runnerId);
      const files = queueState.getFiles(runnerId).map((file) =>
        file.filename === filename ? { ...file, githubReadonly: enabled } : file
      );
      queueState.setFiles(files, runnerId);
      this.toast(`GitHub read-only ${enabled ? 'enabled' : 'disabled'} for ${filename}`);
    } catch (error: any) {
      trackAction('queue_github_readonly', { ok: false, error });
      this.toast(error?.message || 'Could not update GitHub read-only.', 'error');
    }
  }

  private async handleDelete(e: CustomEvent) {
    const { filename } = e.detail as { filename: string };
    const runnerId = this.currentRunnerId();
    if (this.runActive) return;
    if (!confirm(`Delete handoff "${filename}"? This removes the file from the handoff folder.`)) return;
    try {
      await api.deleteFile(filename);
      const files = queueState.getFiles(runnerId).filter((file) => file.filename !== filename);
      queueState.setFiles(files, runnerId);
      await loadRunners();
      this.toast('Handoff deleted');
    } catch (error: any) {
      trackAction('delete_handoff', { ok: false, error });
      queueState.setError(error?.message || 'Failed to delete handoff');
      this.toast(error?.message || 'Delete failed', 'error');
    }
  }

  private async handleParserChange(e: CustomEvent) {
    const { filename, parser } = e.detail as { filename: string; parser: string };
    const runnerId = this.currentRunnerId();
    try {
      await api.setStepParser(filename, parser, runnerId);
      let steps: Step[] = [];
      try {
        steps = await api.getFileSteps(filename, parser);
      } catch {
        steps = [];
      }
      const files = queueState.getFiles(runnerId).map((file) =>
        file.filename === filename ? { ...file, stepParser: parser, steps } : file
      );
      queueState.setFiles(files, runnerId);
      this.toast(`Step parser set to ${parser}`);
    } catch (error: any) {
      trackAction('set_step_parser', { ok: false, error });
      this.toast(error?.message || 'Parser update failed', 'error');
    }
  }

  private async handleStepsUpdate(e: CustomEvent) {
    const { filename, steps } = e.detail as { filename: string; steps: Step[] };
    const runnerId = this.currentRunnerId();
    const files = queueState.getFiles(runnerId).map((file) =>
      file.filename === filename ? { ...file, steps } : file
    );
    queueState.setFiles(files, runnerId);
    this.toast('Steps updated');
  }

  private async handleRun(e: CustomEvent) {
    const { filename } = e.detail as { filename: string };
    const runnerId = this.currentRunnerId();
    const snapshot = await runnerActions.startRun([filename], runnerId);
    if (snapshot) {
      this.toast('Run started', 'success');
      this.dispatchEvent(new CustomEvent('navigate-tab', { detail: 'runner', bubbles: true, composed: true }));
    } else {
      this.toast(runnerState.get().lastError || 'Could not start the run.', 'error');
    }
  }

  private async runQueue() {
    const runnerId = this.currentRunnerId();
    const files = queueState.getFiles(runnerId).filter((file) => file.enabled);
    if (!files.length) {
      this.toast('Enable at least one handoff before starting the queue.', 'info');
      return;
    }
    const snapshot = await runnerActions.startRun(files.map((file) => file.filename), runnerId);
    if (snapshot) {
      this.toast('Queue started', 'success');
      this.dispatchEvent(new CustomEvent('navigate-tab', { detail: 'runner', bubbles: true, composed: true }));
    } else {
      this.toast(runnerState.get().lastError || 'Could not start the queue.', 'error');
    }
  }

  private async stopQueue() {
    const stopped = await runnerActions.stopRun();
    if (stopped) this.toast('Stopping run…', 'info');
    else this.toast(runnerState.get().lastError || 'No run is in progress.', 'info');
  }

  private async handleRunnerChange(e: Event) {
    const select = e.target as HTMLSelectElement;
    const runnerId = select.value;
    selectRunner(runnerId);
    queueState.setActiveRunner(runnerId);
    this.runnerMenuOpen = false;
    await this.loadQueue(runnerId);
  }

  private async addRunner() {
    const suggested = `Runner ${runnersStore.get().runners.length + 1}`;
    const name = window.prompt('New runner name', suggested);
    if (!name || !name.trim()) return;
    try {
      const runner = await createRunner(name.trim(), this.currentRunnerId());
      if (!runner) return;
      queueState.setActiveRunner(runner.id);
      await this.loadQueue(runner.id);
      this.toast(`Runner "${runner.name}" added`);
    } catch (error: any) {
      trackAction('add_runner', { ok: false, error });
      this.toast(error?.message || 'Could not add runner.', 'error');
    }
  }

  private async renameRunner() {
    const current = activeRunner();
    if (!current || current.is_default) return;
    const name = window.prompt('Rename runner', current.name);
    if (!name || !name.trim() || name.trim() === current.name) return;
    try {
      await renameRunner(current.id, name.trim());
      this.toast('Runner renamed');
    } catch (error: any) {
      trackAction('rename_runner', { ok: false, error });
      this.toast(error?.message || 'Could not rename runner.', 'error');
    }
  }

  private async removeRunner() {
    const current = activeRunner();
    if (!current || current.is_default) return;
    if (!confirm(`Remove runner "${current.name}"? Its saved queue and configuration will be deleted.`)) return;
    try {
      await deleteRunner(current.id);
      const activeId = this.currentRunnerId();
      queueState.setActiveRunner(activeId);
      await this.loadQueue(activeId);
      this.toast('Runner removed');
    } catch (error: any) {
      trackAction('remove_runner', { ok: false, error });
      this.toast(error?.message || 'Could not remove runner.', 'error');
    }
  }

  private configureRunner() {
    this.runnerMenuOpen = false;
    this.dispatchEvent(new CustomEvent('navigate-tab', { detail: 'settings', bubbles: true, composed: true }));
  }

  // -- files: choose/upload -------------------------------------------------

  private triggerFilePicker() {
    const input = this.renderRoot.querySelector('#queueFileInput') as HTMLInputElement | null;
    input?.click();
  }

  private onFileInputChange(e: Event) {
    const input = e.target as HTMLInputElement;
    const files = Array.from(input.files || []);
    input.value = '';
    if (files.length) void this.handleUploadFiles(files);
  }

  private async resolveImporterId(): Promise<string> {
    try {
      const data = await api.getPlugins();
      const plugins = Array.isArray(data?.plugins) ? data.plugins : [];
      const importer = plugins.find(
        (plugin: any) => plugin.kind === 'importer' && plugin.enabled && plugin.healthy !== false
      );
      return importer ? String(importer.id) : '';
    } catch {
      return '';
    }
  }

  private async handleUploadFiles(fileList: FileList | File[]) {
    const all = Array.from(fileList);
    const markdown = all.filter((file) => /\.md$/i.test(file.name));
    if (!markdown.length) {
      this.toast('Only .md files can be added.', 'error');
      return;
    }
    if (markdown.length < all.length) {
      this.toast(`${all.length - markdown.length} non-markdown file(s) skipped.`, 'info');
    }
    const entries: UploadEntry[] = await Promise.all(
      markdown.map(async (file) => {
        const content = await file.text();
        return { name: file.name, content, title: handoffTitle(content), tasks: null, error: '' };
      })
    );
    const importerId = await this.resolveImporterId();
    if (importerId) {
      await Promise.all(
        entries.map(async (entry) => {
          try {
            const data = await api.previewImporter(importerId, {
              content: entry.content,
              source_name: entry.name,
              mode: 'auto',
              include_completed: false,
            });
            entry.tasks = (data.tasks || []).filter((task: any) => !task.completed).length;
          } catch (error: any) {
            entry.error = error?.message || 'Preview failed';
          }
        })
      );
    }
    this.uploadDialog = {
      entries,
      asSteps: Boolean(importerId),
      enabled: true,
      importerId,
      saving: false,
    };
  }

  private uploadModeLabel(entry: UploadEntry, asSteps: boolean): string {
    if (entry.error) return 'Preview failed';
    const tasks = entry.tasks ?? 0;
    if (asSteps && tasks >= 2) return `Steps · ${tasks} tasks`;
    if (tasks === 1) return 'Single task';
    if (tasks === 0) return 'No tasks';
    return 'Single handoff';
  }

  private async confirmUploads() {
    const dialog = this.uploadDialog;
    if (!dialog || dialog.saving) return;
    const runnerId = this.currentRunnerId();
    this.uploadDialog = { ...dialog, saving: true };
    const saved: { filename: string; steps: boolean }[] = [];
    const renamed: string[] = [];
    try {
      for (const entry of dialog.entries) {
        try {
          const data = await api.createFile(entry.name, entry.content);
          const filename = data.filename || entry.name;
          if (filename !== entry.name) renamed.push(`${entry.name} → ${filename}`);
          saved.push({ filename, steps: dialog.asSteps && (entry.tasks ?? 0) >= 2 });
        } catch (error: any) {
          this.toast(`${entry.name}: ${error?.message || 'Could not add file.'}`, 'error');
        }
      }
      for (const item of saved) {
        try {
          if (item.steps) {
            await api.setFileMode(item.filename, 'steps', runnerId, {
              importer: dialog.importerId || 'markdown-tasks',
            });
          }
          if (!dialog.enabled) {
            await api.setFileEnabled(item.filename, false, runnerId);
          }
        } catch (error: any) {
          this.toast(`${item.filename}: ${error?.message || 'Could not update queue row.'}`, 'error');
        }
      }
    } finally {
      if (this.uploadDialog) this.uploadDialog = { ...this.uploadDialog, saving: false };
    }
    this.uploadDialog = null;
    if (!saved.length) return;
    this.toast(
      `Added ${saved.length} handoff${saved.length === 1 ? '' : 's'}` +
        (renamed.length ? ` · saved as ${renamed.join(', ')}` : '') +
        '.',
      'success'
    );
    await loadRunners();
    await this.loadQueue(runnerId);
  }

  // -- files: new / preview / edit -----------------------------------------

  private openNewHandoff() {
    this.newDialog = {
      filename: 'handoff.md',
      content: NEW_HANDOFF_TEMPLATE,
      saving: false,
    };
  }

  private async confirmNewHandoff() {
    const dialog = this.newDialog;
    if (!dialog || dialog.saving) return;
    const filename = dialog.filename.trim() || 'handoff.md';
    this.newDialog = { ...dialog, saving: true };
    try {
      const data = await api.createFile(filename, dialog.content);
      this.newDialog = null;
      this.toast(`Handoff created as ${data.filename || filename}.`, 'success');
      await loadRunners();
      await this.loadQueue(this.currentRunnerId());
    } catch (error: any) {
      trackAction('create_handoff', { ok: false, error });
      this.toast(error?.message || 'Could not create the handoff.', 'error');
      if (this.newDialog) this.newDialog = { ...this.newDialog, saving: false };
    }
  }

  private async openFileDialog(mode: 'preview' | 'edit', filename: string) {
    this.fileDialog = { mode, filename, content: '', loading: true, saving: false, error: '' };
    try {
      const data = await api.getFileContent(filename);
      if (!this.fileDialog || this.fileDialog.filename !== filename) return;
      this.fileDialog = { ...this.fileDialog, content: data.content || '', loading: false };
    } catch (error: any) {
      if (!this.fileDialog || this.fileDialog.filename !== filename) return;
      this.fileDialog = {
        ...this.fileDialog,
        loading: false,
        error: error?.message || 'Could not load the file.',
      };
    }
  }

  private async saveFileDialog() {
    const dialog = this.fileDialog;
    if (!dialog || dialog.mode !== 'edit' || dialog.saving) return;
    this.fileDialog = { ...dialog, saving: true, error: '' };
    try {
      await api.updateFile(dialog.filename, dialog.content);
      this.fileDialog = null;
      this.toast(`Saved ${dialog.filename}.`, 'success');
      await this.loadQueue(this.currentRunnerId());
    } catch (error: any) {
      trackAction('edit_handoff', { ok: false, error });
      if (this.fileDialog) {
        this.fileDialog = {
          ...this.fileDialog,
          saving: false,
          error: error?.message || 'Could not save the file.',
        };
      }
    }
  }

  private handlePreviewRow = (e: CustomEvent) => {
    const { filename } = e.detail as { filename: string };
    void this.openFileDialog('preview', filename);
  };

  private handleEditRow = (e: CustomEvent) => {
    const { filename } = e.detail as { filename: string };
    if (this.runActive) return;
    void this.openFileDialog('edit', filename);
  };

  // -- task importer -------------------------------------------------------

  private async openImportDialog() {
    const importerId = await this.resolveImporterId();
    if (!importerId) {
      this.toast('No enabled task importer is available. Enable one in Settings → Plugins.', 'info');
      return;
    }
    this.importDialog = {
      importerId,
      content: '',
      sourceName: 'tasks.md',
      mode: 'auto',
      url: '',
      loading: false,
      fetching: false,
      saving: false,
      error: '',
      preview: null,
      selected: [],
      includeCompleted: false,
      enabled: true,
      addMode: 'files',
    };
  }

  private updateImport(partial: Partial<ImportDialog>) {
    if (!this.importDialog) return;
    this.importDialog = { ...this.importDialog, ...partial };
  }

  private async fetchImportUrl() {
    const dialog = this.importDialog;
    if (!dialog || dialog.fetching) return;
    const url = dialog.url.trim();
    if (!url) {
      this.updateImport({ error: 'Enter a URL to fetch.' });
      return;
    }
    this.updateImport({ fetching: true, error: '' });
    try {
      const data = await api.fetchImporter(dialog.importerId, url);
      this.updateImport({
        fetching: false,
        content: data.content || '',
        sourceName: data.source_name || dialog.sourceName || 'imported.md',
        preview: null,
        selected: [],
      });
      this.toast('Fetched markdown; review and preview tasks.', 'success');
    } catch (error: any) {
      trackAction('fetch_import', { ok: false, error });
      this.updateImport({ fetching: false, error: error?.message || 'Could not fetch URL.' });
    }
  }

  private async previewImport() {
    const dialog = this.importDialog;
    if (!dialog || dialog.loading) return;
    if (!dialog.content.trim()) {
      this.updateImport({ error: 'Paste or fetch some markdown first.' });
      return;
    }
    this.updateImport({ loading: true, error: '', preview: null });
    try {
      const preview = (await api.previewImporter(dialog.importerId, {
        content: dialog.content,
        source_name: dialog.sourceName || 'tasks.md',
        mode: dialog.mode,
      })) as ImportPreview;
      const tasks = preview.tasks || [];
      const selected = tasks.filter((task) => !task.completed).map((task) => task.index);
      this.updateImport({
        loading: false,
        preview,
        selected,
        addMode: tasks.length >= 2 ? 'files' : 'files',
      });
    } catch (error: any) {
      trackAction('preview_import', { ok: false, error });
      this.updateImport({
        loading: false,
        preview: null,
        error: error?.message || 'Could not preview tasks.',
      });
    }
  }

  private toggleImportTask(task: ImportTaskRow) {
    const dialog = this.importDialog;
    if (!dialog) return;
    if (task.completed && !dialog.includeCompleted) return;
    const exists = dialog.selected.includes(task.index);
    const selected = exists
      ? dialog.selected.filter((index) => index !== task.index)
      : [...dialog.selected, task.index];
    this.updateImport({ selected });
  }

  private toggleIncludeCompleted(e: Event) {
    const dialog = this.importDialog;
    if (!dialog) return;
    const checked = (e.target as HTMLInputElement).checked;
    const tasks = dialog.preview?.tasks || [];
    const completed = new Set(tasks.filter((task) => task.completed).map((task) => task.index));
    const selected = checked
      ? [
          ...dialog.selected,
          ...tasks.filter((task) => task.completed && !dialog.selected.includes(task.index)).map((task) => task.index),
        ]
      : dialog.selected.filter((index) => !completed.has(index));
    this.updateImport({ includeCompleted: checked, selected });
  }

  private async commitImport() {
    const dialog = this.importDialog;
    if (!dialog || dialog.saving) return;
    const preview = dialog.preview;
    if (!preview || !preview.preview_hash || !preview.source?.hash) {
      this.updateImport({ error: 'Preview the source before adding tasks.' });
      return;
    }
    if (!dialog.selected.length) {
      this.updateImport({ error: 'Select at least one task to add.' });
      return;
    }
    this.updateImport({ saving: true, error: '' });
    const payload = {
      content: dialog.content,
      source_name: preview.source?.name || dialog.sourceName || 'tasks.md',
      source_hash: preview.source.hash,
      preview_hash: preview.preview_hash,
      indexes: dialog.selected,
      mode: dialog.mode,
      include_completed: dialog.includeCompleted,
      enabled: dialog.enabled,
    };
    try {
      const data =
        dialog.addMode === 'substeps' && dialog.selected.length >= 2
          ? await api.addImporterSubsteps(dialog.importerId, payload)
          : await api.addImporter(dialog.importerId, payload);
      const added = Array.isArray(data?.added) ? data.added.length : 0;
      this.importDialog = null;
      this.toast(`Added ${added} handoff${added === 1 ? '' : 's'}.`, 'success');
      await loadRunners();
      await this.loadQueue(this.currentRunnerId());
    } catch (error: any) {
      trackAction('import_tasks', { ok: false, error });
      if (this.importDialog) {
        this.importDialog = {
          ...this.importDialog,
          saving: false,
          error: error?.message || 'The import failed.',
        };
      }
    }
  }

  private handleDrop(e: DragEvent) {
    if (e.dataTransfer?.files && e.dataTransfer.files.length) {
      e.preventDefault();
      e.stopPropagation();
      this.dragOver = false;
      this.dragOverFiles = false;
      void this.handleUploadFiles(e.dataTransfer.files);
    }
  }

  // -- rendering -----------------------------------------------------------

  private renderRunnerMenu() {
    const active = activeRunner();
    return html`
      <div class="runner-menu" role="menu">
        <button role="menuitem" @click=${() => { this.runnerMenuOpen = false; void this.addRunner(); }}>
          Add runner…
        </button>
        <button
          role="menuitem"
          @click=${() => { this.runnerMenuOpen = false; void this.renameRunner(); }}
          ?disabled=${!active || active.is_default}
        >Rename runner…</button>
        <button
          role="menuitem"
          @click=${() => { this.runnerMenuOpen = false; void this.removeRunner(); }}
          ?disabled=${!active || active.is_default}
        >Remove runner…</button>
        <button role="menuitem" @click=${() => this.configureRunner()}>
          Configure runner settings…
        </button>
      </div>
    `;
  }

  private renderUploadDialog() {
    const dialog = this.uploadDialog;
    if (!dialog) return nothing;
    return html`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="Add handoffs">
          <div class="modal-head">
            <div>
              <h3>Add handoffs</h3>
              <p class="modal-sub">Review what will be added before it reaches the queue.</p>
            </div>
            <button class="btn" @click=${() => (this.uploadDialog = null)} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            <div class="preview-list">
              ${dialog.entries.map((entry, index) => {
                const label = this.uploadModeLabel(entry, dialog.asSteps);
                return html`
                  <div class="upload-row">
                    <div class="upload-row-main">
                      <strong title=${entry.name}>${entry.name}</strong>
                      <span class="muted">${entry.error || `${entry.title} · ${formatBytes(new Blob([entry.content]).size)}`}</span>
                    </div>
                    <span class="badge ${label.startsWith('Steps') ? 'is-steps' : ''}">${label}</span>
                  </div>
                `;
              })}
            </div>
            ${dialog.importerId
              ? html`
                  <div class="switch-row">
                    <div>
                      <strong>Auto-detect sub-steps</strong>
                      <p>Files with 2+ tasks are added in Steps mode.</p>
                    </div>
                    <label>
                      <input
                        type="checkbox"
                        .checked=${dialog.asSteps}
                        @change=${(e: Event) =>
                          (this.uploadDialog = { ...dialog, asSteps: (e.target as HTMLInputElement).checked })}
                      >
                      On
                    </label>
                  </div>
                `
              : nothing}
            <div class="switch-row">
              <div>
                <strong>Add enabled</strong>
                <p>Uncheck to add the new handoffs paused.</p>
              </div>
              <label>
                <input
                  type="checkbox"
                  .checked=${dialog.enabled}
                  @change=${(e: Event) =>
                    (this.uploadDialog = { ...dialog, enabled: (e.target as HTMLInputElement).checked })}
                >
                Enabled
              </label>
            </div>
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${() => (this.uploadDialog = null)} ?disabled=${dialog.saving}>Cancel</button>
            <button class="btn btn-primary" @click=${this.confirmUploads} ?disabled=${dialog.saving}>
              ${dialog.saving ? 'Adding…' : `Add ${dialog.entries.length} handoff${dialog.entries.length === 1 ? '' : 's'}`}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private renderNewDialog() {
    const dialog = this.newDialog;
    if (!dialog) return nothing;
    return html`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="New handoff">
          <div class="modal-head">
            <div>
              <h3>New handoff</h3>
              <p class="modal-sub">Saved into your handoff folder and added to the queue.</p>
            </div>
            <button class="btn" @click=${() => (this.newDialog = null)} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            <label class="field">
              <span>Filename</span>
              <input
                .value=${dialog.filename}
                spellcheck="false"
                @input=${(e: Event) =>
                  (this.newDialog = { ...dialog, filename: (e.target as HTMLInputElement).value })}
              >
            </label>
            <label class="field">
              <span>Content</span>
              <textarea
                class="code"
                .value=${dialog.content}
                @input=${(e: Event) =>
                  (this.newDialog = { ...dialog, content: (e.target as HTMLTextAreaElement).value })}
                @keydown=${(e: KeyboardEvent) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') void this.confirmNewHandoff();
                }}
              ></textarea>
            </label>
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${() => (this.newDialog = null)} ?disabled=${dialog.saving}>Cancel</button>
            <button class="btn btn-primary" @click=${this.confirmNewHandoff} ?disabled=${dialog.saving}>
              ${dialog.saving ? 'Creating…' : 'Create handoff'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private renderFileDialog() {
    const dialog = this.fileDialog;
    if (!dialog) return nothing;
    const editing = dialog.mode === 'edit';
    return html`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label=${editing ? 'Edit handoff' : 'Preview handoff'}>
          <div class="modal-head">
            <div>
              <h3>${editing ? 'Edit handoff' : 'Preview handoff'}</h3>
              <p class="modal-sub">${dialog.filename}</p>
            </div>
            <button class="btn" @click=${() => (this.fileDialog = null)} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${dialog.error ? html`<div class="error">${dialog.error}</div>` : nothing}
            ${dialog.loading
              ? html`<p class="hint">Loading…</p>`
              : editing
                ? html`
                    <label class="field">
                      <span>Content</span>
                      <textarea
                        class="code"
                        .value=${dialog.content}
                        @input=${(e: Event) =>
                          (this.fileDialog = {
                            ...dialog,
                            content: (e.target as HTMLTextAreaElement).value,
                          })}
                      ></textarea>
                    </label>
                  `
                : html`<pre class="content">${dialog.content}</pre>`}
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${() => (this.fileDialog = null)} ?disabled=${dialog.saving}>
              ${editing ? 'Cancel' : 'Close'}
            </button>
            ${editing
              ? html`
                  <button
                    class="btn btn-primary"
                    @click=${this.saveFileDialog}
                    ?disabled=${dialog.loading || dialog.saving}
                  >${dialog.saving ? 'Saving…' : 'Save file'}</button>
                `
              : nothing}
          </div>
        </div>
      </div>
    `;
  }

  private renderImportDialog() {
    const dialog = this.importDialog;
    if (!dialog) return nothing;
    const preview = dialog.preview;
    const tasks = preview?.tasks || [];
    return html`
      <div class="modal-backdrop" @mousedown=${this.closeDialogsOnBackdrop}>
        <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="Import tasks">
          <div class="modal-head">
            <div>
              <h3>Import tasks</h3>
              <p class="modal-sub">Paste markdown or fetch a URL, preview the tasks, then add selected tasks.</p>
            </div>
            <button class="btn" @click=${() => (this.importDialog = null)} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${dialog.error ? html`<div class="error">${dialog.error}</div>` : nothing}
            <div class="row-actions">
              <label class="field" style="flex:1;min-width:220px">
                <span>Fetch markdown URL</span>
                <input
                  placeholder="https://example.com/plan.md"
                  .value=${dialog.url}
                  @input=${(e: Event) => this.updateImport({ url: (e.target as HTMLInputElement).value })}
                >
              </label>
              <button class="btn" @click=${this.fetchImportUrl} ?disabled=${dialog.fetching}>
                ${dialog.fetching ? 'Fetching…' : 'Fetch'}
              </button>
            </div>
            <div class="row-actions">
              <label class="field" style="min-width:220px">
                <span>Source name</span>
                <input
                  .value=${dialog.sourceName}
                  @input=${(e: Event) => this.updateImport({ sourceName: (e.target as HTMLInputElement).value })}
                >
              </label>
              <label class="field">
                <span>Mode</span>
                <select
                  .value=${dialog.mode}
                  @change=${(e: Event) => this.updateImport({ mode: (e.target as HTMLSelectElement).value })}
                >
                  <option value="auto">Auto (detect)</option>
                  <option value="checkbox">Checkboxes</option>
                  <option value="numbered">Numbered list</option>
                  <option value="sections">Sections (headings)</option>
                  <option value="document">Whole document</option>
                </select>
              </label>
              <button class="btn" @click=${this.previewImport} ?disabled=${dialog.loading}>
                ${dialog.loading ? 'Previewing…' : 'Preview tasks'}
              </button>
            </div>
            <label class="field">
              <span>Markdown source</span>
              <textarea
                class="code"
                style="min-height:150px"
                placeholder="# Plan&#10;&#10;- [ ] First task&#10;- [ ] Second task"
                .value=${dialog.content}
                @input=${(e: Event) =>
                  this.updateImport({
                    content: (e.target as HTMLTextAreaElement).value,
                    preview: null,
                    selected: [],
                  })}
              ></textarea>
            </label>
            ${preview
              ? html`
                  <div class="switch-row">
                    <div>
                      <strong>${tasks.length} task${tasks.length === 1 ? '' : 's'} found</strong>
                      <p>${preview.completed || 0} already completed. Source: ${preview.source?.name || dialog.sourceName}</p>
                    </div>
                    <label>
                      <input
                        type="checkbox"
                        .checked=${dialog.includeCompleted}
                        @change=${this.toggleIncludeCompleted}
                      >
                      Include completed
                    </label>
                  </div>
                  <div class="switch-row">
                    <div>
                      <strong>Add as</strong>
                      <p>One handoff per task, or one combined handoff with steps.</p>
                    </div>
                    <select
                      .value=${dialog.addMode}
                      @change=${(e: Event) =>
                        this.updateImport({
                          addMode: (e.target as HTMLSelectElement).value as 'files' | 'substeps',
                        })}
                    >
                      <option value="files">Separate handoffs</option>
                      <option value="substeps" ?disabled=${dialog.selected.length < 2}>Combined steps handoff</option>
                    </select>
                  </div>
                  <div class="switch-row">
                    <div>
                      <strong>Add enabled</strong>
                      <p>Uncheck to add the new handoffs paused.</p>
                    </div>
                    <label>
                      <input
                        type="checkbox"
                        .checked=${dialog.enabled}
                        @change=${(e: Event) =>
                          this.updateImport({ enabled: (e.target as HTMLInputElement).checked })}
                      >
                      Enabled
                    </label>
                  </div>
                  <div class="preview-list">
                    ${tasks.map((task) => {
                      const blocked = task.completed && !dialog.includeCompleted;
                      const checked = dialog.selected.includes(task.index);
                      return html`
                        <label class="import-row ${blocked ? 'is-disabled' : ''}">
                          <input
                            type="checkbox"
                            .checked=${checked}
                            ?disabled=${blocked}
                            @change=${() => this.toggleImportTask(task)}
                          >
                          <div class="upload-row-main">
                            <strong>${task.index + 1}. ${task.title}</strong>
                            <span class="muted">
                              ${importKindLabel(task.kind)} · lines ${task.start_line}–${task.end_line}${task.section ? ` · ${task.section}` : ''}
                              ${task.completed ? ' · completed' : ''}
                            </span>
                          </div>
                        </label>
                      `;
                    })}
                  </div>
                `
              : nothing}
          </div>
          <div class="modal-foot">
            <button class="btn" @click=${() => (this.importDialog = null)} ?disabled=${dialog.saving}>Cancel</button>
            <button
              class="btn btn-primary"
              @click=${this.commitImport}
              ?disabled=${dialog.saving || !preview || !dialog.selected.length}
            >${dialog.saving ? 'Adding…' : `Add ${dialog.selected.length || ''} selected`}</button>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    const active = activeRunner();
    const runnerId = this.currentRunnerId();
    const allFiles = queueState.getFiles(runnerId);
    const query = this.filter.trim().toLowerCase();
    const files = allFiles.filter((file) => {
      return (
        !query ||
        file.filename.toLowerCase().includes(query) ||
        file.title.toLowerCase().includes(query)
      );
    });
    const hasEnabled = allFiles.some((file) => file.enabled);
    const runners = runnersStore.get().runners;
    const enabledCount = allFiles.filter((file) => file.enabled).length;
    return html`
      <input
        id="queueFileInput"
        type="file"
        accept=".md,text/markdown"
        multiple
        style="display:none"
        @change=${this.onFileInputChange}
      >
      <div class="drop-overlay" ?hidden=${!this.dragOverFiles}>Drop markdown files to add handoffs</div>
      <div class="page-head">
        <div>
          <p class="eyebrow">Queue</p>
          <h1>Handoffs</h1>
          <p class="page-sub">
            Each saved runner keeps its own queue and configuration. Only one run executes at a time.
          </p>
        </div>
        <div class="head-actions">
          <button class="btn" type="button" ?disabled=${this.runActive || this.loading || queueState.loading} @click=${this.refreshQueue}>Refresh</button>
          ${this.runActive
            ? html`<button class="btn btn-danger" type="button" @click=${this.stopQueue}>Stop run</button>`
            : html`<button class="btn btn-primary" type="button" @click=${this.runQueue} ?disabled=${!hasEnabled || Boolean(runnersStore.get().busy.create)}>▶ Run queue</button>`}
        </div>
      </div>

      <section class="card">
        <div class="queue-toolbar">
          <div class="runner-control">
            <span class="control-label">Runner</span>
            <div class="runner-row">
              <select class="runner-select" aria-label="Runner" @change=${this.handleRunnerChange} ?disabled=${this.runActive}>
                ${runners.map(
                  (runner) =>
                    html`<option value=${runner.id} ?selected=${runner.id === runnerId}>
                      ${runner.name}${runner.is_default ? '' : ` (${runner.enabled_count}/${runner.queue_count})`}
                    </option>`
                )}
              </select>
              <button
                class="icon-btn"
                type="button"
                @click=${() => (this.runnerMenuOpen = !this.runnerMenuOpen)}
                title="Runner settings"
                aria-label="Runner settings"
                aria-expanded=${this.runnerMenuOpen ? 'true' : 'false'}
              >⚙</button>
              ${this.runnerMenuOpen ? this.renderRunnerMenu() : ''}
            </div>
            <span class="runner-meta">
              ${active
                ? `${active.enabled_count} enabled of ${active.queue_count} handoff${active.queue_count === 1 ? '' : 's'}`
                : ''}
            </span>
          </div>
          <div class="toolbar-actions">
            <button class="btn" type="button" @click=${this.triggerFilePicker} ?disabled=${this.runActive}>Choose files</button>
            <button class="btn" type="button" @click=${this.openNewHandoff} ?disabled=${this.runActive}>+ New handoff</button>
            <button class="btn" type="button" @click=${this.openImportDialog} ?disabled=${this.runActive}>Import tasks</button>
          </div>
        </div>

        <div class="list-toolbar">
          <label class="search">
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="Filter handoffs"
              aria-label="Filter handoffs"
              .value=${this.filter}
              @input=${(e: Event) => (this.filter = (e.target as HTMLInputElement).value)}
            >
            ${this.filter
              ? html`<button class="search-clear" type="button" title="Clear filter" aria-label="Clear filter" @click=${() => (this.filter = '')}>✕</button>`
              : nothing}
          </label>
          <span class="list-count">
            ${allFiles.length
              ? `${files.length} shown · ${enabledCount} enabled of ${allFiles.length}`
              : 'No handoffs'}
          </span>
        </div>

        ${!hasEnabled && allFiles.length
          ? html`<div class="notice is-warn">No handoff enabled — enable at least one file to run this runner's queue.</div>`
          : nothing}
        ${queueState.error
          ? html`<div class="notice is-error">Error: ${queueState.error}</div>`
          : nothing}
        ${runnersStore.get().error
          ? html`<div class="notice is-error">Error: ${runnersStore.get().error}</div>`
          : nothing}

        <div
          class="tree ${this.dragOver ? 'dragover' : ''}"
          @queue-row-move=${this.handleMove}
          @queue-row-toggle=${this.handleToggle}
          @queue-row-delete=${this.handleDelete}
          @queue-row-run=${this.handleRun}
          @queue-row-preview=${this.handlePreviewRow}
          @queue-row-edit=${this.handleEditRow}
          @queue-row-github-readonly=${this.handleGithubReadonly}
          @queue-row-parser-change=${this.handleParserChange}
          @queue-row-drop=${this.handleDropRow}
          @queue-row-steps-update=${this.handleStepsUpdate}
          @dragover=${(e: DragEvent) => { e.preventDefault(); this.dragOver = true; }}
          @dragleave=${() => (this.dragOver = false)}
          @drop=${this.handleDrop}
        >
          ${this.loading || queueState.loading
            ? html`<div class="spinner">Loading queue…</div>`
            : files.length
              ? files.map(
                  (file, index) =>
                    html`<queue-row .file=${file} .index=${index} .total=${files.length} .isRunning=${this.runActive}></queue-row>`
                )
              : allFiles.length && query
                ? html`
                    <div class="empty">
                      <h3>No handoffs match “${this.filter.trim()}”</h3>
                      <p>Try a different filename or title, or clear the filter.</p>
                      <div class="empty-actions">
                        <button class="btn btn-small" type="button" @click=${() => (this.filter = '')}>Clear filter</button>
                      </div>
                    </div>
                  `
                : html`
                    <div class="empty">
                      <h3>Queue empty</h3>
                      <p>Drop markdown handoffs here, choose files from disk, or create a new handoff.</p>
                      <div class="empty-actions">
                        <button class="btn btn-small" type="button" ?disabled=${this.runActive} @click=${this.triggerFilePicker}>Choose files</button>
                        <button class="btn btn-small btn-primary" type="button" ?disabled=${this.runActive} @click=${this.openNewHandoff}>+ New handoff</button>
                      </div>
                    </div>
                  `}
        </div>
      </section>
      ${this.renderUploadDialog()}
      ${this.renderNewDialog()}
      ${this.renderFileDialog()}
      ${this.renderImportDialog()}
    `;
  }
}
