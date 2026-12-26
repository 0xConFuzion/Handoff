import type { QueueItem, QueueFile, RunTask, RunnerRun, RunnerSummary, HistoryEntry, ModelInfo, SettingsSchema, Step } from '../types/api';
import { notifySessionExpired, SessionExpiredError } from './session';
import { trackApiRequest } from './diagnostics';

type RequestOptions = Omit<RequestInit, 'body'> & { body?: unknown };

async function requestJson(path: string, options: RequestOptions = {}): Promise<any> {
  const { body, ...rest } = options;
  const config: RequestInit = { ...rest };
  if (body !== undefined && body !== null) {
    config.body = typeof body === 'string' ? body : JSON.stringify(body);
  }
  const headers = new Headers(config.headers || {});
  if (config.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  config.headers = headers;
  let response: Response;
  const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
  try {
    response = await fetch(path, config);
  } catch {
    throw new Error('Could not reach the app server.');
  }
  const elapsed = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt;
  trackApiRequest({
    method: String(config.method || 'GET').toUpperCase(),
    path,
    status: response.status,
    duration_ms: elapsed,
  });
  let data: any = {};
  const text = await response.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = {};
    }
  }
  if (!response.ok) {
    if (response.status === 401) {
      const message = data?.error || 'Your operator session has expired. Sign in again.';
      notifySessionExpired(message);
      throw new SessionExpiredError(message);
    }
    throw new Error(data?.error || `Request failed (${response.status})`);
  }
  return data;
}

function withRunnerQuery(path: string, runnerId?: string): string {
  if (!runnerId || runnerId === 'default') return path;
  const sep = path.includes('?') ? '&' : '?';
  return `${path}${sep}runner_id=${encodeURIComponent(runnerId)}`;
}

