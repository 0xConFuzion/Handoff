import { LitElement, html, css, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { api } from '../services/api';
import { setDiagnosticsEnabled, trackAction } from '../services/diagnostics';
import {
  loadRunners,
  runnersStore,
  selectRunner,
} from '../state/runners-state';
import type {
  ModelProfile,
  ModelProfilesData,
  PluginConfigField,
  PluginDescriptor,
  RunnerSummary,
  SettingsField,
} from '../types/api';
import { basename, formatBytes, formatDuration, relativeTime, runDate, shellQuote } from '../utils/format';

const ICONS: Record<string, string> = {
  eye: '<path d="M2.5 12S6 5.6 12 5.6 21.5 12 21.5 12 18 18.4 12 18.4 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  spark: '<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/><path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  terminal: '<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.1M7 16.5h.1"/>',
  alert: '<path d="M12 3.5 2.8 20h18.4z"/><path d="M12 9v5M12 17.2v.1"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 10.5v6M12 7.4v.1"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 19.5h15"/>',
  file: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  refresh: '<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>',
  folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.2h9A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronUp: '<path d="m6 15 6-6 6 6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
};

function icon(name: string) {
  return unsafeSVG(
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || '') +
      '</svg>'
  );
}

function toast(message: string, type = 'info') {
  window.dispatchEvent(
    new CustomEvent('toast', { detail: { message, type }, bubbles: true, composed: true })
  );
}

