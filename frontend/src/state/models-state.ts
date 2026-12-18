import { api } from '../services/api';
import { trackAction } from '../services/diagnostics';
import { appEvents, type SSEClient } from '../services/sse';
import { formatBytes } from '../utils/format';
import { createStore } from './store';
import type {
  LocalModel,
  ModelDetail,
  ModelDownloadManifest,
  ModelDownloadStatus,
  ModelFile,
  ModelSearchResult,
  ModelSource,
  PluginDescriptor,
} from '../types/api';

export const MODELS_SEARCH_LIMIT = 30;

export type LocalModelSort = 'name' | 'size-asc' | 'size-desc';

export type ModelFileGroup = ModelFile & {
  groupSize: number;
  groupFiles: ModelFile[];
};

export type ModelsState = {
  localModels: LocalModel[];
  localDirs: string[];
  selectedModelPath: string;
  localLoading: boolean;
  localLoaded: boolean;
  localError: string | null;
  localSearch: string;
  localSort: LocalModelSort;

  sources: ModelSource[];
  sourcesLoading: boolean;
  sourcesLoaded: boolean;
  sourcesError: string | null;
  sourceId: string;
  sourceSignature: string;

  query: string;
  sort: string;
  skip: number;
  results: ModelSearchResult[];
  hasMore: boolean;
  searchLoading: boolean;
  searchError: string | null;
  browserLoaded: boolean;
  quantizationFilter: string;
  fitsGpuFilter: string;

  detail: ModelDetail | null;
  detailRepo: string;
  detailLoading: boolean;
  detailError: string | null;

  download: ModelDownloadStatus;
  downloadLoading: boolean;
  downloadError: string | null;

  downloads: ModelDownloadManifest[];
  downloadsLoaded: boolean;
  downloadsLoading: boolean;
  downloadsError: string | null;

  modelPlugins: PluginDescriptor[];
  pluginsLoaded: boolean;
  pluginsLoading: boolean;
  pluginsError: string | null;

  lastError: string | null;
};

export const initialModelsState: ModelsState = {
  localModels: [],
  localDirs: [],
  selectedModelPath: '',
  localLoading: false,
  localLoaded: false,
  localError: null,
  localSearch: '',
  localSort: 'name',

  sources: [],
  sourcesLoading: false,
  sourcesLoaded: false,
  sourcesError: null,
  sourceId: '',
  sourceSignature: '',

  query: '',
  sort: 'downloads',
  skip: 0,
  results: [],
  hasMore: false,
  searchLoading: false,
  searchError: null,
  browserLoaded: false,
  quantizationFilter: '',
  fitsGpuFilter: '',

  detail: null,
  detailRepo: '',
  detailLoading: false,
  detailError: null,

  download: {},
  downloadLoading: false,
  downloadError: null,

  downloads: [],
  downloadsLoaded: false,
  downloadsLoading: false,
  downloadsError: null,

  modelPlugins: [],
  pluginsLoaded: false,
  pluginsLoading: false,
  pluginsError: null,

  lastError: null,
};

export const modelsStore = createStore<ModelsState>(initialModelsState);
/** Alias kept for component imports. */
export const modelsState = modelsStore;

export function currentModelSource(state: ModelsState = modelsStore.get()): ModelSource | null {
  return state.sources.find((source) => source.id === state.sourceId) || null;
}

export function isDownloadActive(download: ModelDownloadStatus | null | undefined): boolean {
  return ['resolving', 'downloading', 'verifying', 'cancelling'].includes(String(download?.state || ''));
}

export function shouldShowDownloadCard(download: ModelDownloadStatus | null | undefined): boolean {
  return isDownloadActive(download) || ['done', 'error', 'cancelled'].includes(String(download?.state || ''));
}

export function modelQuantization(model: ModelSearchResult | null | undefined): string {
  const name = String(model?.id || model?.name || '');
  const match = name.match(/(?:IQ|Q)\d+(?:_[A-Z0-9]+)+/i);
  return match ? match[0].toUpperCase() : '';
}

