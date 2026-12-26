import { html, nothing } from 'lit';
import type { SettingsPanel } from '../settings-panel';
import { icon } from './icons';

export function renderSandboxSection(host: SettingsPanel) {
  const available = host.sandbox ? host.sandbox.available !== false : true;
  const prlimit = host.sandbox ? host.sandbox.prlimit !== false : true;
  const sandboxOn = host._checked('sandbox_runs');
  const noteClass = 'safety-note ' + (available ? 'is-ok' : 'is-warning');
  const noteText = available
    ? sandboxOn
      ? 'bubblewrap detected. Agent commands and custom actions are confined to the working directory.'
      : 'bubblewrap detected. Turn this on to confine agent commands and custom actions.'
    : 'bubblewrap was not found. Runs continue without confinement, even when this is on.';
  const limitKeys = [
    'sandbox_memory_limit_mb',
    'sandbox_max_file_size_mb',
    'sandbox_cpu_seconds',
    'sandbox_max_procs',
    'sandbox_max_open_files',
    'sandbox_tmpfs_size_mb',
  ];
  const limitsConfigured = limitKeys.some((key) => Number(host._val(key) || 0) > 0);
  return html`
    <settings-section class="card settings-card" id="settings-sandbox">
      <div class="card-head">
        <div>
          <h2>Sandbox &amp; limits</h2>
          <p class="muted">Confinement and resource limits for agent commands and custom actions.</p>
        </div>
      </div>

      ${host._renderSwitch(
        'sandbox_runs',
        'Confine agents to the working directory',
        'Uses bubblewrap when installed so commands can only write inside the working directory (and their own config folders).'
      )}
      <div class=${noteClass} id="sandboxNote">${noteText}</div>

      <h3 class="settings-subhead">Network, processes &amp; timeouts</h3>
      <div class="field-grid two">
        ${host._renderSelect(
          'sandbox_unshare_net',
          'Network isolation',
          [
            { value: 'off', label: 'Off — network allowed' },
            { value: 'plan_only', label: 'Read-only planning passes only' },
            { value: 'all_runs', label: 'Every run — no network' },
          ],
          {
            fieldHint:
              'Give the sandbox its own network namespace so it cannot reach the network.',
          }
        )}
        ${host._renderField('per_file_timeout', 'Per-file timeout', {
          optional: 'seconds',
          type: 'number',
          min: 0,
          step: 30,
          fieldHint: 'Wall-clock seconds one handoff or custom action may run. 0 = no timeout.',
        })}
      </div>
      ${host._renderSwitch(
        'sandbox_unshare_pid',
        'Isolate process IDs',
        'Give the sandbox its own PID namespace so agent processes only see themselves. Needs bubblewrap and may confuse tools that inspect host processes.'
      )}

      <h3 class="settings-subhead">Resource limits <em>0 = off</em></h3>
      <div class="field-grid two">
        ${host._renderField('sandbox_memory_limit_mb', 'Memory limit', {
          optional: 'MB',
          type: 'number',
          min: 0,
          max: 524288,
          step: 64,
          placeholder: '0',
          fieldHint: 'Address space per process in MB (RLIMIT_AS). Too low a value can break memory-mapped tools.',
        })}
        ${host._renderField('sandbox_max_file_size_mb', 'Max file size', {
          optional: 'MB',
          type: 'number',
          min: 0,
          max: 102400,
          step: 16,
          placeholder: '0',
          fieldHint: 'Largest single file an agent may write (RLIMIT_FSIZE).',
        })}
        ${host._renderField('sandbox_cpu_seconds', 'CPU time limit', {
          optional: 'seconds',
          type: 'number',
          min: 0,
          max: 86400,
          step: 30,
          placeholder: '0',
          fieldHint: 'CPU-seconds one process may consume (RLIMIT_CPU), not wall-clock time.',
        })}
        ${host._renderField('sandbox_max_procs', 'Max processes', {
          optional: 'processes',
          type: 'number',
          min: 0,
          max: 16384,
          step: 1,
          placeholder: '0',
          fieldHint: 'Processes/threads one agent may create (RLIMIT_NPROC); stops fork bombs.',
        })}
        ${host._renderField('sandbox_max_open_files', 'Max open files', {
          optional: 'files',
          type: 'number',
          min: 0,
          max: 1048576,
          step: 64,
          placeholder: '0',
          fieldHint: 'Open file descriptors one agent may hold (RLIMIT_NOFILE); 0 keeps the server default.',
        })}
        ${host._renderField('sandbox_tmpfs_size_mb', 'Scratch space size', {
          optional: 'MB',
          type: 'number',
          min: 0,
          max: 32768,
          step: 64,
          placeholder: '0',
          fieldHint: 'Private /tmp inside the sandbox; 0 uses the system default. Thrown away when the command ends.',
        })}
      </div>
      ${!prlimit && limitsConfigured
        ? html`<div class="safety-note is-warning" id="sandboxLimitsNote">
            ${icon('alert')}<span>Resource limits are configured but prlimit is missing; runs will be refused until it is installed.</span>
          </div>`
        : nothing}
    </settings-section>
  `;
}

