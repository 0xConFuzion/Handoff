import { html, nothing } from 'lit';
import type { SettingsPanel } from '../settings-panel';
import { icon } from './icons';
import { formatBytes, runDate } from '../../utils/format';

export function renderDataSection(host: SettingsPanel) {
  const mode = host._val('backup_retention_mode') || 'keep_all';
  const keepLast = mode === 'keep_last';
  const keepDays = mode === 'keep_days';
  const totals = host.backups?.totals || {};
  const summary = host.backups
    ? `${totals.runs || 0} run${totals.runs === 1 ? '' : 's'} · ${totals.snapshots || 0} snapshot${
        totals.snapshots === 1 ? '' : 's'
      } · ${formatBytes(totals.bytes || 0)}`
    : 'Loading snapshots…';
  const runs = host.backups?.runs || [];
  return html`
    <settings-section class="card settings-card" id="settings-data">
      <div class="card-head">
        <div>
          <h2>Data &amp; backups</h2>
          <p class="muted">Run history, snapshots, and what gets pruned.</p>
        </div>
      </div>

      ${host._renderField('history_retention_runs', 'Keep history', {
        optional: 'runs',
        type: 'number',
        min: 0,
        step: 1,
        fieldHint: '0 = keep every run. Older runs are pruned at startup.',
      })}
      ${host._renderSwitch(
        'llama_log_window',
        'Show llama.cpp log window',
        html`Stream <code>llama-server</code> output in a separate window below Live output. Logs are always saved in the background so load errors, OOM, and GPU failures can be inspected later.`
      )}
      ${host._renderField('llama_log_max_lines', 'llama.cpp log lines', {
        optional: 'per run',
        type: 'number',
        min: 100,
        max: 100000,
        step: 100,
        fieldHint: 'Caps how much server output is stored for one run. 100–100000 lines.',
      })}

      <h3 class="settings-subhead">Backups</h3>
      ${host._renderSwitch(
        'backup_before_run',
        'Back up before each handoff',
        html`Copy the working directory to <code>data/backups/</code> before every handoff, so you can roll back to the step that broke.`
      )}
      ${host._renderSwitch(
        'backup_per_substep',
        'Back up before each sub-step',
        'Take a fresh snapshot before every task inside a handoff, not just once per handoff.',
        { hidden: !host._checked('backup_before_run') }
      )}
      ${host._renderSelect('backup_retention_mode', 'Backup retention policy', [
        { value: 'keep_all', label: 'Never prune' },
        { value: 'keep_last', label: 'Keep last N runs' },
        { value: 'keep_days', label: 'Keep snapshots for N days' },
      ])}
      <div class="field-grid two">
        ${host._renderField('max_backups', 'Keep last', {
          optional: 'runs',
          type: 'number',
          min: 1,
          step: 1,
          hidden: !keepLast,
          disabled: !keepLast,
        })}
        ${host._renderField('backup_retention_days', 'Keep for', {
          optional: 'days',
          type: 'number',
          min: 1,
          step: 1,
          hidden: !keepDays,
          disabled: !keepDays,
        })}
      </div>
      <p class="hint">
        Backups are never pruned automatically until you choose a policy. The active run's backup
        folder is always protected.
      </p>
      <div class="inline-actions">
        <button
          class="btn btn-small btn-secondary"
          id="backupPruneBtn"
          type="button"
          ?disabled=${host._busy('backupPrune')}
          @click=${host._pruneBackups}
        >${icon('refresh')}${host._busy('backupPrune') ? 'Pruning…' : 'Prune backups now'}</button>
      </div>

      <div class="data-browser">
        <button
          class="data-browser-toggle"
          id="backupsCollapseBtn"
          type="button"
          aria-expanded=${host.backupsOpen ? 'true' : 'false'}
          aria-controls="backupsBody"
          @click=${host._toggleBackupsOpen}
        >
          <span class="data-browser-title">Browse snapshots</span>
          <span class="muted" id="backupsSummary">${summary}</span>
          <span class="data-browser-chevron">${icon('chevronDown')}</span>
        </button>
        <div class="data-browser-body" id="backupsBody" ?hidden=${!host.backupsOpen}>
          <div class="inline-actions">
            <button
              class="btn btn-small btn-secondary"
              id="backupsRefreshBtn"
              type="button"
              ?disabled=${host._busy('backupsRefresh')}
              @click=${host._refreshBackupList}
            >${icon('refresh')}Refresh</button>
          </div>
          <div class="backups-error" id="backupsError" ?hidden=${!host.backupsError}>
            ${host.backupsError ? 'Could not load backups: ' + host.backupsError : ''}
          </div>
          <div class="backups-list" id="backupsList">
            ${runs.map((run: any) => {
              const snapshots = run.snapshots || [];
              const collapsed = Boolean(host.collapsedBackupRuns[run.name]);
              const selectedNames = snapshots
                .filter((snapshot: any) => host.backupChecks[`${run.name}|${snapshot.name}`])
                .map((snapshot: any) => snapshot.name);
              const selectedCount = selectedNames.length;
              const displayName = run.loose ? 'Loose snapshots' : run.name;
              return html`
                <article class="backup-run ${selectedCount ? 'has-selection' : ''}" data-backup-run=${run.name}>
                  <div class="backup-run-head">
                    <button
                      class="backup-run-toggle ${collapsed ? 'is-collapsed' : ''}"
                      type="button"
                      data-backup-toggle
                      aria-expanded=${collapsed ? 'false' : 'true'}
                      @click=${() => host._toggleBackupRun(run.name)}
                    >${icon('chevronDown')}<span class="backup-run-name">${displayName}</span></button>
                    <div class="backup-run-meta">
                      <span>${runDate(run.created_at)}</span>
                      <span>${snapshots.length} snapshot${snapshots.length === 1 ? '' : 's'}</span>
                      <span>${formatBytes(run.bytes || 0)}</span>
                    </div>
                    <div class="backup-run-actions">
                      <button class="link-btn" type="button" data-copy-path=${run.path} @click=${() => host._copyPath(String(run.path))}>Copy path</button>
                      ${!run.loose
                        ? html`<button
                            class="btn btn-small btn-danger"
                            type="button"
                            data-backup-delete-run
                            data-run=${run.name}
                            @click=${() => host._confirmDeleteBackupRun(run.name)}
                          >Delete run</button>`
                        : nothing}
                    </div>
                  </div>
                  <div class="backup-snapshots" ?hidden=${collapsed}>
                    ${snapshots.map((snapshot: any) => {
                      const key = `${run.name}|${snapshot.name}`;
                      return html`
                        <div class="backup-snapshot-row">
                          <label class="backup-check-wrap">
                            <input
                              type="checkbox"
                              data-backup-check
                              data-run=${run.name}
                              data-snapshot=${snapshot.name}
                              .checked=${Boolean(host.backupChecks[key])}
                              aria-label=${'Select ' + snapshot.name}
                              @change=${(e: Event) =>
                                host._setBackupCheck(key, (e.target as HTMLInputElement).checked)}
                            >
                          </label>
                          <div class="backup-snapshot-main">
                            <span class="backup-snapshot-name">${snapshot.name}</span>
                            <span class="backup-snapshot-meta">${runDate(snapshot.modified_at)} · ${
                              snapshot.files || 0
                            } file${snapshot.files === 1 ? '' : 's'} · ${formatBytes(snapshot.bytes || 0)}</span>
                          </div>
                          <span class="backup-badge ${snapshot.format === 'zip' ? 'is-current' : ''}">${host._backupFormatLabel(snapshot)}</span>
                          <div class="backup-snapshot-actions">
                            <button class="link-btn" type="button" data-copy-path=${snapshot.path} @click=${() => host._copyPath(String(snapshot.path))}>Copy path</button>
                            <button
                              class="link-btn"
                              type="button"
                              data-backup-restore
                              data-run=${run.name}
                              data-snapshot=${snapshot.name}
                              @click=${() => host._openBackupRestoreModal(run.name, snapshot.name)}
                            >Restore…</button>
                          </div>
                        </div>
                      `;
                    })}
                    <div class="backup-run-foot">
                      <button
                        class="btn btn-small btn-danger"
                        type="button"
                        data-backup-delete-selected
                        data-run=${run.name}
                        ?disabled=${selectedCount === 0}
                        @click=${() => host._confirmDeleteBackupSnapshots(run.name, selectedNames)}
                      >${selectedCount ? `Delete selected (${selectedCount})` : 'Delete selected'}</button>
                    </div>
                  </div>
                </article>
              `;
            })}
          </div>
          <div class="empty backup-empty" id="backupsEmpty" ?hidden=${!host.backups || runs.length !== 0}>
            <span class="empty-icon">${icon('folder')}</span>
            <h3>No backups yet</h3>
            <p>Turn on “Back up before each handoff” and run the queue to create a snapshot.</p>
          </div>
          <div class="note backup-restore-note">
            <strong>Restoring merges files.</strong>
            A restore writes the snapshot over your working directory. Files that exist in the
            snapshot are overwritten; files created later and absent from the snapshot are left
            alone. The restore action creates a pre-restore backup first.
          </div>
        </div>
      </div>
    </settings-section>
  `;
}

