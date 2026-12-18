import { LitElement, html, css, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { api } from '../services/api';
import {
  currentModelSource,
  filteredLocalModels,
  filteredSearchResults,
  fitLabel,
  formatModelFile,
  isDownloadActive,
  isModelDownloaded,
  modelDisplayFiles,
  modelQuantization,
  modelsActions,
  modelsStore,
  shouldShowDownloadCard,
  type ModelsState,
} from '../state/models-state';
import type { ModelDownloadManifest, ModelFile } from '../types/api';
import { formatBytes, relativeTime } from '../utils/format';

type ModelsView = 'local' | 'browse' | 'downloads';

function toast(message: string, type = 'info') {
  window.dispatchEvent(new CustomEvent('toast', { detail: { message, type }, bubbles: true, composed: true }));
}

function basename(path?: string | null): string {
  return String(path || '').split(/[\\/]/).pop() || String(path || '');
}

function formatSpeed(speed?: number | null): string {
  const value = Number(speed || 0);
  return value > 0 ? ` · ${formatBytes(value)}/s` : '';
}

function formatEta(eta?: number | null): string {
  if (eta == null || !Number.isFinite(Number(eta))) return '';
  const total = Math.max(0, Math.round(Number(eta)));
  if (total < 60) return ` · ETA ${total}s`;
  return ` · ETA ${Math.floor(total / 60)}m ${total % 60}s`;
}

function safeHttpUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  return /^https?:\/\//i.test(value) ? value : '';
}