export const api = {
  async logout(): Promise<any> {
    return requestJson('/api/auth/logout', { method: 'POST' });
  },
  async getRunners(): Promise<{ runners: RunnerSummary[] }> {
    return requestJson('/api/runners');
  },
  async createRunner(name: string, copyFrom = 'default'): Promise<{ runner: RunnerSummary; runners: RunnerSummary[] }> {
    return requestJson('/api/runners', {
      method: 'POST',
      body: { name, copy_from: copyFrom },
    });
  },
  async renameRunner(runnerId: string, name: string): Promise<{ runner: RunnerSummary; runners: RunnerSummary[] }> {
    return requestJson(`/api/runners/${encodeURIComponent(runnerId)}`, {
      method: 'PATCH',
      body: { name },
    });
  },
  async deleteRunner(runnerId: string): Promise<{ runners: RunnerSummary[] }> {
    return requestJson(`/api/runners/${encodeURIComponent(runnerId)}`, { method: 'DELETE' });
  },
  async reorderQueue(order: string[], runnerId?: string) {
    return requestJson(withRunnerQuery('/api/queue/order', runnerId), { method: 'POST', body: { order } });
  },
  async setFileEnabled(filename: string, enabled: boolean, runnerId?: string) {
    return requestJson(withRunnerQuery('/api/queue/toggle', runnerId), { method: 'POST', body: { filename, enabled } });
  },
  async setFileMode(
    filename: string,
    mode: 'single' | 'steps',
    runnerId?: string,
    extra?: { importer?: string; steps_mode?: string }
  ) {
    return requestJson(withRunnerQuery('/api/queue/mode', runnerId), {
      method: 'POST',
      body: {
        filename,
        mode,
        ...(extra?.importer ? { importer: extra.importer } : {}),
        ...(extra?.steps_mode ? { steps_mode: extra.steps_mode } : {}),
      },
    });
  },
  async setStepParser(filename: string, parser: string, runnerId?: string, importer?: string) {
    return api.setFileMode(filename, 'steps', runnerId, {
      ...(importer ? { importer } : {}),
      steps_mode: parser,
    });
  },
  async setGithubReadonly(filename: string, enabled: boolean, runnerId?: string) {
    return requestJson(withRunnerQuery('/api/queue/github-readonly', runnerId), {
      method: 'POST',
      body: { filename, enabled },
    });
  },
  async setHandoffModel(filename: string, model: string, engine = '', runnerId?: string) {
    return requestJson(withRunnerQuery('/api/queue/model', runnerId), {
      method: 'POST',
      body: { filename, model, engine },
    });
  },
  async setStepModel(filename: string, stepKey: string, model: string, engine = '', runnerId?: string) {
    return requestJson(withRunnerQuery('/api/queue/step-model', runnerId), {
      method: 'POST',
      body: { filename, step_key: stepKey, model, engine },
    });
  },
  async patchQueueFile(filename: string, payload: Record<string, unknown>, runnerId?: string) {
    return requestJson(withRunnerQuery(`/api/queue/files/${encodeURIComponent(filename)}`, runnerId), {
      method: 'PATCH',
      body: payload,
    });
  },
  async rescanQueue(runnerId?: string) {
    return requestJson(withRunnerQuery('/api/queue/rescan', runnerId), { method: 'POST', body: {} });
  },
  async createFile(filename: string, content: string) {
    return requestJson('/api/files', { method: 'POST', body: { filename, content } });
  },
  async updateFile(filename: string, content: string) {
    return requestJson(`/api/files/${encodeURIComponent(filename)}`, {
      method: 'PUT',
      body: { content },
    });
  },
  async getFileContent(filename: string): Promise<{ filename: string; content: string }> {
    return requestJson(`/api/files/${encodeURIComponent(filename)}/content`);
  },
  async deleteFile(filename: string) {
    return requestJson(`/api/files/${encodeURIComponent(filename)}`, { method: 'DELETE' });
  },
  async getQueueFileUsage(filename: string, runnerId?: string) {
    return requestJson(
      withRunnerQuery(`/api/queue/files/${encodeURIComponent(filename)}/usage`, runnerId)
    );
  },
  async deleteQueueFile(filename: string, runnerId?: string, deleteFile = false) {
    return requestJson(
      withRunnerQuery(`/api/queue/files/${encodeURIComponent(filename)}`, runnerId),
      { method: 'DELETE', body: { delete_file: Boolean(deleteFile) } }
    );
  },
  async runFile(filename: string, options?: { stepParser?: string; runnerId?: string }) {
    return requestJson('/api/run/start', {
      method: 'POST',
      body: {
        filenames: [filename],
        ...(options?.stepParser ? { step_parser: options.stepParser } : {}),
        ...(options?.runnerId ? { runner_id: options.runnerId } : {}),
      },
    });
  },
  async startRun(filenames?: string[], runnerId?: string) {
    return requestJson('/api/run/start', {
      method: 'POST',
      body: {
        ...(filenames ? { filenames } : {}),
        ...(runnerId ? { runner_id: runnerId } : {}),
      },
    });
  },
  async stopRun() {
    return requestJson('/api/run/stop', { method: 'POST' });
  },
  async retryRun(runId: number, itemIds: number[], whole = false) {
    return requestJson('/api/run/retry', {
      method: 'POST',
      body: { run_id: runId, item_ids: itemIds, whole: Boolean(whole) },
    });
  },
  async decideApproval(id: string, decision: 'allow' | 'allow_all_run' | 'deny') {
    return requestJson('/api/run/approval', {
      method: 'POST',
      body: { id, decision },
    });
  },
  async getRunTasks(runId: number): Promise<{ run_id: number; tasks: RunTask[] }> {
    return requestJson(`/api/runs/${runId}/tasks`);
  },
  async getTaskOutput(runId: number, taskId: string, offset = 0, limit = 200 * 1024) {
    const params = new URLSearchParams({ offset: String(offset), limit: String(limit) });
    return requestJson(`/api/runs/${runId}/tasks/${encodeURIComponent(taskId)}/output?${params.toString()}`);
  },
  async stopTask(runId: number, taskId: string) {
    return requestJson(`/api/runs/${runId}/tasks/${encodeURIComponent(taskId)}/stop`, {
      method: 'POST',
      body: {},
    });
  },
  async getSettings(runnerId?: string): Promise<SettingsSchema> {
    const [schema, settings] = await Promise.all([
      requestJson('/api/settings/schema'),
      requestJson(withRunnerQuery('/api/settings', runnerId)),
    ]);
    return {
      schema: schema.schema,
      settings: settings.settings,
      detected: settings.detected,
      llama: settings.llama,
      sandbox: settings.sandbox,
      runner: settings.runner,
    };
  },
  async saveSettings(values: Record<string, unknown>, runnerId?: string) {
    return requestJson(withRunnerQuery('/api/settings', runnerId), { method: 'POST', body: values });
  },
  async getState(runnerId?: string): Promise<any> {
    return requestJson(withRunnerQuery('/api/state', runnerId));
  },
  async getQueue(runnerId?: string): Promise<{ items: QueueFile[] }> {
    const state = await api.getState(runnerId);
    const items: QueueFile[] = (state.files || []).map((f: any) => ({
      filename: f.filename,
      title: f.title || f.filename,
      enabled: !!f.enabled,
      position: f.position ?? 0,
      lastRun: f.last_run ? { run_id: f.last_run.run_id, status: f.last_run.status, note: f.last_run.note, finished_at: f.last_run.finished_at } : undefined,
      changedSinceRun: !!f.changed_since_run,
      githubReadonly: !!f.github_readonly,
      mode: f.mode === 'steps' ? 'steps' : 'single',
      stepsMode: f.mode === 'steps',
      stepsImporter: f.steps_importer || 'markdown-tasks',
      stepParser: f.steps_mode || 'auto',
      runnerId: f.runner_id,
      model: f.model || '',
      modelEngine: f.model_engine || '',
      stepModels: f.step_models && typeof f.step_models === 'object' ? f.step_models : {},
    }));
    return { items };
  },
  async getFileSteps(filename: string, mode?: string): Promise<Step[]> {
    const suffix = mode && mode !== 'auto' ? `?mode=${encodeURIComponent(mode)}` : '';
    const data = await requestJson(`/api/files/${encodeURIComponent(filename)}/steps${suffix}`);
    return (data.tasks || []).map((t: any) => ({
      index: t.index,
      title: t.title,
      key: t.key,
      kind: t.kind,
      completed: !!t.completed,
      start_line: t.start_line,
      end_line: t.end_line,
      section: t.section,
      excerpt: t.excerpt,
      action: t.action && typeof t.action === 'object' ? t.action : undefined,
    }));
  },
  async getRunner(): Promise<{ runs: RunnerRun[] }> {
    const state = await api.getState();
    const run = state.runner;
    if (!run) return { runs: [] };
    return { runs: [{ id: String(run.id || 0), name: run.name || 'Running', status: run.state || 'idle' }] };
  },
  async getHistory(): Promise<{ history: HistoryEntry[] }> {
    const data = await requestJson('/api/history?limit=100');
    return {
      history: (data.runs || []).map((r: any) => ({
        id: String(r.id),
        name: r.runner_name ? `${r.runner_name} · ${r.command_template || ''}`.trim() : r.command_template || '',
        createdAt: r.started_at || '',
        status: r.status || r.state || '',
      })),
    };
  },
  async getHistoryRuns(limit = 100): Promise<any> {
    return requestJson(`/api/history?limit=${Math.max(1, Math.min(500, Math.trunc(limit)))}`);
  },
  async getHistoryRun(runId: number, lazy = false): Promise<any> {
    return requestJson(`/api/history/${runId}${lazy ? '?lazy=1' : ''}`);
  },
  async getHistoryItemLogs(runId: number, itemId: number): Promise<any> {
    return requestJson(`/api/history/${runId}/items/${itemId}/logs`);
  },
  async deleteHistoryRun(runId: number): Promise<any> {
    return requestJson(`/api/history/${runId}`, { method: 'DELETE' });
  },
  async clearHistoryRuns(): Promise<any> {
    return requestJson('/api/history', { method: 'DELETE' });
  },
  async getModels(): Promise<{ models: ModelInfo[] }> {
    const data = await requestJson('/api/models');
    return { models: (data.models || []).map((m: any) => ({ id: m.path || '', name: m.name || '', provider: 'local', enabled: !!m.enabled })) };
  },
  async getGgufModels(): Promise<{ models: any[]; dirs?: string[]; selected?: string }> {
    return requestJson('/api/models');
  },
  async getModelSources(): Promise<any> {
    return requestJson('/api/model-sources');
  },
  async searchModelSource(
    sourceId: string,
    params: { q?: string; sort?: string; skip?: number; limit?: number } = {}
  ): Promise<any> {
    const query = new URLSearchParams();
    if (params.q) query.set('q', params.q);
    if (params.sort) query.set('sort', params.sort);
    if (params.skip != null) query.set('skip', String(params.skip));
    if (params.limit != null) query.set('limit', String(params.limit));
    const suffix = query.toString();
    return requestJson(
      `/api/model-sources/${encodeURIComponent(sourceId)}/search${suffix ? '?' + suffix : ''}`
    );
  },
  async getModelSourceDetail(sourceId: string, repoId: string): Promise<any> {
    const path = String(repoId)
      .split('/')
      .map((part) => encodeURIComponent(part))
      .join('/');
    return requestJson(`/api/model-sources/${encodeURIComponent(sourceId)}/models/${path}`);
  },
  async downloadModel(sourceId: string, repoId: string, filename: string): Promise<any> {
    return requestJson(`/api/model-sources/${encodeURIComponent(sourceId)}/download`, {
      method: 'POST',
      body: { repo_id: repoId, filename },
    });
  },
  async cancelModelDownload(sourceId: string): Promise<any> {
    return requestJson(`/api/model-sources/${encodeURIComponent(sourceId)}/download/cancel`, {
      method: 'POST',
    });
  },
  async getModelDownloadStatus(sourceId: string): Promise<any> {
    return requestJson(
      `/api/model-sources/${encodeURIComponent(sourceId)}/download/status`
    );
  },
  async getModelDownloads(): Promise<any> {
    return requestJson('/api/downloads');
  },
  async deleteModelDownload(path: string): Promise<any> {
    return requestJson('/api/downloads', { method: 'DELETE', body: { path } });
  },
  async getPlugins(): Promise<any> {
    return requestJson('/api/plugins');
  },
  async reloadPlugins(): Promise<any> {
    return requestJson('/api/plugins/reload', { method: 'POST' });
  },
  async enablePlugin(id: string, enabled: boolean): Promise<any> {
    return requestJson(`/api/plugins/${encodeURIComponent(id)}/enable`, {
      method: 'POST',
      body: { enabled },
    });
  },
  async savePluginConfig(id: string, config: Record<string, unknown>): Promise<any> {
    return requestJson(`/api/plugins/${encodeURIComponent(id)}/config`, {
      method: 'POST',
      body: config,
    });
  },
  async runPluginAction(id: string, action: string): Promise<any> {
    return requestJson(`/api/plugins/${encodeURIComponent(id)}/action`, {
      method: 'POST',
      body: { action },
    });
  },
  async testPlugin(id: string, config: Record<string, unknown>): Promise<any> {
    return requestJson(`/api/plugins/${encodeURIComponent(id)}/test`, {
      method: 'POST',
      body: config,
    });
  },
  async previewImporter(importerId: string, payload: Record<string, unknown>): Promise<any> {
    return requestJson(`/api/importers/${encodeURIComponent(importerId)}/preview`, {
      method: 'POST',
      body: payload,
    });
  },
  async addImporter(importerId: string, payload: Record<string, unknown>): Promise<any> {
    return requestJson(`/api/importers/${encodeURIComponent(importerId)}/add`, {
      method: 'POST',
      body: payload,
    });
  },
  async addImporterSubsteps(importerId: string, payload: Record<string, unknown>): Promise<any> {
    return requestJson(`/api/importers/${encodeURIComponent(importerId)}/add-substeps`, {
      method: 'POST',
      body: payload,
    });
  },
  async fetchImporter(importerId: string, url: string): Promise<any> {
    return requestJson(`/api/importers/${encodeURIComponent(importerId)}/fetch`, {
      method: 'POST',
      body: { url },
    });
  },
  async getModelProfiles(): Promise<any> {
    return requestJson('/api/model-profiles');
  },
  async saveModelProfile(name: string, profile: Record<string, unknown>): Promise<any> {
    return requestJson('/api/model-profiles', {
      method: 'POST',
      body: { name, profile },
    });
  },
  async deleteModelProfile(name: string): Promise<any> {
    return requestJson(`/api/model-profiles/${encodeURIComponent(name)}`, { method: 'DELETE' });
  },
  async getOpenCodeModels(force = false): Promise<any> {
    // The endpoint returns a diagnostics payload even on HTTP 400 (models
    // empty, auth lines present), so parse the body instead of discarding it.
    let response: Response;
    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    try {
      response = await fetch('/api/opencode/models' + (force ? '?refresh=1' : ''));
    } catch {
      throw new Error('Could not reach the app server.');
    }
    trackApiRequest({
      method: 'GET',
      path: '/api/opencode/models',
      status: response.status,
      duration_ms: (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt,
    });
    let data: any = {};
    try { data = await response.json(); } catch { data = {}; }
    if (response.status === 401) {
      const message = data?.error || 'Your operator session has expired. Sign in again.';
      notifySessionExpired(message);
      throw new SessionExpiredError(message);
    }
    if (!response.ok && !data.error) {
      throw new Error(data?.error || `Request failed (${response.status})`);
    }
    return data;
  },
  async getLocalApiModels(baseUrl: string, apiKey: string): Promise<any> {
    return requestJson('/api/localapi/models', {
      method: 'POST',
      body: { base_url: baseUrl, api_key: apiKey },
    });
  },
  async getLlamaStatus(): Promise<any> {
    return requestJson('/api/llama/status');
  },
  async previewLlamaCommand(settings: Record<string, unknown>): Promise<any> {
    return requestJson('/api/llama/preview', { method: 'POST', body: settings });
  },
  async llamaStart(modelPath: string): Promise<any> {
    return requestJson('/api/llama/start', { method: 'POST', body: { model_path: modelPath } });
  },
  async llamaStop(): Promise<any> {
    return requestJson('/api/llama/stop', { method: 'POST' });
  },
  async getLlamaInstallOptions(force = false): Promise<any> {
    return requestJson('/api/llama/install-options' + (force ? '?refresh=1' : ''));
  },
  async getLlamaInstallStatus(): Promise<any> {
    return requestJson('/api/llama/install/status');
  },
  async startLlamaInstall(variant: string): Promise<any> {
    return requestJson('/api/llama/install', { method: 'POST', body: { variant } });
  },
  async cancelLlamaInstall(): Promise<any> {
    return requestJson('/api/llama/install/cancel', { method: 'POST' });
  },
  async getWorkspaceImport(): Promise<any> {
    return requestJson('/api/workspace/import');
  },
  async startWorkspaceImport(url: string, branch: string): Promise<any> {
    return requestJson('/api/workspace/import', { method: 'POST', body: { url, branch } });
  },
  async cancelWorkspaceImport(): Promise<any> {
    return requestJson('/api/workspace/import/cancel', { method: 'POST' });
  },
  async restoreWorkspaceImportBackup(path: string): Promise<any> {
    return requestJson('/api/workspace/import/restore', { method: 'POST', body: { path } });
  },
  async deleteWorkspaceImportBackup(path: string): Promise<any> {
    return requestJson('/api/workspace/import/delete', { method: 'POST', body: { path } });
  },
  async getBackups(): Promise<any> {
    return requestJson('/api/backups');
  },
  async deleteBackups(run: string, snapshots?: string[]): Promise<any> {
    const options: RequestOptions = { method: 'DELETE' };
    if (snapshots) options.body = { snapshots };
    return requestJson(`/api/backups/${encodeURIComponent(run)}`, options);
  },
  async pruneBackups(): Promise<any> {
    return requestJson('/api/backups/prune', { method: 'POST' });
  },
  async restoreBackup(run: string, snapshot: string): Promise<any> {
    return requestJson(`/api/backups/${encodeURIComponent(run)}/restore`, {
      method: 'POST',
      body: { snapshot, confirm: true },
    });
  },
  async getSystem(): Promise<any> {
    return requestJson('/api/system');
  },
  async getSettingsValues(runnerId?: string): Promise<Record<string, any>> {
    const data = await requestJson(withRunnerQuery('/api/settings', runnerId));
    return data.settings || {};
  },
  async getPerformanceSummary(options: { light?: boolean } = {}): Promise<any> {
    return requestJson('/api/performance/summary' + (options.light ? '?light=1' : ''));
  },
  async getPerformanceSeries(seconds = 900, points = 60): Promise<any> {
    const query = new URLSearchParams({
      seconds: String(seconds),
      points: String(points),
    });
    return requestJson(`/api/performance/series?${query.toString()}`);
  },
  async getPerformanceHistory(days = 14, limit = 50, offset = 0): Promise<any> {
    const query = new URLSearchParams({
      days: String(days),
      limit: String(limit),
    });
    if (offset > 0) query.set('offset', String(offset));
    return requestJson(`/api/performance/history?${query.toString()}`);
  },
  async getPerformanceModels(days = 30): Promise<any> {
    return requestJson(`/api/performance/models?days=${encodeURIComponent(String(days))}`);
  },
  async resetPerformance(): Promise<any> {
    return requestJson('/api/performance/reset', { method: 'POST' });
  },
  async exportPerformance(): Promise<any> {
    return requestJson('/api/performance/export');
  },
  async getDiagnosticsSummary(): Promise<any> {
    return requestJson('/api/diagnostics/summary');
  },
  async resetDiagnostics(): Promise<any> {
    return requestJson('/api/diagnostics/reset', { method: 'POST', body: {} });
  },
  async exportDiagnostics(): Promise<any> {
    return requestJson('/api/diagnostics/export');
  },
};
