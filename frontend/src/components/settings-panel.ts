import { LitElement, html, css, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { api } from '../services/api';
import { toast } from '../services/toast';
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
import { prefGet, prefSet } from '../utils/prefs';
import { icon } from './settings/icons';
import { renderEngineSection } from './settings/engine';
import { renderWorkspaceSection } from './settings/workspace';
import { renderSandboxSection } from './settings/sandbox';
import { renderDataSection } from './settings/data';
import { renderPerformanceSection } from './settings/performance';
import { renderPluginsSection, renderMcpsSection } from './settings/plugins';
import { renderDiagnosticsSection } from './settings/diagnostics';
import { renderSystemSection } from './settings/system';
import type { EngineOption, SelectOption } from './settings/types';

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

  pollTimer?: number;
  pollInFlight = false;
  dirtyLeaveResolver?: (value: boolean) => void;
  seenInstallBinary = '';
  seenInstallError = '';
  installerInitialized = false;
  prevWorkspaceState = '';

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

  async _onRunnerChange(e: Event) {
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

  _busy(key: string): boolean {
    return Boolean(this.pending[key]);
  }

  _setBusy(key: string, value: boolean) {
    if (Boolean(this.pending[key]) === value) return;
    this.pending = { ...this.pending, [key]: value };
  }

  _val(key: string): string {
    return this.values[key] ?? '';
  }

  _checked(key: string): boolean {
    return this._val(key) === '1';
  }

  _formSchema(): SettingsField[] {
    return this.schema.filter((field) => field.key !== 'llama_variant' && field.key !== 'llama_tag');
  }

  _booleanKeys(): Set<string> {
    return new Set(this.schema.filter((field) => field.type === 'boolean').map((field) => field.key));
  }

  _buildValues(settings: Record<string, any> | null | undefined): Record<string, string> {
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

  _buildPayload(): Record<string, unknown> {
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

  _isDirty(): boolean {
    const saved = this.savedValues || {};
    const current = this.values || {};
    const keys = new Set([...Object.keys(saved), ...Object.keys(current)]);
    for (const key of keys) {
      if ((saved[key] ?? '') !== (current[key] ?? '')) return true;
    }
    return false;
  }

  _notifyPerfEnabled() {
    this.dispatchEvent(
      new CustomEvent('perf-enabled-changed', {
        detail: Boolean(this.meta?.perf_enabled),
        bubbles: true,
        composed: true,
      })
    );
  }

  _setValue(name: string, value: string) {
    if (this.values[name] === value) return;
    this.values = { ...this.values, [name]: value };
  }

  _pluginById(id: string): PluginDescriptor | undefined {
    return (this.pluginList || []).find((plugin) => plugin.id === id);
  }

  _hintDot(key: string) {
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

  _renderField(key: string, label: unknown, opts: FieldOpts = {}) {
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

  _renderSelect(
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

  _renderSwitch(key: string, strong: unknown, description: unknown, opts: SwitchOpts = {}) {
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

  async _loadAll() {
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

  _applySystem(data: any) {
    this.system = data;
    if (data?.sandbox) this.sandbox = data.sandbox;
    if (data?.gpu) this.gpu = data.gpu;
  }

  async _loadSystem(): Promise<boolean> {
    try {
      const data = await api.getSystem();
      this._applySystem(data);
      this._loadBackups();
      return true;
    } catch {
      return false;
    }
  }

  _applyModelProfiles(data: ModelProfilesData) {
    this.modelProfiles = data;
    const profiles = data.profiles || {};
    const chosen = this.selectedProfile;
    if (chosen && profiles[chosen]) return;
    if (data.active && profiles[data.active]) this.selectedProfile = data.active;
    else this.selectedProfile = '';
  }

  async _loadModelProfiles() {
    try {
      const data = await api.getModelProfiles();
      this._applyModelProfiles(data);
    } catch {
      /* Profiles are optional. */
    }
  }

  _startPolling() {
    if (this.pollTimer) return;
    this.pollTimer = window.setInterval(() => this._poll(), 1500);
  }

  async _poll() {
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

  async _loadOpenCodeModels(force = false): Promise<boolean> {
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

  async _refreshOpenCode() {
    this._setBusy('opencodeRefresh', true);
    const ok = await this._loadOpenCodeModels(true);
    this._setBusy('opencodeRefresh', false);
    if (ok) toast('Models refreshed.', 'success');
    else toast('Could not refresh OpenCode models.', 'error');
  }

  // -- GGUF model list -----------------------------------------------------

  async _loadGgufModels(force = false): Promise<boolean> {
    try {
      const data = await api.getGgufModels();
      this.ggufModels = data.models || [];
      return true;
    } catch (error: any) {
      if (force) toast(error?.message || 'Could not scan for models.', 'error');
      return false;
    }
  }

  async _refreshGguf() {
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

  async _loadApiModels() {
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

  _variantLabel(value: string): string {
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

  _platformText(): string {
    const gpu = this.installOptions?.gpu || this.gpu || this.system?.gpu || {};
    const bits: string[] = [];
    if (gpu.platform) bits.push(`${gpu.platform.os || ''} ${gpu.platform.arch || ''}`.trim());
    if (gpu.name) bits.push(String(gpu.name).split('\n')[0]);
    if (gpu.vram_mb) bits.push(`${Math.round(Number(gpu.vram_mb) / 1024)} GB VRAM`);
    if (gpu.vulkan) bits.push('Vulkan');
    if (gpu.rocm) bits.push('ROCm');
    return bits.filter(Boolean).join(' · ');
  }

  _formatSpeed(bytes: unknown): string {
    const value = Number(bytes) || 0;
    if (!value) return '';
    return ' · ' + formatBytes(value) + '/s';
  }

  async _loadLlamaInstallOptions(force = false) {
    try {
      const data = await api.getLlamaInstallOptions(force);
      this.installOptions = data;
      this.llamaInstallOptionsError = '';
      if (data?.gpu) this.gpu = data.gpu;
    } catch (error: any) {
      this.llamaInstallOptionsError = error?.message || 'Could not load llama.cpp install options.';
    }
  }

  async _loadInstallerStatus(initial = false) {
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

  _handleInstallerPoll(state: any) {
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

  _applyInstalledBinary(state: any) {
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

  _effectiveVariant(): string {
    const variants: any[] = this.installOptions?.variants || [];
    if (this.llamaVariant && variants.some((variant) => variant.id === this.llamaVariant)) {
      return this.llamaVariant;
    }
    const recommended = variants.find((variant) => variant.recommended);
    return recommended?.id || variants[0]?.id || '';
  }

  async _installLlama() {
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

  async _cancelLlamaInstall() {
    try {
      const data = await api.cancelLlamaInstall();
      this.installer = data || {};
      toast('Cancelling install…', 'info');
    } catch (error: any) {
      toast(error?.message || 'Could not cancel the install.', 'error');
    }
  }

  // -- llama.cpp server ----------------------------------------------------

  async _startLlama() {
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

  async _stopLlama() {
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

  async _previewLlamaCommand() {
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

  async _loadWorkspaceImport() {
    try {
      const data = await api.getWorkspaceImport();
      this._handleWorkspaceStatus(data);
    } catch {
      /* Leave the panel idle; the settings form still works. */
    }
  }

  _handleWorkspaceStatus(data: any) {
    const next = data || {};
    const prevState = this.prevWorkspaceState;
    this.prevWorkspaceState = next.state || '';
    if (JSON.stringify(next) !== JSON.stringify(this.workspaceImport)) this.workspaceImport = next;
    if (next.state === 'done' && prevState !== 'done') this._mirrorWorkspaceDone(next);
  }

  _mirrorWorkspaceDone(data: any) {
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

  async _startWorkspaceImport() {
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

  async _cancelWorkspaceImport() {
    try {
      const data = await api.cancelWorkspaceImport();
      this.workspaceImport = { ...this.workspaceImport, ...(data || {}) };
      this.prevWorkspaceState = data?.state || this.prevWorkspaceState;
    } catch (error: any) {
      toast(error?.message || 'Could not cancel the import.', 'error');
    }
  }

  _restoreWorkspaceBackup(path: string) {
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

  async _deleteWorkspaceBackup(path: string) {
    try {
      const data = await api.deleteWorkspaceImportBackup(path);
      this.workspaceImport = { ...this.workspaceImport, backups: data.backups || [] };
    } catch (error: any) {
      toast(error?.message || 'Could not delete the backup.', 'error');
    }
  }

  // -- backups -------------------------------------------------------------

  async _loadBackups(): Promise<boolean> {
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

  async _refreshBackupList() {
    this._setBusy('backupsRefresh', true);
    const ok = await this._loadBackups();
    this._setBusy('backupsRefresh', false);
    if (ok) toast('Backups refreshed.', 'success');
    else toast('Could not load backups.', 'error');
  }

  async _pruneBackups() {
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

  _backupFormatLabel(snapshot: any): string {
    if (snapshot.format === 'zip') return '.zip';
    if (snapshot.format === 'tar.gz') return 'legacy .tar.gz';
    return 'folder';
  }

  _setBackupCheck(key: string, checked: boolean) {
    this.backupChecks = { ...this.backupChecks, [key]: checked };
  }

  _toggleBackupRun(name: string) {
    this.collapsedBackupRuns = { ...this.collapsedBackupRuns, [name]: !this.collapsedBackupRuns[name] };
  }

  async _deleteBackupSelection(run: string, snapshots: string[] | null) {
    const data = await api.deleteBackups(run, snapshots ?? undefined);
    this.backups = data.backups;
    this.backupChecks = {};
    this.collapsedBackupRuns = {};
  }

  _confirmDeleteBackupRun(runName: string) {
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

  _confirmDeleteBackupSnapshots(runName: string, names: string[]) {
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

  _findBackupSnapshot(runName: string, snapshotName: string): any | null {
    const runs = (this.backups && this.backups.runs) || [];
    const run = runs.find((entry: any) => entry.name === runName);
    if (!run) return null;
    const snapshot = (run.snapshots || []).find((entry: any) => entry.name === snapshotName);
    return snapshot || null;
  }

  _openBackupRestoreModal(runName: string, snapshotName: string) {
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

  _confirmRestoreBackup = async () => {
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

  _renderStatusLine(text: string) {
    return html`<p class="hint plugin-status">${text}</p>`;
  }

  _serviceStatusLine(status: any) {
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

  _commandReviewStatusLine(status: any) {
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

  _toolSourceStatusLine(status: any) {
    if (!status) return nothing;
    const bits = [status.configured ? 'Configured' : 'Not configured'];
    if (status.transport) bits.push(status.transport);
    return this._renderStatusLine(bits.join(' · '));
  }

  _probeStatusLine(probe: any) {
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

  _initPluginDraft(descriptor: PluginDescriptor) {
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

  _setPluginDraft(pluginId: string, key: string, value: string | boolean) {
    const draft = this.pluginDrafts[pluginId];
    if (!draft) return;
    this.pluginDrafts = { ...this.pluginDrafts, [pluginId]: { ...draft, [key]: value } };
  }

  _collectPluginPayload(descriptor: PluginDescriptor): Record<string, unknown> {
    const draft = this.pluginDrafts[descriptor.id] || {};
    const payload: Record<string, unknown> = {};
    for (const field of descriptor.config_schema || []) {
      const key = field.key;
      const value = draft[key];
      payload[key] = field.type === 'switch' ? Boolean(value) : value == null ? '' : String(value);
    }
    return payload;
  }

  _expandPluginConfig(pluginId: string, options: { focus?: boolean } = {}) {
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

  _collapsePluginConfig(pluginId: string) {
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

  _togglePluginPanel(pluginId: string) {
    if (this.openPluginPanels[pluginId]) this._collapsePluginConfig(pluginId);
    else this._expandPluginConfig(pluginId);
  }

  _resetPluginPanels(onlyId?: string) {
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

  async _reloadPlugins() {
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

  async _togglePlugin(pluginId: string, enabled: boolean, input?: HTMLInputElement) {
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

  _copyPluginsFolder() {
    const path = (this.system?.paths?.base || '') + '/plugins';
    navigator.clipboard.writeText(path).then(
      () => toast('Plugins folder path copied.', 'success'),
      () => toast('Could not copy the plugins folder path.', 'error')
    );
  }

  _gotoPlugin(pluginId: string) {
    const row = (this.renderRoot as ShadowRoot).querySelector(`[data-plugin-row="${pluginId}"]`);
    if (row) row.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  _opencodePluginSettings() {
    this._jumpTo('settings-engine');
  }

  _browseModels() {
    this.dispatchEvent(
      new CustomEvent('navigate-tab', { detail: 'models', bubbles: true, composed: true })
    );
  }

  _configurePluginFromEngine(pluginId: string) {
    const openConfig = () => {
      this.activeSection = 'settings-plugins';
      this._expandPluginConfig(pluginId);
    };
    if (this._isDirty()) this._openDirtyActionDialog('settings', openConfig);
    else openConfig();
  }

  async _runPluginAction(pluginId: string, actionId: string) {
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

  async _testPlugin(pluginId: string) {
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

  async _savePluginConfig(pluginId: string) {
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

  async _previewCliCommand() {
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

  _profileHint(): string {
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

  _applyModelProfile(profile: ModelProfile) {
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

  _onProfileChange = (e: Event) => {
    const value = (e.target as HTMLSelectElement).value;
    this.selectedProfile = value;
    const profile = this.modelProfiles?.profiles?.[value];
    if (profile) this._applyModelProfile(profile);
  };

  _profilePayload(): { engine: string; settings: Record<string, string> } {
    const settings: Record<string, string> = {};
    for (const field of this._formSchema()) {
      settings[field.key] = this._val(field.key);
    }
    return { engine: this._val('engine') || '', settings };
  }

  _reloadProfiles = async () => {
    await this._loadModelProfiles();
  };

  _openProfileSaveModal = () => {
    this._openModal({ kind: 'profile-name', nameValue: '', pending: false });
  };

  _confirmProfileName = async () => {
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

  _updateProfile = async () => {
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

  _deleteProfile = () => {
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

  async _saveSettings(options: { silent?: boolean } = {}): Promise<boolean> {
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

  _discardSilent() {
    const values = this._buildValues(this.meta);
    this.values = values;
    this.savedValues = { ...values };
  }

  _discardSettings = () => {
    this._discardSilent();
    toast('Changes discarded.', 'info');
  };

  _onFormEvent = (e: Event) => {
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

  _onSubmit = (e: Event) => {
    e.preventDefault();
    this._saveSettings();
  };

  _onAutoApproveChange = (e: Event) => {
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

  _openDirtyActionDialog(nextTab: string, after?: () => void) {
    this._openModal({ kind: 'dirty-action', nextTab, after, pending: false });
  }

  _runDirtyActionAfter(modal: { nextTab: string; after?: () => void }) {
    if (modal.nextTab && modal.nextTab !== 'settings') {
      this.dispatchEvent(
        new CustomEvent('navigate-tab', { detail: modal.nextTab, bubbles: true, composed: true })
      );
    }
    if (modal.after) modal.after();
  }

  _finishDirtyLeave(result: boolean) {
    this.modal = null;
    const resolve = this.dirtyLeaveResolver;
    this.dirtyLeaveResolver = undefined;
    resolve?.(result);
  }

  _dirtyDialogDiscard = (modal: Extract<ModalState, { kind: 'dirty-leave' | 'dirty-action' }>) => {
    this._discardSilent();
    if (modal.kind === 'dirty-leave') {
      this._finishDirtyLeave(true);
    } else {
      this.modal = null;
      this._runDirtyActionAfter(modal);
    }
  };

  _dirtyDialogSave = async (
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

  _openModal(modal: ModalState) {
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

  _closeModal = () => {
    const modal = this.modal;
    if (modal && modal.kind === 'dirty-leave') {
      this._finishDirtyLeave(false);
      return;
    }
    this.modal = null;
  };

  _openConfirm(options: {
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

  _confirmModalAction = async () => {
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

  _onWindowKey = (e: KeyboardEvent) => {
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

  _onBeforeUnload = (e: BeforeUnloadEvent) => {
    if (this._isDirty()) {
      e.preventDefault();
      e.returnValue = '';
    }
  };

  // -- system --------------------------------------------------------------

  async _refreshSystem() {
    this._setBusy('systemRefresh', true);
    const ok = await this._loadSystem();
    this._setBusy('systemRefresh', false);
    if (ok) toast('System information refreshed.', 'success');
    else toast('Could not load system information.', 'error');
  }

  _copyPath(path: string) {
    navigator.clipboard.writeText(path).then(
      () => toast('Path copied.', 'success'),
      () => toast('Could not copy the path.', 'error')
    );
  }

  _copyField(value: string) {
    navigator.clipboard.writeText(value).then(
      () => toast('Path copied.', 'success'),
      () => toast('Could not copy the path.', 'error')
    );
  }

  // -- navigation helpers --------------------------------------------------

  _toggleEngineCollapsed() {
    this.engineCollapsed = !this.engineCollapsed;
    prefSet('hr-engine-open', this.engineCollapsed ? '0' : '1');
  }

  _togglePluginsCollapsed() {
    this.pluginsCollapsed = !this.pluginsCollapsed;
    prefSet('hr-plugins-open', this.pluginsCollapsed ? '0' : '1');
  }

  _toggleBackupsOpen() {
    this.backupsOpen = !this.backupsOpen;
    prefSet('hr-backups-open', this.backupsOpen ? '1' : '0');
  }

  async _jumpTo(sectionId: string) {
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

  _engineOptions(): EngineOption[] {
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

  _resolveEngine(engines: EngineOption[]): { engine: string; usable: boolean } {
    const saved = engines.find((option) => option.id === this._val('engine'));
    if (saved && !saved.disabled) return { engine: saved.id, usable: true };
    const preview = engines.find((option) => option.id === 'preview' && !option.disabled);
    const fallback = preview || engines.find((option) => !option.disabled) || null;
    return { engine: fallback ? fallback.id : this._val('engine'), usable: false };
  }

  _selectEngine(id: string) {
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

  _renderSavebar(dirty: boolean) {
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

  async _loadDiagnostics() {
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

  _resetDiagnostics() {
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

  async _exportDiagnostics() {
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

  _renderModal() {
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
                ? renderEngineSection(this, engines, resolved)
                : nothing}
              ${this.activeSection === 'settings-workspace' ? renderWorkspaceSection(this) : nothing}
              ${this.activeSection === 'settings-sandbox' ? renderSandboxSection(this) : nothing}
              ${this.activeSection === 'settings-data' ? renderDataSection(this) : nothing}
              ${this.activeSection === 'settings-performance'
                ? renderPerformanceSection(this)
                : nothing}
              ${this.activeSection === 'settings-diagnostics'
                ? renderDiagnosticsSection(this)
                : nothing}
              ${this.activeSection === 'settings-plugins' ? renderPluginsSection(this) : nothing}
              ${this.activeSection === 'settings-mcps' ? renderMcpsSection(this) : nothing}
              ${this.activeSection === 'settings-system' ? renderSystemSection(this) : nothing}
            </form>
          `}
      ${this._renderModal()}
    `;
  }
}
