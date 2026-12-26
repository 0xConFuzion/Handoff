import { html, nothing } from 'lit';
import type { QueuePanel } from '../queue-panel';
import { activeRunner } from '../../state/runners-state';
import { defaultModelForEngine, formatBytes, stepActionSummary } from '../../utils/format';
import { importKindLabel } from './helpers';

export function renderRunnerMenu(host: QueuePanel) {
  const active = activeRunner();
  return html`
    <div class="runner-menu" role="menu">
      <button role="menuitem" @click=${() => { host.runnerMenuOpen = false; void host.addRunner(); }}>
        Add runner…
      </button>
      <button
        role="menuitem"
        @click=${() => { host.runnerMenuOpen = false; void host.renameRunner(); }}
        ?disabled=${!active || active.is_default}
      >Rename runner…</button>
      <button
        role="menuitem"
        @click=${() => { host.runnerMenuOpen = false; void host.removeRunner(); }}
        ?disabled=${!active || active.is_default}
      >Remove runner…</button>
      <button role="menuitem" @click=${() => host.configureRunner()}>
        Configure runner settings…
      </button>
    </div>
  `;
}

export function renderUploadDialog(host: QueuePanel) {
  const dialog = host.uploadDialog;
  if (!dialog) return nothing;
  return html`
    <div class="modal-backdrop" @mousedown=${host.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="Add handoffs">
        <div class="modal-head">
          <div>
            <h3>Add handoffs</h3>
            <p class="modal-sub">Review what will be added before it reaches the queue.</p>
          </div>
          <button class="btn" @click=${() => (host.uploadDialog = null)} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          <div class="preview-list">
            ${dialog.entries.map((entry, index) => {
              const label = host.uploadModeLabel(entry, dialog.asSteps);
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
                        (host.uploadDialog = { ...dialog, asSteps: (e.target as HTMLInputElement).checked })}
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
                  (host.uploadDialog = { ...dialog, enabled: (e.target as HTMLInputElement).checked })}
              >
              Enabled
            </label>
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn" @click=${() => (host.uploadDialog = null)} ?disabled=${dialog.saving}>Cancel</button>
          <button class="btn btn-primary" @click=${host.confirmUploads} ?disabled=${dialog.saving}>
            ${dialog.saving ? 'Adding…' : `Add ${dialog.entries.length} handoff${dialog.entries.length === 1 ? '' : 's'}`}
          </button>
        </div>
      </div>
    </div>
  `;
}

export function renderNewDialog(host: QueuePanel) {
  const dialog = host.newDialog;
  if (!dialog) return nothing;
  return html`
    <div class="modal-backdrop" @mousedown=${host.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="New handoff">
        <div class="modal-head">
          <div>
            <h3>New handoff</h3>
            <p class="modal-sub">Saved into your handoff folder and added to the queue.</p>
          </div>
          <button class="btn" @click=${() => (host.newDialog = null)} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          <label class="field">
            <span>Filename</span>
            <input
              .value=${dialog.filename}
              spellcheck="false"
              @input=${(e: Event) =>
                (host.newDialog = { ...dialog, filename: (e.target as HTMLInputElement).value })}
            >
          </label>
          <label class="field">
            <span>Content</span>
            <textarea
              class="code"
              .value=${dialog.content}
              @input=${(e: Event) =>
                (host.newDialog = { ...dialog, content: (e.target as HTMLTextAreaElement).value })}
              @keydown=${(e: KeyboardEvent) => {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') void host.confirmNewHandoff();
              }}
            ></textarea>
          </label>
        </div>
        <div class="modal-foot">
          <button class="btn" @click=${() => (host.newDialog = null)} ?disabled=${dialog.saving}>Cancel</button>
          <button class="btn btn-primary" @click=${host.confirmNewHandoff} ?disabled=${dialog.saving}>
            ${dialog.saving ? 'Creating…' : 'Create handoff'}
          </button>
        </div>
      </div>
    </div>
  `;
}