export function modelFitsGpuHeuristic(model: ModelSearchResult | null | undefined): boolean {
  return Boolean(model?.size && Number(model.size) < 8 * 1024 * 1024 * 1024);
}

export function filteredLocalModels(state: ModelsState = modelsStore.get()): LocalModel[] {
  const term = state.localSearch.trim().toLowerCase();
  const models = state.localModels.filter((model) => {
    if (!term) return true;
    return (
      String(model.name || '').toLowerCase().includes(term) ||
      String(model.path || '').toLowerCase().includes(term)
    );
  });
  const sorted = [...models];
  if (state.localSort === 'size-asc') {
    sorted.sort((a, b) => Number(a.size || 0) - Number(b.size || 0));
  } else if (state.localSort === 'size-desc') {
    sorted.sort((a, b) => Number(b.size || 0) - Number(a.size || 0));
  } else {
    sorted.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
  }
  return sorted;
}

export function filteredSearchResults(state: ModelsState = modelsStore.get()): ModelSearchResult[] {
  const term = state.query.trim().toLowerCase();
  return state.results.filter((model) => {
    const id = String(model.id || model.name || '').toLowerCase();
    if (term && !id.includes(term)) return false;
    if (state.quantizationFilter && modelQuantization(model) !== state.quantizationFilter) return false;
    if (
      state.fitsGpuFilter &&
      String(modelFitsGpuHeuristic(model)) !== String(state.fitsGpuFilter)
    ) {
      return false;
    }
    return true;
  });
}

export function modelDisplayFiles(files: ModelFile[] = []): ModelFileGroup[] {
  const seen = new Set<string>();
  const output: ModelFileGroup[] = [];
  for (const file of files || []) {
    if (file.is_mmproj) {
      output.push({ ...file, groupSize: Number(file.size || 0), groupFiles: [file] });
      continue;
    }
    if (file.split && file.shard) {
      const key = file.shard.prefix + '-' + file.shard.count;
      if (seen.has(key)) continue;
      seen.add(key);
      const group = (files || []).filter(
        (entry) =>
          entry.split &&
          entry.shard &&
          entry.shard.prefix === file.shard!.prefix &&
          entry.shard.count === file.shard!.count
      );
      output.push({
        ...file,
        groupSize: group.reduce((sum, entry) => sum + Number(entry.size || 0), 0),
        groupFiles: group,
      });
      continue;
    }
    output.push({ ...file, groupSize: Number(file.size || 0), groupFiles: [file] });
  }
  return output;
}

export function formatModelFile(file: ModelFile): string {
  const splitInfo =
    file.split && file.shard ? 'shard ' + file.shard.index + '/' + file.shard.count : '';
  return [
    file.quant || 'GGUF',
    file.size != null ? formatBytes(file.size) : '',
    splitInfo,
    file.is_mmproj ? 'vision projector' : '',
  ]
    .filter(Boolean)
    .join(' · ');
}

export function isModelDownloaded(
  selectedModelPath: string | null | undefined,
  fileName: string | null | undefined
): boolean {
  if (!selectedModelPath || !fileName) return false;
  return String(selectedModelPath).endsWith(String(fileName));
}

export function fitLabel(
  size: number | null | undefined,
  vramMb: number | null | undefined,
  llamaCtx: number | string | null | undefined
): { text: string; className: string } {
  const vram = Number(vramMb || 0);
  if (!vram || !size) return { text: 'VRAM unknown', className: 'is-muted' };
  const estimated =
    Number(size) +
    512 * 1024 ** 2 +
    ((Number(llamaCtx) || 8192) / 8192) * 512 * 1024 ** 2;
  if (estimated <= vram * 1024 ** 2) return { text: 'Likely fits GPU', className: 'is-ok' };
  if (estimated <= vram * 1024 ** 2 * 1.25) return { text: 'May fit GPU', className: 'is-warn' };
  return { text: 'May exceed VRAM', className: 'is-warn' };
}

let localRequestId = 0;
let sourcesRequestId = 0;
let searchRequestId = 0;
let detailRequestId = 0;

