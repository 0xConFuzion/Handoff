import { css } from 'lit';

/** All settings-panel styles (single shadow root for panel + section functions). */
export const settingsStyles = css`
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
