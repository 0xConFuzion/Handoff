import { html } from 'lit';
import type { SettingsPanel } from '../settings-panel';

export function renderPerformanceSection(host: SettingsPanel) {
  return html`
    <settings-section class="card settings-card" id="settings-performance">
      <div class="card-head">
        <div>
          <h2>Performance</h2>
          <p class="muted">Opt-in telemetry for the app, the local AI, and the host.</p>
        </div>
      </div>
      ${host._renderSwitch(
        'perf_enabled',
        'Track performance',
        'Samples CPU, memory, GPU, temperatures, and disk I/O in the background and shows a Performance tab. Off by default; no database is created until you enable it.'
      )}
      <div class="field-grid two">
        ${host._renderField('perf_sample_seconds', 'Sample every', {
          optional: 'seconds',
          type: 'number',
          min: 1,
          max: 3600,
          step: 1,
          fieldHint: '1–3600 seconds. 5 seconds is a good balance.',
        })}
        ${host._renderField('perf_history_days', 'Keep', {
          optional: 'days of history',
          type: 'number',
          min: 1,
          max: 3650,
          step: 1,
          fieldHint: 'Older samples are pruned automatically.',
        })}
      </div>
      ${host._renderField('perf_max_mb', 'Storage cap', {
        optional: 'MB',
        type: 'number',
        min: 0,
        max: 100000,
        step: 1,
        fieldHint: '0 = no size cap. The oldest samples are dropped first.',
      })}
      <h3 class="settings-subhead">What to sample</h3>
      <div class="perf-track-grid">
        ${host._renderSwitch(
          'perf_track_ai',
          'AI processes',
          'RSS and CPU for llama.cpp and agent subprocesses.',
          { track: true }
        )}
        ${host._renderSwitch(
          'perf_track_gpu',
          'GPU',
          html`Utilisation, VRAM, and temperature via <code>nvidia-smi</code> or sysfs.`,
          { track: true }
        )}
        ${host._renderSwitch(
          'perf_track_power',
          'Power',
          'GPU watts plus RAPL package energy when readable.',
          { track: true }
        )}
        ${host._renderSwitch(
          'perf_track_temps',
          'Temperatures',
          html`CPU, GPU, and NVMe sensors from <code>/sys/class/hwmon</code>.`,
          { track: true }
        )}
        ${host._renderSwitch(
          'perf_track_disk_io',
          'Disk I/O',
          html`Physical device throughput from <code>/proc/diskstats</code>.`,
          { track: true }
        )}
      </div>
      <div class="note">
        <strong>Running in Docker?</strong>
        Temperatures and package power need <code>/sys/class/hwmon</code> and
        <code>/sys/class/powercap</code> mounted read-only into the container.
        Everything else degrades to “unavailable” when a probe is missing.
      </div>
    </settings-section>
  `;
}

