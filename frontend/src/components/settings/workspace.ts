import { html } from 'lit';
import type { SettingsPanel } from '../settings-panel';
import { icon } from './icons';
import { formatBytes, relativeTime } from '../../utils/format';

const WORKSPACE_IMPORT_ACTIVE = ['cloning', 'backing-up', 'clearing', 'restoring', 'cancelling'];

export function renderWorkspaceSection(host: SettingsPanel) {
  const state = host.workspaceImport || {};
  const active = WORKSPACE_IMPORT_ACTIVE.includes(state.state);
  const backups = Array.isArray(state.backups) ? state.backups : [];
  const dotClass =
    state.state === 'error'
      ? 'is-error'
      : active
      ? 'is-loading'
      : state.state === 'done'
      ? 'is-running'
      : '';
  const line = state.target
    ? 'Target: ' + state.target
    : 'Clone a GitHub repository into the workspace and make it the working directory.';
  const retention = state.retention_days || 3;
  let metaText: string;
  if (state.state === 'error') metaText = state.error || state.message || 'Import failed.';
  else if (active) {
    metaText =
      (state.message || 'Working…') + (state.percent != null ? ' · ' + state.percent + '%' : '');
  } else if (state.state === 'done' || state.state === 'cancelled') {
    metaText = state.message || '';
  } else {
    metaText =
      'The repository is cloned into the workspace folder and the folder it replaces is backed up for ' +
      retention +
      ' days.';
  }
  const showProgress = active && state.percent != null;
  return html`
    <settings-section class="card settings-card" id="settings-workspace">
      <div class="card-head">
        <div>
          <h2>Workspace &amp; safety</h2>
          <p class="muted">Where handoffs live and where agents do their work.</p>
        </div>
      </div>

      ${host._renderField('handoff_dir', 'Handoff folder', { spellcheck: false })}
      ${host._renderField('workdir', 'Working directory', { spellcheck: false })}
      ${host._renderField('workspace_root', 'Workspace root', {
        optional: 'optional',
        spellcheck: false,
        fieldHint: 'Repository imports are placed here. Leave blank to use the working directory.',
      })}

      <div class="toolchain-card" id="workspaceImport">
        <div class="toolchain-main">
          <span class="status-dot ${dotClass}" id="workspaceImportDot"></span>
          <div>
            <strong id="workspaceImportTitle">Import a repository</strong>
            <p class="muted" id="workspaceImportLine">${line}</p>
          </div>
        </div>
        <div class="field-grid two">
          <label class="field">
            <span>Repository URL</span>
            <input
              id="workspaceRepoUrl"
              spellcheck="false"
              placeholder="https://github.com/owner/repo"
              autocomplete="off"
              .value=${host.workspaceRepoUrl}
              @input=${(e: Event) => { host.workspaceRepoUrl = (e.target as HTMLInputElement).value; }}
            >
            <small class="field-hint">HTTPS uses the GitHub token; SSH needs a server-side SSH client and key.</small>
          </label>
          <label class="field">
            <span>Branch <em>optional</em></span>
            <input
              id="workspaceRepoBranch"
              spellcheck="false"
              placeholder="Default branch"
              autocomplete="off"
              .value=${host.workspaceRepoBranch}
              @input=${(e: Event) => { host.workspaceRepoBranch = (e.target as HTMLInputElement).value; }}
            >
          </label>
        </div>
        <div class="toolchain-actions">
          <button
            class="btn btn-secondary btn-small"
            id="workspaceImportBtn"
            type="button"
            ?disabled=${active || host._busy('workspaceImport')}
            @click=${host._startWorkspaceImport}
          >${active ? 'Importing…' : 'Import repository'}</button>
          <button
            class="btn btn-secondary btn-small"
            id="workspaceImportCancel"
            type="button"
            ?hidden=${!active}
            @click=${host._cancelWorkspaceImport}
          >Cancel</button>
        </div>
        <div class="download-progress" id="workspaceImportProgress" ?hidden=${!showProgress}>
          <div
            class="download-progress-fill"
            id="workspaceImportProgressFill"
            style=${`width:${active ? state.percent || 0 : 0}%`}
          ></div>
        </div>
        <p class="hint" id="workspaceImportMeta">${metaText}</p>
        <div class="workspace-import-backups" id="workspaceImportBackups" ?hidden=${backups.length === 0}>
          ${backups.map((entry: any) => {
            const when = entry.created_at ? relativeTime(entry.created_at) : '';
            const size = entry.archive_bytes ? formatBytes(entry.archive_bytes) : '';
            const target = entry.target || entry.name || entry.path;
            return html`
              <div class="workspace-backup">
                <div class="workspace-backup-main">
                  <strong>${target}</strong>
                  <span>${[when, size].filter(Boolean).join(' · ')}</span>
                </div>
                <button
                  class="btn btn-secondary btn-small"
                  type="button"
                  ?disabled=${active || !entry.restorable}
                  @click=${() => host._restoreWorkspaceBackup(String(entry.path))}
                >Restore</button>
                <button
                  class="btn btn-secondary btn-small"
                  type="button"
                  ?disabled=${active}
                  @click=${() => host._deleteWorkspaceBackup(String(entry.path))}
                >Delete</button>
              </div>
            `;
          })}
        </div>
      </div>

      ${host._renderSwitch(
        'stop_on_failure',
        'Stop on failure',
        "Don't continue the queue after a failed handoff.",
        { compact: true }
      )}

      ${host._renderSwitch(
        'plan_then_code',
        'Plan first, then code',
        'Run a read-only planning session, save the result as a new handoff, then execute that handoff. Each engine can use a separate, faster plan model.'
      )}
      ${host._renderSwitch(
        'enable_step_models',
        'Per-step model overrides',
        'Choose a different model for the handoff and for individual sub-steps.'
      )}
      ${host._renderSwitch(
        'step_models_all_engines',
        'Suggest models from every engine',
        'Include OpenCode, Local API, and llama.cpp models in the override suggestions.',
        { hidden: !host._checked('enable_step_models') }
      )}

      <h3 class="settings-subhead">Local agent loop <em>Local API &amp; llama.cpp</em></h3>
      <div class="field-grid two">
        ${host._renderField('local_max_steps', 'Max tool steps', {
          type: 'number',
          min: 0,
          max: 200,
          step: 1,
          fieldHint: '1–200 steps per handoff. Set to 0 for unlimited.',
        })}
        ${host._renderSelect('tool_approval_mode', 'Tool approval', [
          { value: 'auto_safe', label: 'Ask before writes & commands' },
          { value: 'always', label: 'Ask before every tool' },
          {
            value: 'command_review',
            label: 'Auto (Command Review) — prompt, auto-allow safe',
          },
          { value: 'never', label: 'Never ask (unsafe)' },
        ])}
      </div>
      ${host._renderSelect(
        'live_output_detail',
        'Live output detail',
        [
          { value: 'quiet', label: 'Quiet — final text, writes & commands' },
          { value: 'normal', label: 'Normal — text, tools, steps' },
          { value: 'verbose', label: 'Verbose — also reasoning & token streaming' },
        ],
        { fieldHint: 'How much agent activity appears in the live output.' }
      )}
      <div
        class="safety-note is-warning"
        id="approvalSafetyNote"
        ?hidden=${host._val('tool_approval_mode') !== 'never'}
      >
        ${icon('alert')}<span>Tool approval is off. The local model can write files and run commands without asking.</span>
      </div>

      <div class="note">Confinement and resource limits live in <strong>Sandbox &amp; limits</strong>.</div>
    </settings-section>
  `;
}