async function loadLocalModels(): Promise<boolean> {
  const stamp = ++localRequestId;
  modelsStore.patch({ localLoading: true, localError: null });
  try {
    const data = await api.getGgufModels();
    if (stamp !== localRequestId) return false;
    modelsStore.patch({
      localModels: Array.isArray(data?.models) ? data.models : [],
      localDirs: Array.isArray(data?.dirs) ? data.dirs : [],
      selectedModelPath: String(data?.selected || ''),
      localLoaded: true,
      localLoading: false,
      localError: null,
    });
    return true;
  } catch (error: any) {
    if (stamp !== localRequestId) return false;
    modelsStore.patch({
      localLoaded: true,
      localLoading: false,
      localError: error?.message || 'Could not load local models.',
    });
    return false;
  }
}

function setLocalSearch(value: string): void {
  modelsStore.patch({ localSearch: value });
}

function setLocalSort(value: LocalModelSort): void {
  modelsStore.patch({ localSort: value });
}

async function loadModelSources(): Promise<boolean> {
  const stamp = ++sourcesRequestId;
  modelsStore.patch({ sourcesLoading: true, sourcesError: null });
  try {
    const data = await api.getModelSources();
    if (stamp !== sourcesRequestId) return false;
    const sources: ModelSource[] = Array.isArray(data?.sources) ? data.sources : [];
    const current = modelsStore.get();
    const signature = sources.map((source) => source.id).join(',');
    const signatureChanged = signature !== current.sourceSignature;
    const currentValid = sources.some((source) => source.id === current.sourceId);
    const sourceId = currentValid ? current.sourceId : sources[0]?.id || '';
    const patch: Partial<ModelsState> = {
      sources,
      sourcesLoaded: true,
      sourcesLoading: false,
      sourcesError: null,
      sourceId,
      sourceSignature: signature,
    };
    if (data?.download) patch.download = data.download as ModelDownloadStatus;
    if (signatureChanged || !currentValid) {
      patch.results = [];
      patch.skip = 0;
      patch.hasMore = false;
      patch.detail = null;
      patch.detailRepo = '';
      patch.detailLoading = false;
      patch.detailError = null;
      patch.searchError = null;
      patch.searchLoading = false;
      patch.browserLoaded = false;
    }
    modelsStore.patch(patch);
    return true;
  } catch (error: any) {
    if (stamp !== sourcesRequestId) return false;
    modelsStore.patch({
      sources: [],
      sourcesLoaded: true,
      sourcesLoading: false,
      sourcesError: error?.message || 'Could not load model sources.',
      sourceId: '',
      sourceSignature: '',
      results: [],
      skip: 0,
      hasMore: false,
      detail: null,
      detailRepo: '',
      detailLoading: false,
      detailError: null,
      searchError: null,
      searchLoading: false,
      browserLoaded: false,
    });
    return false;
  }
}

async function searchModels(
  options: {
    reset?: boolean;
    query?: string;
    sort?: string;
    limit?: number;
  } = {}
): Promise<boolean> {
  const reset = options.reset !== false;
  const state = modelsStore.get();
  const sourceId = state.sourceId;
  if (!sourceId) return false;
  const query = options.query !== undefined ? options.query : state.query;
  const sort = options.sort !== undefined ? options.sort : state.sort;
  const skip = reset ? 0 : state.skip;
  const limit = options.limit ?? MODELS_SEARCH_LIMIT;
  const stamp = ++searchRequestId;
  modelsStore.patch({
    ...(reset ? { query, sort } : {}),
    searchLoading: true,
    searchError: null,
    ...(reset
      ? {
          results: [],
          skip: 0,
          hasMore: false,
          detail: null,
          detailRepo: '',
          detailLoading: false,
          detailError: null,
        }
      : {}),
  });
  try {
    const data = await api.searchModelSource(sourceId, { q: query, sort, skip, limit });
    if (stamp !== searchRequestId) return false;
    const received: ModelSearchResult[] = Array.isArray(data?.models) ? data.models : [];
    const current = modelsStore.get();
    modelsStore.patch({
      results: reset ? received : [...current.results, ...received],
      hasMore: Boolean(data?.has_more),
      skip: skip + received.length,
      searchLoading: false,
      browserLoaded: true,
      searchError: null,
    });
    return true;
  } catch (error: any) {
    if (stamp !== searchRequestId) return false;
    modelsStore.patch({
      searchLoading: false,
      browserLoaded: true,
      searchError: error?.message || 'Could not search models.',
      ...(reset ? { results: [], hasMore: false, skip: 0 } : {}),
    });
    return false;
  }
}