export function renderFileDialog(host: QueuePanel) {
  const dialog = host.fileDialog;
  if (!dialog) return nothing;
  const editing = dialog.mode === 'edit';
  return html`
    <div class="modal-backdrop" @mousedown=${host.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label=${editing ? 'Edit handoff' : 'Preview handoff'}>
        <div class="modal-head">
          <div>
            <h3>${editing ? 'Edit handoff' : 'Preview handoff'}</h3>
            <p class="modal-sub">${dialog.filename}</p>
          </div>
          <button class="btn" @click=${() => (host.fileDialog = null)} aria-label="Close">✕</button>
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
                        (host.fileDialog = {
                          ...dialog,
                          content: (e.target as HTMLTextAreaElement).value,
                        })}
                    ></textarea>
                  </label>
                `
              : html`<pre class="content">${dialog.content}</pre>`}
        </div>
        <div class="modal-foot">
          <button class="btn" @click=${() => (host.fileDialog = null)} ?disabled=${dialog.saving}>
            ${editing ? 'Cancel' : 'Close'}
          </button>
          ${editing
            ? html`
                <button
                  class="btn btn-primary"
                  @click=${host.saveFileDialog}
                  ?disabled=${dialog.loading || dialog.saving}
                >${dialog.saving ? 'Saving…' : 'Save file'}</button>
              `
            : nothing}
        </div>
      </div>
    </div>
  `;
}

export function renderEditDialog(host: QueuePanel) {
  const dialog = host.editDialog;
  if (!dialog) return nothing;
  const modelsEnabled = Boolean(host.modelSettings?.enable_step_models);
  const canEditModels = Boolean(modelsEnabled && host.modelSettings?.model_supported);
  const activeEngine = String(host.modelSettings?.engine || '');
  const fallback = defaultModelForEngine(host.modelSettings);
  const listId = 'edit-handoff-model-options';
  const modelValue = dialog.model.trim();
  const ownEngine = modelValue && modelValue === dialog.rawModel
    ? dialog.modelEngine
    : host.engineForModel(modelValue);
  const currentEngine = String(host.modelSettings?.engine || '');
  const fallbackEngines = [
    { id: 'opencode', name: 'OpenCode', enabled: true },
    { id: 'cli', name: 'Custom CLI', enabled: true },
    { id: 'local', name: 'Local llama.cpp', enabled: true },
    { id: 'api', name: 'Local API', enabled: true },
  ];
  const engineChoices = [...(host.availableEngines.length ? host.availableEngines : fallbackEngines)];
  if (currentEngine && !engineChoices.some((engine) => engine.id === currentEngine)) {
    engineChoices.unshift({ id: currentEngine, name: `${currentEngine} (current)`, enabled: true });
  }
  const draftType = dialog.stepDraft.type || 'prompt';
  const titlePlaceholders: Record<string, string> = {
    prompt: 'e.g. Update the changelog',
    backup: 'Backup checkpoint',
    agent: 'Change agent',
    command: 'Custom action',
  };
  return html`
    <div class="modal-backdrop" @mousedown=${host.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label=${`Edit ${dialog.filename}`}>
        <div class="modal-head">
          <div>
            <h3>Edit ${dialog.filename}</h3>
            <p class="modal-sub">Update the markdown and how this handoff runs.</p>
          </div>
          <button class="btn" type="button" @click=${host.closeEditDialog} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          ${dialog.error ? html`<div class="notice is-error">${dialog.error}</div>` : nothing}
          ${dialog.loading
            ? html`<p class="hint">Loading handoff…</p>`
            : html`
                <label class="field">
                  <span>Content</span>
                  <textarea
                    class="code"
                    spellcheck="false"
                    .value=${dialog.content}
                    ?disabled=${dialog.saving}
                    @input=${(e: Event) =>
                      host.updateEdit({ content: (e.target as HTMLTextAreaElement).value })}
                  ></textarea>
                </label>
                <div class="edit-state-grid">
                  <label class="field">
                    <span>Run mode</span>
                    <select
                      .value=${dialog.mode}
                      ?disabled=${dialog.saving}
                      @change=${(e: Event) =>
                        host.updateEdit({ mode: (e.target as HTMLSelectElement).value as 'single' | 'steps' })}
                    >
                      <option value="single">Single run</option>
                      <option value="steps">Steps</option>
                    </select>
                  </label>
                  <label class="field">
                    <span>Step parser</span>
                    <select
                      .value=${dialog.parser}
                      ?disabled=${dialog.saving || dialog.reparsing}
                      @change=${(e: Event) => {
                        host.updateEdit({ parser: (e.target as HTMLSelectElement).value });
                        void host.reparseEditTasks();
                      }}
                    >
                      <option value="auto">Auto (detect)</option>
                      <option value="checkbox">Checkboxes</option>
                      <option value="numbered">Numbered list</option>
                      <option value="sections">Sections (headings)</option>
                      <option value="document">Whole document</option>
                    </select>
                  </label>
                  <label class="check-field">
                    <input
                      type="checkbox"
                      .checked=${dialog.enabled}
                      ?disabled=${dialog.saving}
                      @change=${(e: Event) =>
                        host.updateEdit({ enabled: (e.target as HTMLInputElement).checked })}
                    >
                    <span>Enabled in queue</span>
                  </label>
                </div>
                ${!modelsEnabled
                  ? html`<p class="hint">Model overrides are off. Enable “Per-step model overrides” in Settings → Engine to configure handoff and step models.</p>`
                  : !host.modelSettings?.model_supported
                    ? html`<p class="hint">Model overrides are not available for this engine.</p>`
                    : html`
                        <label class="field model-edit-field">
                          <span>Handoff model override</span>
                          <div class="model-edit-line">
                            <input
                              type="text"
                              list=${listId}
                              spellcheck="false"
                              placeholder=${`Default · ${fallback}`}
                              .value=${dialog.model}
                              ?disabled=${dialog.saving}
                              @input=${(e: Event) =>
                                host.updateEdit({ model: (e.target as HTMLInputElement).value })}
                            >
                            ${host.ignoredEngineBadge(ownEngine || '')}
                          </div>
                        </label>
                      `}
                <div class="edit-steps-section">
                  <div class="edit-steps-head">
                    <div>
                      <strong>Tasks &amp; step models</strong>
                      <span class="hint">${dialog.parsedSteps.length} task${dialog.parsedSteps.length === 1 ? '' : 's'} · applied when run mode is Steps</span>
                    </div>
                    <button
                      class="btn btn-small"
                      type="button"
                      ?disabled=${dialog.loading || dialog.saving || dialog.reparsing}
                      @click=${() => void host.reparseEditTasks()}
                    >${dialog.reparsing ? 'Parsing…' : 'Reparse tasks'}</button>
                  </div>
                  ${dialog.parseError
                    ? html`<div class="notice is-error">${dialog.parseError}</div>`
                    : nothing}
                  ${dialog.droppedOverrides.length
                    ? html`<div class="notice is-warn">Saved model override${dialog.droppedOverrides.length === 1 ? '' : 's'} for ${dialog.droppedOverrides.join(', ')} no longer match a task after re-parsing and will be removed on save.</div>`
                    : nothing}
                  ${dialog.reparsing
                    ? html`<p class="hint">Parsing tasks…</p>`
                    : dialog.parsedSteps.length
                      ? dialog.parsedSteps.map((step) => {
                          const value = dialog.stepInputs[step.key] ?? '';
                          const saved = dialog.savedStepModels?.[step.key];
                          const trimmed = value.trim();
                          const engine = trimmed && saved && saved.model === trimmed
                            ? (saved.engine || '')
                            : host.engineForModel(trimmed);
                          const structureBusy = dialog.loading || dialog.saving || dialog.reparsing;
                          return html`
                            <div class="edit-step-row">
                              <div class="edit-step-main">
                                <strong>${step.index + 1}. ${step.title}${step.completed ? ' ✓' : ''}</strong>
                                <span>${step.action
                                  ? `action · ${stepActionSummary(step.action, 70)} · lines ${step.start_line}–${step.end_line}${step.section ? ` · ${step.section}` : ''}`
                                  : `${step.kind} · lines ${step.start_line}–${step.end_line}${step.section ? ` · ${step.section}` : ''}`}</span>
                              </div>
                              <div class="edit-step-side">
                                ${canEditModels && !step.action && step.kind !== 'action'
                                  ? html`
                                      <label class="edit-step-model">
                                        <span>Model</span>
                                        <input
                                          type="text"
                                          list=${listId}
                                          spellcheck="false"
                                          placeholder=${`Default · ${dialog.model.trim() || fallback}`}
                                          .value=${value}
                                          ?disabled=${dialog.saving}
                                          @input=${(e: Event) =>
                                            host.updateEdit({
                                              stepInputs: {
                                                ...dialog.stepInputs,
                                                [step.key]: (e.target as HTMLInputElement).value,
                                              },
                                            })}
                                        >
                                        ${host.ignoredEngineBadge(engine || '')}
                                      </label>
                                    `
                                  : nothing}
                                ${host.editStepFormat(dialog)
                                  ? html`
                                      <div class="edit-step-actions">
                                        <button
                                          class="btn step-mini"
                                          type="button"
                                          title="Move step up"
                                          aria-label=${`Move ${step.title} up`}
                                          ?disabled=${structureBusy || step.index === 0}
                                          @click=${() => host.moveEditStep(step.index, -1)}
                                        >↑</button>
                                        <button
                                          class="btn step-mini"
                                          type="button"
                                          title="Move step down"
                                          aria-label=${`Move ${step.title} down`}
                                          ?disabled=${structureBusy || step.index === dialog.parsedSteps.length - 1}
                                          @click=${() => host.moveEditStep(step.index, 1)}
                                        >↓</button>
                                        <button
                                          class="btn btn-small btn-danger"
                                          type="button"
                                          title="Delete step from markdown"
                                          aria-label=${`Delete ${step.title}`}
                                          ?disabled=${structureBusy}
                                          @click=${() => host.deleteEditStep(step.index)}
                                        >Delete</button>
                                      </div>
                                    `
                                  : nothing}
                              </div>
                            </div>
                          `;
                        })
                      : html`<p class="hint">No tasks detected. In single mode this handoff still runs as one step.</p>`}
                  ${host.editStepFormat(dialog)
                    ? html`
                        <div class="edit-step-add">
                          <div class="edit-step-add-head">
                            <strong>Add step or action</strong>
                            <span class="hint">Writes a new task into the markdown; the parser stays the source of truth.</span>
                          </div>
                          <div class="edit-step-add-grid ${draftType !== 'prompt' ? 'is-action' : ''}">
                            <label class="field">
                              <span>Type</span>
                              <select
                                class="step-add-type"
                                .value=${draftType}
                                ?disabled=${dialog.saving || dialog.reparsing}
                                @change=${(e: Event) =>
                                  host.updateStepDraft({
                                    type: (e.target as HTMLSelectElement).value as 'prompt' | 'backup' | 'agent' | 'command',
                                  })}
                              >
                                <option value="prompt">Prompt step</option>
                                <option value="backup">Action · Backup checkpoint</option>
                                <option value="agent">Action · Change agent</option>
                                <option value="command">Action · Custom command</option>
                              </select>
                            </label>
                            <label class="field">
                              <span>Insert after</span>
                              <select
                                class="step-add-placement"
                                .value=${dialog.stepDraft.placement}
                                ?disabled=${dialog.saving || dialog.reparsing}
                                @change=${(e: Event) =>
                                  host.updateStepDraft({ placement: (e.target as HTMLSelectElement).value })}
                              >
                                <option value="end">End of handoff</option>
                                ${dialog.parsedSteps.map(
                                  (step) => html`<option value=${`after:${step.index}`}>Step ${step.index + 1}: ${step.title}</option>`
                                )}
                              </select>
                            </label>
                            <label class="field">
                              <span>Title</span>
                              <input
                                type="text"
                                spellcheck="false"
                                placeholder=${titlePlaceholders[draftType] || titlePlaceholders.prompt}
                                .value=${dialog.stepDraft.title}
                                ?disabled=${dialog.saving || dialog.reparsing}
                                @input=${(e: Event) =>
                                  host.updateStepDraft({ title: (e.target as HTMLInputElement).value })}
                              >
                            </label>
                          </div>
                          ${draftType === 'prompt'
                            ? html`
                                <label class="field">
                                  <span>Step body (optional)</span>
                                  <textarea
                                    rows="3"
                                    spellcheck="false"
                                    placeholder="Extra instructions for this step"
                                    .value=${dialog.stepDraft.body}
                                    ?disabled=${dialog.saving || dialog.reparsing}
                                    @input=${(e: Event) =>
                                      host.updateStepDraft({ body: (e.target as HTMLTextAreaElement).value })}
                                  ></textarea>
                                </label>
                              `
                            : nothing}
                          ${draftType === 'agent'
                            ? html`
                                <div class="edit-step-add-grid">
                                  <label class="field">
                                    <span>Engine</span>
                                    <select
                                      class="step-add-engine"
                                      .value=${dialog.stepDraft.engine}
                                      ?disabled=${dialog.saving || dialog.reparsing}
                                      @change=${(e: Event) =>
                                        host.updateStepDraft({ engine: (e.target as HTMLSelectElement).value })}
                                    >
                                      <option value="">Keep current engine</option>
                                      ${engineChoices.map(
                                        (engine) => html`<option value=${engine.id} ?disabled=${!engine.enabled}>${engine.name}${engine.enabled ? '' : ' (disabled)'}</option>`
                                      )}
                                    </select>
                                  </label>
                                  <label class="field">
                                    <span>Model (optional)</span>
                                    <input
                                      type="text"
                                      list=${listId}
                                      spellcheck="false"
                                      placeholder="Keep engine default"
                                      .value=${dialog.stepDraft.model}
                                      ?disabled=${dialog.saving || dialog.reparsing}
                                      @input=${(e: Event) =>
                                        host.updateStepDraft({ model: (e.target as HTMLInputElement).value })}
                                    >
                                  </label>
                                </div>
                              `
                            : nothing}
                          ${draftType === 'command'
                            ? html`
                                <div class="edit-step-add-grid">
                                  <label class="field">
                                    <span>Command</span>
                                    <textarea
                                      rows="3"
                                      spellcheck="false"
                                      placeholder="npm test"
                                      .value=${dialog.stepDraft.command}
                                      ?disabled=${dialog.saving || dialog.reparsing}
                                      @input=${(e: Event) =>
                                        host.updateStepDraft({ command: (e.target as HTMLTextAreaElement).value })}
                                    ></textarea>
                                  </label>
                                  <label class="field">
                                    <span>Timeout (seconds)</span>
                                    <input
                                      type="number"
                                      min="1"
                                      max="86400"
                                      step="1"
                                      placeholder="Use run timeout"
                                      .value=${dialog.stepDraft.timeout}
                                      ?disabled=${dialog.saving || dialog.reparsing}
                                      @input=${(e: Event) =>
                                        host.updateStepDraft({ timeout: (e.target as HTMLInputElement).value })}
                                    >
                                  </label>
                                </div>
                              `
                            : nothing}
                          ${draftType === 'backup'
                            ? html`<p class="hint">Creates a backup checkpoint snapshot in the backups folder before the following step runs.</p>`
                            : nothing}
                          <div class="edit-step-add-actions">
                            <button
                              class="btn btn-small"
                              type="button"
                              ?disabled=${dialog.saving || dialog.reparsing}
                              @click=${host.addEditStep}
                            >+ ${draftType === 'prompt' ? 'Add step' : 'Add action'}</button>
                            <span class="hint">Reordering and deleting also rewrite the markdown task lines.</span>
                          </div>
                        </div>
                      `
                    : html`<p class="hint">Whole-document mode runs the file as one step. Choose another step parser to add, reorder, or delete steps.</p>`}
                </div>
                <datalist id=${listId}>
                  ${host.modelSuggestions.map(
                    (entry) => html`<option value=${entry.value}>${entry.engine || ''}</option>`
                  )}
                </datalist>
              `}
        </div>
        <div class="modal-foot">
          <button class="btn" type="button" @click=${host.closeEditDialog} ?disabled=${dialog.saving}>Cancel</button>
          <button
            class="btn btn-primary"
            type="button"
            @click=${host.saveEditHandoff}
            ?disabled=${dialog.loading || dialog.saving || dialog.reparsing}
          >${dialog.saving ? 'Saving…' : 'Save changes'}</button>
        </div>
      </div>
    </div>
  `;
}

export function renderImportDialog(host: QueuePanel) {
  const dialog = host.importDialog;
  if (!dialog) return nothing;
  const preview = dialog.preview;
  const tasks = preview?.tasks || [];
  return html`
    <div class="modal-backdrop" @mousedown=${host.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="Import tasks">
        <div class="modal-head">
          <div>
            <h3>Import tasks</h3>
            <p class="modal-sub">Paste markdown or fetch a URL, preview the tasks, then add selected tasks.</p>
          </div>
          <button class="btn" @click=${() => (host.importDialog = null)} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          ${dialog.error ? html`<div class="error">${dialog.error}</div>` : nothing}
          <div class="row-actions">
            <label class="field" style="flex:1;min-width:220px">
              <span>Fetch markdown URL</span>
              <input
                placeholder="https://example.com/plan.md"
                .value=${dialog.url}
                @input=${(e: Event) => host.updateImport({ url: (e.target as HTMLInputElement).value })}
              >
            </label>
            <button class="btn" @click=${host.fetchImportUrl} ?disabled=${dialog.fetching}>
              ${dialog.fetching ? 'Fetching…' : 'Fetch'}
            </button>
          </div>
          <div class="row-actions">
            <label class="field" style="min-width:220px">
              <span>Source name</span>
              <input
                .value=${dialog.sourceName}
                @input=${(e: Event) => host.updateImport({ sourceName: (e.target as HTMLInputElement).value })}
              >
            </label>
            <label class="field">
              <span>Mode</span>
              <select
                .value=${dialog.mode}
                @change=${(e: Event) => host.updateImport({ mode: (e.target as HTMLSelectElement).value })}
              >
                <option value="auto">Auto (detect)</option>
                <option value="checkbox">Checkboxes</option>
                <option value="numbered">Numbered list</option>
                <option value="sections">Sections (headings)</option>
                <option value="document">Whole document</option>
              </select>
            </label>
            <button class="btn" @click=${host.previewImport} ?disabled=${dialog.loading}>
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
                host.updateImport({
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
                      @change=${host.toggleIncludeCompleted}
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
                      host.updateImport({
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
                        host.updateImport({ enabled: (e.target as HTMLInputElement).checked })}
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
                          @change=${() => host.toggleImportTask(task)}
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
          <button class="btn" @click=${() => (host.importDialog = null)} ?disabled=${dialog.saving}>Cancel</button>
          <button
            class="btn btn-primary"
            @click=${host.commitImport}
            ?disabled=${dialog.saving || !preview || !dialog.selected.length}
          >${dialog.saving ? 'Adding…' : `Add ${dialog.selected.length || ''} selected`}</button>
        </div>
      </div>
    </div>
  `;
}
