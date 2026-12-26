import { html } from 'lit';
import type { SettingsPanel } from '../settings-panel';
import { icon } from './icons';
import { formatBytes } from '../../utils/format';

export function renderSystemSection(host: SettingsPanel) {
  const system = host.system;
  let backupsText = '—';
  if (system?.backups) {
    const runs = system.backups.runs || 0;
    const snapshots = (system.backups.archives || 0) + (system.backups.legacy || 0);
    backupsText = `${runs} run${runs === 1 ? '' : 's'} · ${snapshots} snapshot${
      snapshots === 1 ? '' : 's'
    } · ${formatBytes(system.backups.bytes || 0)}`;
  }
  const dataPath = system?.paths?.data || '';
  const backupsPath = system?.paths?.backups || '';
  return html`
    <settings-section class="card settings-card" id="settings-system">
      <div class="card-head">
        <div>
          <h2>System</h2>
          <p class="muted">Version, local paths, and backup usage.</p>
        </div>
        <button
          class="btn btn-small btn-secondary"
          id="systemRefreshBtn"
          type="button"
          ?disabled=${host._busy('systemRefresh')}
          @click=${host._refreshSystem}
        >${icon('refresh')}Refresh</button>
      </div>
      <div class="system-grid">
        <div class="system-row">
          <span>Version</span>
          <strong id="systemVersion">${system?.version || '—'}</strong>
        </div>
        <div class="system-row">
          <span>Backups</span>
          <strong id="systemBackups">${backupsText}</strong>
        </div>
      </div>
      <label class="field">
        <span>Data folder</span>
        <div class="path-field">
          <input id="systemDataPath" readonly spellcheck="false" .value=${dataPath}>
          <button
            class="icon-btn"
            type="button"
            aria-label="Copy data folder path"
            @click=${() => host._copyField(dataPath)}
          >${icon('copy')}</button>
        </div>
      </label>
      <label class="field">
        <span>Backups folder</span>
        <div class="path-field">
          <input id="systemBackupsPath" readonly spellcheck="false" .value=${backupsPath}>
          <button
            class="icon-btn"
            type="button"
            aria-label="Copy backups folder path"
            @click=${() => host._copyField(backupsPath)}
          >${icon('copy')}</button>
        </div>
      </label>
    </settings-section>
  `;
}