async function loadMoreModels(): Promise<boolean> {
  const state = modelsStore.get();
  if (!state.hasMore || state.searchLoading || !state.sourceId) return false;
  return searchModels({ reset: false });
}

async function selectSource(sourceId: string): Promise<boolean> {
  const current = modelsStore.get();
  if (!current.sources.some((source) => source.id === sourceId)) return false;
  if (current.sourceId === sourceId) return false;
  modelsStore.patch({
    sourceId,
    results: [],
    skip: 0,
    hasMore: false,
    detail: null,
    detailRepo: '',
    detailLoading: false,
    detailError: null,
    searchError: null,
    browserLoaded: false,
  });
  return searchModels({ reset: true });
}

async function loadDownloads(): Promise<boolean> {
  modelsStore.patch({ downloadsLoading: true, downloadsError: null });
  try {
    const data = await api.getModelDownloads();
    const downloads: ModelDownloadManifest[] = Array.isArray(data?.downloads)
      ? data.downloads
      : [];
    modelsStore.patch({
      downloads,
      downloadsLoaded: true,
      downloadsLoading: false,
      downloadsError: null,
      ...(data?.active ? { download: data.active as ModelDownloadStatus } : {}),
    });
    return true;
  } catch (error: any) {
    modelsStore.patch({
      downloadsLoaded: true,
      downloadsLoading: false,
      downloadsError: error?.message || 'Could not load saved downloads.',
    });
    return false;
  }
}

async function deleteDownload(path: string): Promise<boolean> {
  const started = Date.now();
  try {
    await api.deleteModelDownload(path);
    await loadDownloads();
    trackAction('delete_download', { ok: true, duration_ms: Date.now() - started });
    return true;
  } catch (error: any) {
    trackAction('delete_download', { ok: false, duration_ms: Date.now() - started, error });
    modelsStore.patch({ downloadsError: error?.message || 'Could not delete the download.' });
    return false;
  }
}

async function resumeDownload(manifest: ModelDownloadManifest): Promise<ModelDownloadStatus | null> {
  const repo = String(manifest.repo || '');
  if (!repo) {
    modelsStore.patch({ downloadError: 'This download record has no repository.' });
    return null;
  }
  const primaryName = manifest.primary ? String(manifest.primary).split(/[\\/]/).pop() || '' : '';
  const files = Array.isArray(manifest.files) ? manifest.files.map(String) : [];
  const filename = primaryName && files.includes(primaryName)
    ? primaryName
    : (primaryName || files[0] || '');
  if (!filename) {
    modelsStore.patch({ downloadError: 'This download record has no file to resume.' });
    return null;
  }
  return startModelDownload(repo, filename, String(manifest.source_id || '') || undefined);
}

async function loadModelPlugins(): Promise<boolean> {
  modelsStore.patch({ pluginsLoading: true, pluginsError: null });
  try {
    const data = await api.getPlugins();
    const plugins = Array.isArray(data?.plugins) ? data.plugins : [];
    modelsStore.patch({
      modelPlugins: plugins.filter((plugin: PluginDescriptor) => plugin.kind === 'model_source'),
      pluginsLoaded: true,
      pluginsLoading: false,
      pluginsError: null,
    });
    return true;
  } catch (error: any) {
    modelsStore.patch({
      pluginsLoaded: true,
      pluginsLoading: false,
      pluginsError: error?.message || 'Could not load model source plugins.',
    });
    return false;
  }
}