function prefGet(key: string, fallback: string): string {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function prefSet(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
}

function diagMs(value: unknown): string {
  if (value == null || !Number.isFinite(Number(value))) return '—';
  const ms = Math.max(0, Number(value));
  if (ms < 1000) return `${Math.round(ms)} ms`;
  return formatDuration(ms);
}

function diagTime(ts: unknown): string {
  const value = Number(ts);
  if (!Number.isFinite(value) || value <= 0) return '—';
  try {
    return runDate(new Date(value * 1000).toISOString());
  } catch {
    return '—';
  }
}

const WORKSPACE_IMPORT_ACTIVE = ['cloning', 'backing-up', 'clearing', 'restoring', 'cancelling'];

type PluginKindSpec = {
  kind: string;
  root: string;
  heading: string;
  description: string;
  label: string;
  singular: string;
  icon: string;
  empty: string;
};

const PLUGIN_KINDS: PluginKindSpec[] = [
  {
    kind: 'provider',
    root: 'pluginProviders',
    heading: 'Providers',
    description: 'Choose how handoffs reach a model. Built-in providers are locked on.',
    label: 'providers',
    singular: 'provider',
    icon: 'server',
    empty: 'No providers installed.',
  },
  {
    kind: 'model_source',
    root: 'pluginModelSources',
    heading: 'Model sources',
    description: 'Where the Models tab browses and downloads GGUF files from.',
    label: 'model sources',
    singular: 'model source',
    icon: 'download',
    empty: 'No model sources installed.',
  },
  {
    kind: 'importer',
    root: 'pluginImporters',
    heading: 'Importers',
    description: 'Turn documents into individual queue items. File writes and queue order stay core-owned.',
    label: 'importers',
    singular: 'importer',
    icon: 'file',
    empty: 'No importers installed.',
  },
  {
    kind: 'workflow',
    root: 'pluginWorkflows',
    heading: 'Workflows',
    description: 'Hooks that run before or after each handoff. Queue order stays core-owned.',
    label: 'workflows',
    singular: 'workflow',
    icon: 'refresh',
    empty: 'No workflows installed.',
  },
  {
    kind: 'service',
    root: 'pluginServices',
    heading: 'Services',
    description:
      'Background workers that keep running beside the app, such as the watchdog. Their options only appear while enabled.',
    label: 'services',
    singular: 'service',
    icon: 'monitor',
    empty: 'No services installed.',
  },
];

type EngineOption = {
  id: string;
  label: string;
  description: string;
  icon: string;
  disabled: boolean;
  title: string;
  plugin?: boolean;
};

type FieldOpts = {
  type?: string;
  textarea?: boolean;
  rows?: number;
  placeholder?: string;
  list?: string;
  min?: number;
  max?: number;
  step?: number;
  spellcheck?: boolean;
  autocomplete?: string;
  optional?: unknown;
  fieldHint?: unknown;
  planOnly?: boolean;
  hidden?: boolean;
  disabled?: boolean;
  valueOverride?: string;
};

type SwitchOpts = {
  planOnly?: boolean;
  hidden?: boolean;
  compact?: boolean;
  track?: boolean;
  autoConfirm?: boolean;
};

type SelectOption = { value: string; label: string };

type SelectOpts = {
  optional?: unknown;
  fieldHint?: unknown;
  planOnly?: boolean;
  hidden?: boolean;
  disabled?: boolean;
};

type ModalState =
  | { kind: 'dirty-leave'; pending?: boolean }
  | { kind: 'dirty-action'; nextTab: string; after?: () => void; pending?: boolean }
  | {
      kind: 'confirm';
      title: string;
      text: string;
      confirm: string;
      danger?: boolean;
      pending?: boolean;
      onConfirm: () => void | Promise<void>;
    }
  | { kind: 'profile-name'; nameValue: string; pending?: boolean }
  | { kind: 'cli-preview'; command: string }
  | {
      kind: 'llama-preview';
      command: string;
      missingBinary: boolean;
      missingModel: boolean;
      skipped: string[];
    }
  | {
      kind: 'backup-restore';
      run: string;
      snapshotName: string;
      workdir: string;
      confirmChecked: boolean;
      pending?: boolean;
    };

@customElement('settings-panel')
export class SettingsPanel extends LitElement {
  static styles = css`
    :host {
      display: block;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 28px 88px;
    }
    *, *::before, *::after { box-sizing: border-box; }
    [hidden] { display: none !important; }
    button { font: inherit; cursor: pointer; }
    h1, h2, h3, p { margin: 0; }
    code {
      font-family: var(--mono);
      font-size: 0.92em;
      background: var(--code-bg);
      padding: 1px 4px;
      border-radius: 4px;
    }
    .page-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;
      padding: 30px 0 22px;
      flex-wrap: wrap;
    }
    .eyebrow {
      font-size: 11.5px;
      font-weight: 650;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--accent);
      margin-bottom: 7px;
    }
    .page-head h1 {
      font-size: 27px;
      line-height: 1.15;
      font-weight: 700;
      letter-spacing: -0.035em;
    }
    .page-sub {
      margin-top: 6px;
      font-size: 13px;
      color: var(--text-secondary);
      max-width: 720px;
    }
    .muted { color: var(--text-secondary); }
    .hint { color: var(--text-tertiary); font-size: 12.5px; line-height: 1.55; }
    .mono { font-family: var(--mono); font-size: 12.5px; }

    .settings-nav {
      position: sticky;
      top: 8px;
      z-index: 16;
      display: flex;
      gap: 5px;
      margin-bottom: 14px;
      padding: 6px;
      overflow-x: auto;
      scrollbar-width: none;
      background: color-mix(in srgb, var(--surface) 92%, transparent);
      border: 1px solid var(--border);
      border-radius: 13px;
      backdrop-filter: saturate(170%) blur(16px);
      -webkit-backdrop-filter: saturate(170%) blur(16px);
    }
    .settings-nav::-webkit-scrollbar { display: none; }
    .settings-nav button {
      flex: none;
      padding: 5px 11px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--text-secondary);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .settings-nav button:hover { background: var(--surface-2); color: var(--text); }
    .settings-nav button.is-active { background: var(--accent-soft); color: var(--accent); }

    .settings-grid { display: grid; gap: 16px; grid-template-columns: minmax(0, 1fr); }
    .card {
      position: relative;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
      padding: 24px;
    }
    .settings-card { padding: 26px; scroll-margin-top: 120px; }
    .card-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 18px;
      margin-bottom: 18px;
    }
    .card-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.025em; }
    .card-head p { margin-top: 4px; font-size: 12.5px; }
    .card-foot {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 16px;
      padding-top: 15px;
      border-top: 1px solid var(--border);
    }
    .settings-subhead {
      display: flex;
      align-items: baseline;
      gap: 8px;
      margin: 26px 0 12px;
      padding-top: 18px;
      border-top: 1px solid var(--border);
      font-size: 0.95rem;
    }
    .settings-subhead em {
      font-style: normal;
      font-weight: 500;
      font-size: 0.78rem;
      color: var(--muted, var(--text-secondary));
    }
    .settings-subhead + .field-grid,
    .settings-subhead + .field { margin-top: 0; }
    .settings-card > .field + .field,
    .field-grid + .field,
    .field + .field-grid,
    .note + .field,
    .field-row + .field { margin-top: 14px; }

    .settings-savebar {
      position: sticky;
      top: 62px;
      z-index: 20;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 18px;
      padding: 11px 14px;
      border: 1px solid var(--border);
      border-radius: 15px;
      background: var(--surface);
      box-shadow: var(--shadow-md);
      backdrop-filter: saturate(170%) blur(20px);
      -webkit-backdrop-filter: saturate(170%) blur(20px);
      min-height: 40px;
      transition: opacity 0.2s ease, transform 0.2s ease;
      visibility: visible;
      opacity: 1;
    }
    .settings-savebar.hidden {
      visibility: hidden;
      opacity: 0;
      transform: translateY(-10px);
      height: 0;
      padding: 0;
      border: none;
      box-shadow: none;
    }
    .settings-savebar.is-dirty { border-color: color-mix(in srgb, var(--amber) 38%, var(--border)); }
    .settings-savebar-actions { display: flex; gap: 8px; flex: none; }
    .save-state { font-size: 11.5px; color: var(--text-secondary); }
    .save-state.is-dirty { color: var(--amber); }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      height: 40px;
      padding: 0 19px;
      border: 0;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      letter-spacing: -0.01em;
      white-space: nowrap;
      transition: background 0.2s var(--ease), color 0.2s var(--ease),
        transform 0.15s var(--ease), box-shadow 0.2s var(--ease), opacity 0.2s;
      outline: none;
    }
    .btn svg { width: 15px; height: 15px; flex: none; }
    .btn:active { transform: scale(0.97); }
    .btn:focus-visible { box-shadow: 0 0 0 4px var(--accent-soft); }
    .btn:disabled { opacity: 0.38; pointer-events: none; }
    .btn-primary {
      background: var(--brand-gradient);
      color: var(--brand-surface);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12), 0 6px 18px rgba(16, 185, 129, 0.24);
    }
    .btn-primary:hover { filter: brightness(1.07); }
    .btn-secondary { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .btn-secondary:hover { background: rgba(120, 120, 128, 0.2); }
    :host-context([data-theme="dark"]) .btn-secondary { background: rgba(255, 255, 255, 0.11); }
    .btn-danger { background: var(--red-soft); color: var(--red); }
    .btn-danger:hover { background: rgba(255, 59, 48, 0.2); }
    .btn-small { height: 32px; padding: 0 13px; font-size: 12.5px; }
    .icon-btn {
      width: 34px;
      height: 34px;
      display: inline-grid;
      place-items: center;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--text-secondary);
      transition: background 0.18s var(--ease), color 0.18s var(--ease);
      outline: none;
      flex: none;
    }
    .icon-btn svg { width: 17px; height: 17px; }
    .icon-btn:hover { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .icon-btn:focus-visible { box-shadow: 0 0 0 3px var(--accent-soft); }
    .link-btn {
      border: 0;
      background: none;
      padding: 0;
      color: var(--accent);
      font-size: 12.5px;
      font-weight: 550;
      border-radius: 4px;
    }
    .link-btn:hover { opacity: 0.72; }

    .engine-picker {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 9px;
      margin-bottom: 22px;
    }
    .engine-option {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 3px;
      padding: 13px 14px 14px;
      text-align: left;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 15px;
      color: var(--text);
      transition: border-color 0.2s, background 0.2s, transform 0.15s, box-shadow 0.2s;
      min-height: 108px;
    }
    .engine-option:hover { border-color: var(--border-strong); box-shadow: var(--shadow-sm); }
    .engine-option:active { transform: scale(0.99); }
    .engine-option:focus-visible { outline: none; box-shadow: 0 0 0 4px var(--accent-soft); }
    .engine-option.is-selected { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 0.5px var(--accent); }
    .engine-option:disabled { opacity: 0.45; cursor: not-allowed; }
    .engine-option-icon {
      display: grid;
      place-items: center;
      width: 27px;
      height: 27px;
      border-radius: 8px;
      background: var(--surface-2);
      color: var(--text-secondary);
      margin-bottom: 5px;
    }
    .engine-option.is-selected .engine-option-icon { background: var(--accent); color: var(--accent-ink); }
    .engine-option-icon svg { width: 15px; height: 15px; }
    .engine-option strong { font-size: 13px; font-weight: 650; letter-spacing: -0.012em; }
    .engine-option small { font-size: 11px; line-height: 1.42; color: var(--text-tertiary); }
    .engine-panel { padding-top: 2px; }
    .engine-panel + .engine-panel { border-top: 1px solid var(--border); margin-top: 20px; padding-top: 20px; }
    .engine-description { margin-top: 6px; font-size: 12px; color: var(--text-secondary); }

    .field { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
    .field > span {
      display: flex;
      align-items: baseline;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-secondary);
      letter-spacing: -0.005em;
      flex-wrap: wrap;
    }
    .field > span em { font-style: normal; font-weight: 500; font-size: 11px; color: var(--text-tertiary); }
    .field input, .field textarea, .field select {
      width: 100%;
      border: 1px solid var(--border);
      background: var(--surface);
      border-radius: 10px;
      padding: 0 12px;
      height: 39px;
      font: inherit;
      font-size: 13px;
      letter-spacing: -0.005em;
      outline: none;
      transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
      color: var(--text);
    }
    .field textarea { height: auto; min-height: 78px; padding: 10px 12px; resize: vertical; line-height: 1.5; }
    .field input::placeholder, .field textarea::placeholder { color: var(--text-tertiary); }
    .field input:focus, .field textarea:focus, .field select:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3.5px var(--accent-soft);
    }
    .field input:disabled { opacity: 0.5; }
    .field-row { display: flex; align-items: flex-end; gap: 10px; margin-top: 14px; }
    .field-row .field { flex: 1; }
    .field-button { margin-bottom: 0; flex: none; height: 39px; }
    .model-profile-actions { display: flex; align-items: center; gap: 10px; margin-top: 8px; }
    .field-grid { display: grid; gap: 12px; margin-top: 14px; }
    .field-grid.two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .field-grid.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .field-hint { font-size: 10.5px; color: var(--text-tertiary); }
    .inline-actions { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }

    .switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 22px;
      padding: 14px 0;
      margin-top: 6px;
      border-top: 1px solid var(--border);
    }
    .switch-row.compact { margin-top: 0; padding: 0; border-top: 0; min-height: 72px; }
    .switch-row strong { display: block; font-size: 12.5px; font-weight: 600; letter-spacing: -0.005em; }
    .switch-row p { margin-top: 2px; font-size: 11.5px; line-height: 1.45; color: var(--text-secondary); }
    .switch-row.compact p { margin-top: 2px; }
    .switch-row-compact { align-items: flex-start; }
    .switch-row-compact > .switch { margin-top: 2px; }
    .switch { position: relative; display: inline-flex; flex: none; width: 42px; height: 26px; cursor: pointer; }
    .switch input {
      position: absolute; inset: 0; width: 100%; height: 100%; margin: 0;
      opacity: 0; cursor: pointer; z-index: 1;
    }
    .switch > span {
      position: relative; width: 42px; height: 26px; border-radius: 999px;
      background: rgba(120, 120, 128, 0.3);
      transition: background 0.24s var(--ease);
      pointer-events: none;
    }
    :host-context([data-theme="dark"]) .switch > span { background: rgba(120, 120, 128, 0.42); }
    .switch > span::after {
      content: ""; position: absolute; top: 2px; left: 2px; width: 22px; height: 22px;
      border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
      transition: transform 0.24s var(--spring);
    }
    .switch input:checked + span { background: var(--switch-on); }
    .switch input:checked + span::after { transform: translateX(16px); }
    .switch input:focus-visible + span { box-shadow: 0 0 0 4px var(--accent-soft); }
    .switch input[name="opencode_auto"]:checked + span { background: var(--amber-bright); }

    .note {
      margin-top: 16px;
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-size: 11.5px;
      line-height: 1.55;
      color: var(--text-secondary);
    }
    .note code { font-size: 10.5px; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 26px;
      padding: 0 10px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface);
      color: var(--text-secondary);
      font-size: 11px;
      font-weight: 550;
      transition: border-color 0.18s, background 0.18s, color 0.18s;
    }
    .chip:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-soft); }
    .chip .dot { width: 5px; height: 5px; border-radius: 50%; background: var(--green-bright); }
    .chip.is-muted { background: transparent; color: var(--text-tertiary); }

    .safety-note {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-top: 10px;
      padding: 9px 11px;
      border-radius: 10px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      font-size: 11px;
      line-height: 1.45;
    }
    .safety-note svg { width: 14px; height: 14px; flex: none; margin-top: 1px; }
    .safety-note.is-warning { color: var(--amber); background: var(--amber-soft); border-color: transparent; }
    .safety-note.is-ok { color: var(--text-secondary); background: var(--green-soft); border-color: transparent; }

    .advanced {
      margin-top: 16px;
      padding: 12px 14px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface-2);
    }
    .advanced summary { cursor: pointer; font-size: 12px; font-weight: 600; color: var(--text-secondary); list-style: none; }
    .advanced summary::-webkit-details-marker { display: none; }
    .advanced summary::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      margin: 0 8px 2px 2px;
      border-right: 1.5px solid var(--text-tertiary);
      border-bottom: 1.5px solid var(--text-tertiary);
      transform: rotate(-45deg);
      transition: transform 0.15s;
    }
    .advanced[open] summary::before { transform: rotate(45deg); }
    .advanced .field, .advanced .field-grid { margin-top: 12px; }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--text-tertiary);
      flex: none;
      transition: background 0.25s, box-shadow 0.25s;
    }
    .status-dot.is-running { background: var(--green-bright); box-shadow: 0 0 0 3px var(--green-soft); }
    .status-dot.is-loading { background: var(--amber-bright); box-shadow: 0 0 0 3px var(--amber-soft); animation: pulse 1.4s infinite; }
    .status-dot.is-error { background: var(--red-bright); box-shadow: 0 0 0 3px var(--red-soft); }
    @keyframes pulse { 50% { opacity: 0.55; } }

    .toolchain-card {
      margin-bottom: 16px;
      padding: 13px 14px;
      border: 1px solid var(--border);
      border-radius: 14px;
      background: var(--surface-2);
    }
    .toolchain-main { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
    .toolchain-main .status-dot { margin-top: 6px; flex: none; }
    .toolchain-main strong { display: block; font-size: 12.5px; font-weight: 650; }
    .toolchain-main p { margin-top: 2px; font-size: 11px; overflow-wrap: anywhere; color: var(--text-secondary); }
    .toolchain-actions { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-top: 11px; }
    .toolchain-actions select {
      min-width: 0;
      flex: 1 1 220px;
      height: 32px;
      padding: 0 9px;
      border: 1px solid var(--border);
      border-radius: 9px;
      background: var(--surface);
      color: var(--text);
      font: inherit;
      font-size: 11.5px;
    }
    .download-progress {
      height: 7px;
      margin-top: 11px;
      overflow: hidden;
      border-radius: 99px;
      background: rgba(120, 120, 128, 0.18);
    }
    .download-progress-fill {
      width: 0;
      height: 100%;
      border-radius: inherit;
      background: var(--brand-gradient);
      transition: width 0.35s var(--spring);
    }
    .llama-status-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      margin-top: 16px;
      padding: 13px 14px;
      border: 1px solid var(--border);
      border-radius: 13px;
      background: var(--surface);
    }
    .llama-status-main { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
    .llama-status-main .status-dot { margin-top: 6px; }
    .llama-status-main strong { display: block; font-size: 12.5px; font-weight: 650; }
    .llama-status-main p { font-size: 11px; line-height: 1.45; overflow-wrap: anywhere; color: var(--text-secondary); }
    .head-actions { display: flex; align-items: center; gap: 4px; flex: none; }
    .workspace-import-backups { display: grid; gap: 8px; margin-top: 12px; }
    .workspace-backup {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 11px;
      border: 1px solid var(--border);
      border-radius: 11px;
      background: var(--surface);
      font-size: 11.5px;
    }
    .workspace-backup-main { flex: 1; min-width: 0; }
    .workspace-backup strong { display: block; overflow-wrap: anywhere; }
    .workspace-backup span { color: var(--text-secondary); }
    .workspace-backup button { flex: none; }

    .data-browser { margin-top: 18px; border: 1px solid var(--border); border-radius: var(--radius-sm); overflow: hidden; }
    .data-browser-toggle {
      display: flex;
      align-items: center;
      gap: 9px;
      width: 100%;
      padding: 11px 13px;
      border: 0;
      background: var(--surface-2);
      color: var(--text);
      text-align: left;
      font-size: 12.5px;
    }
    .data-browser-toggle:hover { background: var(--surface); }
    .data-browser-title { font-weight: 650; flex: none; }
    .data-browser-toggle .muted {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 11px;
    }
    .data-browser-chevron { margin-left: auto; flex: none; display: grid; place-items: center; color: var(--text-tertiary); transition: transform 0.15s; }
    .data-browser-chevron svg { width: 14px; height: 14px; }
    .data-browser-toggle[aria-expanded="true"] .data-browser-chevron { transform: rotate(180deg); }
    .data-browser-body { padding: 12px 13px 14px; border-top: 1px solid var(--border); }
    .backups-error {
      margin-bottom: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: color-mix(in srgb, var(--red) 10%, var(--surface-2));
      color: var(--red);
      font-size: 12px;
    }
    .backups-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: min(55vh, 460px);
      overflow-y: auto;
      padding-right: 4px;
      scrollbar-width: thin;
      overscroll-behavior: contain;
    }
    .backups-list > * { flex: none; }
    .backup-run {
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface-2);
      overflow: hidden;
    }
    .backup-run.has-selection { border-color: color-mix(in srgb, var(--accent) 45%, var(--border)); }
    .backup-run-head { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding: 10px 12px; }
    .backup-run-toggle {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--text);
      font-size: 12.5px;
      font-weight: 600;
    }
    .backup-run-toggle svg { width: 14px; height: 14px; flex: none; color: var(--text-tertiary); transition: transform 0.15s; }
    .backup-run-toggle.is-collapsed svg { transform: rotate(-90deg); }
    .backup-run-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .backup-run-meta {
      display: flex;
      align-items: center;
      gap: 6px 12px;
      flex-wrap: wrap;
      min-width: 0;
      font-size: 10.5px;
      color: var(--text-tertiary);
      font-variant-numeric: tabular-nums;
    }
    .backup-run-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-left: auto; }
    .backup-snapshots { border-top: 1px solid var(--border); padding: 4px 12px 10px; }
    .backup-snapshot-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding: 8px 0;
      border-bottom: 1px solid color-mix(in srgb, var(--border) 65%, transparent);
    }
    .backup-snapshot-row:last-of-type { border-bottom: 0; }
    .backup-check-wrap { display: flex; align-items: center; flex: none; }
    .backup-check-wrap input { width: 15px; height: 15px; accent-color: var(--accent); }
    .backup-snapshot-main { display: flex; flex-direction: column; gap: 2px; flex: 1 1 180px; min-width: 0; }
    .backup-snapshot-name { font-family: var(--mono); font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .backup-snapshot-meta { font-size: 10.5px; color: var(--text-tertiary); font-variant-numeric: tabular-nums; }
    .backup-badge {
      flex: none;
      padding: 2px 7px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      font-size: 9.5px;
      font-weight: 600;
      color: var(--text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .backup-badge.is-current { border-color: color-mix(in srgb, var(--accent) 45%, var(--border)); color: var(--accent); }
    .backup-snapshot-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .backup-run-foot { display: flex; justify-content: flex-end; padding-top: 8px; }
    .backup-confirm {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin-top: 14px;
      font-size: 12px;
      color: var(--text-secondary);
    }
    .backup-confirm input { margin-top: 2px; accent-color: var(--accent); }
    .backup-restore-note { margin-top: 14px; }
    .empty { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 18px; text-align: center; color: var(--text-secondary); }
    .empty.compact { padding: 10px; font-size: 12px; }
    .empty-icon { display: grid; place-items: center; color: var(--text-tertiary); }
    .empty-icon svg { width: 22px; height: 22px; }
    .empty h3 { font-size: 13px; }
    .empty p { font-size: 11.5px; color: var(--text-tertiary); }

    .perf-track-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 22px; }
    .system-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-bottom: 14px; }
    .system-row { min-width: 0; padding: 10px 12px; border-radius: 11px; background: var(--surface-2); border: 1px solid var(--border); }
    .system-row span { display: block; font-size: 9.5px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-tertiary); }
    .system-row strong { display: block; margin-top: 2px; font-size: 11.5px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .diag-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin: 12px 0; }
    .diag-block { border: 1px solid var(--border); border-radius: 10px; padding: 12px; background: var(--surface); display: grid; gap: 8px; }
    .diag-block h3 { margin: 0; font-size: 12.5px; font-weight: 650; }
    .diag-block h3 em { font-style: normal; font-weight: 450; color: var(--text-tertiary); font-size: 11px; }
    .diag-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11.5px; }
    .diag-row span { color: var(--text-tertiary); }
    .diag-row strong { font-weight: 600; }
    .diag-statuses { display: flex; flex-wrap: wrap; gap: 6px; }
    .diag-status { padding: 3px 7px; border-radius: 6px; background: var(--surface-2); border: 1px solid var(--border); font-size: 11px; font-family: var(--mono); }
    .diag-status.is-bad { color: var(--red); border-color: var(--red-soft); background: var(--red-soft); }
    .diag-list { display: grid; gap: 5px; max-height: 210px; overflow: auto; }
    .diag-item { display: grid; gap: 2px; padding: 6px 8px; border-radius: 7px; background: var(--surface-2); font-size: 11px; overflow-wrap: anywhere; }
    .diag-item strong { font-size: 11px; }
    .diag-item span { color: var(--text-tertiary); }
    .diag-note { font-size: 11.5px; color: var(--text-secondary); line-height: 1.5; padding: 10px 12px; border-radius: 9px; background: var(--surface-2); border: 1px solid var(--border); }
    .path-field { display: flex; align-items: center; gap: 6px; }
    .path-field input { font-family: var(--mono); font-size: 11.5px; }
    .path-field .icon-btn { flex: none; }

    .plugins-card { margin-bottom: 16px; padding: 18px 20px; }
    .plugins-card .card-head { margin-bottom: 12px; }
    .plugins-card .card-head h2 { font-size: 16px; }
    .plugin-list { display: flex; flex-direction: column; gap: 7px; }
    .plugin-row { padding: 11px 12px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); }
    .plugin-row.is-disabled { opacity: 0.78; }
    .plugin-row.is-error { border-color: var(--red-soft); background: var(--red-soft); }
    .plugin-head { display: flex; align-items: center; gap: 12px; }
    .plugin-icon {
      display: grid;
      place-items: center;
      flex: none;
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: var(--surface-2);
      color: var(--text-secondary);
    }
    .plugin-icon svg { width: 17px; height: 17px; }
    .plugin-main { min-width: 0; flex: 1; }
    .plugin-name-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; min-width: 0; }
    .plugin-name-row strong { font-size: 13px; font-weight: 650; letter-spacing: -0.01em; }
    .plugin-main p { margin-top: 2px; font-size: 11px; color: var(--text-tertiary); overflow-wrap: anywhere; }
    .plugin-main .link-btn { margin-top: 4px; }
    .plugin-error { display: flex; align-items: flex-start; gap: 5px; color: var(--red); font-weight: 600; }
    .plugin-error svg { flex: none; width: 12px; height: 12px; margin-top: 1px; }
    .plugin-badge {
      display: inline-flex;
      align-items: center;
      height: 18px;
      padding: 0 6px;
      border-radius: 999px;
      background: var(--surface-2);
      color: var(--text-tertiary);
      font-size: 9px;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.03em;
    }
    .plugin-badge.is-muted { opacity: 0.7; }
    .plugin-badge.is-error { color: var(--red); background: var(--red-soft); }
    .plugin-actions { display: flex; align-items: center; gap: 7px; flex: none; }
    .plugins-hint { margin-top: 4px; }
    .plugin-config {
      margin-top: 10px;
      padding: 12px;
      border-top: 1px solid var(--border);
      background: var(--surface-2);
      border-radius: 0 0 8px 8px;
    }
    .plugin-config-form { display: flex; flex-direction: column; gap: 13px; }
    .plugin-config .inline-actions { margin-top: 12px; }
    .plugin-config .spacer { flex: 1; }
    .plugin-probe.is-error { color: var(--red); }
    .app-error {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 20px 0 0;
      padding: 12px 14px;
      border: 1px solid var(--red-soft);
      background: var(--red-soft);
      color: var(--red);
      border-radius: 13px;
      font-size: 12.5px;
      font-weight: 550;
    }
    .app-error svg { width: 17px; height: 17px; flex: none; }
    .app-error .btn { margin-left: auto; flex: none; }

    .info-dot {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: none;
      width: 18px;
      height: 18px;
      margin-left: 6px;
      padding: 0;
      border: 1px solid var(--border-strong);
      border-radius: 50%;
      background: transparent;
      color: var(--text-secondary);
      font-size: 11px;
      font-style: italic;
      font-weight: 700;
      line-height: 1;
      cursor: help;
      vertical-align: middle;
      position: relative;
    }
    .info-dot:hover, .info-dot:focus-visible { border-color: var(--accent); color: var(--accent); outline: none; }
    .info-dot:focus-visible { box-shadow: 0 0 0 2px var(--accent-soft); }
    .info-dot::after {
      content: attr(data-hint);
      position: absolute;
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%);
      width: max-content;
      max-width: 240px;
      padding: 6px 10px;
      border-radius: 8px;
      background: var(--text);
      color: var(--surface);
      font-size: 12px;
      font-style: normal;
      font-weight: 400;
      line-height: 1.4;
      text-align: left;
      white-space: normal;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.15s ease;
      z-index: 60;
    }
    .info-dot:hover::after, .info-dot:focus-visible::after { opacity: 1; }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 100;
      display: grid;
      place-items: center;
      padding: 24px;
      background: rgba(0, 0, 0, 0.28);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    .modal {
      width: min(620px, 100%);
      max-height: min(86vh, 860px);
      display: flex;
      flex-direction: column;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 24px;
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      outline: none;
    }
    .modal-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 20px;
      padding: 22px 24px 0;
      flex: none;
    }
    .modal-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.03em; line-height: 1.25; }
    .modal-sub { margin-top: 4px; font-size: 12px; color: var(--text-secondary); }
    .modal-close {
      width: 30px;
      height: 30px;
      display: grid;
      place-items: center;
      border: 0;
      border-radius: 50%;
      background: rgba(120, 120, 128, 0.13);
      color: var(--text-secondary);
      flex: none;
    }
    .modal-close:hover { background: rgba(120, 120, 128, 0.22); color: var(--text); }
    .modal-close svg { width: 14px; height: 14px; }
    .modal-body { padding: 20px 24px 6px; overflow-y: auto; flex: 1; min-height: 0; }
    .modal-body .field { margin-bottom: 14px; }
    .modal-foot { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 9px; padding: 16px 24px 20px; flex: none; }
    .modal p.modal-text { font-size: 13.5px; line-height: 1.6; color: var(--text-secondary); margin-bottom: 12px; }
    .code-block {
      margin: 0 0 10px;
      max-height: 52vh;
      overflow: auto;
      padding: 16px;
      border-radius: 13px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
      color: var(--text);
    }

    @media (max-width: 760px) {
      :host { padding: 0 14px 64px; }
      .page-head { align-items: flex-start; flex-direction: column; gap: 14px; padding: 22px 0 18px; }
      .page-head h1 { font-size: 24px; }
      .field-grid.two, .field-grid.three, .perf-track-grid, .system-grid, .diag-grid { grid-template-columns: minmax(0, 1fr); }
      .card-head { flex-wrap: wrap; gap: 10px; }
      .card-head > * { min-width: 0; }
      .card-foot { flex-wrap: wrap; }
      .field-row { flex-wrap: wrap; }
      .field-row .field { min-width: 0; }
      .model-profile-row .field { flex: 1 1 100%; }
      .model-profile-row .field-button { flex: 1 1 auto; }
      .plugin-head { align-items: flex-start; flex-wrap: wrap; }
      .plugin-main { flex: 1 1 calc(100% - 50px); }
      .plugin-actions { width: 100%; justify-content: flex-end; padding-top: 6px; border-top: 1px solid var(--border); }
      .backup-run-actions { margin-left: 0; }
      .backup-snapshot-main { flex-basis: 100%; order: 3; }
      .backup-snapshot-actions { width: 100%; order: 4; }
      .info-dot::after {
        position: fixed;
        bottom: auto;
        top: 12px;
        left: 12px;
        right: 12px;
        width: auto;
        transform: none;
        max-width: none;
      }
    }
  `;

  @state() schema: SettingsField[] = [];
  @state() loaded = false;
  @state() loadError = '';
  @state() values: Record<string, string> = {};
  @state() meta: Record<string, any> = {};
  @state() savedValues: Record<string, string> = {};
  @state() detected: any[] = [];
  @state() llama: any = {};
  @state() sandbox: { available?: boolean; prlimit?: boolean; container?: boolean } | null = null;
  @state() gpu: any = null;
  @state() pluginList: PluginDescriptor[] = [];
  @state() pluginErrors: any[] = [];
  @state() system: any = null;
  @state() modelProfiles: ModelProfilesData | null = null;
  @state() selectedProfile = '';
  @state() opencodeModels: any[] = [];
  @state() opencodeAuth: string[] = [];
  @state() opencodeTotal = 0;
  @state() opencodeError = '';
  @state() opencodeLoading = true;
  @state() apiModels: any[] = [];
  @state() ggufModels: any[] = [];
  @state() installOptions: any = null;
  @state() installer: any = {};
  @state() llamaVariant = '';
  @state() llamaInstallOptionsError = '';
  @state() workspaceImport: any = {};
  @state() workspaceRepoUrl = '';
  @state() workspaceRepoBranch = '';
  @state() backups: any = null;
  @state() backupsError = '';
  @state() backupsOpen = prefGet('hr-backups-open', '0') === '1';
  @state() collapsedBackupRuns: Record<string, boolean> = {};
  @state() backupChecks: Record<string, boolean> = {};
  @state() engineCollapsed = prefGet('hr-engine-open', '1') !== '1';
  @state() pluginsCollapsed = prefGet('hr-plugins-open', '1') !== '1';
  @state() openPluginPanels: Record<string, boolean> = {};
  @state() pluginDrafts: Record<string, Record<string, string | boolean>> = {};
  @state() pluginProbeLines: Record<string, { ok: boolean; text: string }> = {};
  @state() pending: Record<string, boolean> = {};
  @state() modal: ModalState | null = null;
  @state() activeSection = 'settings-engine';
  @property({ type: String }) initialSection = 'settings-engine';
  @state() runnerId = 'default';
  @state() runnerOptions: RunnerSummary[] = [];
  @state() runnerIsDefault = true;
  @state() diagnostics: any = null;
  @state() diagnosticsLoading = false;
  @state() diagnosticsError = '';

  private pollTimer?: number;
  private pollInFlight = false;
  private dirtyLeaveResolver?: (value: boolean) => void;
  private seenInstallBinary = '';
  private seenInstallError = '';
  private installerInitialized = false;
  private prevWorkspaceState = '';

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this._onWindowKey);
    window.addEventListener('beforeunload', this._onBeforeUnload);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this._onWindowKey);
    window.removeEventListener('beforeunload', this._onBeforeUnload);
    if (this.pollTimer) {
      window.clearInterval(this.pollTimer);
      this.pollTimer = undefined;
    }
    if (this.dirtyLeaveResolver) {
      const resolve = this.dirtyLeaveResolver;
      this.dirtyLeaveResolver = undefined;
      resolve(false);
    }
  }

  protected updated(changed: Map<string, unknown>) {
    if (
      changed.has('initialSection') &&
      this.initialSection &&
      this.activeSection !== this.initialSection
    ) {
      this.activeSection = this.initialSection;
      if (this.activeSection === 'settings-diagnostics') void this._loadDiagnostics();
    }
  }

  async firstUpdated() {
    if (this.initialSection) this.activeSection = this.initialSection;
    await loadRunners();
    this.runnerOptions = runnersStore.get().runners;
    this.runnerId = runnersStore.get().activeRunnerId || 'default';
    const active = this.runnerOptions.find((runner) => runner.id === this.runnerId);
    this.runnerIsDefault = !active || active.is_default;
    await this._loadAll();
    if (this.activeSection === 'settings-diagnostics') void this._loadDiagnostics();
  }

  private async _onRunnerChange(e: Event) {
    const select = e.target as HTMLSelectElement;
    const next = select.value || 'default';
    if (next === this.runnerId) return;
    if (this._isDirty()) {
      if (!window.confirm('Discard unsaved settings changes and switch runner configuration?')) {
        select.value = this.runnerId;
        return;
      }
    }
    selectRunner(next);
    this.runnerId = next;
    const active = this.runnerOptions.find((runner) => runner.id === next);
    this.runnerIsDefault = !active || active.is_default;
    await this._loadAll();
  }

  // -- helpers -------------------------------------------------------------

  private _busy(key: string): boolean {
    return Boolean(this.pending[key]);
  }

  private _setBusy(key: string, value: boolean) {
    if (Boolean(this.pending[key]) === value) return;
    this.pending = { ...this.pending, [key]: value };
  }

  private _val(key: string): string {
    return this.values[key] ?? '';
  }

  private _checked(key: string): boolean {
    return this._val(key) === '1';
  }

  private _formSchema(): SettingsField[] {
    return this.schema.filter((field) => field.key !== 'llama_variant' && field.key !== 'llama_tag');
  }

  private _booleanKeys(): Set<string> {
    return new Set(this.schema.filter((field) => field.type === 'boolean').map((field) => field.key));
  }

  private _buildValues(settings: Record<string, any> | null | undefined): Record<string, string> {
    const values: Record<string, string> = {};
    const booleanKeys = this._booleanKeys();
    const source = settings || {};
    for (const field of this._formSchema()) {
      const raw = source[field.key];
      if (booleanKeys.has(field.key)) values[field.key] = raw ? '1' : '0';
      else values[field.key] = raw == null ? '' : String(raw);
    }
    values.engine = String(source.engine || values.engine || 'opencode');
    values.api_key = '';
    return values;
  }

  private _buildPayload(): Record<string, unknown> {
    const payload: Record<string, unknown> = {};
    const booleanKeys = this._booleanKeys();
    for (const field of this._formSchema()) {
      const key = field.key;
      const raw = this._val(key);
      if (booleanKeys.has(key)) payload[key] = raw === '1';
      else if (field.type === 'integer' || field.type === 'float' || field.type === 'number') {
        payload[key] = raw === '' ? 0 : Number(raw);
      } else payload[key] = raw;
    }
    payload.engine = this._val('engine') || 'opencode';
    return payload;
  }

  private _isDirty(): boolean {
    const saved = this.savedValues || {};
    const current = this.values || {};
    const keys = new Set([...Object.keys(saved), ...Object.keys(current)]);
    for (const key of keys) {
      if ((saved[key] ?? '') !== (current[key] ?? '')) return true;
    }
    return false;
  }

  private _notifyPerfEnabled() {
    this.dispatchEvent(
      new CustomEvent('perf-enabled-changed', {
        detail: Boolean(this.meta?.perf_enabled),
        bubbles: true,
        composed: true,
      })
    );
  }

  private _setValue(name: string, value: string) {
    if (this.values[name] === value) return;
    this.values = { ...this.values, [name]: value };
  }

  private _pluginById(id: string): PluginDescriptor | undefined {
    return (this.pluginList || []).find((plugin) => plugin.id === id);
  }

  private _hintDot(key: string) {
    const field = this.schema.find((entry) => entry.key === key);
    const hint = field?.hint;
    if (!hint) return nothing;
    return html`<button
      type="button"
      class="info-dot"
      data-hint=${hint}
      aria-label=${'About ' + (field?.label || key)}
      title=${hint}
    >i</button>`;
  }

  private _renderField(key: string, label: unknown, opts: FieldOpts = {}) {
    const hidden = Boolean(opts.hidden) || (Boolean(opts.planOnly) && !this._checked('plan_then_code'));
    const header = html`<span>${label}${opts.optional ? html` <em>${opts.optional}</em>` : nothing}${this._hintDot(key)}</span>`;
    let control: TemplateResult;
    if (opts.textarea) {
      control = html`<textarea
        name=${key}
        rows=${opts.rows ?? 3}
        .value=${opts.valueOverride ?? this._val(key)}
        spellcheck=${ifDefined(opts.spellcheck === undefined ? undefined : opts.spellcheck ? 'true' : 'false')}
        ?disabled=${Boolean(opts.disabled)}
      ></textarea>`;
    } else {
      control = html`<input
        name=${key}
        type=${opts.type ?? 'text'}
        .value=${opts.valueOverride ?? this._val(key)}
        placeholder=${ifDefined(opts.placeholder)}
        list=${ifDefined(opts.list)}
        min=${ifDefined(opts.min)}
        max=${ifDefined(opts.max)}
        step=${ifDefined(opts.step)}
        autocomplete=${ifDefined(opts.autocomplete)}
        spellcheck=${ifDefined(opts.spellcheck === undefined ? undefined : opts.spellcheck ? 'true' : 'false')}
        ?disabled=${Boolean(opts.disabled)}
      >`;
    }
    return html`
      <label class="field" ?hidden=${hidden}>
        ${header}
        ${control}
        ${opts.fieldHint ? html`<small class="field-hint">${opts.fieldHint}</small>` : nothing}
      </label>
    `;
  }

  private _renderSelect(
    key: string,
    label: unknown,
    options: SelectOption[],
    opts: SelectOpts = {}
  ) {
    const hidden = Boolean(opts.hidden) || (Boolean(opts.planOnly) && !this._checked('plan_then_code'));
    return html`
      <label class="field" ?hidden=${hidden}>
        <span>${label}${opts.optional ? html` <em>${opts.optional}</em>` : nothing}${this._hintDot(key)}</span>
        <select name=${key} ?disabled=${Boolean(opts.disabled)}>
          ${options.map(
            (option) =>
              html`<option value=${option.value} .selected=${this._val(key) === option.value}>${option.label}</option>`
          )}
        </select>
        ${opts.fieldHint ? html`<small class="field-hint">${opts.fieldHint}</small>` : nothing}
      </label>
    `;
  }

  private _renderSwitch(key: string, strong: unknown, description: unknown, opts: SwitchOpts = {}) {
    const hidden = Boolean(opts.hidden) || (Boolean(opts.planOnly) && !this._checked('plan_then_code'));
    const cls =
      'switch-row' + (opts.compact ? ' compact' : '') + (opts.track ? ' switch-row-compact' : '');
    const ariaLabel = typeof strong === 'string' ? strong : key;
    return html`
      <div class=${cls} ?hidden=${hidden}>
        <div>
          <strong>${strong}${this._hintDot(key)}</strong>
          <p class="muted">${description}</p>
        </div>
        <label class="switch">
          <input
            type="checkbox"
            name=${key}
            .checked=${this._checked(key)}
            aria-label=${ariaLabel}
            @change=${opts.autoConfirm ? this._onAutoApproveChange : undefined}
          >
          <span></span>
        </label>
      </div>
    `;
  }

  // -- loading -------------------------------------------------------------

  private async _loadAll() {
    this.loadError = '';
    const results = await Promise.allSettled([
      api.getSettings(this.runnerId),
      api.getPlugins(),
      api.getSystem(),
      api.getModelProfiles(),
    ]);
    const [settingsRes, pluginsRes, systemRes, profilesRes] = results;
    if (settingsRes.status === 'fulfilled') {
      const data = settingsRes.value;
      this.schema = data.schema || [];
      this.meta = data.settings || {};
      if (data.runner) {
        this.runnerIsDefault = Boolean(data.runner.is_default);
      }
      this.detected = data.detected || [];
      this.llama = data.llama || {};
      this.sandbox = data.sandbox || this.sandbox;
      const values = this._buildValues(this.meta);
      this.values = values;
      this.savedValues = { ...values };
      this._notifyPerfEnabled();
    } else {
      this.loadError = settingsRes.reason?.message || 'Could not load settings.';
    }
    if (pluginsRes.status === 'fulfilled') {
      this.pluginList = pluginsRes.value.plugins || [];
      this.pluginErrors = pluginsRes.value.errors || [];
    }
    if (systemRes.status === 'fulfilled') this._applySystem(systemRes.value);
    if (profilesRes.status === 'fulfilled') this._applyModelProfiles(profilesRes.value);
    this.loaded = true;
    if (this.loadError) {
      toast(this.loadError, 'error');
      return;
    }

    await Promise.allSettled([
      this._loadInstallerStatus(true),
      this._loadWorkspaceImport(),
      this._loadBackups(),
    ]);
    this._startPolling();
    await this.updateComplete;
    if (this._val('engine') === 'opencode') this._loadOpenCodeModels(false);
    this._loadGgufModels(false);
    this._loadLlamaInstallOptions(false);
  }

  private _applySystem(data: any) {
    this.system = data;
    if (data?.sandbox) this.sandbox = data.sandbox;
    if (data?.gpu) this.gpu = data.gpu;
  }

  private async _loadSystem(): Promise<boolean> {
    try {
      const data = await api.getSystem();
      this._applySystem(data);
      this._loadBackups();
      return true;
    } catch {
      return false;
    }
  }

  private _applyModelProfiles(data: ModelProfilesData) {
    this.modelProfiles = data;
    const profiles = data.profiles || {};
    const chosen = this.selectedProfile;
    if (chosen && profiles[chosen]) return;
    if (data.active && profiles[data.active]) this.selectedProfile = data.active;
    else this.selectedProfile = '';
  }

  private async _loadModelProfiles() {
    try {
      const data = await api.getModelProfiles();
      this._applyModelProfiles(data);
    } catch {
      /* Profiles are optional. */
    }
  }

  private _startPolling() {
    if (this.pollTimer) return;
    this.pollTimer = window.setInterval(() => this._poll(), 1500);
  }

  private async _poll() {
    if (this.pollInFlight) return;
    this.pollInFlight = true;
    try {
      const results = await Promise.allSettled([
        api.getLlamaStatus(),
        api.getLlamaInstallStatus(),
        api.getWorkspaceImport(),
      ]);
      const [llamaRes, installRes, wsRes] = results;
      if (llamaRes.status === 'fulfilled') {
        const next = llamaRes.value || {};
        if (JSON.stringify(next) !== JSON.stringify(this.llama)) this.llama = next;
      }
      if (installRes.status === 'fulfilled') this._handleInstallerPoll(installRes.value);
      if (wsRes.status === 'fulfilled') this._handleWorkspaceStatus(wsRes.value);
    } finally {
      this.pollInFlight = false;
    }
  }

  // -- OpenCode models -----------------------------------------------------

  private async _loadOpenCodeModels(force = false): Promise<boolean> {
    if (!this.opencodeModels.length) this.opencodeLoading = true;
    try {
      const data = await api.getOpenCodeModels(force);
      if (data?.error) throw new Error(data.error);
      this.opencodeModels = data.models || [];
      this.opencodeAuth = data.auth || [];
      this.opencodeTotal = Number(data.total) || 0;
      this.opencodeError = '';
      this.opencodeLoading = false;
      return true;
    } catch (error: any) {
      this.opencodeModels = [];
      this.opencodeAuth = [];
      this.opencodeTotal = 0;
      this.opencodeError = error?.message || 'Could not load OpenCode models.';
      this.opencodeLoading = false;
      return false;
    }
  }

  private async _refreshOpenCode() {
    this._setBusy('opencodeRefresh', true);
    const ok = await this._loadOpenCodeModels(true);
    this._setBusy('opencodeRefresh', false);
    if (ok) toast('Models refreshed.', 'success');
    else toast('Could not refresh OpenCode models.', 'error');
  }

  // -- GGUF model list -----------------------------------------------------

  private async _loadGgufModels(force = false): Promise<boolean> {
    try {
      const data = await api.getGgufModels();
      this.ggufModels = data.models || [];
      return true;
    } catch (error: any) {
      if (force) toast(error?.message || 'Could not scan for models.', 'error');
      return false;
    }
  }

  private async _refreshGguf() {
    this._setBusy('ggufRefresh', true);
    const ok = await this._loadGgufModels(true);
    this._setBusy('ggufRefresh', false);
    if (ok) {
      const count = this.ggufModels.length;
      toast(`${count} model file${count === 1 ? '' : 's'} found.`, 'success');
    } else {
      toast('Could not scan for models.', 'error');
    }
  }

  // -- local API models ----------------------------------------------------

  private async _loadApiModels() {
    const base = this._val('api_base_url').trim();
    const key = this._val('api_key');
    if (!base) {
      toast('Set the Local API base URL first.', 'info');
      return;
    }
    this._setBusy('apiRefresh', true);
    try {
      const data = await api.getLocalApiModels(base, key);
      this.apiModels = data.models || [];
      if (this.apiModels.length && !this._val('api_model').trim()) {
        this._setValue('api_model', this.apiModels[0].id);
      }
      const count = this.apiModels.length;
      toast(`${count} model${count === 1 ? '' : 's'} loaded.`, 'success');
    } catch (error: any) {
      this.apiModels = [];
      toast(error?.message || 'Could not load Local API models.', 'error');
    } finally {
      this._setBusy('apiRefresh', false);
    }
  }

  // -- llama.cpp installer -------------------------------------------------

  private _variantLabel(value: string): string {
    const variants: any[] = this.installOptions?.variants || [];
    const found = variants.find((variant) => variant.id === value);
    if (found) return found.label;
    const fallback: Record<string, string> = {
      cpu: 'CPU',
      vulkan: 'Vulkan',
      rocm: 'ROCm',
      metal: 'Metal',
      cuda12: 'CUDA 12.x',
      cuda13: 'CUDA 13.x',
      'cuda12-bundled': 'CUDA 12.x + runtime',
      'cuda13-bundled': 'CUDA 13.x + runtime',
    };
    return fallback[value] || value || '';
  }

  private _platformText(): string {
    const gpu = this.installOptions?.gpu || this.gpu || this.system?.gpu || {};
    const bits: string[] = [];
    if (gpu.platform) bits.push(`${gpu.platform.os || ''} ${gpu.platform.arch || ''}`.trim());
    if (gpu.name) bits.push(String(gpu.name).split('\n')[0]);
    if (gpu.vram_mb) bits.push(`${Math.round(Number(gpu.vram_mb) / 1024)} GB VRAM`);
    if (gpu.vulkan) bits.push('Vulkan');
    if (gpu.rocm) bits.push('ROCm');
    return bits.filter(Boolean).join(' · ');
  }

  private _formatSpeed(bytes: unknown): string {
    const value = Number(bytes) || 0;
    if (!value) return '';
    return ' · ' + formatBytes(value) + '/s';
  }

  private async _loadLlamaInstallOptions(force = false) {
    try {
      const data = await api.getLlamaInstallOptions(force);
      this.installOptions = data;
      this.llamaInstallOptionsError = '';
      if (data?.gpu) this.gpu = data.gpu;
    } catch (error: any) {
      this.llamaInstallOptionsError = error?.message || 'Could not load llama.cpp install options.';
    }
  }

  private async _loadInstallerStatus(initial = false) {
    try {
      const state = await api.getLlamaInstallStatus();
      const next = state || {};
      if (initial) {
        this.installer = next;
        this.installerInitialized = true;
        return;
      }
      this._handleInstallerPoll(next);
    } catch {
      if (initial) this.installerInitialized = true;
    }
  }

  private _handleInstallerPoll(state: any) {
    const next = state || {};
    const prevState = this.installer?.state || '';
    if (JSON.stringify(next) !== JSON.stringify(this.installer)) this.installer = next;
    if (!this.installerInitialized) {
      this.installerInitialized = true;
      return;
    }
    if (next.state === 'done' && prevState !== 'done') this._applyInstalledBinary(next);
    if (
      next.state === 'error' &&
      prevState !== 'error' &&
      next.message &&
      this.seenInstallError !== next.message
    ) {
      this.seenInstallError = next.message;
      toast(next.message, 'error');
    }
  }

  private _applyInstalledBinary(state: any) {
    if (!state || state.state !== 'done' || !state.binary || this.seenInstallBinary === state.binary) return;
    this.seenInstallBinary = state.binary;
    const gpuLayers = state.variant === 'cpu' ? '0' : '99';
    this.values = { ...this.values, llama_binary: state.binary, llama_gpu_layers: gpuLayers };
    this.savedValues = { ...this.savedValues, llama_binary: state.binary, llama_gpu_layers: gpuLayers };
    this.meta = {
      ...this.meta,
      llama_binary: state.binary,
      llama_gpu_layers: gpuLayers,
      llama_variant: state.variant || '',
      llama_tag: state.tag || '',
    };
    this._loadGgufModels(false);
    toast('llama.cpp installed and selected.', 'success');
  }

  private _effectiveVariant(): string {
    const variants: any[] = this.installOptions?.variants || [];
    if (this.llamaVariant && variants.some((variant) => variant.id === this.llamaVariant)) {
      return this.llamaVariant;
    }
    const recommended = variants.find((variant) => variant.recommended);
    return recommended?.id || variants[0]?.id || '';
  }

  private async _installLlama() {
    const variant = this._effectiveVariant();
    if (!variant) {
      toast('Choose a llama.cpp variant first.', 'info');
      return;
    }
    this._setBusy('llamaInstall', true);
    try {
      const data = await api.startLlamaInstall(variant);
      this.seenInstallBinary = '';
      this.seenInstallError = '';
      this.installer = data || {};
      toast('Downloading llama.cpp…', 'info');
    } catch (error: any) {
      toast(error?.message || 'Could not start the llama.cpp install.', 'error');
    } finally {
      this._setBusy('llamaInstall', false);
    }
  }

  private async _cancelLlamaInstall() {
    try {
      const data = await api.cancelLlamaInstall();
      this.installer = data || {};
      toast('Cancelling install…', 'info');
    } catch (error: any) {
      toast(error?.message || 'Could not cancel the install.', 'error');
    }
  }

  // -- llama.cpp server ----------------------------------------------------

  private async _startLlama() {
    this._setBusy('llamaStart', true);
    try {
      if (this._isDirty()) {
        const saved = await this._saveSettings({ silent: true });
        if (!saved) return;
      }
      const modelPath = this._val('model_path');
      await api.llamaStart(modelPath);
      toast('Loading the local model…', 'info');
    } catch (error: any) {
      toast(error?.message || 'Could not start the local model.', 'error');
    } finally {
      this._setBusy('llamaStart', false);
    }
  }

  private async _stopLlama() {
    this._setBusy('llamaStop', true);
    try {
      await api.llamaStop();
      toast('Stopping the local model…', 'info');
    } catch (error: any) {
      toast(error?.message || 'Could not stop the local model.', 'error');
    } finally {
      this._setBusy('llamaStop', false);
    }
  }

  private async _previewLlamaCommand() {
    this._setBusy('llamaPreview', true);
    try {
      const data = await api.previewLlamaCommand({
        llama_binary: this._val('llama_binary'),
        model_path: this._val('model_path'),
        llama_port: this._val('llama_port'),
        llama_ctx: this._val('llama_ctx'),
        llama_gpu_layers: this._val('llama_gpu_layers'),
        llama_threads: this._val('llama_threads'),
        llama_extra_args: this._val('llama_extra_args'),
        llama_flash_attn: this._val('llama_flash_attn'),
        llama_kv_type_k: this._val('llama_kv_type_k'),
        llama_kv_type_v: this._val('llama_kv_type_v'),
        llama_batch_size: this._val('llama_batch_size'),
        llama_ubatch_size: this._val('llama_ubatch_size'),
        llama_parallel: this._val('llama_parallel'),
        llama_jinja: this._val('llama_jinja'),
        llama_mmap: this._val('llama_mmap'),
        llama_mlock: this._val('llama_mlock'),
        llama_split_mode: this._val('llama_split_mode'),
        llama_tensor_split: this._val('llama_tensor_split'),
        llama_main_gpu: this._val('llama_main_gpu'),
        llama_cache_reuse: this._val('llama_cache_reuse'),
      });
      this._openModal({
        kind: 'llama-preview',
        command: String(data.command || ''),
        missingBinary: Boolean(data.missing?.binary),
        missingModel: Boolean(data.missing?.model),
        skipped: Array.isArray(data.skipped) ? data.skipped.map(String) : [],
      });
    } catch (error: any) {
      toast(error?.message || 'Could not build the command preview.', 'error');
    } finally {
      this._setBusy('llamaPreview', false);
    }
  }

  // -- workspace import ----------------------------------------------------

  private async _loadWorkspaceImport() {
    try {
      const data = await api.getWorkspaceImport();
      this._handleWorkspaceStatus(data);
    } catch {
      /* Leave the panel idle; the settings form still works. */
    }
  }

  private _handleWorkspaceStatus(data: any) {
    const next = data || {};
    const prevState = this.prevWorkspaceState;
    this.prevWorkspaceState = next.state || '';
    if (JSON.stringify(next) !== JSON.stringify(this.workspaceImport)) this.workspaceImport = next;
    if (next.state === 'done' && prevState !== 'done') this._mirrorWorkspaceDone(next);
  }

  private _mirrorWorkspaceDone(data: any) {
    if (data.state !== 'done' || !data.workdir) return;
    const nextValues = { ...this.values };
    let changed = false;
    if (nextValues.workdir !== data.workdir) {
      nextValues.workdir = data.workdir;
      changed = true;
    }
    if (data.workspace_root && nextValues.workspace_root !== data.workspace_root) {
      nextValues.workspace_root = data.workspace_root;
      changed = true;
    }
    if (changed) this.values = nextValues;
    const nextSaved: Record<string, string> = {
      ...this.savedValues,
      workdir: String(data.workdir),
    };
    if (data.workspace_root) nextSaved.workspace_root = String(data.workspace_root);
    this.savedValues = nextSaved;
    this.meta = {
      ...this.meta,
      workdir: data.workdir,
      ...(data.workspace_root ? { workspace_root: data.workspace_root } : {}),
    };
  }

  private async _startWorkspaceImport() {
    const url = this.workspaceRepoUrl.trim();
    if (!url) {
      toast('Enter a repository URL first.', 'info');
      return;
    }
    this._setBusy('workspaceImport', true);
    try {
      const data = await api.startWorkspaceImport(url, this.workspaceRepoBranch.trim());
      this.workspaceImport = data || {};
      this.prevWorkspaceState = data?.state || '';
    } catch (error: any) {
      toast(error?.message || 'Could not start the repository import.', 'error');
    } finally {
      this._setBusy('workspaceImport', false);
    }
  }

  private async _cancelWorkspaceImport() {
    try {
      const data = await api.cancelWorkspaceImport();
      this.workspaceImport = { ...this.workspaceImport, ...(data || {}) };
      this.prevWorkspaceState = data?.state || this.prevWorkspaceState;
    } catch (error: any) {
      toast(error?.message || 'Could not cancel the import.', 'error');
    }
  }

  private _restoreWorkspaceBackup(path: string) {
    this._openConfirm({
      title: 'Restore workspace backup?',
      text: 'Restore this backup over its workspace folder? The current contents are backed up first.',
      confirm: 'Restore',
      onConfirm: async () => {
        const data = await api.restoreWorkspaceImportBackup(path);
        this.workspaceImport = data || {};
        this.prevWorkspaceState = data?.state || '';
      },
    });
  }

  private async _deleteWorkspaceBackup(path: string) {
    try {
      const data = await api.deleteWorkspaceImportBackup(path);
      this.workspaceImport = { ...this.workspaceImport, backups: data.backups || [] };
    } catch (error: any) {
      toast(error?.message || 'Could not delete the backup.', 'error');
    }
  }

  // -- backups -------------------------------------------------------------

  private async _loadBackups(): Promise<boolean> {
    try {
      const data = await api.getBackups();
      this.backups = data;
      this.backupsError = '';
      this.backupChecks = {};
      this.collapsedBackupRuns = {};
      return true;
    } catch (error: any) {
      this.backupsError = error?.message || 'Unknown error';
      return false;
    }
  }

  private async _refreshBackupList() {
    this._setBusy('backupsRefresh', true);
    const ok = await this._loadBackups();
    this._setBusy('backupsRefresh', false);
    if (ok) toast('Backups refreshed.', 'success');
    else toast('Could not load backups.', 'error');
  }

  private async _pruneBackups() {
    this._setBusy('backupPrune', true);
    try {
      const data = await api.pruneBackups();
      this.backups = data.backups;
      this.backupChecks = {};
      this.collapsedBackupRuns = {};
      const count = (data.prune && data.prune.deleted && data.prune.deleted.length) || 0;
      toast(
        count
          ? `Deleted ${count} old snapshot${count === 1 ? '' : 's'}.`
          : 'No snapshots needed pruning.',
        'success'
      );
    } catch (error: any) {
      toast(error?.message || 'Could not prune backups.', 'error');
    } finally {
      this._setBusy('backupPrune', false);
    }
  }

  private _backupFormatLabel(snapshot: any): string {
    if (snapshot.format === 'zip') return '.zip';
    if (snapshot.format === 'tar.gz') return 'legacy .tar.gz';
    return 'folder';
  }

  private _setBackupCheck(key: string, checked: boolean) {
    this.backupChecks = { ...this.backupChecks, [key]: checked };
  }

  private _toggleBackupRun(name: string) {
    this.collapsedBackupRuns = { ...this.collapsedBackupRuns, [name]: !this.collapsedBackupRuns[name] };
  }

  private async _deleteBackupSelection(run: string, snapshots: string[] | null) {
    const data = await api.deleteBackups(run, snapshots ?? undefined);
    this.backups = data.backups;
    this.backupChecks = {};
    this.collapsedBackupRuns = {};
  }

  private _confirmDeleteBackupRun(runName: string) {
    this._openConfirm({
      title: 'Delete this backup run?',
      text: `This removes every snapshot in ${runName}. Handoff files and the working directory are untouched.`,
      confirm: 'Delete run',
      danger: true,
      onConfirm: async () => {
        await this._deleteBackupSelection(runName, null);
        toast('Backup run deleted.', 'success');
      },
    });
  }

  private _confirmDeleteBackupSnapshots(runName: string, names: string[]) {
    if (!names.length) return;
    this._openConfirm({
      title: 'Delete selected snapshots?',
      text: `This removes ${names.length} snapshot${names.length === 1 ? '' : 's'} from ${runName}.`,
      confirm: 'Delete snapshots',
      danger: true,
      onConfirm: async () => {
        await this._deleteBackupSelection(runName, names);
        toast('Selected snapshots deleted.', 'success');
      },
    });
  }

  private _findBackupSnapshot(runName: string, snapshotName: string): any | null {
    const runs = (this.backups && this.backups.runs) || [];
    const run = runs.find((entry: any) => entry.name === runName);
    if (!run) return null;
    const snapshot = (run.snapshots || []).find((entry: any) => entry.name === snapshotName);
    return snapshot || null;
  }

  private _openBackupRestoreModal(runName: string, snapshotName: string) {
    const snapshot = this._findBackupSnapshot(runName, snapshotName);
    if (!snapshot) return;
    this._openModal({
      kind: 'backup-restore',
      run: runName,
      snapshotName: snapshot.name,
      workdir: String(this.meta?.workdir || ''),
      confirmChecked: false,
      pending: false,
    });
  }

  private _confirmRestoreBackup = async () => {
    const modal = this.modal;
    if (!modal || modal.kind !== 'backup-restore' || modal.pending || !modal.confirmChecked) return;
    this.modal = { ...modal, pending: true };
    try {
      const data = await api.restoreBackup(modal.run, modal.snapshotName);
      this.backups = data.backups;
      this.backupChecks = {};
      this.collapsedBackupRuns = {};
      if (this.modal && this.modal.kind === 'backup-restore') this.modal = null;
      toast(`Restored ${modal.snapshotName}.`, 'success');
    } catch (error: any) {
      if (this.modal && this.modal.kind === 'backup-restore') {
        this.modal = { ...modal, pending: false };
      }
      toast(error?.message || 'Could not restore backup.', 'error');
    }
  };

  // -- plugins -------------------------------------------------------------

  private _renderStatusLine(text: string) {
    return html`<p class="hint plugin-status">${text}</p>`;
  }

  private _serviceStatusLine(status: any) {
    if (!status) return nothing;
    const bits = [status.running ? 'Running' : 'Stopped'];
    if (status.sent) bits.push(status.sent + ' sent');
    if (status.failed) bits.push(status.failed + ' failed');
    if (status.dropped) bits.push(status.dropped + ' dropped');
    if (status.last_alert) {
      const alert = status.last_alert;
      bits.push(
        'last: ' +
          alert.rule +
          ' → ' +
          alert.provider +
          (alert.ok ? '' : ' (failed)') +
          ' · ' +
          relativeTime(alert.at)
      );
    }
    if (status.stopped_runs) {
      bits.push(status.stopped_runs + ' run' + (status.stopped_runs === 1 ? '' : 's') + ' stopped');
    }
    if (status.retries) bits.push(status.retries + ' retr' + (status.retries === 1 ? 'y' : 'ies'));
    if (status.last_error) bits.push('error: ' + status.last_error);
    return this._renderStatusLine(bits.join(' · '));
  }

  private _commandReviewStatusLine(status: any) {
    if (!status) return nothing;
    const bits = [status.running ? 'Running' : 'Stopped'];
    if (status.reviewed) bits.push(status.reviewed + ' reviewed');
    if (status.auto_allowed) bits.push(status.auto_allowed + ' auto-allowed');
    if (status.auto_denied) bits.push(status.auto_denied + ' auto-denied');
    if (status.escalated) bits.push(status.escalated + ' escalated');
    bits.push(
      'model: ' + (status.model || 'unknown') + (status.model_name ? ' · ' + status.model_name : '')
    );
    if (status.last_verdict) {
      const verdict = status.last_verdict;
      bits.push(
        'last: ' +
          verdict.decision +
          ' (' +
          verdict.risk +
          ' risk, ' +
          (verdict.source === 'model' ? 'local model' : 'judge') +
          ') · ' +
          relativeTime(verdict.at)
      );
    }
    if (status.last_triage) {
      const triage = status.last_triage;
      bits.push(
        'triage: ' +
          triage.severity +
          ' ' +
          triage.category +
          (triage.real ? '' : ' (expected)')
      );
    }
    if (status.last_error) bits.push('error: ' + status.last_error);
    return this._renderStatusLine(bits.join(' · '));
  }

  private _toolSourceStatusLine(status: any) {
    if (!status) return nothing;
    const bits = [status.configured ? 'Configured' : 'Not configured'];
    if (status.transport) bits.push(status.transport);
    return this._renderStatusLine(bits.join(' · '));
  }

  private _probeStatusLine(probe: any) {
    if (!probe) return nothing;
    if (probe.ok) {
      const names = (probe.tools || []).slice(0, 5).join(', ');
      const count = Number(probe.tool_count) || 0;
      return this._renderStatusLine(
        'Last test: reachable · ' +
          count +
          ' tool' +
          (count === 1 ? '' : 's') +
          (names ? ' (' + names + (count > 5 ? ', …' : '') + ')' : '')
      );
    }
    return html`<p class="plugin-error">${icon('alert')}<span>${'Last test failed: ' + (probe.error || 'unreachable')}</span></p>`;
  }

  private _initPluginDraft(descriptor: PluginDescriptor) {
    const config = descriptor.config || {};
    const draft: Record<string, string | boolean> = {};
    for (const field of descriptor.config_schema || []) {
      const key = field.key;
      const raw = config[key];
      if (field.type === 'switch') {
        draft[key] = ['1', 'true', 'on', 'yes'].includes(String(raw ?? '').toLowerCase());
      } else if (field.type === 'secret' || field.type === 'secret_textarea') {
        draft[key] = '';
      } else {
        draft[key] = raw == null ? '' : String(raw);
      }
    }
    this.pluginDrafts = { ...this.pluginDrafts, [descriptor.id]: draft };
  }

  private _setPluginDraft(pluginId: string, key: string, value: string | boolean) {
    const draft = this.pluginDrafts[pluginId];
    if (!draft) return;
    this.pluginDrafts = { ...this.pluginDrafts, [pluginId]: { ...draft, [key]: value } };
  }

  private _collectPluginPayload(descriptor: PluginDescriptor): Record<string, unknown> {
    const draft = this.pluginDrafts[descriptor.id] || {};
    const payload: Record<string, unknown> = {};
    for (const field of descriptor.config_schema || []) {
      const key = field.key;
      const value = draft[key];
      payload[key] = field.type === 'switch' ? Boolean(value) : value == null ? '' : String(value);
    }
    return payload;
  }

  private _expandPluginConfig(pluginId: string, options: { focus?: boolean } = {}) {
    const descriptor = this._pluginById(pluginId);
    if (!descriptor) return;
    const configurable =
      !descriptor.builtin &&
      !!descriptor.config_schema &&
      descriptor.config_schema.length > 0 &&
      descriptor.id !== 'opencode';
    if (!configurable) return;
    this._initPluginDraft(descriptor);
    this.openPluginPanels = { ...this.openPluginPanels, [pluginId]: true };
    const probes = { ...this.pluginProbeLines };
    delete probes[pluginId];
    this.pluginProbeLines = probes;
    if (options.focus !== false) {
      this.updateComplete.then(() => {
        const root = this.renderRoot as ShadowRoot;
        const row = root.querySelector(`[data-plugin-row="${pluginId}"]`);
        if (!row) return;
        const first = row.querySelector('[data-plugin-field]') as HTMLElement | null;
        if (first) first.focus();
        row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  private _collapsePluginConfig(pluginId: string) {
    const open = { ...this.openPluginPanels };
    delete open[pluginId];
    this.openPluginPanels = open;
    const drafts = { ...this.pluginDrafts };
    delete drafts[pluginId];
    this.pluginDrafts = drafts;
    const probes = { ...this.pluginProbeLines };
    delete probes[pluginId];
    this.pluginProbeLines = probes;
  }

  private _togglePluginPanel(pluginId: string) {
    if (this.openPluginPanels[pluginId]) this._collapsePluginConfig(pluginId);
    else this._expandPluginConfig(pluginId);
  }

  private _resetPluginPanels(onlyId?: string) {
    this.pluginProbeLines = {};
    if (onlyId) {
      this.openPluginPanels = { [onlyId]: true };
      const drafts: Record<string, Record<string, string | boolean>> = {};
      const descriptor = this._pluginById(onlyId);
      if (descriptor) {
        const config = descriptor.config || {};
        const draft: Record<string, string | boolean> = {};
        for (const field of descriptor.config_schema || []) {
          const key = field.key;
          const raw = config[key];
          if (field.type === 'switch') {
            draft[key] = ['1', 'true', 'on', 'yes'].includes(String(raw ?? '').toLowerCase());
          } else if (field.type === 'secret' || field.type === 'secret_textarea') {
            draft[key] = '';
          } else {
            draft[key] = raw == null ? '' : String(raw);
          }
        }
        drafts[onlyId] = draft;
      }
      this.pluginDrafts = drafts;
    } else {
      this.openPluginPanels = {};
      this.pluginDrafts = {};
    }
  }

  private async _reloadPlugins() {
    this._setBusy('pluginsReload', true);
    try {
      const data = await api.reloadPlugins();
      this.pluginList = data.plugins || [];
      this.pluginErrors = data.errors || [];
      this._resetPluginPanels();
      toast('Plugins reloaded.', 'success');
    } catch (error: any) {
      toast(error?.message || 'Could not reload plugins.', 'error');
    } finally {
      this._setBusy('pluginsReload', false);
    }
  }

  private async _togglePlugin(pluginId: string, enabled: boolean, input?: HTMLInputElement) {
    try {
      const data = await api.enablePlugin(pluginId, enabled);
      this.pluginList = data.plugins || this.pluginList;
      this.pluginErrors = data.errors || this.pluginErrors;
      if (data.settings) {
        this.meta = data.settings;
        const next = this.meta.plan_then_code ? '1' : '0';
        if (this.values.plan_then_code !== next || this.savedValues.plan_then_code !== next) {
          this.values = { ...this.values, plan_then_code: next };
          this.savedValues = { ...this.savedValues, plan_then_code: next };
        }
      }
      this._resetPluginPanels();
      toast(`${enabled ? 'Enabled ' : 'Disabled '}${pluginId}.`, 'success');
    } catch (error: any) {
      if (input) input.checked = !enabled;
      toast(error?.message || 'Could not update the plugin.', 'error');
      this.requestUpdate();
    }
  }

  private _copyPluginsFolder() {
    const path = (this.system?.paths?.base || '') + '/plugins';
    navigator.clipboard.writeText(path).then(
      () => toast('Plugins folder path copied.', 'success'),
      () => toast('Could not copy the plugins folder path.', 'error')
    );
  }

  private _gotoPlugin(pluginId: string) {
    const row = (this.renderRoot as ShadowRoot).querySelector(`[data-plugin-row="${pluginId}"]`);
    if (row) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  private _opencodePluginSettings() {
    this._jumpTo('settings-engine');
  }

  private _browseModels() {
    this.dispatchEvent(
      new CustomEvent('navigate-tab', { detail: 'models', bubbles: true, composed: true })
    );
  }

  private _configurePluginFromEngine(pluginId: string) {
    const openConfig = () => {
      this.activeSection = 'settings-plugins';
      this._expandPluginConfig(pluginId);
    };
    if (this._isDirty()) this._openDirtyActionDialog('settings', openConfig);
    else openConfig();
  }

  private async _runPluginAction(pluginId: string, actionId: string) {
    const key = `plugin:${pluginId}:action:${actionId}`;
    this._setBusy(key, true);
    try {
      const data = await api.runPluginAction(pluginId, actionId);
      const result = data.result || {};
      if (result.ok) {
        toast(
          result.message || (result.results ? 'Test notification sent.' : 'Action completed.'),
          'success'
        );
      } else {
        const failures = (result.results || [])
          .filter((entry: any) => !entry.ok)
          .map((entry: any) => `${entry.provider}: ${entry.error}`)
          .join(' · ');
        toast('Some notifications failed. ' + (failures || 'Unknown error'), 'error');
      }
    } catch (error: any) {
      toast(error?.message || 'Plugin action failed.', 'error');
    } finally {
      this._setBusy(key, false);
    }
  }

  private async _testPlugin(pluginId: string) {
    const descriptor = this._pluginById(pluginId);
    if (!descriptor) return;
    const payload = this._collectPluginPayload(descriptor);
    const key = `plugin:${pluginId}:test`;
    this._setBusy(key, true);
    try {
      const data = await api.testPlugin(pluginId, payload);
      this.pluginList = data.plugins || this.pluginList;
      this._resetPluginPanels(pluginId);
      const probe = data.probe;
      if (probe) {
        const count = Number(probe.tool_count) || 0;
        const tools = probe.tools || [];
        const text = probe.ok
          ? `Reachable · ${count} tool${count === 1 ? '' : 's'}${tools.length ? ': ' + tools.slice(0, 8).join(', ') : ''}.`
          : `${probe.error || 'Unreachable.'}${probe.hint ? ' ' + probe.hint : ''}`;
        this.pluginProbeLines = { [pluginId]: { ok: Boolean(probe.ok), text } };
      }
      toast(
        probe && probe.ok ? 'Server reachable.' : 'Server unreachable.',
        probe && probe.ok ? 'success' : 'error'
      );
    } catch (error: any) {
      toast(error?.message || 'Could not test the plugin.', 'error');
    } finally {
      this._setBusy(key, false);
    }
  }

  private async _savePluginConfig(pluginId: string) {
    const descriptor = this._pluginById(pluginId);
    if (!descriptor) return;
    const payload = this._collectPluginPayload(descriptor);
    const key = `plugin:${pluginId}:save`;
    this._setBusy(key, true);
    try {
      const data = await api.savePluginConfig(pluginId, payload);
      this.pluginList = data.plugins || this.pluginList;
      this.pluginErrors = data.errors || this.pluginErrors;
      if (data.settings) {
        this.meta = data.settings;
        const values = this._buildValues(this.meta);
        this.values = values;
        this.savedValues = { ...values };
        this._loadModelProfiles();
      }
      this._resetPluginPanels(pluginId);
      toast('Plugin settings saved.', 'success');
    } catch (error: any) {
      toast(error?.message || 'Could not save plugin settings.', 'error');
    } finally {
      this._setBusy(key, false);
    }
  }

  // -- CLI preview ---------------------------------------------------------

  private async _previewCliCommand() {
    const template = this._val('command_template') || '';
    let file: any = null;
    try {
      const state = await api.getState();
      file = (state.files || [])[0] || null;
    } catch {
      file = null;
    }
    if (!file) {
      toast('Add a handoff first so the command can be previewed.', 'info');
      return;
    }
    if (!template.trim()) {
      toast('Set a command template first.', 'info');
      return;
    }
    const directory = String(this.meta?.handoff_dir || '').replace(/\/$/, '');
    const path = directory + '/' + file.filename;
    const mapping: Record<string, string> = {
      file: path,
      filename: file.filename,
      content: '<handoff contents>',
      dir: directory,
      workdir: String(this.meta?.workdir || ''),
      model: this._val('cli_model'),
    };
    const command = template.replace(/\{(file|filename|content|dir|workdir|model)\}/g, (_match, key: string) => {
      if (key === 'content') return "'<handoff contents>'";
      return shellQuote(mapping[key]);
    });
    this._openModal({ kind: 'cli-preview', command });
  }

  // -- profiles ------------------------------------------------------------

  private _profileHint(): string {
    const data = this.modelProfiles;
    if (!data) {
      return 'Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores.';
    }
    const errors = data.errors || [];
    if (errors.length) return `Profile file: ${errors[0]}`;
    if (data.active && data.profiles && data.profiles[data.active]) {
      return `Active profile "${data.active}" applies at startup. File: ${data.path || ''}`;
    }
    return 'Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores.';
  }

  private _applyModelProfile(profile: ModelProfile) {
    const next = { ...this.values };
    const incoming: Record<string, unknown> = { ...(profile.settings || {}) };
    if (profile.engine) incoming.engine = profile.engine;
    const booleanKeys = this._booleanKeys();
    const formKeys = new Set(this._formSchema().map((field) => field.key));
    for (const [key, value] of Object.entries(incoming)) {
      if (!formKeys.has(key)) continue;
      if (booleanKeys.has(key)) {
        next[key] = String(value) === '1' || value === true ? '1' : '0';
      } else {
        next[key] = value == null ? '' : String(value);
      }
    }
    this.values = next;
  }

  private _onProfileChange = (e: Event) => {
    const value = (e.target as HTMLSelectElement).value;
    this.selectedProfile = value;
    const profile = this.modelProfiles?.profiles?.[value];
    if (profile) this._applyModelProfile(profile);
  };

  private _profilePayload(): { engine: string; settings: Record<string, string> } {
    const settings: Record<string, string> = {};
    for (const field of this._formSchema()) {
      settings[field.key] = this._val(field.key);
    }
    return { engine: this._val('engine') || '', settings };
  }

  private _reloadProfiles = async () => {
    await this._loadModelProfiles();
  };

  private _openProfileSaveModal = () => {
    this._openModal({ kind: 'profile-name', nameValue: '', pending: false });
  };

  private _confirmProfileName = async () => {
    const modal = this.modal;
    if (!modal || modal.kind !== 'profile-name' || modal.pending) return;
    const name = modal.nameValue || '';
    if (!name) {
      this._closeModal();
      return;
    }
    this.modal = { ...modal, pending: true };
    try {
      const result = await api.saveModelProfile(name, this._profilePayload());
      this._applyModelProfiles(result);
      if (this.modal && this.modal.kind === 'profile-name') this.modal = null;
      toast('Profile saved successfully.', 'success');
    } catch (error: any) {
      if (this.modal && this.modal.kind === 'profile-name') {
        this.modal = { ...modal, pending: false };
      }
      toast('Failed to save profile: ' + (error?.message || 'Unknown error'), 'error');
    }
  };

  private _updateProfile = async () => {
    if (!this.selectedProfile) {
      toast('Please select a profile to update.', 'info');
      return;
    }
    this._setBusy('profileUpdate', true);
    try {
      const result = await api.saveModelProfile(this.selectedProfile, this._profilePayload());
      this._applyModelProfiles(result);
      toast('Profile updated successfully.', 'success');
    } catch (error: any) {
      toast('Failed to update profile: ' + (error?.message || 'Unknown error'), 'error');
    } finally {
      this._setBusy('profileUpdate', false);
    }
  };

  private _deleteProfile = () => {
    if (!this.selectedProfile) {
      toast('Please select a profile to delete.', 'info');
      return;
    }
    const profileName = this.selectedProfile;
    this._openConfirm({
      title: 'Delete model profile?',
      text: `Are you sure you want to delete the profile "${profileName}"?`,
      confirm: 'Delete profile',
      danger: true,
      onConfirm: async () => {
        try {
          const result = await api.deleteModelProfile(profileName);
          this._applyModelProfiles(result);
          toast('Profile deleted successfully.', 'success');
        } catch (error: any) {
          throw new Error('Failed to delete profile: ' + (error?.message || 'Unknown error'));
        }
      },
    });
  };

  // -- saving / dirty guard ------------------------------------------------

  private async _saveSettings(options: { silent?: boolean } = {}): Promise<boolean> {
    if (!this.loaded || this.loadError) return false;
    if (this._busy('save')) return false;
    const started = Date.now();
    this._setBusy('save', true);
    try {
      const payload = this._buildPayload();
      const data = await api.saveSettings(payload, this.runnerId);
      const settings = data.settings || {};
      this.meta = settings;
      const values = this._buildValues(this.meta);
      this.values = values;
      this.savedValues = { ...values };
      if (data.detected) this.detected = data.detected;
      if (data.llama) this.llama = data.llama;
      if (data.sandbox) this.sandbox = data.sandbox;
      this._notifyPerfEnabled();
      setDiagnosticsEnabled(Boolean(settings.diagnostics_enabled));
      this._loadModelProfiles();
      if (!options.silent) toast('Settings saved.', 'success');
      if (this.activeSection === 'settings-diagnostics' || 'diagnostics_enabled' in payload) {
        void this._loadDiagnostics();
      }
      if (this._val('engine') === 'opencode') this._loadOpenCodeModels(false);
      this._loadSystem();
      trackAction('save_settings', { ok: true, duration_ms: Date.now() - started });
      return true;
    } catch (error: any) {
      trackAction('save_settings', { ok: false, duration_ms: Date.now() - started, error });
      toast(error?.message || 'Could not save settings.', 'error');
      return false;
    } finally {
      this._setBusy('save', false);
    }
  }

  private _discardSilent() {
    const values = this._buildValues(this.meta);
    this.values = values;
    this.savedValues = { ...values };
  }

  private _discardSettings = () => {
    this._discardSilent();
    toast('Changes discarded.', 'info');
  };

  private _onFormEvent = (e: Event) => {
    const el = e.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;
    if (!el) return;
    const name = (el as any).name as string | undefined;
    if (!name || name === 'opencode_auto') return;
    let value: string;
    if (el instanceof HTMLInputElement && el.type === 'checkbox') {
      value = el.checked ? '1' : '0';
    } else {
      value = el.value;
    }
    this._setValue(name, value);
  };

  private _onSubmit = (e: Event) => {
    e.preventDefault();
    this._saveSettings();
  };

  private _onAutoApproveChange = (e: Event) => {
    const el = e.target as HTMLInputElement;
    if (!el.checked) {
      this._setValue('opencode_auto', '0');
      return;
    }
    el.checked = false;
    this._openConfirm({
      title: 'Enable auto-approve?',
      text: 'With --auto, the agent can modify files and run tools without asking for confirmation. Only enable this for handoffs you trust.',
      confirm: 'Enable auto-approve',
      danger: true,
      onConfirm: () => {
        this._setValue('opencode_auto', '1');
      },
    });
  };

  /** Called by app-shell before leaving the Settings tab. */
  async confirmLeave(): Promise<boolean> {
    if (!this._isDirty()) return true;
    if (this.modal) return false;
    return new Promise<boolean>((resolve) => {
      this.dirtyLeaveResolver = resolve;
      this._openModal({ kind: 'dirty-leave', pending: false });
    });
  }

  private _openDirtyActionDialog(nextTab: string, after?: () => void) {
    this._openModal({ kind: 'dirty-action', nextTab, after, pending: false });
  }

  private _runDirtyActionAfter(modal: { nextTab: string; after?: () => void }) {
    if (modal.nextTab && modal.nextTab !== 'settings') {
      this.dispatchEvent(
        new CustomEvent('navigate-tab', { detail: modal.nextTab, bubbles: true, composed: true })
      );
    }
    if (modal.after) modal.after();
  }

  private _finishDirtyLeave(result: boolean) {
    this.modal = null;
    const resolve = this.dirtyLeaveResolver;
    this.dirtyLeaveResolver = undefined;
    resolve?.(result);
  }

  private _dirtyDialogDiscard = (modal: Extract<ModalState, { kind: 'dirty-leave' | 'dirty-action' }>) => {
    this._discardSilent();
    if (modal.kind === 'dirty-leave') {
      this._finishDirtyLeave(true);
    } else {
      this.modal = null;
      this._runDirtyActionAfter(modal);
    }
  };

  private _dirtyDialogSave = async (
    modal: Extract<ModalState, { kind: 'dirty-leave' | 'dirty-action' }>
  ) => {
    if (modal.pending) return;
    const kind = modal.kind;
    const pendingModal = { ...modal, pending: true };
    this.modal = pendingModal;
    const ok = await this._saveSettings({ silent: true });
    const current = this.modal;
    if (!ok) {
      if (current && current.kind === kind) this.modal = { ...pendingModal, pending: false };
      return;
    }
    if (kind === 'dirty-leave') {
      if (current && current.kind === 'dirty-leave') this._finishDirtyLeave(true);
    } else if (current && current.kind === 'dirty-action') {
      this.modal = null;
      this._runDirtyActionAfter(current);
    }
  };

  // -- modals --------------------------------------------------------------

  private _openModal(modal: ModalState) {
    this.modal = modal;
    this.updateComplete.then(() => {
      const root = this.renderRoot as ShadowRoot;
      const selector =
        modal.kind === 'profile-name'
          ? '[data-modal-input]'
          : modal.kind === 'cli-preview' || modal.kind === 'llama-preview'
          ? '.modal-close'
          : '[data-focus-cancel]';
      const target =
        (root.querySelector(selector) as HTMLElement | null) ||
        (root.querySelector('.modal') as HTMLElement | null);
      if (target) {
        target.focus();
        if (target instanceof HTMLInputElement) target.select();
      }
    });
  }

  private _closeModal = () => {
    const modal = this.modal;
    if (modal && modal.kind === 'dirty-leave') {
      this._finishDirtyLeave(false);
      return;
    }
    this.modal = null;
  };

  private _openConfirm(options: {
    title: string;
    text: string;
    confirm: string;
    danger?: boolean;
    onConfirm: () => void | Promise<void>;
  }) {
    this._openModal({
      kind: 'confirm',
      title: options.title,
      text: options.text,
      confirm: options.confirm,
      danger: options.danger,
      pending: false,
      onConfirm: options.onConfirm,
    });
  }

  private _confirmModalAction = async () => {
    const modal = this.modal;
    if (!modal || modal.kind !== 'confirm' || modal.pending) return;
    const updated = { ...modal, pending: true };
    this.modal = updated;
    try {
      await modal.onConfirm();
      if (this.modal === updated) this.modal = null;
    } catch (error: any) {
      if (this.modal === updated) this.modal = { ...updated, pending: false };
      toast(error?.message || 'Action failed.', 'error');
    }
  };

  private _onWindowKey = (e: KeyboardEvent) => {
    if (this.modal) {
      if (e.key === 'Escape') {
        e.preventDefault();
        this._closeModal();
        return;
      }
      if (e.key === 'Tab') {
        const root = this.renderRoot as ShadowRoot;
        const modal = root.querySelector('.modal');
        if (!modal) return;
        const focusables = Array.from(
          modal.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((element) => (element as HTMLElement).offsetParent !== null) as HTMLElement[];
        if (!focusables.length) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = root.activeElement as HTMLElement | null;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      this._saveSettings();
    }
  };

  private _onBeforeUnload = (e: BeforeUnloadEvent) => {
    if (this._isDirty()) {
      e.preventDefault();
      e.returnValue = '';
    }
  };

  // -- system --------------------------------------------------------------

  private async _refreshSystem() {
    this._setBusy('systemRefresh', true);
    const ok = await this._loadSystem();
    this._setBusy('systemRefresh', false);
    if (ok) toast('System information refreshed.', 'success');
    else toast('Could not load system information.', 'error');
  }

  private _copyPath(path: string) {
    navigator.clipboard.writeText(path).then(
      () => toast('Path copied.', 'success'),
      () => toast('Could not copy the path.', 'error')
    );
  }

  private _copyField(value: string) {
    navigator.clipboard.writeText(value).then(
      () => toast('Path copied.', 'success'),
      () => toast('Could not copy the path.', 'error')
    );
  }

  // -- navigation helpers --------------------------------------------------

  private _toggleEngineCollapsed() {
    this.engineCollapsed = !this.engineCollapsed;
    prefSet('hr-engine-open', this.engineCollapsed ? '0' : '1');
  }

  private _togglePluginsCollapsed() {
    this.pluginsCollapsed = !this.pluginsCollapsed;
    prefSet('hr-plugins-open', this.pluginsCollapsed ? '0' : '1');
  }

  private _toggleBackupsOpen() {
    this.backupsOpen = !this.backupsOpen;
    prefSet('hr-backups-open', this.backupsOpen ? '1' : '0');
  }

  private async _jumpTo(sectionId: string) {
    if (this.activeSection === sectionId) {
      if (sectionId === 'settings-diagnostics') void this._loadDiagnostics();
      return;
    }
    this.activeSection = sectionId;
    if (sectionId === 'settings-diagnostics') void this._loadDiagnostics();
    await this.updateComplete;
    this.scrollIntoView({ behavior: 'auto', block: 'start' });
  }

  // -- engine options ------------------------------------------------------

  private _engineOptions(): EngineOption[] {
    const base = [
      {
        id: 'preview',
        label: 'Preview (cat)',
        description: 'Stream the handoff file without running a model or command.',
        icon: 'eye',
      },
      {
        id: 'opencode',
        label: 'OpenCode Go',
        description: 'Paid Go subscription models through the OpenCode CLI.',
        icon: 'spark',
      },
      {
        id: 'cli',
        label: 'Custom CLI',
        description: 'Any command template: Claude Code, Codex, Aider, or your own.',
        icon: 'terminal',
      },
      {
        id: 'local',
        label: 'Local llama.cpp',
        description: 'Download or run a managed GGUF model locally.',
        icon: 'chip',
      },
      {
        id: 'api',
        label: 'Local API',
        description:
          'Use an existing OpenAI-compatible server such as LM Studio, Ollama, or vLLM.',
        icon: 'server',
      },
    ];
    const options: EngineOption[] = base.map((entry) => {
      const descriptor = this._pluginById(entry.id);
      let disabled = false;
      let title = '';
      if (!descriptor) {
        if (entry.id === 'opencode') {
          disabled = true;
          title = 'The OpenCode plugin is not installed.';
        }
      } else {
        const unavailable = !descriptor.healthy || !descriptor.enabled;
        disabled = unavailable;
        if (unavailable) {
          title =
            descriptor.error ||
            (descriptor.enabled ? 'Plugin is unhealthy' : 'Plugin is disabled in Plugins.');
        } else {
          title = descriptor.description || '';
        }
      }
      return { ...entry, disabled, title };
    });
    for (const descriptor of this.pluginList || []) {
      if (descriptor.kind !== 'provider' || descriptor.builtin || descriptor.id === 'opencode') {
        continue;
      }
      const unavailable = !descriptor.healthy || !descriptor.enabled;
      options.push({
        id: descriptor.id,
        label: descriptor.name,
        description: descriptor.description || 'External provider plugin.',
        icon: 'server',
        disabled: unavailable,
        title: unavailable
          ? descriptor.error ||
            (descriptor.enabled ? 'Plugin is unhealthy' : 'Plugin is disabled in Plugins.')
          : descriptor.description || '',
        plugin: true,
      });
    }
    return options;
  }

  private _resolveEngine(engines: EngineOption[]): { engine: string; usable: boolean } {
    const saved = engines.find((option) => option.id === this._val('engine'));
    if (saved && !saved.disabled) return { engine: saved.id, usable: true };
    const preview = engines.find((option) => option.id === 'preview' && !option.disabled);
    const fallback = preview || engines.find((option) => !option.disabled) || null;
    return { engine: fallback ? fallback.id : this._val('engine'), usable: false };
  }

  private _selectEngine(id: string) {
    const option = this._engineOptions().find((entry) => entry.id === id);
    if (!option || option.disabled) return;
    this._setValue('engine', id);
    if (id === 'opencode') this._loadOpenCodeModels(false);
    if (id === 'local') {
      this._loadGgufModels(false);
      this._loadLlamaInstallOptions(false);
    }
  }

  // -- rendering: sections -------------------------------------------------

  private _renderSavebar(dirty: boolean) {
    return html`
      <div class="settings-savebar ${dirty ? 'is-dirty' : 'hidden'}" id="settingsSavebar">
        <span class="save-state ${dirty ? 'is-dirty' : ''}" id="saveState">${dirty ? 'Unsaved changes' : 'All changes saved'}</span>
        <div class="settings-savebar-actions">
          <button class="btn btn-secondary" id="discardBtn" type="button" ?disabled=${!dirty} @click=${this._discardSettings}>Discard</button>
          <button class="btn btn-primary" id="saveBtn" type="submit" ?disabled=${this._busy('save')}>${this._busy('save') ? 'Saving…' : 'Save settings'}</button>
        </div>
      </div>
    `;
  }

  private _renderEngineSection(engines: EngineOption[], resolved: { engine: string; usable: boolean }) {
    const profiles = this.modelProfiles?.profiles || {};
    const selectedOption = engines.find((option) => option.id === resolved.engine);
    const description = selectedOption ? selectedOption.description : '';
    const collapseTitle = this.engineCollapsed ? 'Expand engine settings' : 'Collapse engine settings';
    return html`
      <section class="card settings-card" id="settings-engine">
        <div class="card-head">
          <div>
            <h2>Execution engine</h2>
            <p class="muted">Choose how each handoff reaches a model.</p>
          </div>
          <button
            class="icon-btn"
            id="engineCollapseBtn"
            type="button"
            aria-expanded=${!this.engineCollapsed}
            aria-controls="engineBody"
            aria-label=${collapseTitle}
            title=${collapseTitle}
            @click=${this._toggleEngineCollapsed}
          >${icon(this.engineCollapsed ? 'chevronDown' : 'chevronUp')}</button>
        </div>

        <input type="hidden" id="engineInput" name="engine" .value=${this._val('engine') || 'opencode'}>
        <div class="engine-layout" id="engineBody" ?hidden=${this.engineCollapsed}>
          <div class="field-row model-profile-row">
            <label class="field">
              <span>Model profile <em>optional, per machine</em></span>
              <select id="modelProfileSelect" aria-label="Model profile" @change=${this._onProfileChange}>
                <option value="" .selected=${!this.selectedProfile}>Custom / saved settings</option>
                ${Object.entries(profiles).map(
                  ([id, profile]) =>
                    html`<option value=${id} .selected=${this.selectedProfile === id}>${
                      profile.label && profile.label !== id ? `${profile.label} · ${id}` : id
                    }</option>`
                )}
              </select>
            </label>
            <button
              class="btn btn-secondary btn-small field-button"
              id="modelProfileReload"
              type="button"
              @click=${this._reloadProfiles}
            >Reload profiles</button>
            <button
              class="btn btn-secondary btn-small field-button"
              id="modelProfileSave"
              type="button"
              @click=${this._openProfileSaveModal}
            >Save current as profile</button>
          </div>
          <div class="field-row model-profile-actions">
            <button
              class="btn btn-secondary btn-small field-button"
              id="modelProfileUpdate"
              type="button"
              ?disabled=${this._busy('profileUpdate')}
              @click=${this._updateProfile}
            >${this._busy('profileUpdate') ? 'Updating...' : 'Update'}</button>
            <button
              class="btn btn-danger btn-small field-button"
              id="modelProfileDelete"
              type="button"
              ?disabled=${this._busy('profileDelete')}
              @click=${this._deleteProfile}
            >${this._busy('profileDelete') ? 'Deleting...' : 'Delete'}</button>
          </div>
          <p class="hint" id="modelProfileHint">${this._profileHint()}</p>

          <div class="engine-picker" id="enginePicker" role="tablist" aria-label="Execution engine">
            ${engines.map(
              (option) => html`
                <button
                  class="engine-option ${resolved.engine === option.id ? 'is-selected' : ''}"
                  type="button"
                  data-engine=${option.id}
                  aria-pressed=${resolved.engine === option.id ? 'true' : 'false'}
                  ?disabled=${option.disabled}
                  title=${option.title || ''}
                  @click=${() => this._selectEngine(option.id)}
                >
                  <span class="engine-option-icon">${icon(option.icon)}</span>
                  <strong>${option.label}</strong>
                  <small>${option.description}</small>
                </button>
              `
            )}
          </div>

          <div class="engine-panels">
            <p class="engine-description" id="engineDescription">${description}</p>
            <div class="safety-note is-warning" id="engineUnavailableNote" ?hidden=${resolved.usable}>
              ${resolved.usable
                ? ''
                : `The saved engine “${this._val('engine')}” is unavailable. Pick another engine before running.`}
            </div>
            ${this._renderPreviewPanel(resolved.engine !== 'preview')}
            ${this._renderOpenCodePanel(resolved.engine !== 'opencode')}
            ${this._renderCliPanel(resolved.engine !== 'cli')}
            ${this._renderApiPanel(resolved.engine !== 'api')}
            ${this._renderLocalPanel(resolved.engine !== 'local')}
            ${engines
              .filter((option) => option.plugin)
              .map((option) => this._renderPluginProviderPanel(option, resolved.engine !== option.id))}
          </div>
          <datalist id="opencodeModels">
            ${this.opencodeModels.map((model: any) => html`<option value=${model.id}></option>`)}
          </datalist>
          <datalist id="apiModels">
            ${this.apiModels.map(
              (model: any) => html`<option value=${model.id}>${model.name || model.id}</option>`
            )}
          </datalist>
          <datalist id="ggufModels">
            ${this.ggufModels.map(
              (model: any) =>
                html`<option value=${model.path}>${`${model.name} · ${formatBytes(model.size)}`}</option>`
            )}
          </datalist>
        </div>
      </section>
    `;
  }

  private _renderPreviewPanel(hidden: boolean) {
    return html`
      <div class="engine-panel" data-engine-panel="preview" ?hidden=${hidden}>
        <div class="note">
          Preview reads each handoff file and streams it to the Runner. No model, shell command,
          or filesystem write is performed. This is the safest queue smoke test.
        </div>
      </div>
    `;
  }

  private _renderOpenCodePanel(hidden: boolean) {
    let authText: string;
    if (this.opencodeLoading) authText = 'Checking your OpenCode Go models…';
    else if (this.opencodeError) authText = this.opencodeError;
    else if (this.opencodeAuth.length) {
      authText =
        'Signed in · ' +
        this.opencodeAuth.join(' · ') +
        (this.opencodeModels.length ? '' : ' — no opencode-go models on this account.');
    } else {
      authText = 'No OpenCode credentials found. Run “opencode auth login” in a terminal.';
    }
    const chips: TemplateResult[] = [];
    if (this.opencodeModels.length) {
      chips.push(
        html`<span class="chip"><span class="dot"></span>opencode-go · ${this.opencodeModels.length}</span>`
      );
    }
    const others = Math.max(0, (this.opencodeTotal || 0) - this.opencodeModels.length);
    if (others) chips.push(html`<span class="chip is-muted">${others} other models</span>`);
    const modelMeta = this.opencodeModels.length ? `${this.opencodeModels.length} Go models` : '';
    return html`
      <div class="engine-panel" data-engine-panel="opencode" ?hidden=${hidden}>
        <div class="field-row">
          ${this._renderField('opencode_binary', 'opencode binary', {
            placeholder: 'opencode',
            spellcheck: false,
          })}
          <button
            class="btn btn-secondary btn-small field-button"
            id="opencodeRefresh"
            type="button"
            ?disabled=${this._busy('opencodeRefresh')}
            @click=${this._refreshOpenCode}
          >${this._busy('opencodeRefresh') ? 'Refreshing…' : 'Refresh models'}</button>
        </div>
        ${this._renderField(
          'opencode_model',
          html`Go model${modelMeta ? html` <em>${modelMeta}</em>` : nothing}`,
          {
            list: 'opencodeModels',
            placeholder: 'opencode-go/deepseek-v4-pro',
            spellcheck: false,
          }
        )}
        <div class="chips" id="opencodeProviders">${chips}</div>
        ${this._renderField('opencode_agent', 'Agent', {
          optional: 'optional',
          placeholder: 'build',
          spellcheck: false,
        })}
        ${this._renderField('opencode_plan_agent', 'Plan agent', {
          optional: 'used for plan-then-code',
          placeholder: 'plan',
          spellcheck: false,
          planOnly: true,
        })}
        ${this._renderField('opencode_plan_model', 'Plan model', {
          optional: 'optional, plan-then-code',
          list: 'opencodeModels',
          placeholder: 'Defaults to the Go model',
          spellcheck: false,
          planOnly: true,
        })}
        ${this._renderSwitch(
          'opencode_auto',
          'Auto-approve tool actions',
          html`Passes <code>--auto</code>. Only use on handoffs you trust.`,
          { autoConfirm: true }
        )}
        <div class="safety-note is-warning" id="autoSafetyNote" ?hidden=${!this._checked('opencode_auto')}>
          ${icon('alert')}<span>Auto-approve is on. The agent can change files without asking.</span>
        </div>
        ${this._renderSwitch(
          'opencode_attach_file',
          'Attach file instead of inlining',
          'Better for long handoffs; the model is told to read the attachment.'
        )}
        ${this._renderSwitch(
          'opencode_thinking',
          'Show thinking blocks',
          html`Passes <code>--thinking</code> so model reasoning blocks appear in the output.`
        )}
        ${this._renderSwitch(
          'opencode_live_output',
          'Stream output in a terminal',
          'Uses a pseudo-terminal so the OpenCode CLI flushes progress live.'
        )}
        <div class="note" id="opencodeAuth">${authText}</div>
      </div>
    `;
  }

  private _renderCliPanel(hidden: boolean) {
    const presets: { label: string; command: string }[] = [
      { label: 'Preview (cat)', command: 'cat {file}' },
    ];
    for (const cli of this.detected || []) {
      presets.push({ label: String(cli.label ?? ''), command: String(cli.preset ?? '') });
    }
    return html`
      <div class="engine-panel" data-engine-panel="cli" ?hidden=${hidden}>
        <label class="field">
          <span>Command template${this._hintDot('command_template')}</span>
          <textarea name="command_template" rows="3" spellcheck="false" .value=${this._val('command_template')}></textarea>
        </label>
        <div class="chips" id="cliPresets">
          ${presets.map(
            (preset) => html`
              <button
                class="chip"
                type="button"
                data-preset=${preset.command}
                @click=${() => this._setValue('command_template', preset.command)}
              ><span class="dot"></span>${preset.label}</button>
            `
          )}
        </div>
        ${this._renderField('cli_model', 'Model', {
          optional: 'optional',
          placeholder: 'Model name passed to {model} and HANDOFF_MODEL',
          spellcheck: false,
        })}
        ${this._renderField('cli_plan_model', 'Plan model', {
          optional: 'optional, plan-then-code',
          placeholder: 'Defaults to the model above',
          spellcheck: false,
          planOnly: true,
        })}
        <p class="hint">
          Placeholders: <code>{file}</code> <code>{filename}</code> <code>{content}</code>
          <code>{dir}</code> <code>{workdir}</code> <code>{model}</code>. Values are shell-quoted for you.
        </p>
        <div class="inline-actions">
          <button
            class="btn btn-secondary btn-small"
            id="cliPreviewBtn"
            type="button"
            @click=${this._previewCliCommand}
          >Preview command</button>
        </div>
      </div>
    `;
  }

  private _renderApiPanel(hidden: boolean) {
    const count = this.apiModels.length;
    const modelMeta = count ? `${count} models` : '';
    let noteText: string;
    if (count) {
      noteText = `Found ${count} model${count === 1 ? '' : 's'} on ${
        this.meta?.api_base_url || 'the local API'
      }.`;
    } else if (this.meta?.api_key_set) {
      noteText = 'A server-side API key is saved. Enter a base URL and load models.';
    } else {
      noteText = 'Enter a base URL and load models, or type a model id manually.';
    }
    const apiKeyPlaceholder = this.meta?.api_key_set
      ? 'Saved key — leave blank to keep'
      : 'Optional bearer token';
    return html`
      <div class="engine-panel" data-engine-panel="api" ?hidden=${hidden}>
        <div class="field-row">
          ${this._renderField('api_base_url', 'Base URL', {
            placeholder: 'http://127.0.0.1:1234',
            spellcheck: false,
          })}
          <button
            class="btn btn-secondary btn-small field-button"
            id="apiRefresh"
            type="button"
            ?disabled=${this._busy('apiRefresh')}
            @click=${this._loadApiModels}
          >${this._busy('apiRefresh') ? 'Loading…' : 'Refresh models'}</button>
        </div>
        <p class="hint">
          OpenAI-compatible endpoint. <code>/v1</code> is added when needed. Works with LM Studio,
          Ollama, vLLM, and llama.cpp servers.
        </p>
        ${this._renderField(
          'api_model',
          html`Model${modelMeta ? html` <em>${modelMeta}</em>` : nothing}`,
          { list: 'apiModels', placeholder: 'model-id', spellcheck: false }
        )}
        <div class="note" id="apiNote">${noteText}</div>
        ${this._renderField('api_plan_model', 'Plan model', {
          optional: 'optional, plan-then-code',
          list: 'apiModels',
          placeholder: 'Defaults to the model above',
          spellcheck: false,
          planOnly: true,
        })}
        ${this._renderField('api_key', 'API key', {
          optional: 'optional, stored server-side',
          type: 'password',
          placeholder: apiKeyPlaceholder,
          autocomplete: 'new-password',
          spellcheck: false,
        })}
        ${this._renderField('api_system_prompt', 'System prompt', {
          textarea: true,
          rows: 3,
        })}
        <div class="field-grid two">
          ${this._renderField('api_temperature', 'Temperature', {
            type: 'number',
            min: 0,
            max: 2,
            step: 0.1,
          })}
          ${this._renderField('api_max_tokens', 'Max tokens', {
            type: 'number',
            min: -1,
            step: 1,
          })}
        </div>
        <div class="field-grid two">
          ${this._renderSelect('api_thinking', 'Thinking', [
            { value: 'auto', label: 'auto (server default)' },
            { value: 'on', label: 'on' },
            { value: 'off', label: 'off' },
          ])}
          ${this._renderSelect('api_reasoning_effort', 'Thinking effort', [
            { value: 'default', label: 'default' },
            { value: 'none', label: 'none' },
            { value: 'minimal', label: 'minimal' },
            { value: 'low', label: 'low' },
            { value: 'medium', label: 'medium' },
            { value: 'high', label: 'high' },
            { value: 'xhigh', label: 'xhigh' },
            { value: 'max', label: 'max' },
          ])}
        </div>
      </div>
    `;
  }

  private _renderInstallerCard() {
    const state = this.installer || {};
    const options = this.installOptions;
    const binary = this.meta?.llama_binary || '';
    const active = ['resolving', 'downloading', 'extracting', 'verifying', 'cancelling'].includes(
      state.state
    );
    const installed = Boolean(binary);
    const dotClass =
      state.state === 'error'
        ? 'is-error'
        : active
        ? 'is-loading'
        : installed
        ? 'is-running'
        : '';
    const title = installed ? 'llama-server ready' : 'llama-server not found';
    const line = installed
      ? binary +
        (this.meta?.llama_variant ? ' · ' + this._variantLabel(this.meta.llama_variant) : '')
      : 'Download a managed build, or point the binary field at an existing llama-server.';
    const variants: any[] = options?.variants || [];
    const effective = this._effectiveVariant();
    const recommended = variants.find((variant) => variant.recommended);
    const showProgress =
      active && (state.percent != null || state.state === 'downloading' || state.state === 'extracting');
    let metaText: string;
    if (state.state === 'error') metaText = state.message || 'Install failed.';
    else if (active) {
      metaText =
        (state.message || 'Working…') +
        (state.percent != null ? ' · ' + state.percent + '%' : '') +
        (state.bytes && state.total
          ? ' · ' + formatBytes(state.bytes) + ' / ' + formatBytes(state.total)
          : '') +
        this._formatSpeed(state.speed);
    } else if (options) {
      metaText =
        this._platformText() +
        ' · ' +
        options.tag +
        (recommended
          ? ' · recommended ' + recommended.label + ' (' + formatBytes(recommended.size) + ')'
          : '');
    } else if (this.llamaInstallOptionsError) {
      metaText = this.llamaInstallOptionsError;
    } else {
      metaText = this._platformText() || 'Detecting platform and GPU…';
    }
    return html`
      <div class="toolchain-card" id="llamaToolchain">
        <div class="toolchain-main">
          <span class="status-dot ${dotClass}" id="llamaInstallDot"></span>
          <div>
            <strong id="llamaInstallTitle">${title}</strong>
            <p class="muted" id="llamaInstallLine">${line}</p>
          </div>
        </div>
        <div class="toolchain-actions">
          <select
            id="llamaVariant"
            aria-label="llama.cpp acceleration variant"
            @change=${(e: Event) => { this.llamaVariant = (e.target as HTMLSelectElement).value; }}
          >
            ${variants.map(
              (variant) =>
                html`<option value=${variant.id} .selected=${variant.id === effective}>${
                  variant.label +
                  (variant.recommended ? ' · recommended' : '') +
                  ' · ' +
                  formatBytes(variant.size)
                }</option>`
            )}
          </select>
          <button
            class="btn btn-secondary btn-small"
            id="llamaInstallBtn"
            type="button"
            ?disabled=${active || !options || this._busy('llamaInstall')}
            @click=${this._installLlama}
          >${active ? 'Installing…' : installed ? 'Update / reinstall' : 'Download llama.cpp'}</button>
          <button
            class="btn btn-secondary btn-small"
            id="llamaInstallCancel"
            type="button"
            ?hidden=${!active}
            @click=${this._cancelLlamaInstall}
          >Cancel</button>
        </div>
        <div class="download-progress" id="llamaInstallProgress" ?hidden=${!showProgress}>
          <div
            class="download-progress-fill"
            id="llamaInstallProgressFill"
            style=${`width:${showProgress ? state.percent || 0 : 0}%`}
          ></div>
        </div>
        <p class="hint" id="llamaInstallMeta">${metaText}</p>
      </div>
    `;
  }

  private _renderLlamaStatusCard() {
    const state = this.llama?.state || 'stopped';
    const dotClass =
      state === 'running'
        ? 'is-running'
        : state === 'loading'
        ? 'is-loading'
        : state === 'error'
        ? 'is-error'
        : '';
    const title =
      state === 'running'
        ? 'Local model ready'
        : state === 'loading'
        ? 'Loading model…'
        : state === 'error'
        ? 'Model error'
        : state === 'stopping'
        ? 'Stopping model…'
        : 'Local model idle';
    const line = this.llama?.message || basename(this.meta?.model_path) || 'No model loaded';
    const busy = state === 'running' || state === 'loading' || state === 'stopping';
    return html`
      <div class="llama-status-card" id="llamaSettingsStatus">
        <div class="llama-status-main">
          <span class="status-dot ${dotClass}" id="llamaSettingsDot"></span>
          <div>
            <strong id="llamaSettingsTitle">${title}</strong>
            <p class="muted" id="llamaSettingsLine">${line}</p>
          </div>
        </div>
        <div class="head-actions">
          <button
            class="btn btn-secondary btn-small"
            id="llamaStartBtn"
            type="button"
            ?disabled=${busy || this._busy('llamaStart')}
            @click=${this._startLlama}
          >Start</button>
          <button
            class="btn btn-secondary btn-small"
            id="llamaStopBtn"
            type="button"
            ?disabled=${!busy || this._busy('llamaStop')}
            @click=${this._stopLlama}
          >Stop</button>
        </div>
      </div>
    `;
  }

  private _renderLocalPanel(hidden: boolean) {
    const installed = Boolean(this.meta?.llama_binary);
    const stateNames: SelectOption[] = [
      { value: 'auto', label: 'auto' },
      { value: 'on', label: 'on' },
      { value: 'off', label: 'off' },
    ];
    const effortOptions: SelectOption[] = [
      { value: 'default', label: 'default' },
      { value: 'minimal', label: 'minimal' },
      { value: 'low', label: 'low' },
      { value: 'medium', label: 'medium' },
      { value: 'high', label: 'high' },
      { value: 'xhigh', label: 'xhigh' },
      { value: 'max', label: 'max' },
    ];
    const reasoningFormatOptions: SelectOption[] = [
      { value: 'auto', label: 'auto (server default)' },
      { value: 'none', label: 'none' },
      { value: 'deepseek', label: 'deepseek' },
      { value: 'deepseek-legacy', label: 'deepseek-legacy' },
    ];
    const kvOptions: SelectOption[] = [
      { value: 'default', label: 'server default' },
      { value: 'f16', label: 'f16' },
      { value: 'q8_0', label: 'q8_0' },
      { value: 'q4_0', label: 'q4_0' },
      { value: 'q4_1', label: 'q4_1' },
      { value: 'iq4_nl', label: 'iq4_nl' },
      { value: 'q5_0', label: 'q5_0' },
      { value: 'q5_1', label: 'q5_1' },
    ];
    return html`
      <div class="engine-panel" data-engine-panel="local" ?hidden=${hidden}>
        ${this._renderInstallerCard()}

        <div class="field-row">
          ${this._renderField('llama_binary', 'llama-server binary', {
            placeholder: '/path/to/llama-server',
            spellcheck: false,
          })}
          <button
            class="btn btn-secondary btn-small field-button"
            id="llamaRefresh"
            type="button"
            ?disabled=${this._busy('ggufRefresh')}
            @click=${this._refreshGguf}
          >${this._busy('ggufRefresh') ? 'Scanning…' : 'Refresh models'}</button>
        </div>

        ${this._renderField('model_path', 'Model file', {
          placeholder: '/path/to/model.gguf',
          list: 'ggufModels',
          spellcheck: false,
        })}
        <div class="inline-actions">
          <button class="btn btn-secondary btn-small" id="browseModelsBtn" type="button" @click=${this._browseModels}>Browse models</button>
        </div>
        ${this._renderField('local_plan_model', 'Plan model', {
          optional: 'optional, plan-then-code',
          placeholder: 'A smaller GGUF, loaded only for planning',
          list: 'ggufModels',
          spellcheck: false,
          planOnly: true,
          fieldHint: 'The managed server swaps models between the plan and code passes.',
        })}
        ${this._renderField('models_dir', 'Models folder', {
          placeholder: '/path/to/models',
          spellcheck: false,
        })}
        ${this._renderField('llama_port', 'Port', { type: 'number', min: 1, max: 65535 })}

        <div class="field-grid two">
          ${this._renderSelect('llama_reasoning', 'Thinking', [
            { value: 'auto', label: 'auto (template default)' },
            { value: 'on', label: 'on' },
            { value: 'off', label: 'off' },
          ])}
          ${this._renderSelect('llama_reasoning_effort', 'Thinking effort', effortOptions)}
        </div>
        <div class="field-grid two">
          ${this._renderField('llama_reasoning_budget', 'Thinking budget', {
            optional: 'tokens',
            type: 'number',
            min: -1,
            max: 4000000,
            step: 1,
            placeholder: '-1',
          })}
          ${this._renderSelect('llama_reasoning_format', 'Thinking format', reasoningFormatOptions)}
        </div>

        <details class="advanced">
          <summary>Advanced model options</summary>
          <div class="field-grid two">
            ${this._renderField('llama_threads', 'Threads', {
              optional: 'optional',
              placeholder: 'auto',
              spellcheck: false,
            })}
            ${this._renderField('llama_extra_args', 'Extra args', {
              placeholder: '--flash-attn on',
              spellcheck: false,
            })}
          </div>
          ${this._renderField('local_system_prompt', 'System prompt', { textarea: true, rows: 3 })}
          <div class="field-grid two">
            ${this._renderField('local_temperature', 'Temperature', {
              type: 'number',
              min: 0,
              max: 2,
              step: 0.1,
            })}
            ${this._renderField('local_max_tokens', 'Max tokens', {
              type: 'number',
              min: -1,
              step: 1,
            })}
          </div>
          <div class="field-grid two">
            ${this._renderField('local_seed', 'Seed', {
              optional: '-1 random',
              type: 'number',
              min: -1,
              max: 2147483647,
              step: 1,
            })}
            ${this._renderField('local_top_k', 'Top K', {
              optional: '0 off',
              type: 'number',
              min: 0,
              max: 1000,
              step: 1,
            })}
          </div>
          <div class="field-grid two">
            ${this._renderField('local_top_p', 'Top P', {
              type: 'number',
              min: 0,
              max: 1,
              step: 0.01,
            })}
            ${this._renderField('local_repeat_penalty', 'Repeat penalty', {
              type: 'number',
              min: 0,
              max: 2,
              step: 0.01,
            })}
          </div>
        </details>

        <details class="advanced">
          <summary>Server tuning</summary>
          <div class="field-grid three">
            ${this._renderField('llama_ctx', 'Context', {
              type: 'number',
              min: 0,
              step: 512,
            })}
            ${this._renderField('llama_gpu_layers', 'GPU layers', { placeholder: 'auto' })}
            ${this._renderField('llama_parallel', 'Parallel slots', {
              optional: '0 default',
              type: 'number',
              min: 0,
              max: 256,
              step: 1,
            })}
          </div>
          <div class="field-grid two">
            ${this._renderSelect('llama_flash_attn', 'Flash attention', stateNames)}
            ${this._renderSelect('llama_jinja', 'Jinja templates', stateNames)}
          </div>
          <div class="field-grid three">
            ${this._renderField('llama_batch_size', 'Batch size', {
              optional: '0 default',
              type: 'number',
              min: 0,
              max: 65536,
              step: 1,
            })}
            ${this._renderField('llama_ubatch_size', 'Micro-batch', {
              optional: '0 default',
              type: 'number',
              min: 0,
              max: 65536,
              step: 1,
            })}
            ${this._renderField('llama_cache_reuse', 'Prefix cache', {
              optional: '0 off',
              type: 'number',
              min: 0,
              max: 65536,
              step: 1,
            })}
          </div>
          <div class="field-grid two">
            ${this._renderSelect('llama_kv_type_k', 'KV cache K', kvOptions)}
            ${this._renderSelect('llama_kv_type_v', 'KV cache V', kvOptions)}
          </div>
          ${this._renderSwitch(
            'llama_mmap',
            'Memory-map model file',
            'Off loads the whole model into RAM instead of mapping it.'
          )}
          ${this._renderSwitch(
            'llama_mlock',
            'Lock model in RAM',
            'Prevents swapping; needs enough memory for the full model.'
          )}
          <div class="field-grid three">
            ${this._renderSelect(
              'llama_split_mode',
              'Split mode',
              [
                { value: 'default', label: 'server default' },
                { value: 'none', label: 'none' },
                { value: 'layer', label: 'layer' },
                { value: 'row', label: 'row' },
                { value: 'tensor', label: 'tensor' },
              ]
            )}
            ${this._renderField('llama_tensor_split', 'Tensor split', {
              placeholder: '3,1',
              spellcheck: false,
            })}
            ${this._renderField('llama_main_gpu', 'Main GPU', {
              optional: '0 default',
              type: 'number',
              min: 0,
              max: 16,
              step: 1,
            })}
          </div>
        </details>

        ${this._renderLlamaStatusCard()}

        <div class="inline-actions">
          <button
            class="btn btn-secondary btn-small"
            id="llamaPreviewBtn"
            type="button"
            ?disabled=${this._busy('llamaPreview')}
            @click=${this._previewLlamaCommand}
          >${this._busy('llamaPreview') ? 'Building…' : 'Preview command'}</button>
        </div>

        ${installed
          ? nothing
          : html`
              <div class="note" id="llamaBuildNote">
                Needs <code>llama-server</code>. Build it from llama.cpp with
                <code>cmake -B build &amp;&amp; cmake --build build -t llama-server</code>,
                then point the binary field at it.
              </div>
            `}
      </div>
    `;
  }

  private _renderPluginProviderPanel(option: EngineOption, hidden: boolean) {
    return html`
      <div class="engine-panel" data-engine-panel=${option.id} data-plugin-panel="1" ?hidden=${hidden}>
        <div class="note">${option.description}</div>
        <p class="hint">Configure this provider in Settings → Plugins.</p>
        <div class="inline-actions">
          <button
            class="btn btn-secondary btn-small"
            type="button"
            data-plugin-configure=${option.id}
            @click=${() => this._configurePluginFromEngine(option.id)}
          >Configure in Settings</button>
        </div>
      </div>
    `;
  }

  private _renderWorkspaceSection() {
    const state = this.workspaceImport || {};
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
      <section class="card settings-card" id="settings-workspace">
        <div class="card-head">
          <div>
            <h2>Workspace &amp; safety</h2>
            <p class="muted">Where handoffs live and where agents do their work.</p>
          </div>
        </div>

        ${this._renderField('handoff_dir', 'Handoff folder', { spellcheck: false })}
        ${this._renderField('workdir', 'Working directory', { spellcheck: false })}
        ${this._renderField('workspace_root', 'Workspace root', {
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
                .value=${this.workspaceRepoUrl}
                @input=${(e: Event) => { this.workspaceRepoUrl = (e.target as HTMLInputElement).value; }}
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
                .value=${this.workspaceRepoBranch}
                @input=${(e: Event) => { this.workspaceRepoBranch = (e.target as HTMLInputElement).value; }}
              >
            </label>
          </div>
          <div class="toolchain-actions">
            <button
              class="btn btn-secondary btn-small"
              id="workspaceImportBtn"
              type="button"
              ?disabled=${active || this._busy('workspaceImport')}
              @click=${this._startWorkspaceImport}
            >${active ? 'Importing…' : 'Import repository'}</button>
            <button
              class="btn btn-secondary btn-small"
              id="workspaceImportCancel"
              type="button"
              ?hidden=${!active}
              @click=${this._cancelWorkspaceImport}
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
                    @click=${() => this._restoreWorkspaceBackup(String(entry.path))}
                  >Restore</button>
                  <button
                    class="btn btn-secondary btn-small"
                    type="button"
                    ?disabled=${active}
                    @click=${() => this._deleteWorkspaceBackup(String(entry.path))}
                  >Delete</button>
                </div>
              `;
            })}
          </div>
        </div>

        ${this._renderSwitch(
          'stop_on_failure',
          'Stop on failure',
          "Don't continue the queue after a failed handoff.",
          { compact: true }
        )}

        ${this._renderSwitch(
          'plan_then_code',
          'Plan first, then code',
          'Run a read-only planning session, save the result as a new handoff, then execute that handoff. Each engine can use a separate, faster plan model.'
        )}
        ${this._renderSwitch(
          'enable_step_models',
          'Per-step model overrides',
          'Choose a different model for the handoff and for individual sub-steps.'
        )}
        ${this._renderSwitch(
          'step_models_all_engines',
          'Suggest models from every engine',
          'Include OpenCode, Local API, and llama.cpp models in the override suggestions.',
          { hidden: !this._checked('enable_step_models') }
        )}

        <h3 class="settings-subhead">Local agent loop <em>Local API &amp; llama.cpp</em></h3>
        <div class="field-grid two">
          ${this._renderField('local_max_steps', 'Max tool steps', {
            type: 'number',
            min: 0,
            max: 200,
            step: 1,
            fieldHint: '1–200 steps per handoff. Set to 0 for unlimited.',
          })}
          ${this._renderSelect('tool_approval_mode', 'Tool approval', [
            { value: 'auto_safe', label: 'Ask before writes & commands' },
            { value: 'always', label: 'Ask before every tool' },
            {
              value: 'command_review',
              label: 'Auto (Command Review) — prompt, auto-allow safe',
            },
            { value: 'never', label: 'Never ask (unsafe)' },
          ])}
        </div>
        ${this._renderSelect(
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
          ?hidden=${this._val('tool_approval_mode') !== 'never'}
        >
          ${icon('alert')}<span>Tool approval is off. The local model can write files and run commands without asking.</span>
        </div>

        <div class="note">Confinement and resource limits live in <strong>Sandbox &amp; limits</strong>.</div>
      </section>
    `;
  }

  private _renderSandboxSection() {
    const available = this.sandbox ? this.sandbox.available !== false : true;
    const prlimit = this.sandbox ? this.sandbox.prlimit !== false : true;
    const sandboxOn = this._checked('sandbox_runs');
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
    const limitsConfigured = limitKeys.some((key) => Number(this._val(key) || 0) > 0);
    return html`
      <section class="card settings-card" id="settings-sandbox">
        <div class="card-head">
          <div>
            <h2>Sandbox &amp; limits</h2>
            <p class="muted">Confinement and resource limits for agent commands and custom actions.</p>
          </div>
        </div>

        ${this._renderSwitch(
          'sandbox_runs',
          'Confine agents to the working directory',
          'Uses bubblewrap when installed so commands can only write inside the working directory (and their own config folders).'
        )}
        <div class=${noteClass} id="sandboxNote">${noteText}</div>

        <h3 class="settings-subhead">Network, processes &amp; timeouts</h3>
        <div class="field-grid two">
          ${this._renderSelect(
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
          ${this._renderField('per_file_timeout', 'Per-file timeout', {
            optional: 'seconds',
            type: 'number',
            min: 0,
            step: 30,
            fieldHint: 'Wall-clock seconds one handoff or custom action may run. 0 = no timeout.',
          })}
        </div>
        ${this._renderSwitch(
          'sandbox_unshare_pid',
          'Isolate process IDs',
          'Give the sandbox its own PID namespace so agent processes only see themselves. Needs bubblewrap and may confuse tools that inspect host processes.'
        )}

        <h3 class="settings-subhead">Resource limits <em>0 = off</em></h3>
        <div class="field-grid two">
          ${this._renderField('sandbox_memory_limit_mb', 'Memory limit', {
            optional: 'MB',
            type: 'number',
            min: 0,
            max: 524288,
            step: 64,
            placeholder: '0',
            fieldHint: 'Address space per process in MB (RLIMIT_AS). Too low a value can break memory-mapped tools.',
          })}
          ${this._renderField('sandbox_max_file_size_mb', 'Max file size', {
            optional: 'MB',
            type: 'number',
            min: 0,
            max: 102400,
            step: 16,
            placeholder: '0',
            fieldHint: 'Largest single file an agent may write (RLIMIT_FSIZE).',
          })}
          ${this._renderField('sandbox_cpu_seconds', 'CPU time limit', {
            optional: 'seconds',
            type: 'number',
            min: 0,
            max: 86400,
            step: 30,
            placeholder: '0',
            fieldHint: 'CPU-seconds one process may consume (RLIMIT_CPU), not wall-clock time.',
          })}
          ${this._renderField('sandbox_max_procs', 'Max processes', {
            optional: 'processes',
            type: 'number',
            min: 0,
            max: 16384,
            step: 1,
            placeholder: '0',
            fieldHint: 'Processes/threads one agent may create (RLIMIT_NPROC); stops fork bombs.',
          })}
          ${this._renderField('sandbox_max_open_files', 'Max open files', {
            optional: 'files',
            type: 'number',
            min: 0,
            max: 1048576,
            step: 64,
            placeholder: '0',
            fieldHint: 'Open file descriptors one agent may hold (RLIMIT_NOFILE); 0 keeps the server default.',
          })}
          ${this._renderField('sandbox_tmpfs_size_mb', 'Scratch space size', {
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
      </section>
    `;
  }

  private _renderDataSection() {
    const mode = this._val('backup_retention_mode') || 'keep_all';
    const keepLast = mode === 'keep_last';
    const keepDays = mode === 'keep_days';
    const totals = this.backups?.totals || {};
    const summary = this.backups
      ? `${totals.runs || 0} run${totals.runs === 1 ? '' : 's'} · ${totals.snapshots || 0} snapshot${
          totals.snapshots === 1 ? '' : 's'
        } · ${formatBytes(totals.bytes || 0)}`
      : 'Loading snapshots…';
    const runs = this.backups?.runs || [];
    return html`
      <section class="card settings-card" id="settings-data">
        <div class="card-head">
          <div>
            <h2>Data &amp; backups</h2>
            <p class="muted">Run history, snapshots, and what gets pruned.</p>
          </div>
        </div>

        ${this._renderField('history_retention_runs', 'Keep history', {
          optional: 'runs',
          type: 'number',
          min: 0,
          step: 1,
          fieldHint: '0 = keep every run. Older runs are pruned at startup.',
        })}
        ${this._renderSwitch(
          'llama_log_window',
          'Show llama.cpp log window',
          html`Stream <code>llama-server</code> output in a separate window below Live output. Logs are always saved in the background so load errors, OOM, and GPU failures can be inspected later.`
        )}
        ${this._renderField('llama_log_max_lines', 'llama.cpp log lines', {
          optional: 'per run',
          type: 'number',
          min: 100,
          max: 100000,
          step: 100,
          fieldHint: 'Caps how much server output is stored for one run. 100–100000 lines.',
        })}

        <h3 class="settings-subhead">Backups</h3>
        ${this._renderSwitch(
          'backup_before_run',
          'Back up before each handoff',
          html`Copy the working directory to <code>data/backups/</code> before every handoff, so you can roll back to the step that broke.`
        )}
        ${this._renderSwitch(
          'backup_per_substep',
          'Back up before each sub-step',
          'Take a fresh snapshot before every task inside a handoff, not just once per handoff.',
          { hidden: !this._checked('backup_before_run') }
        )}
        ${this._renderSelect('backup_retention_mode', 'Backup retention policy', [
          { value: 'keep_all', label: 'Never prune' },
          { value: 'keep_last', label: 'Keep last N runs' },
          { value: 'keep_days', label: 'Keep snapshots for N days' },
        ])}
        <div class="field-grid two">
          ${this._renderField('max_backups', 'Keep last', {
            optional: 'runs',
            type: 'number',
            min: 1,
            step: 1,
            hidden: !keepLast,
            disabled: !keepLast,
          })}
          ${this._renderField('backup_retention_days', 'Keep for', {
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
            ?disabled=${this._busy('backupPrune')}
            @click=${this._pruneBackups}
          >${icon('refresh')}${this._busy('backupPrune') ? 'Pruning…' : 'Prune backups now'}</button>
        </div>

        <div class="data-browser">
          <button
            class="data-browser-toggle"
            id="backupsCollapseBtn"
            type="button"
            aria-expanded=${this.backupsOpen ? 'true' : 'false'}
            aria-controls="backupsBody"
            @click=${this._toggleBackupsOpen}
          >
            <span class="data-browser-title">Browse snapshots</span>
            <span class="muted" id="backupsSummary">${summary}</span>
            <span class="data-browser-chevron">${icon('chevronDown')}</span>
          </button>
          <div class="data-browser-body" id="backupsBody" ?hidden=${!this.backupsOpen}>
            <div class="inline-actions">
              <button
                class="btn btn-small btn-secondary"
                id="backupsRefreshBtn"
                type="button"
                ?disabled=${this._busy('backupsRefresh')}
                @click=${this._refreshBackupList}
              >${icon('refresh')}Refresh</button>
            </div>
            <div class="backups-error" id="backupsError" ?hidden=${!this.backupsError}>
              ${this.backupsError ? 'Could not load backups: ' + this.backupsError : ''}
            </div>
            <div class="backups-list" id="backupsList">
              ${runs.map((run: any) => {
                const snapshots = run.snapshots || [];
                const collapsed = Boolean(this.collapsedBackupRuns[run.name]);
                const selectedNames = snapshots
                  .filter((snapshot: any) => this.backupChecks[`${run.name}|${snapshot.name}`])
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
                        @click=${() => this._toggleBackupRun(run.name)}
                      >${icon('chevronDown')}<span class="backup-run-name">${displayName}</span></button>
                      <div class="backup-run-meta">
                        <span>${runDate(run.created_at)}</span>
                        <span>${snapshots.length} snapshot${snapshots.length === 1 ? '' : 's'}</span>
                        <span>${formatBytes(run.bytes || 0)}</span>
                      </div>
                      <div class="backup-run-actions">
                        <button class="link-btn" type="button" data-copy-path=${run.path} @click=${() => this._copyPath(String(run.path))}>Copy path</button>
                        ${!run.loose
                          ? html`<button
                              class="btn btn-small btn-danger"
                              type="button"
                              data-backup-delete-run
                              data-run=${run.name}
                              @click=${() => this._confirmDeleteBackupRun(run.name)}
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
                                .checked=${Boolean(this.backupChecks[key])}
                                aria-label=${'Select ' + snapshot.name}
                                @change=${(e: Event) =>
                                  this._setBackupCheck(key, (e.target as HTMLInputElement).checked)}
                              >
                            </label>
                            <div class="backup-snapshot-main">
                              <span class="backup-snapshot-name">${snapshot.name}</span>
                              <span class="backup-snapshot-meta">${runDate(snapshot.modified_at)} · ${
                                snapshot.files || 0
                              } file${snapshot.files === 1 ? '' : 's'} · ${formatBytes(snapshot.bytes || 0)}</span>
                            </div>
                            <span class="backup-badge ${snapshot.format === 'zip' ? 'is-current' : ''}">${this._backupFormatLabel(snapshot)}</span>
                            <div class="backup-snapshot-actions">
                              <button class="link-btn" type="button" data-copy-path=${snapshot.path} @click=${() => this._copyPath(String(snapshot.path))}>Copy path</button>
                              <button
                                class="link-btn"
                                type="button"
                                data-backup-restore
                                data-run=${run.name}
                                data-snapshot=${snapshot.name}
                                @click=${() => this._openBackupRestoreModal(run.name, snapshot.name)}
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
                          @click=${() => this._confirmDeleteBackupSnapshots(run.name, selectedNames)}
                        >${selectedCount ? `Delete selected (${selectedCount})` : 'Delete selected'}</button>
                      </div>
                    </div>
                  </article>
                `;
              })}
            </div>
            <div class="empty backup-empty" id="backupsEmpty" ?hidden=${!this.backups || runs.length !== 0}>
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
      </section>
    `;
  }

  private _renderPerformanceSection() {
    return html`
      <section class="card settings-card" id="settings-performance">
        <div class="card-head">
          <div>
            <h2>Performance</h2>
            <p class="muted">Opt-in telemetry for the app, the local AI, and the host.</p>
          </div>
        </div>
        ${this._renderSwitch(
          'perf_enabled',
          'Track performance',
          'Samples CPU, memory, GPU, temperatures, and disk I/O in the background and shows a Performance tab. Off by default; no database is created until you enable it.'
        )}
        <div class="field-grid two">
          ${this._renderField('perf_sample_seconds', 'Sample every', {
            optional: 'seconds',
            type: 'number',
            min: 1,
            max: 3600,
            step: 1,
            fieldHint: '1–3600 seconds. 5 seconds is a good balance.',
          })}
          ${this._renderField('perf_history_days', 'Keep', {
            optional: 'days of history',
            type: 'number',
            min: 1,
            max: 3650,
            step: 1,
            fieldHint: 'Older samples are pruned automatically.',
          })}
        </div>
        ${this._renderField('perf_max_mb', 'Storage cap', {
          optional: 'MB',
          type: 'number',
          min: 0,
          max: 100000,
          step: 1,
          fieldHint: '0 = no size cap. The oldest samples are dropped first.',
        })}
        <h3 class="settings-subhead">What to sample</h3>
        <div class="perf-track-grid">
          ${this._renderSwitch(
            'perf_track_ai',
            'AI processes',
            'RSS and CPU for llama.cpp and agent subprocesses.',
            { track: true }
          )}
          ${this._renderSwitch(
            'perf_track_gpu',
            'GPU',
            html`Utilisation, VRAM, and temperature via <code>nvidia-smi</code> or sysfs.`,
            { track: true }
          )}
          ${this._renderSwitch(
            'perf_track_power',
            'Power',
            'GPU watts plus RAPL package energy when readable.',
            { track: true }
          )}
          ${this._renderSwitch(
            'perf_track_temps',
            'Temperatures',
            html`CPU, GPU, and NVMe sensors from <code>/sys/class/hwmon</code>.`,
            { track: true }
          )}
          ${this._renderSwitch(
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
      </section>
    `;
  }

  private _renderPluginField(pluginId: string, field: PluginConfigField, descriptor: PluginDescriptor) {
    const key = field.key;
    const draft = this.pluginDrafts[pluginId] || {};
    const config = descriptor.config || {};
    const value = draft[key];
    const hint = field.description
      ? html`<button
          type="button"
          class="info-dot"
          data-hint=${field.description}
          title=${field.description}
          aria-label=${'About ' + (field.label || key)}
        >i</button>`
      : nothing;
    const label = html`<span>${field.label || key}${field.optional ? html` <em>optional</em>` : nothing}${hint}</span>`;
    if (field.type === 'switch') {
      return html`
        <div class="switch-row compact">
          <div>
            <strong>${field.label || key}${hint}</strong>
          </div>
          <label class="switch">
            <input
              type="checkbox"
              data-plugin-field=${key}
              .checked=${Boolean(value)}
              aria-label=${field.label || key}
              @change=${(e: Event) =>
                this._setPluginDraft(pluginId, key, (e.target as HTMLInputElement).checked)}
            >
            <span></span>
          </label>
        </div>
      `;
    }
    if (field.type === 'secret_textarea') {
      const placeholder = config[key + '__set']
        ? 'Saved secret — leave blank to keep'
        : 'Optional secret';
      return html`
        <label class="field">
          ${label}
          <textarea
            data-plugin-field=${key}
            rows="3"
            placeholder=${placeholder}
            spellcheck="false"
            .value=${String(value ?? '')}
            @input=${(e: Event) =>
              this._setPluginDraft(pluginId, key, (e.target as HTMLTextAreaElement).value)}
          ></textarea>
        </label>
      `;
    }
    if (field.type === 'textarea') {
      return html`
        <label class="field">
          ${label}
          <textarea
            data-plugin-field=${key}
            rows="3"
            spellcheck="false"
            .value=${String(value ?? '')}
            @input=${(e: Event) =>
              this._setPluginDraft(pluginId, key, (e.target as HTMLTextAreaElement).value)}
          ></textarea>
        </label>
      `;
    }
    if (field.type === 'select') {
      return html`
        <label class="field">
          ${label}
          <select
            data-plugin-field=${key}
            @change=${(e: Event) =>
              this._setPluginDraft(pluginId, key, (e.target as HTMLSelectElement).value)}
          >
            ${(field.options || []).map(
              (option) =>
                html`<option
                  value=${option.value}
                  .selected=${String(option.value) === String(value ?? '')}
                >${option.label}</option>`
            )}
          </select>
        </label>
      `;
    }
    const type = field.type === 'secret' ? 'password' : field.type === 'number' ? 'number' : 'text';
    const placeholder =
      field.type === 'secret'
        ? config[key + '__set']
          ? 'Saved secret — leave blank to keep'
          : 'Optional secret'
        : '';
    const inputValue = field.type === 'secret' ? '' : String(value ?? '');
    return html`
      <label class="field">
        ${label}
        <input
          type=${type}
          data-plugin-field=${key}
          .value=${inputValue}
          placeholder=${placeholder}
          spellcheck="false"
          @input=${(e: Event) =>
            this._setPluginDraft(pluginId, key, (e.target as HTMLInputElement).value)}
        >
      </label>
    `;
  }

  private _renderPluginConfigInner(descriptor: PluginDescriptor) {
    const pluginId = descriptor.id;
    const busyTest = this._busy(`plugin:${pluginId}:test`);
    const busySave = this._busy(`plugin:${pluginId}:save`);
    const probe = this.pluginProbeLines[pluginId];
    return html`
      <div class="plugin-config-form">
        ${(descriptor.config_schema || []).map((field) => this._renderPluginField(pluginId, field, descriptor))}
      </div>
      <div class="inline-actions">
        ${(descriptor.config_actions || []).map((action) => {
          const busy = this._busy(`plugin:${pluginId}:action:${action.id}`);
          return html`
            <button
              class="btn btn-secondary btn-small"
              type="button"
              data-plugin-action=${action.id}
              ?disabled=${busy}
              @click=${() => this._runPluginAction(pluginId, action.id)}
            >${busy ? 'Sending…' : action.label || action.id}</button>
          `;
        })}
        <button
          class="btn btn-secondary btn-small"
          type="button"
          data-plugin-test
          ?disabled=${busyTest || busySave}
          @click=${() => this._testPlugin(pluginId)}
        >${busyTest ? 'Testing…' : 'Test connection'}</button>
        <span class="spacer"></span>
        <button
          class="btn btn-secondary btn-small"
          type="button"
          data-plugin-collapse
          @click=${() => this._collapsePluginConfig(pluginId)}
        >Cancel</button>
        <button
          class="btn btn-primary btn-small"
          type="button"
          data-plugin-save
          ?disabled=${busySave}
          @click=${() => this._savePluginConfig(pluginId)}
        >${busySave ? 'Saving…' : 'Save plugin settings'}</button>
      </div>
      <p
        class="hint plugin-probe ${probe && !probe.ok ? 'is-error' : ''}"
        ?hidden=${!probe}
        data-plugin-probe
      >${probe ? probe.text : ''}</p>
    `;
  }

  private _renderPluginRow(descriptor: PluginDescriptor) {
    const isService = descriptor.kind === 'service';
    const isModelSource = descriptor.kind === 'model_source';
    const isToolSource = descriptor.kind === 'tool_source';
    const kindLabel =
      descriptor.kind === 'workflow'
        ? 'Workflow'
        : descriptor.kind === 'importer'
        ? 'Importer'
        : isService
        ? 'Service'
        : isModelSource
        ? 'Model source'
        : isToolSource
        ? 'MCP'
        : 'Provider';
    const kindIcon =
      descriptor.kind === 'workflow'
        ? 'refresh'
        : descriptor.kind === 'importer'
        ? 'file'
        : isService
        ? 'monitor'
        : isModelSource
        ? 'download'
        : isToolSource
        ? 'terminal'
        : 'server';
    const badges = [
      descriptor.builtin ? 'Built-in' : descriptor.bundled ? 'Bundled' : 'Installed',
      kindLabel,
      'v' + (descriptor.version || '?'),
    ];
    if (!descriptor.healthy) badges.push('Error');
    else if (!descriptor.enabled) badges.push('Disabled');
    const configurable =
      !descriptor.builtin &&
      !!descriptor.config_schema &&
      descriptor.config_schema.length > 0 &&
      descriptor.id !== 'opencode';
    const canConfigureWhileDisabled = descriptor.kind === 'tool_source';
    const showConfig = configurable && (descriptor.enabled || canConfigureWhileDisabled);
    const open = showConfig && Boolean(this.openPluginPanels[descriptor.id]);
    let statusLine: TemplateResult | typeof nothing = nothing;
    if (isService && descriptor.enabled && descriptor.id === 'command-review') {
      statusLine = this._commandReviewStatusLine(descriptor.status);
    } else if (isService && descriptor.enabled) {
      statusLine = this._serviceStatusLine(descriptor.status);
    } else if (isToolSource) {
      statusLine = this._toolSourceStatusLine(descriptor.status);
    }
    const probeLine = isToolSource ? this._probeStatusLine(descriptor.last_probe) : nothing;
    return html`
      <div
        class="plugin-row ${descriptor.healthy ? '' : 'is-error'} ${descriptor.enabled ? '' : 'is-disabled'}"
        data-plugin-row=${descriptor.id}
      >
        <div class="plugin-head">
          <span class="plugin-icon" aria-hidden="true">${icon(kindIcon)}</span>
          <div class="plugin-main">
            <div class="plugin-name-row">
              <strong>${descriptor.name}</strong>
              ${badges.map(
                (badge) =>
                  html`<span
                    class="plugin-badge ${badge === 'Error' ? 'is-error' : badge === 'Disabled' ? 'is-muted' : ''}"
                  >${badge}</span>`
              )}
            </div>
            <p>${descriptor.description || ''}</p>
            ${!descriptor.healthy && descriptor.error
              ? html`<p class="plugin-error">${icon('alert')}<span>${descriptor.error}</span></p>`
              : nothing}
            ${statusLine}
            ${probeLine}
            ${descriptor.id === 'opencode'
              ? html`<button class="link-btn" type="button" data-plugin-settings="1" @click=${this._opencodePluginSettings}>Configure in Settings</button>`
              : nothing}
          </div>
          <div class="plugin-actions">
            ${isModelSource
              ? html`<button
                  class="btn btn-small btn-secondary"
                  type="button"
                  data-model-browse=${descriptor.id}
                  ?disabled=${!descriptor.enabled}
                  @click=${this._browseModels}
                >Browse</button>`
              : nothing}
            ${configurable && showConfig
              ? html`<button
                  class="btn btn-small btn-secondary"
                  type="button"
                  data-plugin-expand=${descriptor.id}
                  aria-expanded=${open ? 'true' : 'false'}
                  @click=${() => this._togglePluginPanel(descriptor.id)}
                >${open ? 'Close' : 'Configure'}</button>`
              : nothing}
            ${!descriptor.builtin
              ? html`<label class="switch" title="Enable plugin">
                  <input
                    type="checkbox"
                    data-plugin-toggle=${descriptor.id}
                    .checked=${descriptor.enabled}
                    aria-label=${'Enable ' + descriptor.name}
                    @change=${(e: Event) => {
                      const input = e.target as HTMLInputElement;
                      this._togglePlugin(descriptor.id, input.checked, input);
                    }}
                  >
                  <span></span>
                </label>`
              : nothing}
          </div>
        </div>
        ${configurable
          ? html`<div class="plugin-config" data-plugin-config-panel=${descriptor.id} ?hidden=${!open}>
              ${open ? this._renderPluginConfigInner(descriptor) : nothing}
            </div>`
          : nothing}
      </div>
    `;
  }

  private _renderPluginErrorBanner(plugins: PluginDescriptor[], id = 'pluginErrors') {
    const failed = plugins.filter((plugin) => !plugin.healthy);
    return html`
      <div class="app-error" id=${id} ?hidden=${failed.length === 0}>
        ${icon('alert')}
        <span id=${id + 'Text'}>
          ${failed.map(
            (plugin, index) =>
              html`${index > 0 ? ' ' : ''}<button
                class="link-btn"
                type="button"
                data-plugin-goto=${plugin.id}
                @click=${() => this._gotoPlugin(plugin.id)}
              >${plugin.id}${plugin.error ? ': ' + plugin.error : ''}</button>`
          )}
        </span>
      </div>
    `;
  }

  private _renderPluginsSection() {
    const plugins = (this.pluginList || []).filter((plugin) => plugin.kind !== 'tool_source');
    const collapseTitle = this.pluginsCollapsed
      ? 'Expand plugins settings'
      : 'Collapse plugins settings';
    return html`
      <section class="card settings-card" id="settings-plugins">
        <div class="card-head">
          <div>
            <h2>Plugins</h2>
            <p class="muted">Enable, configure, and inspect extensions.</p>
          </div>
          <button
            class="icon-btn"
            id="pluginsCollapseBtn"
            type="button"
            aria-expanded=${!this.pluginsCollapsed}
            aria-controls="pluginsBody"
            aria-label=${collapseTitle}
            title=${collapseTitle}
            @click=${this._togglePluginsCollapsed}
          >${icon(this.pluginsCollapsed ? 'chevronDown' : 'chevronUp')}</button>
        </div>

        <div id="pluginsBody" ?hidden=${this.pluginsCollapsed}>
          ${this._renderPluginErrorBanner(plugins)}

          ${PLUGIN_KINDS.map((spec) => {
            const items = plugins.filter((plugin) => plugin.kind === spec.kind);
            return html`
              <section class="card plugins-card">
                <div class="card-head">
                  <div>
                    <h2>${spec.heading}</h2>
                    <p class="muted">${spec.description}</p>
                  </div>
                </div>
                <div class="plugin-list" id=${spec.root}>
                  ${items.length
                    ? items.map((plugin) => this._renderPluginRow(plugin))
                    : html`<div class="empty compact"><p>${spec.empty}</p></div>`}
                </div>
              </section>
            `;
          })}

          <div class="card-foot">
            <button
              class="btn btn-small btn-secondary"
              id="pluginsFolderBtn"
              type="button"
              @click=${this._copyPluginsFolder}
            >${icon('folder')}Plugins folder</button>
            <button
              class="btn btn-small btn-secondary"
              id="pluginsReloadBtn"
              type="button"
              ?disabled=${this._busy('pluginsReload')}
              @click=${this._reloadPlugins}
            >${icon('refresh')}Reload plugins</button>
          </div>
          <p class="hint plugins-hint">
            Drop a plugin folder into <code>plugins/</code> with a <code>plugin.json</code> manifest,
            then press Reload. Plugins are trusted local Python code.
          </p>
        </div>
      </section>
    `;
  }

  private _renderMcpsSection() {
    const plugins = (this.pluginList || []).filter((plugin) => plugin.kind === 'tool_source');
    return html`
      <section class="card settings-card" id="settings-mcps">
        <div class="card-head">
          <div>
            <h2>MCPs</h2>
            <p class="muted">
              MCP servers that add tools to the local agent loop (llama.cpp and Local API engines).
            </p>
          </div>
        </div>

        ${this._renderPluginErrorBanner(plugins, 'mcpErrors')}
        <div class="plugin-list" id="pluginToolSources">
          ${plugins.length
            ? plugins.map((plugin) => this._renderPluginRow(plugin))
            : html`<div class="empty compact"><p>No MCP servers installed.</p></div>`}
        </div>

        <div class="card-foot">
          <button
            class="btn btn-small btn-secondary"
            id="mcpsFolderBtn"
            type="button"
            @click=${this._copyPluginsFolder}
          >${icon('folder')}Plugins folder</button>
          <button
            class="btn btn-small btn-secondary"
            id="mcpsReloadBtn"
            type="button"
            ?disabled=${this._busy('pluginsReload')}
            @click=${this._reloadPlugins}
          >${icon('refresh')}Reload plugins</button>
        </div>
        <p class="hint plugins-hint">
          Drop an MCP plugin folder into <code>plugins/</code> with a <code>plugin.json</code>
          manifest, then press Reload. Plugins are trusted local Python code.
        </p>
      </section>
    `;
  }

  private async _loadDiagnostics() {
    if (this.diagnosticsLoading) return;
    this.diagnosticsLoading = true;
    this.diagnosticsError = '';
    try {
      this.diagnostics = await api.getDiagnosticsSummary();
    } catch (error: any) {
      this.diagnosticsError = error?.message || 'Could not load diagnostics.';
    } finally {
      this.diagnosticsLoading = false;
    }
  }

  private _resetDiagnostics() {
    this._openConfirm({
      title: 'Reset local diagnostics?',
      text: 'Delete all locally stored diagnostic events. This cannot be undone and does not affect runs or settings.',
      confirm: 'Reset diagnostics',
      danger: true,
      onConfirm: async () => {
        const data = await api.resetDiagnostics();
        this.diagnostics = data;
        toast('Local diagnostics reset.', 'success');
      },
    });
  }

  private async _exportDiagnostics() {
    try {
      const data = await api.exportDiagnostics();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'handoff-diagnostics.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Diagnostics exported.', 'success');
    } catch (error: any) {
      toast(error?.message || 'Could not export diagnostics.', 'error');
    }
  }

  private _renderDiagnosticsSection() {
    const diag = this.diagnostics;
    const enabled = diag?.enabled === true && this._checked('diagnostics_enabled');
    const totals = diag?.totals || {};
    const js = diag?.js || {};
    const apiInfo = diag?.api || {};
    const tabs = diag?.tabs || {};
    const sessions = diag?.sessions || {};
    const actions = diag?.actions || {};
    const timings = diag?.timings || {};
    const perf = diag?.performance;
    const privacy = diag?.privacy || 'Stored only on this machine in data/diagnostics.db. No prompts, file contents, request bodies, query strings, or model data are recorded.';
    const statusCounts = apiInfo.errors_by_status || {};
    const statusKeys = Array.from(new Set(['401', '404', '409', '500', ...Object.keys(statusCounts).sort()]));
    const jsRecent = Array.isArray(js.recent) ? js.recent : [];
    const apiRecent = Array.isArray(apiInfo.recent_errors) ? apiInfo.recent_errors : [];
    const actionRecent = Array.isArray(actions.recent_failures) ? actions.recent_failures : [];
    const actionRows = Array.isArray(actions.by_name) ? actions.by_name : [];
    const tabViews = tabs.views || {};
    const tabDurations = tabs.durations || {};
    const tabNames = Array.from(new Set([...Object.keys(tabViews), ...Object.keys(tabDurations)]));
    const pageLoad = timings.page_load?.latest || null;
    const perfEnabled = perf?.enabled === true;
    const perfAverages = perf?.averages || {};
    const perfToday = perf?.totals?.today || {};
    return html`
      <section class="card settings-card" id="settings-diagnostics">
        <div class="card-head">
          <div>
            <h2>Diagnostics</h2>
            <p class="muted">Local, opt-in product diagnostics. Nothing is sent off this machine.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-small btn-secondary" type="button" ?disabled=${this.diagnosticsLoading} @click=${() => this._loadDiagnostics()}>
              ${icon('refresh')}Refresh
            </button>
            <button class="btn btn-small btn-secondary" type="button" ?disabled=${!enabled} @click=${() => this._exportDiagnostics()}>
              ${icon('download')}Export JSON
            </button>
            <button class="btn btn-small btn-danger" type="button" ?disabled=${!enabled} @click=${() => this._resetDiagnostics()}>
              Reset
            </button>
          </div>
        </div>
        ${this._renderSwitch(
          'diagnostics_enabled',
          'Save local diagnostics',
          'Opt-in, local-only collection of JavaScript errors, API error counts, tab/session usage, action failures, and timing summaries. Off by default; no database is created until enabled.'
        )}
        <div class="diag-note">
          <strong>Privacy:</strong> ${privacy}
          Diagnostics never include prompts, handoff contents, file contents, request bodies, query strings, cookies, or model payloads. Turning this off stops collection and clears unsent client diagnostics.
        </div>
        ${this.diagnosticsLoading && !diag
          ? html`<p class="hint">Loading diagnostics…</p>`
          : this.diagnosticsError
            ? html`<div class="app-error"><span>${this.diagnosticsError}</span><button class="btn btn-small" type="button" @click=${() => this._loadDiagnostics()}>Retry</button></div>`
            : !enabled
              ? html`<p class="hint">Local diagnostics are off. Enable them above and save settings to start collecting.</p>`
              : diag
                ? html`
                    <div class="diag-grid">
                      <div class="system-row">
                        <span>JS errors</span>
                        <strong>${Number(js.total || 0)} total</strong>
                      </div>
                      <div class="system-row">
                        <span>API errors</span>
                        <strong>${Number(apiInfo.error_total || 0)} total</strong>
                      </div>
                      <div class="system-row">
                        <span>Action failures</span>
                        <strong>${Number(actions.failure || 0)} / ${Number(actions.total || 0)}</strong>
                      </div>
                      <div class="system-row">
                        <span>Sessions</span>
                        <strong>${Number(sessions.starts || 0)} · ${diagMs(sessions.avg_ms)} avg</strong>
                      </div>
                    </div>
                    <div class="diag-grid">
                      <div class="diag-block">
                        <h3>JS errors <em>${Number(js.errors || 0)} errors · ${Number(js.rejections || 0)} rejections</em></h3>
                        <div class="diag-list">
                          ${jsRecent.length
                            ? jsRecent.map((entry: any) => html`
                                <div class="diag-item">
                                  <strong>${entry.name || entry.kind}</strong>
                                  <span>${entry.message || '(no message)'}</span>
                                  <span>${diagTime(entry.ts)} · ${entry.kind}</span>
                                </div>
                              `)
                            : html`<span class="hint">No JavaScript errors recorded.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>API errors <em>${Number(apiInfo.error_total || 0)} total</em></h3>
                        <div class="diag-statuses">
                          ${statusKeys.map((status) => html`
                            <span class="diag-status ${Number(statusCounts[status] || 0) ? 'is-bad' : ''}">
                              ${status}: ${Number(statusCounts[status] || 0)}
                            </span>
                          `)}
                        </div>
                        <div class="diag-list">
                          ${apiRecent.length
                            ? apiRecent.map((entry: any) => html`
                                <div class="diag-item">
                                  <strong>${entry.method} ${entry.route} → ${entry.status}</strong>
                                  <span>${diagTime(entry.ts)}${entry.duration_ms != null ? ` · ${diagMs(entry.duration_ms)}` : ''}</span>
                                </div>
                              `)
                            : html`<span class="hint">No API errors recorded.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>Tab &amp; session usage <em>${Number(sessions.starts || 0)} sessions</em></h3>
                        <div class="diag-row"><span>Completed session time</span><strong>${diagMs(sessions.total_ms)}</strong></div>
                        <div class="diag-row"><span>Average session</span><strong>${diagMs(sessions.avg_ms)}</strong></div>
                        <div class="diag-list">
                          ${tabNames.length
                            ? tabNames.map((tab) => html`
                                <div class="diag-row">
                                  <span>${tab}</span>
                                  <strong>${Number(tabViews[tab] || 0)} views · ${diagMs(tabDurations[tab]?.total_ms)}</strong>
                                </div>
                              `)
                            : html`<span class="hint">No tab usage recorded yet.</span>`}
                        </div>
                      </div>
                      <div class="diag-block">
                        <h3>Action failures <em>${Number(actions.success || 0)} ok · ${Number(actions.failure || 0)} failed</em></h3>
                        <div class="diag-list">
                          ${actionRows.length
                            ? actionRows.map((entry: any) => html`
                                <div class="diag-row">
                                  <span>${entry.name}</span>
                                  <strong>${Number(entry.failure || 0)} failed / ${Number(entry.total || 0)} · ${diagMs(entry.avg_ms)} avg</strong>
                                </div>
                              `)
                            : html`<span class="hint">No actions recorded yet.</span>`}
                        </div>
                        ${actionRecent.length
                          ? html`
                              <div class="diag-list">
                                ${actionRecent.slice(0, 6).map((entry: any) => html`
                                  <div class="diag-item">
                                    <strong>${entry.name}: ${entry.message || 'failed'}</strong>
                                    <span>${diagTime(entry.ts)}${entry.duration_ms != null ? ` · ${diagMs(entry.duration_ms)}` : ''}</span>
                                  </div>
                                `)}
                              </div>
                            `
                          : nothing}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>Performance summary timings</h3>
                      <div class="diag-grid" style="margin:0">
                        <div class="diag-row"><span>API requests</span><strong>${diagMs(timings.api?.avg_ms)} avg · ${diagMs(timings.api?.max_ms)} max (${Number(timings.api?.count || 0)})</strong></div>
                        <div class="diag-row"><span>Client actions</span><strong>${diagMs(timings.actions?.avg_ms)} avg · ${diagMs(timings.actions?.max_ms)} max (${Number(timings.actions?.count || 0)})</strong></div>
                        <div class="diag-row"><span>Tab dwell</span><strong>${diagMs(timings.tabs?.avg_ms)} avg · ${diagMs(timings.tabs?.max_ms)} max (${Number(timings.tabs?.count || 0)})</strong></div>
                        <div class="diag-row"><span>Page load</span><strong>${pageLoad ? `${diagMs(pageLoad.duration_ms)} load · ${diagMs(pageLoad.ttfb_ms)} TTFB · ${diagMs(pageLoad.dom_ms)} DOM` : '—'}</strong></div>
                      </div>
                      ${perfEnabled
                        ? html`
                            <div class="diag-note">
                              Performance sampler: ${perf?.running ? 'running' : 'not running'} ·
                              ${Number(perf?.status?.samples || 0)} samples ·
                              today ${Number(perfToday.runs || 0)} run${Number(perfToday.runs || 0) === 1 ? '' : 's'} ·
                              avg CPU ${perfAverages.cpu_pct != null ? Number(perfAverages.cpu_pct).toFixed(1) + '%' : '—'} ·
                              avg app RAM ${perfAverages.rss_bytes != null ? formatBytes(perfAverages.rss_bytes) : '—'} ·
                              avg GPU ${perfAverages.gpu_util != null ? Number(perfAverages.gpu_util).toFixed(0) + '%' : '—'} ·
                              avg KV ${perfAverages.kv_cache_pct != null ? Number(perfAverages.kv_cache_pct).toFixed(1) + '%' : '—'}
                            </div>
                          `
                        : html`<p class="hint">Performance tracking is off. Enable it in Settings → Performance to include sampler timings here.</p>`}
                    </div>
                    <p class="hint">
                      Stored events: ${Number(totals.events || 0)} · database ${formatBytes(Number(totals.db_bytes || 0))}${totals.last_event_at ? ` · last event ${diagTime(totals.last_event_at)}` : ''}
                    </p>
                  `
                : nothing}
      </section>
    `;
  }

  private _renderSystemSection() {
    const system = this.system;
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
      <section class="card settings-card" id="settings-system">
        <div class="card-head">
          <div>
            <h2>System</h2>
            <p class="muted">Version, local paths, and backup usage.</p>
          </div>
          <button
            class="btn btn-small btn-secondary"
            id="systemRefreshBtn"
            type="button"
            ?disabled=${this._busy('systemRefresh')}
            @click=${this._refreshSystem}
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
              @click=${() => this._copyField(dataPath)}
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
              @click=${() => this._copyField(backupsPath)}
            >${icon('copy')}</button>
          </div>
        </label>
      </section>
    `;
  }

  private _renderModal() {
    const modal = this.modal;
    if (!modal) return nothing;
    let title = '';
    let subtitle = '';
    let body: unknown = nothing;
    let footer: unknown = nothing;
    if (modal.kind === 'dirty-leave' || modal.kind === 'dirty-action') {
      title = 'Unsaved settings';
      subtitle = 'You have changes that have not been saved.';
      body = html`<p class="modal-text">Save them before leaving Settings, discard them, or stay here and keep editing.</p>`;
      footer = html`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-secondary"
          type="button"
          @click=${() => this._dirtyDialogDiscard(modal)}
        >Discard changes</button>
        <button
          class="btn btn-primary"
          type="button"
          ?disabled=${Boolean(modal.pending)}
          @click=${() => this._dirtyDialogSave(modal)}
        >${modal.pending ? 'Saving…' : 'Save & continue'}</button>
      `;
    } else if (modal.kind === 'confirm') {
      title = modal.title;
      body = html`<p class="modal-text">${modal.text}</p>`;
      footer = html`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn ${modal.danger ? 'btn-danger' : 'btn-primary'}"
          type="button"
          ?disabled=${Boolean(modal.pending)}
          @click=${this._confirmModalAction}
        >${modal.pending ? 'Working…' : modal.confirm}</button>
      `;
    } else if (modal.kind === 'profile-name') {
      title = 'Save model profile';
      body = html`
        <label class="field">
          <span>Profile name</span>
          <input
            type="text"
            data-modal-input
            spellcheck="false"
            placeholder="e.g. work-laptop"
            .value=${modal.nameValue}
            @input=${(e: Event) => {
              const current = this.modal;
              if (current && current.kind === 'profile-name') {
                this.modal = { ...current, nameValue: (e.target as HTMLInputElement).value };
              }
            }}
            @keydown=${(e: KeyboardEvent) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                this._confirmProfileName();
              }
            }}
          >
        </label>
        <p class="hint">
          Profiles fill the engine and model fields. They live in <code>data/model-profiles.json</code>,
          which git ignores.
        </p>
      `;
      footer = html`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-primary"
          type="button"
          ?disabled=${Boolean(modal.pending)}
          @click=${this._confirmProfileName}
        >${modal.pending ? 'Saving…' : 'Save profile'}</button>
      `;
    } else if (modal.kind === 'cli-preview') {
      title = 'Command preview';
      subtitle = 'The first handoff, with placeholders shell-quoted exactly as the runner does.';
      body = html`
        <pre class="code-block" id="commandPreview">${modal.command}</pre>
        <p class="hint">
          This preview does not execute anything. The real command substitutes the full handoff
          contents for <code>{content}</code>.
        </p>
      `;
      footer = html`<button class="btn btn-secondary" type="button" @click=${this._closeModal}>Close</button>`;
    } else if (modal.kind === 'llama-preview') {
      title = 'Command preview';
      subtitle = 'The llama-server command from the current Local llama.cpp settings.';
      body = html`
        <pre class="code-block" id="commandPreview">${modal.command}</pre>
        ${modal.missingBinary || modal.missingModel
          ? html`
              <p class="hint">
                ${modal.missingBinary && modal.missingModel
                  ? 'The llama-server binary and model paths are placeholders until you set them.'
                  : modal.missingBinary
                  ? 'The llama-server binary path is a placeholder until you set it.'
                  : 'The model path is a placeholder until you set it.'}
              </p>
            `
          : nothing}
        ${modal.skipped.length
          ? html`<p class="hint">
              This llama-server build does not support ${modal.skipped.join(', ')}; those flags are
              omitted.
            </p>`
          : nothing}
        <p class="hint">
          This preview does not launch anything. Host, port, alias, and server-owned flags are
          included exactly as the app passes them.
        </p>
      `;
      footer = html`<button class="btn btn-secondary" type="button" @click=${this._closeModal}>Close</button>`;
    } else if (modal.kind === 'backup-restore') {
      title = 'Restore snapshot?';
      subtitle = modal.snapshotName;
      body = html`
        <p class="modal-text">Restore this snapshot into your saved working directory?</p>
        <label class="field">
          <span>Target working directory</span>
          <input class="mono" .value=${modal.workdir} readonly>
        </label>
        <div class="safety-note is-warning">
          ${icon('alert')}<span>Files in the snapshot are overwritten. Files created after the snapshot and absent from it are left alone.</span>
        </div>
        <p class="hint">A pre-restore backup is created in <code>data/backups/</code> before anything is written.</p>
        <label class="backup-confirm">
          <input
            type="checkbox"
            id="restoreConfirm"
            .checked=${modal.confirmChecked}
            @change=${(e: Event) => {
              const current = this.modal;
              if (current && current.kind === 'backup-restore') {
                this.modal = {
                  ...current,
                  confirmChecked: (e.target as HTMLInputElement).checked,
                };
              }
            }}
          >
          <span>I understand that this overwrites files in the working directory.</span>
        </label>
      `;
      footer = html`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-danger"
          type="button"
          ?disabled=${!modal.confirmChecked || Boolean(modal.pending)}
          @click=${this._confirmRestoreBackup}
        >${modal.pending ? 'Restoring…' : 'Restore snapshot'}</button>
      `;
    }
    return html`
      <div
        class="modal-backdrop is-active"
        @mousedown=${(e: MouseEvent) => {
          if (e.target === e.currentTarget) this._closeModal();
        }}
      >
        <div
          class="modal is-active"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          aria-describedby=${ifDefined(subtitle ? 'modalSub' : undefined)}
          tabindex="-1"
        >
          <div class="modal-head">
            <div>
              <h2 id="modalTitle">${title}</h2>
              ${subtitle ? html`<p class="modal-sub" id="modalSub">${subtitle}</p>` : nothing}
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" @click=${this._closeModal}>
              ${icon('x')}
            </button>
          </div>
          <div class="modal-body" id="modalBody">${body}</div>
          <div class="modal-foot">${footer}</div>
        </div>
      </div>
    `;
  }

  render() {
    const dirty = this._isDirty();
    const engines = this._engineOptions();
    const resolved = this._resolveEngine(engines);
    const navItems = [
      { id: 'settings-engine', label: 'Engine' },
      { id: 'settings-workspace', label: 'Workspace' },
      { id: 'settings-sandbox', label: 'Sandbox & limits' },
      { id: 'settings-data', label: 'Data & backups' },
      { id: 'settings-performance', label: 'Performance' },
      { id: 'settings-diagnostics', label: 'Diagnostics' },
      { id: 'settings-plugins', label: 'Plugins' },
      { id: 'settings-mcps', label: 'MCPs' },
      { id: 'settings-system', label: 'System' },
    ];
    return html`
      <div class="page-head">
        <div>
          <p class="eyebrow">Settings</p>
          <h1>Configuration</h1>
          <p class="page-sub">Choose how handoffs run, where files live, and what is backed up.</p>
        </div>
        <label class="field" style="min-width:220px">
          <span>Runner configuration</span>
          <select @change=${this._onRunnerChange}>
            ${this.runnerOptions.map(
              (runner) => html`<option value=${runner.id} ?selected=${runner.id === this.runnerId}>
                ${runner.name}${runner.is_default ? ' (global default)' : ''}
              </option>`
            )}
          </select>
        </label>
      </div>

      <nav class="settings-nav" aria-label="Settings categories" role="tablist">
        ${navItems.map(
          (item) => html`
            <button
              type="button"
              role="tab"
              aria-selected=${this.activeSection === item.id ? 'true' : 'false'}
              class=${this.activeSection === item.id ? 'is-active' : ''}
              data-settings-jump=${item.id}
              @click=${() => this._jumpTo(item.id)}
            >${item.label}</button>
          `
        )}
      </nav>

      ${!this.loaded
        ? html`<div class="card"><p class="muted">Loading settings…</p></div>`
        : this.loadError
        ? html`
            <div class="app-error">
              ${icon('alert')}
              <span>${this.loadError}</span>
              <button class="btn btn-small btn-secondary" type="button" @click=${() => this._loadAll()}>Retry</button>
            </div>
          `
        : html`
            <form
              id="settingsForm"
              class="settings-grid"
              autocomplete="off"
              novalidate
              @submit=${this._onSubmit}
              @input=${this._onFormEvent}
              @change=${this._onFormEvent}
            >
              ${this._renderSavebar(dirty)}
              ${!this.runnerIsDefault
                ? html`
                    <div class="app-error" style="background:var(--surface-2);border:1px solid var(--border);color:var(--text);padding:10px 12px;border-radius:8px;">
                      <span>
                        Editing saved runner “${this.runnerOptions.find((runner) => runner.id === this.runnerId)?.name || this.runnerId}”.
                        Execution settings (engine, models, timeouts, approvals, llama.cpp, working folder) are stored on this runner.
                        Workspace import, backups, plugins, MCPs, performance, and system paths stay global.
                      </span>
                    </div>
                  `
                : nothing}
              ${this.activeSection === 'settings-engine'
                ? this._renderEngineSection(engines, resolved)
                : nothing}
              ${this.activeSection === 'settings-workspace' ? this._renderWorkspaceSection() : nothing}
              ${this.activeSection === 'settings-sandbox' ? this._renderSandboxSection() : nothing}
              ${this.activeSection === 'settings-data' ? this._renderDataSection() : nothing}
              ${this.activeSection === 'settings-performance'
                ? this._renderPerformanceSection()
                : nothing}
              ${this.activeSection === 'settings-diagnostics'
                ? this._renderDiagnosticsSection()
                : nothing}
              ${this.activeSection === 'settings-plugins' ? this._renderPluginsSection() : nothing}
              ${this.activeSection === 'settings-mcps' ? this._renderMcpsSection() : nothing}
              ${this.activeSection === 'settings-system' ? this._renderSystemSection() : nothing}
            </form>
          `}
      ${this._renderModal()}
    `;
  }
}
