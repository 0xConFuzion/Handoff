import type { QueueItem, QueueFile, RunnerRun, HistoryEntry, ModelInfo, SettingsSchema, Step } from '../types/api';

export const api = {
  async reorderQueue(order: string[]) {
    const res = await fetch('/api/queue/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ order }) });
    if (!res.ok) throw new Error('reorder failed');
    return res.json();
  },
  async setFileEnabled(filename: string, enabled: boolean) {
    const res = await fetch('/api/queue/toggle', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ filename, enabled }) });
    if (!res.ok) throw new Error('toggle failed');
    return res.json();
  },
  async deleteFile(filename: string) {
    const res = await fetch(`/api/files/${encodeURIComponent(filename)}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('delete failed');
    return res.json();
  },
  async runFile(filename: string, options?: { stepParser?: string }) {
    const res = await fetch('/api/run/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ names: [filename], step_parser: options?.stepParser }) });
    if (!res.ok) throw new Error('run failed');
    return res.json();
  },
  async getSettings(): Promise<SettingsSchema> {
    const [schemaRes, settingsRes] = await Promise.all([
      fetch('/api/settings/schema'),
      fetch('/api/settings')
    ]);
    if (!schemaRes.ok) throw new Error('schema fetch failed');
    if (!settingsRes.ok) throw new Error('settings fetch failed');
    const schema = await schemaRes.json();
    const settings = await settingsRes.json();
    return { schema: schema.schema, settings: settings.settings };
  },
  async saveSettings(values: Record<string, unknown>) {
    const res = await fetch('/api/settings', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(values) });
    if (!res.ok) throw new Error('settings save failed');
    return res.json();
  },
  async getState(): Promise<any> {
    const res = await fetch('/api/state');
    if (!res.ok) throw new Error('state fetch failed');
    return res.json();
  },
  async getQueue(): Promise<{ items: QueueFile[] }> {
    const state = await api.getState();
    const items: QueueFile[] = (state.files || []).map((f:any) => ({
      filename: f.filename,
      title: f.title || f.filename,
      enabled: !!f.enabled,
      position: f.position ?? 0,
      lastRun: f.last_run ? { run_id: f.last_run.run_id, status: f.last_run.status, note: f.last_run.note, finished_at: f.last_run.finished_at } : undefined,
      changedSinceRun: !!f.changed_since_run,
      githubReadonly: !!f.github_readonly,
      stepsMode: !!f.steps_mode,
      stepParser: f.step_parser || 'auto',
      runnerId: f.runner_id,
    }));
    return { items };
  },
  async getFileSteps(filename:string): Promise<Step[]> {
    const res = await fetch(`/api/files/${encodeURIComponent(filename)}/steps`);
    if (!res.ok) throw new Error('steps fetch failed');
    const data = await res.json();
    return (data.tasks || []).map((t:any) => ({
      index: t.index,
      title: t.title,
      key: t.key,
      kind: t.kind,
      completed: !!t.completed,
      start_line: t.start_line,
      end_line: t.end_line,
      section: t.section,
      excerpt: t.excerpt,
    }));
  },
  async getRunner(): Promise<{ runs: RunnerRun[] }> {
    const state = await api.getState();
    const run = state.runner;
    if (!run) return { runs: [] };
    return { runs: [{ id: String(run.id || 0), name: run.name || 'Running', status: run.state || 'idle' }] };
  },
  async getHistory(): Promise<{ history: HistoryEntry[] }> {
    const res = await fetch('/api/history?limit=100');
    if (!res.ok) throw new Error('history fetch failed');
    const data = await res.json();
    return { history: (data.runs || []).map((r:any) => ({ id: String(r.id), name: r.name || '', createdAt: r.started_at || '', status: r.state || '' })) };
  },
  async getModels(): Promise<{ models: ModelInfo[] }> {
    const res = await fetch('/api/models');
    if (!res.ok) throw new Error('models fetch failed');
    const data = await res.json();
    return { models: (data.models || []).map((m:any) => ({ id: m.path || '', name: m.name || '', provider: 'local', enabled: !!m.enabled })) };
  },
};