async function setModelSourceEnabled(sourceId: string, enabled: boolean): Promise<boolean> {
  const started = Date.now();
  try {
    await api.enablePlugin(sourceId, enabled);
    await Promise.all([loadModelPlugins(), loadModelSources()]);
    await loadDownloads();
    if (enabled && modelsStore.get().sources.length) {
      await searchModels({ reset: true });
    }
    trackAction('toggle_model_source', { ok: true, duration_ms: Date.now() - started });
    return true;
  } catch (error: any) {
    trackAction('toggle_model_source', { ok: false, duration_ms: Date.now() - started, error });
    modelsStore.patch({ pluginsError: error?.message || 'Could not update the model source.' });
    return false;
  }
}

async function loadModelsTab(
  options: { force?: boolean } = {}
): Promise<{ sourcesOk: boolean; localOk: boolean }> {
  if (options.force) {
    modelsStore.patch({
      browserLoaded: false,
      results: [],
      skip: 0,
      hasMore: false,
      detail: null,
      detailRepo: '',
      detailLoading: false,
      detailError: null,
      searchError: null,
      localLoaded: false,
    });
  }
  const [sourcesOk, localOk] = await Promise.all([
    loadModelSources(),
    loadLocalModels(),
    loadDownloads(),
    loadModelPlugins(),
  ]);
  const state = modelsStore.get();
  if (state.sources.length && (options.force || !state.browserLoaded) && !state.searchLoading) {
    await searchModels({ reset: true });
  }
  return { sourcesOk, localOk };
}

async function openModelDetail(repoId: string): Promise<ModelDetail | null> {
  const state = modelsStore.get();
  const sourceId = state.sourceId;
  if (!sourceId || !repoId) return null;
  const stamp = ++detailRequestId;
  modelsStore.patch({
    detailRepo: repoId,
    detailLoading: true,
    detailError: null,
    detail: null,
  });
  try {
    const detail = (await api.getModelSourceDetail(sourceId, repoId)) as ModelDetail;
    if (stamp !== detailRequestId) return null;
    modelsStore.patch({
      detail: detail || null,
      detailRepo: repoId,
      detailLoading: false,
      detailError: null,
    });
    return detail || null;
  } catch (error: any) {
    if (stamp !== detailRequestId) return null;
    modelsStore.patch({
      detail: null,
      detailLoading: false,
      detailError: error?.message || 'Could not load model files.',
    });
    return null;
  }
}

function closeModelDetail(): void {
  detailRequestId += 1;
  modelsStore.patch({
    detail: null,
    detailRepo: '',
    detailLoading: false,
    detailError: null,
  });
}

function setQuery(query: string): void {
  modelsStore.patch({ query });
}

function setSort(sort: string): void {
  modelsStore.patch({ sort });
}

function setQuantizationFilter(value: string): void {
  modelsStore.patch({ quantizationFilter: value });
}

function setFitsGpuFilter(value: string): void {
  modelsStore.patch({ fitsGpuFilter: value });
}

const DOWNLOAD_POLL_INTERVAL = 1000;

function isDownloadTerminalState(state: unknown): boolean {
  return ['done', 'error', 'cancelled'].includes(String(state || ''));
}

function downloadSourceId(state: ModelsState = modelsStore.get()): string {
  return String(
    state.download?.source_id ||
      state.sourceId ||
      state.sources[0]?.id ||
      ''
  );
}

function applyDownloadStatus(raw: unknown): void {
  if (!raw || typeof raw !== 'object') return;
  const status = raw as ModelDownloadStatus;
  const previous = modelsStore.get().download || {};
  const nextState = String(status.state || '');
  const previousState = String(previous.state || '');
  const sameRun =
    Boolean(status.started_at) &&
    String(status.started_at || '') === String(previous.started_at || '') &&
    String(status.source_id || '') === String(previous.source_id || '') &&
    String(status.repo || '') === String(previous.repo || '') &&
    String(status.file || '') === String(previous.file || '');
  // A slow poll response that started before the terminal SSE event must not
  // resurrect the progress card for the same finished download.
  if (
    isDownloadActive(status) &&
    isDownloadTerminalState(previousState) &&
    sameRun
  ) {
    return;
  }
  const donePathChanged =
    nextState === 'done' &&
    Boolean(status.path) &&
    status.path !== previous.path;
  const wasActive = isDownloadActive(previous);
  modelsStore.patch({
    download: status,
    downloadLoading: false,
    downloadError: nextState === 'error' ? status.message || 'Download failed.' : null,
  });
  if (donePathChanged) {
    // A finished download adds a new GGUF file to the local list. The
    // selection stays controlled by saved Settings until the UI chooses to
    // select it.
    void loadLocalModels();
  }
  if (isDownloadTerminalState(nextState)) {
    stopDownloadPolling();
    void loadDownloads();
  } else if (!isDownloadActive(status)) {
    stopDownloadPolling();
    if (wasActive) void loadDownloads();
  }
}