@customElement('models-panel')
export class ModelsPanel extends LitElement {
  static styles = css`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:white; }
    .btn-small { padding:5px 9px; font-size:12px; }
    .btn-danger { color:var(--red, #c00); }
    .link-btn { border:none; background:transparent; color:var(--accent); cursor:pointer; padding:2px 0; font-size:12px; text-decoration:none; }
    .link-btn:hover { text-decoration:underline; }
    .models-nav { display:flex; gap:6px; flex-wrap:wrap; border-bottom:1px solid var(--border); margin-bottom:16px; padding-bottom:8px; }
    .models-nav button { padding:6px 12px; border-radius:999px; border:1px solid transparent; background:transparent; color:var(--text-secondary); cursor:pointer; font-size:12.5px; font-weight:550; }
    .models-nav button:hover { background:var(--surface-2, rgba(120,120,128,.1)); color:var(--text); }
    .models-nav button.is-active { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); border-color:var(--accent); }
    .models-nav .count { font-size:11px; opacity:.75; margin-left:4px; }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:12px; padding:16px; box-shadow:var(--shadow-sm, none); display:grid; gap:12px; }
    .card-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap; }
    .card-head h2 { margin:0; font-size:17px; }
    .card-head p { margin:4px 0 0; color:var(--text-secondary); font-size:12.5px; }
    .head-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .search { display:flex; align-items:center; gap:6px; padding:5px 9px; border:1px solid var(--border); border-radius:8px; background:var(--bg); }
    .search input { border:none; background:transparent; outline:none; color:var(--text); min-width:170px; }
    .search-row { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
    .search-row .search { flex:1; min-width:220px; }
    select { padding:6px 8px; border-radius:7px; border:1px solid var(--border); background:var(--bg); color:var(--text); }
    .local-list { display:grid; gap:8px; }
    .source-manager { display:flex; align-items:center; gap:7px; flex-wrap:wrap; padding:9px 10px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.04)); font-size:12px; }
    .source-manager > span.label { color:var(--text-secondary); font-weight:600; }
    .source-chip { display:inline-flex; align-items:center; gap:6px; padding:3px 7px; border:1px solid var(--border); border-radius:999px; background:var(--bg); }
    .source-chip.is-disabled { opacity:.75; }
    .dot { width:7px; height:7px; border-radius:50%; background:var(--green, #16803c); flex:none; }
    .dot.is-off { background:var(--muted, #999); }
    .dot.is-error { background:var(--red, #c00); }
    .source-error { color:var(--red, #c00); font-size:11px; }
    .filters { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .result-count { color:var(--text-secondary); font-size:12px; margin-left:auto; }
    .status-line { min-height:18px; font-size:12.5px; color:var(--text-secondary); }
    .status-line.is-error { color:var(--red, #c00); }
    .result-list { display:grid; gap:8px; }
    .model-result { display:flex; align-items:center; gap:10px; width:100%; text-align:left; padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); color:var(--text); cursor:pointer; }
    .model-result:hover, .model-result:focus-visible { border-color:var(--accent); outline:none; }
    .model-result-main { flex:1; min-width:0; display:grid; gap:3px; }
    .model-result-main strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; }
    .model-result-main span { color:var(--text-secondary); font-size:11.5px; }
    .badge { padding:2px 6px; border-radius:4px; background:rgba(120,120,128,.14); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-warn { background:var(--amber-soft, rgba(245,158,11,.15)); color:var(--amber, #b45309); }
    .badge.is-ok { background:var(--green-soft, rgba(22,128,60,.13)); color:var(--green, #16803c); }
    .badge.is-bad { background:var(--red-soft, rgba(220,38,38,.13)); color:var(--red, #c00); }
    .badge.is-steps { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); }
    .detail-head { display:flex; flex-direction:column; gap:5px; padding-bottom:9px; border-bottom:1px solid var(--border); }
    .detail-head h3 { margin:0; font-size:16px; overflow-wrap:anywhere; }
    .detail-meta { color:var(--text-secondary); font-size:12px; }
    .file-list { display:grid; gap:8px; }
    .file-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); }
    .file-row.is-recommended { border-color:var(--accent); }
    .file-main { flex:1; min-width:0; display:grid; gap:3px; }
    .file-main strong { font-size:12.5px; overflow-wrap:anywhere; }
    .file-main span { color:var(--text-secondary); font-size:11.5px; }
    .rec { display:inline-block; padding:1px 5px; border-radius:4px; background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); font-size:10px; margin-left:5px; }
    .fit { font-size:11px; white-space:nowrap; }
    .fit.is-ok { color:var(--green, #16803c); }
    .fit.is-warn { color:var(--amber, #b45309); }
    .fit.is-muted { color:var(--text-secondary); }
    .load-more { display:flex; justify-content:center; padding-top:4px; }
    .empty { text-align:center; padding:30px 18px; color:var(--text-secondary); display:grid; gap:8px; justify-items:center; }
    .empty h3 { color:var(--text); margin:0; font-size:15px; }
    .empty p { max-width:520px; line-height:1.5; font-size:12.5px; }
    .error-box { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 11px; border:1px solid rgba(220,38,38,.3); border-radius:8px; background:var(--red-soft, rgba(220,38,38,.08)); color:var(--red, #c00); font-size:12.5px; }
    .spinner { color:var(--text-secondary); font-size:12.5px; padding:12px; text-align:center; }
    .download-card { border:1px solid var(--border); border-radius:12px; padding:13px 14px; background:var(--surface, var(--bg)); display:grid; gap:9px; margin-bottom:16px; }
    .download-head { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .download-head strong { overflow-wrap:anywhere; }
    .download-line { color:var(--text-secondary); font-size:12px; line-height:1.5; }
    .progress-track { height:7px; border-radius:999px; background:rgba(120,120,128,.18); overflow:hidden; }
    .progress-fill { height:100%; border-radius:999px; background:var(--accent); transition:width .25s ease; }
    .progress-fill.is-done { background:var(--green, #16803c); }
    .progress-fill.is-error { background:var(--red, #c00); }
    .progress-fill.is-cancelled { background:var(--amber, #b45309); }
    .download-actions { display:flex; gap:8px; flex-wrap:wrap; }
    .manifest-list { display:grid; gap:9px; }
    .manifest-row { display:flex; align-items:center; gap:10px; padding:11px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); }
    .manifest-main { flex:1; min-width:0; display:grid; gap:3px; }
    .manifest-main strong { font-size:13px; overflow-wrap:anywhere; }
    .manifest-main span { color:var(--text-secondary); font-size:11.5px; overflow-wrap:anywhere; }
    .manifest-actions { display:flex; gap:6px; align-items:center; flex-wrap:wrap; flex:none; }
    @media (max-width: 760px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .file-row, .manifest-row { flex-wrap:wrap; }
      .result-count { margin-left:0; }
    }
  `;