let downloadPollTimer: number | undefined;
let downloadPollInFlight = false;

function stopDownloadPolling(): void {
  if (downloadPollTimer !== undefined) {
    window.clearInterval(downloadPollTimer);
    downloadPollTimer = undefined;
  }
}

function ensureDownloadPolling(): void {
  if (downloadPollTimer !== undefined) return;
  if (typeof document !== 'undefined' && document.hidden) return;
  if (!isDownloadActive(modelsStore.get().download)) return;
  downloadPollTimer = window.setInterval(() => {
    void pollDownloadStatus();
  }, DOWNLOAD_POLL_INTERVAL);
}

async function pollDownloadStatus(): Promise<boolean> {
  if (downloadPollInFlight) return false;
  const state = modelsStore.get();
  if (typeof document !== 'undefined' && document.hidden) {
    stopDownloadPolling();
    return false;
  }
  if (!isDownloadActive(state.download)) {
    stopDownloadPolling();
    return false;
  }
  const sourceId = downloadSourceId(state);
  if (!sourceId) return false;
  downloadPollInFlight = true;
  try {
    const status = await api.getModelDownloadStatus(sourceId);
    applyDownloadStatus(status);
    if (!isDownloadActive(modelsStore.get().download)) {
      stopDownloadPolling();
    }
    return true;
  } catch {
    // The SSE connection may recover before the next poll; keep the timer
    // alive while the download is still active.
    return false;
  } finally {
    downloadPollInFlight = false;
  }
}

async function reconcileDownloadState(): Promise<void> {
  if (typeof document !== 'undefined' && document.hidden) {
    stopDownloadPolling();
    return;
  }
  const snapshot = modelsStore.get();
  if (isDownloadActive(snapshot.download) && downloadSourceId(snapshot)) {
    await pollDownloadStatus();
  }
  // Reconcile the persisted manifests/active status even if no local card was
  // showing the download (for example after a reconnect in another tab).
  await loadDownloads();
  if (isDownloadActive(modelsStore.get().download)) {
    ensureDownloadPolling();
  } else {
    stopDownloadPolling();
  }
}

async function startModelDownload(
  repoId: string,
  filename: string,
  sourceIdOverride?: string
): Promise<ModelDownloadStatus | null> {
  const state = modelsStore.get();
  const sourceId = sourceIdOverride || state.sourceId;
  if (!sourceId) {
    modelsStore.patch({ downloadError: 'Choose a model source first.' });
    return null;
  }
  if (state.downloadLoading || isDownloadActive(state.download)) {
    modelsStore.patch({ downloadError: 'A model download is already in progress.' });
    return null;
  }
  const started = Date.now();
  modelsStore.patch({ downloadLoading: true, downloadError: null, lastError: null });
  try {
    const status = (await api.downloadModel(sourceId, repoId, filename)) as ModelDownloadStatus;
    modelsStore.patch({
      download: status || {},
      downloadLoading: false,
      downloadError: null,
    });
    if (
      isDownloadActive(status) &&
      boundEvents &&
      boundEvents.client.getStatus() !== 'connected'
    ) {
      void pollDownloadStatus();
      ensureDownloadPolling();
    }
    trackAction('model_download', { ok: true, duration_ms: Date.now() - started });
    return status || null;
  } catch (error: any) {
    trackAction('model_download', { ok: false, duration_ms: Date.now() - started, error });
    modelsStore.patch({
      downloadLoading: false,
      downloadError: error?.message || 'Could not start model download.',
    });
    return null;
  }
}