  @state() view: ModelsView = 'local';
  @state() vramMb = 0;
  @state() llamaCtx = 8192;
  private unsubscribe?: () => void;
  private searchTimer?: number;

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribe = modelsStore.subscribe(() => this.requestUpdate());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribe?.();
    if (this.searchTimer) {
      window.clearTimeout(this.searchTimer);
      this.searchTimer = undefined;
    }
  }

  async firstUpdated() {
    await Promise.all([modelsActions.loadModelsTab(), this.loadContext()]);
  }

  private async loadContext() {
    const [settingsRes, stateRes] = await Promise.allSettled([
      api.getSettingsValues(),
      api.getState(),
    ]);
    if (settingsRes.status === 'fulfilled') {
      const ctx = Number(settingsRes.value?.llama_ctx);
      this.llamaCtx = Number.isFinite(ctx) && ctx > 0 ? ctx : 8192;
    }
    if (stateRes.status === 'fulfilled') {
      const gpu = stateRes.value?.gpu || {};
      const vram = Number(gpu.vram_mb ?? gpu.vramMb ?? 0);
      this.vramMb = Number.isFinite(vram) ? vram : 0;
    }
  }

  private async refresh() {
    await Promise.all([modelsActions.loadModelsTab({ force: true }), this.loadContext()]);
    const state = modelsStore.get();
    if (state.sourcesError || state.localError || state.downloadsError) {
      toast(state.sourcesError || state.localError || state.downloadsError || 'Models refresh failed.', 'error');
    } else {
      toast('Models refreshed.', 'info');
    }
  }

  private goPlugins() {
    this.dispatchEvent(
      new CustomEvent('navigate-tab', {
        detail: { tab: 'settings', section: 'settings-plugins' },
        bubbles: true,
        composed: true,
      })
    );
  }

  private async selectModelPath(path: string) {
    const ok = await modelsActions.selectModelPath(path);
    if (ok) {
      toast(`Selected ${basename(path)}.`, 'success');
      await this.loadContext();
    } else {
      toast(modelsStore.get().lastError || 'Could not select the model.', 'error');
    }
  }

  private localSearch(e: Event) {
    modelsActions.setLocalSearch((e.target as HTMLInputElement).value);
  }

  private localSort(e: Event) {
    modelsActions.setLocalSort((e.target as HTMLSelectElement).value as any);
  }

  private browseQueryInput(e: Event) {
    modelsActions.setQuery((e.target as HTMLInputElement).value);
    if (this.searchTimer) window.clearTimeout(this.searchTimer);
    this.searchTimer = window.setTimeout(() => {
      this.searchTimer = undefined;
      void modelsActions.searchModels({ reset: true });
    }, 350);
  }

  private async browseSearchNow() {
    if (this.searchTimer) {
      window.clearTimeout(this.searchTimer);
      this.searchTimer = undefined;
    }
    await modelsActions.searchModels({ reset: true });
  }

  private browseSort(e: Event) {
    modelsActions.setSort((e.target as HTMLSelectElement).value);
    void this.browseSearchNow();
  }

  private async changeSource(e: Event) {
    const sourceId = (e.target as HTMLSelectElement).value;
    await modelsActions.selectSource(sourceId);
  }

  private async openDetail(repoId: string) {
    await modelsActions.openModelDetail(repoId);
  }

  private async toggleSource(sourceId: string, enabled: boolean, name: string) {
    const ok = await modelsActions.setModelSourceEnabled(sourceId, enabled);
    if (ok) toast(`${name} ${enabled ? 'enabled' : 'disabled'}.`, 'success');
    else toast(modelsStore.get().pluginsError || 'Could not update the model source.', 'error');
  }

  private async startDownload(repoId: string, filename: string) {
    const result = await modelsActions.startModelDownload(repoId, filename);
    if (result) toast(`Downloading ${filename}…`, 'info');
    else toast(modelsStore.get().downloadError || 'Could not start the download.', 'error');
  }

  private async useExisting(filename: string) {
    await modelsActions.loadLocalModels();
    const state = modelsStore.get();
    const local = state.localModels.find((model) => String(model.path).endsWith(filename));
    const fallback =
      state.selectedModelPath && state.selectedModelPath.endsWith(filename)
        ? state.selectedModelPath
        : state.download?.path && state.download.path.endsWith(filename)
          ? state.download.path
          : '';
    const path = local?.path || fallback;
    if (!path) {
      toast('That file is not in the local model list yet. Refresh and try again.', 'info');
      return;
    }
    await this.selectModelPath(path);
  }

  private manifestFor(repoId: string, filename: string): ModelDownloadManifest | null {
    return (
      modelsStore
        .get()
        .downloads.find(
          (entry) =>
            !entry.orphan &&
            entry.repo === repoId &&
            (entry.files || []).includes(filename) &&
            entry.state !== 'done'
        ) || null
    );
  }

  private async cancelDownload() {
    const result = await modelsActions.cancelModelDownload();
    if (result) toast('Cancelling model download…', 'info');
    else toast(modelsStore.get().downloadError || 'Could not cancel the download.', 'error');
  }

  private async resumeActiveDownload() {
    const download = modelsStore.get().download;
    if (!download.repo || !download.file) return;
    const result = await modelsActions.startModelDownload(
      download.repo,
      download.file,
      download.source_id || undefined
    );
    if (result) toast(`Resuming ${download.file}…`, 'info');
    else toast(modelsStore.get().downloadError || 'Could not resume the download.', 'error');
  }

  private async resumeManifest(manifest: ModelDownloadManifest) {
    const result = await modelsActions.resumeDownload(manifest);
    if (result) toast(`Resuming ${manifest.repo || 'download'}…`, 'info');
    else toast(modelsStore.get().downloadError || 'Could not resume the download.', 'error');
  }

  private async deleteManifest(manifest: ModelDownloadManifest) {
    const path = manifest.manifest || manifest.path || '';
    if (!path) return;
    const label = manifest.orphan ? basename(manifest.path) : manifest.repo || 'download record';
    if (!confirm(`Delete ${label} and its partial files? The model folder is not otherwise changed.`)) return;
    const ok = await modelsActions.deleteDownload(path);
    if (ok) toast('Saved download deleted.', 'success');
    else toast(modelsStore.get().downloadsError || 'Could not delete the download.', 'error');
  }

  private renderSourceManager() {
    const state = modelsStore.get();
    if (state.pluginsLoading && !state.pluginsLoaded) {
      return html`<div class="source-manager"><span class="muted">Loading model sources…</span></div>`;
    }
    if (state.pluginsError) {
      return html`
        <div class="source-manager">
          <span class="source-error">${state.pluginsError}</span>
          <button class="link-btn" type="button" @click=${() => modelsActions.loadModelPlugins()}>Retry</button>
        </div>
      `;
    }
    if (!state.modelPlugins.length) return nothing;
    return html`
      <div class="source-manager">
        <span class="label">Model sources</span>
        ${state.modelPlugins.map((plugin) => html`
          <span class="source-chip ${plugin.enabled ? '' : 'is-disabled'}">
            <span class="dot ${!plugin.enabled ? 'is-off' : !plugin.healthy ? 'is-error' : ''}"></span>
            <span>${plugin.name}</span>
            ${plugin.enabled
              ? html`
                  <button class="link-btn" type="button" @click=${this.goPlugins}>Configure</button>
                  <button class="link-btn" type="button" @click=${() => this.toggleSource(plugin.id, false, plugin.name)}>Disable</button>
                `
              : html`
                  <button class="link-btn" type="button" @click=${() => this.toggleSource(plugin.id, true, plugin.name)}>Enable</button>
                  <button class="link-btn" type="button" @click=${this.goPlugins}>Configure</button>
                `}
            ${!plugin.healthy && plugin.error
              ? html`<span class="source-error" title=${plugin.error}>unhealthy</span>`
              : nothing}
          </span>
        `)}
      </div>
    `;
  }

  private renderDownloadCard(state: ModelsState) {
    const download = state.download;
    const show = shouldShowDownloadCard(download) || Boolean(state.downloadError);
    if (!show) return nothing;
    const active = isDownloadActive(download);
    const status = String(download.state || '');
    const percent = Number(download.percent || 0);
    const fillClass = status === 'done' ? 'is-done' : status === 'error' ? 'is-error' : status === 'cancelled' ? 'is-cancelled' : '';
    const selected = Boolean(download.path && state.selectedModelPath === download.path);
    return html`
      <div class="download-card" role="status" aria-live="polite">
        <div class="download-head">
          <strong>${download.repo ? `${download.repo}${download.file ? ` · ${download.file}` : ''}` : 'Model download'}</strong>
          ${status ? html`<span class="badge ${status === 'done' ? 'is-ok' : status === 'error' ? 'is-bad' : status === 'cancelled' ? 'is-warn' : 'is-steps'}">${status}</span>` : nothing}
        </div>
        <div class="download-line">
          ${download.message || 'Preparing download…'}
          ${download.percent != null ? ` · ${download.percent}%` : ''}
          ${download.bytes && download.total ? ` · ${formatBytes(download.bytes)} / ${formatBytes(download.total)}` : ''}
          ${formatSpeed(download.speed)}${formatEta(download.eta)}
        </div>
        <div class="progress-track">
          <div class="progress-fill ${fillClass}" style=${`width:${Math.max(0, Math.min(100, percent))}%`}></div>
        </div>
        ${state.downloadError ? html`<div class="error-box"><span>${state.downloadError}</span></div>` : nothing}
        <div class="download-actions">
          ${active
            ? html`<button class="btn btn-small" type="button" @click=${this.cancelDownload}>Cancel</button>`
            : nothing}
          ${!active && (status === 'cancelled' || status === 'error') && download.repo && download.file
            ? html`<button class="btn btn-small btn-primary" type="button" @click=${this.resumeActiveDownload}>Resume</button>`
            : nothing}
          ${status === 'done' && download.path
            ? html`<button class="btn btn-small ${selected ? '' : 'btn-primary'}" type="button" ?disabled=${selected} @click=${() => this.selectModelPath(download.path!)}>${selected ? 'Selected' : 'Use model'}</button>`
            : nothing}
        </div>
      </div>
    `;
  }

  private renderLocalView(state: ModelsState) {
    const models = filteredLocalModels(state);
    const totalBytes = state.localModels.reduce((sum, model) => sum + Number(model.size || 0), 0);
    let summary: string;
    if (state.localLoading && !state.localLoaded) summary = 'Scanning for GGUF files…';
    else if (state.localError && !state.localModels.length) summary = 'Could not scan for local GGUF files.';
    else if (!state.localModels.length) summary = 'No GGUF files found in your models folders.';
    else summary = `${state.localModels.length} GGUF file${state.localModels.length === 1 ? '' : 's'} · ${formatBytes(totalBytes)} total`;
    return html`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Local models</h2>
            <p>${summary}</p>
          </div>
          <div class="head-actions">
            <div class="search">
              <span aria-hidden="true">🔍</span>
              <input
                type="search"
                placeholder="Search local models"
                aria-label="Search local models"
                .value=${state.localSearch}
                @input=${this.localSearch}
              >
            </div>
            <select aria-label="Sort local models" .value=${state.localSort} @change=${this.localSort}>
              <option value="name">Name (A-Z)</option>
              <option value="size-asc">Size (smallest first)</option>
              <option value="size-desc">Size (largest first)</option>
            </select>
          </div>
        </div>
        ${state.localDirs.length
          ? html`<div class="status-line">Folders: ${state.localDirs.join(' · ')}</div>`
          : nothing}
        ${state.localError
          ? html`
              <div class="error-box">
                <span>${state.localError}</span>
                <button class="btn btn-small" type="button" @click=${() => modelsActions.loadLocalModels()}>Retry</button>
              </div>
            `
          : nothing}
        ${state.localLoading && !state.localLoaded
          ? html`<div class="spinner">Scanning for GGUF files…</div>`
          : !state.localModels.length
            ? html`
                <div class="empty">
                  <h3>No GGUF models yet</h3>
                  <p>Download one from a model source, drop files into your models folder, or select a model path in Settings.</p>
                  <button class="btn btn-small" type="button" @click=${() => (this.view = 'browse')}>Browse models</button>
                </div>
              `
            : !models.length
              ? html`
                  <div class="empty">
                    <h3>No local models match “${state.localSearch}”</h3>
                    <button class="btn btn-small" type="button" @click=${() => modelsActions.setLocalSearch('')}>Clear search</button>
                  </div>
                `
              : html`
                  <div class="local-list">
                    ${models.map((model) => html`
                      <model-card
                        .model=${model}
                        .selected=${Boolean(state.selectedModelPath && state.selectedModelPath === model.path)}
                        @model-use=${(e: CustomEvent<{ path: string }>) => this.selectModelPath(e.detail.path)}
                      ></model-card>
                    `)}
                  </div>
                `}
      </section>
    `;
  }

  private renderModelDetail(state: ModelsState) {
    const source = currentModelSource(state);
    if (state.detailLoading) {
      return html`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${() => modelsActions.closeModelDetail()}>← Back to results</button>
          <div class="spinner" style="text-align:left;padding-left:0">Loading model files…</div>
        </div>
      `;
    }
    if (state.detailError) {
      return html`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${() => modelsActions.closeModelDetail()}>← Back to results</button>
        </div>
        <div class="error-box">
          <span>${state.detailError}</span>
          <button class="btn btn-small" type="button" @click=${() => this.openDetail(state.detailRepo)}>Retry</button>
        </div>
      `;
    }
    const detail = state.detail;
    if (!detail) return nothing;
    const files = modelDisplayFiles(detail.files || []);
    const sourceUrl = safeHttpUrl(detail.url);
    const downloadActive = isDownloadActive(state.download);
    return html`
      <div class="detail-head">
        <button class="link-btn" type="button" @click=${() => modelsActions.closeModelDetail()}>← Back to results</button>
        <h3>${detail.id}</h3>
        <div class="detail-meta">
          ${detail.license || 'License unknown'} · ${detail.pipeline_tag || 'GGUF model'} ·
          ${Number(detail.downloads || 0).toLocaleString()} downloads
          ${detail.gated ? html`<span class="badge is-warn" style="margin-left:6px">Gated</span>` : nothing}
        </div>
        ${sourceUrl
          ? html`<a class="link-btn" href=${sourceUrl} target="_blank" rel="noreferrer">Open on ${source?.name || 'source'} ↗</a>`
          : nothing}
      </div>
      <div class="file-list">
        ${files.length
          ? files.map((file) => {
              const downloaded = isModelDownloaded(state.selectedModelPath, file.name);
              const existingLocal = state.localModels.find((model) => String(model.path).endsWith(file.name));
              const manifest = this.manifestFor(detail.id, file.name);
              const activeThis = downloadActive && state.download.repo === detail.id && state.download.file === file.name;
              const fit = fitLabel(file.groupSize, this.vramMb, this.llamaCtx);
              const disable = file.is_mmproj || state.downloadLoading || (downloadActive && !downloaded);
              const label = downloaded
                ? 'Use existing'
                : file.is_mmproj
                  ? 'Projector'
                  : activeThis
                    ? 'Downloading…'
                    : manifest
                      ? 'Resume'
                      : 'Download';
              return html`
                <div class="file-row ${file.name === detail.recommended ? 'is-recommended' : ''}">
                  <div class="file-main">
                    <strong>
                      ${file.name}${file.name === detail.recommended ? html`<span class="rec">Recommended</span>` : ''}
                    </strong>
                    <span>
                      ${formatModelFile(file)}
                      ${file.groupFiles.length > 1 ? ` · ${file.groupFiles.length} shards · ${formatBytes(file.groupSize)}` : ''}
                    </span>
                  </div>
                  <span class="fit ${fit.className}">${fit.text}</span>
                  <button
                    class="btn btn-small ${downloaded ? '' : 'btn-primary'}"
                    type="button"
                    ?disabled=${disable}
                    @click=${() => {
                      if (downloaded) {
                        if (existingLocal) void this.selectModelPath(existingLocal.path);
                        else void this.useExisting(file.name);
                      } else if (manifest) {
                        void this.resumeManifest(manifest);
                      } else {
                        void this.startDownload(detail.id, file.name);
                      }
                    }}
                  >${label}</button>
                </div>
              `;
            })
          : html`<div class="empty"><h3>No downloadable files</h3><p>This repository did not list any GGUF files.</p></div>`}
      </div>
    `;
  }

  private renderBrowseView(state: ModelsState) {
    if (state.sourcesLoading && !state.sourcesLoaded) {
      return html`<section class="card"><div class="spinner">Loading model sources…</div></section>`;
    }
    if (state.sourcesError) {
      return html`
        <section class="card">
          <div class="error-box">
            <span>${state.sourcesError}</span>
            <button class="btn btn-small" type="button" @click=${() => modelsActions.loadModelSources()}>Retry</button>
          </div>
        </section>
      `;
    }
    if (!state.sources.length) {
      return html`
        <section class="card">
          <div class="empty">
            <h3>No model sources enabled</h3>
            <p>Enable Hugging Face, ModelScope, or another model source in Settings → Plugins to browse and download models.</p>
            <button class="btn btn-small" type="button" @click=${this.goPlugins}>Open Plugins</button>
          </div>
          ${this.renderSourceManager()}
        </section>
      `;
    }
    const source = currentModelSource(state);
    const results = filteredSearchResults(state);
    const quantOptions = Array.from(
      new Set([
        'Q4_K_M',
        'Q5_K_M',
        'Q6_K',
        'Q8_0',
        ...state.results.map((entry) => modelQuantization(entry)).filter(Boolean),
      ])
    );
    let statusText = '';
    if (state.searchLoading) statusText = `Searching ${source?.name || 'model source'}…`;
    else if (state.browserLoaded) {
      statusText =
        `${filteredSearchResults(state).length} model${filteredSearchResults(state).length === 1 ? '' : 's'} found` +
        (filteredSearchResults(state).length !== state.results.length
          ? ` of ${state.results.length} shown`
          : '');
    }
    return html`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Browse models</h2>
            <p>Search an enabled model source and download GGUF files.</p>
          </div>
          <div class="head-actions">
            <select aria-label="Model source" .value=${state.sourceId} @change=${this.changeSource}>
              ${state.sources.map((entry) => html`<option value=${entry.id}>${entry.name}</option>`)}
            </select>
            <button class="btn btn-small" type="button" @click=${this.goPlugins}>Configure sources</button>
          </div>
        </div>
        ${this.renderSourceManager()}
        <div class="search-row">
          <div class="search">
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="Search GGUF models"
              aria-label="Search models"
              .value=${state.query}
              @input=${this.browseQueryInput}
              @keydown=${(e: KeyboardEvent) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  void this.browseSearchNow();
                }
              }}
            >
          </div>
          <select aria-label="Sort models" .value=${state.sort} @change=${this.browseSort}>
            <option value="downloads">Most downloaded</option>
            <option value="likes">Most liked</option>
            <option value="recent">Recently updated</option>
            <option value="size">Size (smallest first)</option>
            <option value="-size">Size (largest first)</option>
          </select>
          <button class="btn btn-small" type="button" ?disabled=${state.searchLoading} @click=${this.browseSearchNow}>
            ${state.searchLoading ? 'Searching…' : 'Search'}
          </button>
        </div>
        <div class="filters">
          <select
            aria-label="Quantization filter"
            .value=${state.quantizationFilter}
            @change=${(e: Event) => modelsActions.setQuantizationFilter((e.target as HTMLSelectElement).value)}
          >
            <option value="">All quantizations</option>
            ${quantOptions.map((quant) => html`<option value=${quant}>${quant}</option>`)}
          </select>
          <select
            aria-label="Fits GPU filter"
            .value=${state.fitsGpuFilter}
            @change=${(e: Event) => modelsActions.setFitsGpuFilter((e.target as HTMLSelectElement).value)}
          >
            <option value="">All sizes</option>
            <option value="true">Fits in GPU memory</option>
            <option value="false">Too large for GPU</option>
          </select>
          <span class="result-count">${state.browserLoaded ? `${results.length} model${results.length === 1 ? '' : 's'} found` : ''}</span>
        </div>
        ${state.searchError
          ? html`
              <div class="error-box">
                <span>${state.searchError}</span>
                <button class="btn btn-small" type="button" @click=${this.browseSearchNow}>Retry</button>
              </div>
            `
          : html`<div class="status-line">${statusText}</div>`}
        ${state.detailRepo
          ? this.renderModelDetail(state)
          : state.searchLoading && !state.results.length
            ? html`<div class="spinner">Searching ${source?.name || 'model source'}…</div>`
            : state.searchError
              ? nothing
              : !state.results.length
                ? html`
                    <div class="empty">
                      <h3>${state.browserLoaded ? 'No models found' : 'Search model source'}</h3>
                      <p>${state.browserLoaded
                        ? 'Try a different search query or source.'
                        : `Search ${source?.name || 'the selected source'} for GGUF repositories.`}</p>
                    </div>
                  `
                : !results.length
                  ? html`
                      <div class="empty">
                        <h3>No models match the current filters</h3>
                        <button class="btn btn-small" type="button" @click=${() => {
                          modelsActions.setQuery('');
                          modelsActions.setQuantizationFilter('');
                          modelsActions.setFitsGpuFilter('');
                          void this.browseSearchNow();
                        }}>Clear filters</button>
                      </div>
                    `
                  : html`
                      <div class="result-list">
                        ${results.map((model) => {
                          const quant = modelQuantization(model);
                          return html`
                            <div
                              class="model-result"
                              role="button"
                              tabindex="0"
                              @click=${() => this.openDetail(model.id)}
                              @keydown=${(e: KeyboardEvent) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  void this.openDetail(model.id);
                                }
                              }}
                            >
                              <div class="model-result-main">
                                <strong title=${model.id}>${model.id}</strong>
                                <span>
                                  ${model.pipeline_tag || 'GGUF'} · ${Number(model.downloads || 0).toLocaleString()} downloads ·
                                  ${Number(model.likes || 0).toLocaleString()} likes
                                </span>
                              </div>
                              ${quant ? html`<span class="badge">${quant}</span>` : nothing}
                              ${model.gated ? html`<span class="badge is-warn">Gated</span>` : nothing}
                              <span aria-hidden="true">›</span>
                            </div>
                          `;
                        })}
                      </div>
                      ${state.hasMore
                        ? html`
                            <div class="load-more">
                              <button
                                class="btn btn-small"
                                type="button"
                                ?disabled=${state.searchLoading}
                                @click=${() => modelsActions.loadMoreModels()}
                              >${state.searchLoading ? 'Loading more…' : 'Load more'}</button>
                            </div>
                          `
                        : nothing}
                    `}
      </section>
    `;
  }

  private renderDownloadsView(state: ModelsState) {
    if (state.downloadsLoading && !state.downloadsLoaded) {
      return html`<section class="card"><div class="spinner">Loading downloads…</div></section>`;
    }
    if (state.downloadsError) {
      return html`
        <section class="card">
          <div class="error-box">
            <span>${state.downloadsError}</span>
            <button class="btn btn-small" type="button" @click=${() => modelsActions.loadDownloads()}>Retry</button>
          </div>
        </section>
      `;
    }
    const manifests = state.downloads;
    const active = isDownloadActive(state.download);
    const hasActive = shouldShowDownloadCard(state.download) || Boolean(state.downloadError);
    if (!hasActive && !manifests.length) {
      return html`
        <section class="card">
          <div class="empty">
            <h3>No saved downloads yet</h3>
            <p>Downloads you start appear here with progress, resume, and cleanup controls.</p>
            <button class="btn btn-small" type="button" @click=${() => (this.view = 'browse')}>Browse models</button>
          </div>
        </section>
      `;
    }
    return html`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Saved downloads</h2>
            <p>Persisted download records and partial files in your models folder.</p>
          </div>
          <button class="btn btn-small" type="button" @click=${() => modelsActions.loadDownloads()}>Refresh</button>
        </div>
        ${manifests.length
          ? html`
              <div class="manifest-list">
                ${manifests.map((manifest) => {
                  const orphan = Boolean(manifest.orphan);
                  const status = orphan ? 'orphan partial' : String(manifest.state || 'unknown');
                  const label = orphan ? basename(manifest.path) : manifest.repo || 'Download';
                  const files = Array.isArray(manifest.files) ? manifest.files : [];
                  const primary = manifest.primary ? basename(manifest.primary) : '';
                  const size = orphan
                    ? formatBytes(Number(manifest.bytes || 0))
                    : manifest.total
                      ? formatBytes(Number(manifest.total))
                      : '';
                  const canResume =
                    !orphan &&
                    status !== 'done' &&
                    Boolean(manifest.repo) &&
                    (files.length > 0 || Boolean(primary)) &&
                    !active &&
                    !state.downloadLoading;
                  const doneSelected =
                    status === 'done' &&
                    Boolean(manifest.primary) &&
                    state.selectedModelPath === manifest.primary;
                  const badgeClass =
                    status === 'done'
                      ? 'is-ok'
                      : status === 'error'
                        ? 'is-bad'
                        : status === 'cancelled' || orphan
                          ? 'is-warn'
                          : 'is-steps';
                  return html`
                    <div class="manifest-row">
                      <div class="manifest-main">
                        <strong>
                          ${label}
                          <span class="badge ${badgeClass}" style="margin-left:6px">${status}</span>
                        </strong>
                        <span>
                          ${!orphan && primary ? `${primary} · ` : ''}${size}
                          ${manifest.updated_at ? ` · ${relativeTime(manifest.updated_at)}` : ''}
                          ${manifest.error ? ` · ${manifest.error}` : ''}
                        </span>
                        ${!orphan && files.length > 1
                          ? html`<span>${files.length} files: ${files.join(', ')}</span>`
                          : nothing}
                      </div>
                      <div class="manifest-actions">
                        ${canResume
                          ? html`<button class="btn btn-small btn-primary" type="button" @click=${() => this.resumeManifest(manifest)}>Resume</button>`
                          : nothing}
                        ${status === 'done' && manifest.primary
                          ? html`<button class="btn btn-small ${doneSelected ? '' : 'btn-primary'}" type="button" ?disabled=${doneSelected} @click=${() => this.selectModelPath(manifest.primary!)}>${doneSelected ? 'Selected' : 'Use'}</button>`
                          : nothing}
                        <button
                          class="btn btn-small btn-danger"
                          type="button"
                          @click=${() => this.deleteManifest(manifest)}
                        >${orphan ? 'Delete' : 'Delete record'}</button>
                      </div>
                    </div>
                  `;
                })}
              </div>
            `
          : html`
              <div class="empty">
                <h3>No saved download records</h3>
                <p>The active download above will appear here as a saved record when it finishes or is cancelled.</p>
              </div>
            `}
      </section>
    `;
  }

  render() {
    const state = modelsStore.get();
    const localCount = state.localModels.length;
    const downloadCount = state.downloads.length + (isDownloadActive(state.download) ? 1 : 0);
    return html`
      <div class="page-head">
        <div>
          <p class="eyebrow">Models</p>
          <h1>Model library</h1>
          <p class="page-sub">Browse local GGUF files, search model sources, and manage downloads for llama.cpp.</p>
        </div>
        <div class="head-actions">
          <button class="btn btn-small" type="button" @click=${this.refresh}>Refresh</button>
        </div>
      </div>

      <nav class="models-nav" role="tablist" aria-label="Models sections">
        <button
          type="button"
          role="tab"
          aria-selected=${this.view === 'local' ? 'true' : 'false'}
          class=${this.view === 'local' ? 'is-active' : ''}
          @click=${() => (this.view = 'local')}
        >Local models<span class="count">${localCount || ''}</span></button>
        <button
          type="button"
          role="tab"
          aria-selected=${this.view === 'browse' ? 'true' : 'false'}
          class=${this.view === 'browse' ? 'is-active' : ''}
          @click=${() => (this.view = 'browse')}
        >Browse models</button>
        <button
          type="button"
          role="tab"
          aria-selected=${this.view === 'downloads' ? 'true' : 'false'}
          class=${this.view === 'downloads' ? 'is-active' : ''}
          @click=${() => (this.view = 'downloads')}
        >Downloads<span class="count">${downloadCount || ''}</span></button>
      </nav>

      ${this.renderDownloadCard(state)}
      ${this.view === 'local'
        ? this.renderLocalView(state)
        : this.view === 'browse'
          ? this.renderBrowseView(state)
          : this.renderDownloadsView(state)}
    `;
  }
}