async function cancelModelDownload(): Promise<ModelDownloadStatus | null> {
  const state = modelsStore.get();
  const sourceId = state.download?.source_id || state.sourceId;
  if (!sourceId) return null;
  const started = Date.now();
  try {
    const data = (await api.cancelModelDownload(sourceId)) as ModelDownloadStatus;
    modelsStore.patch({
      download: data || state.download,
      downloadError: null,
    });
    trackAction('model_download_cancel', { ok: true, duration_ms: Date.now() - started });
    return data || null;
  } catch (error: any) {
    trackAction('model_download_cancel', { ok: false, duration_ms: Date.now() - started, error });
    modelsStore.patch({ downloadError: error?.message || 'Could not cancel the download.' });
    return null;
  }
}

async function selectModelPath(path: string): Promise<boolean> {
  const previous = modelsStore.get().selectedModelPath;
  const started = Date.now();
  modelsStore.patch({ selectedModelPath: path, lastError: null });
  try {
    await api.saveSettings({ model_path: path });
    await loadLocalModels();
    trackAction('select_model', { ok: true, duration_ms: Date.now() - started });
    return true;
  } catch (error: any) {
    trackAction('select_model', { ok: false, duration_ms: Date.now() - started, error });
    modelsStore.patch({
      selectedModelPath: previous,
      lastError: error?.message || 'Could not select the model.',
    });
    return false;
  }
}

let boundEvents: { client: SSEClient; offs: Array<() => void> } | null = null;
let boundVisibilityHandler: (() => void) | null = null;

function unbindModelsEvents(): void {
  if (!boundEvents) return;
  stopDownloadPolling();
  if (boundVisibilityHandler && typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', boundVisibilityHandler);
  }
  boundVisibilityHandler = null;
  for (const off of boundEvents.offs) {
    try {
      off();
    } catch {
      /* ignore */
    }
  }
  boundEvents = null;
}

export function bindModelsEvents(client: SSEClient = appEvents): () => void {
  if (boundEvents && boundEvents.client === client) return unbindModelsEvents;
  unbindModelsEvents();
  const offs: Array<() => void> = [];
  offs.push(
    client.on('model_download', (data) => {
      applyDownloadStatus(data);
    })
  );
  let sseStatus: string | null = null;
  let sawConnected = false;
  offs.push(
    client.onStatus((status) => {
      const previous = sseStatus;
      sseStatus = status;
      if (status === 'connected') {
        const wasConnected = sawConnected;
        sawConnected = true;
        if (
          wasConnected ||
          (previous !== null && previous !== 'connecting' && previous !== 'idle')
        ) {
          // SSE reconnected: recover any progress/terminal events missed while
          // offline and keep a polling fallback alive while active.
          void reconcileDownloadState();
        }
      } else if (
        sawConnected &&
        (status === 'disconnected' || status === 'connecting') &&
        isDownloadActive(modelsStore.get().download)
      ) {
        void pollDownloadStatus();
        ensureDownloadPolling();
      }
    })
  );
  if (typeof document !== 'undefined') {
    boundVisibilityHandler = () => {
      if (document.hidden) {
        stopDownloadPolling();
        return;
      }
      // Returning from a hidden tab: reconcile manifests and poll an active
      // download because background tabs throttle/drop live events.
      void reconcileDownloadState();
    };
    document.addEventListener('visibilitychange', boundVisibilityHandler);
  }
  boundEvents = { client, offs };
  return unbindModelsEvents;
}

export const modelsActions = {
  loadLocalModels,
  loadModelSources,
  loadModelsTab,
  searchModels,
  loadMoreModels,
  selectSource,
  openModelDetail,
  closeModelDetail,
  setQuery,
  setSort,
  setQuantizationFilter,
  setFitsGpuFilter,
  setLocalSearch,
  setLocalSort,
  startModelDownload,
  cancelModelDownload,
  selectModelPath,
  loadDownloads,
  deleteDownload,
  resumeDownload,
  loadModelPlugins,
  setModelSourceEnabled,
};
