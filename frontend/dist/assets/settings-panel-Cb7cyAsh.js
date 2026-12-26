import{$ as e,F as t,H as n,J as r,Q as i,R as a,U as o,W as s,X as c,Y as f,Z as u,et as d,l,nt as p,r as m,rt as h,s as g,t as _,tt as v,u as y,z as b}from"./index-BLanxqHC.js";import{t as x}from"./toast-YjA_9LuT.js";import{n as S,t as C}from"./prefs-DcheTJYc.js";import{t as w}from"./icons-SZaGOY18.js";var T=e=>e??v,E={eye:`<path d="M2.5 12S6 5.6 12 5.6 21.5 12 21.5 12 18 18.4 12 18.4 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,spark:`<path d="M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6z"/><path d="M18.5 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>`,terminal:`<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>`,chip:`<rect x="6" y="6" width="12" height="12" rx="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>`,server:`<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.1M7 16.5h.1"/>`,alert:`<path d="M12 3.5 2.8 20h18.4z"/><path d="M12 9v5M12 17.2v.1"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 10.5v6M12 7.4v.1"/>`,download:`<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 19.5h15"/>`,file:`<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/>`,monitor:`<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>`,refresh:`<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>`,folder:`<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4l2 2.2h9A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>`,copy:`<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>`,chevronDown:`<path d="m6 9 6 6 6-6"/>`,chevronUp:`<path d="m6 15 6-6 6 6"/>`,x:`<path d="M18 6 6 18M6 6l12 12"/>`},D=e=>w(e,E),O=[`cloning`,`backing-up`,`clearing`,`restoring`,`cancelling`],k=[{kind:`provider`,root:`pluginProviders`,heading:`Providers`,description:`Choose how handoffs reach a model. Built-in providers are locked on.`,label:`providers`,singular:`provider`,icon:`server`,empty:`No providers installed.`},{kind:`model_source`,root:`pluginModelSources`,heading:`Model sources`,description:`Where the Models tab browses and downloads GGUF files from.`,label:`model sources`,singular:`model source`,icon:`download`,empty:`No model sources installed.`},{kind:`importer`,root:`pluginImporters`,heading:`Importers`,description:`Turn documents into individual queue items. File writes and queue order stay core-owned.`,label:`importers`,singular:`importer`,icon:`file`,empty:`No importers installed.`},{kind:`workflow`,root:`pluginWorkflows`,heading:`Workflows`,description:`Hooks that run before or after each handoff. Queue order stays core-owned.`,label:`workflows`,singular:`workflow`,icon:`refresh`,empty:`No workflows installed.`},{kind:`service`,root:`pluginServices`,heading:`Services`,description:`Background workers that keep running beside the app, such as the watchdog. Their options only appear while enabled.`,label:`services`,singular:`service`,icon:`monitor`,empty:`No services installed.`}];function A(e,t){let n=t.kind===`service`,r=t.kind===`model_source`,i=t.kind===`tool_source`,a=t.kind===`workflow`?`Workflow`:t.kind===`importer`?`Importer`:n?`Service`:r?`Model source`:i?`MCP`:`Provider`,o=t.kind===`workflow`?`refresh`:t.kind===`importer`?`file`:n?`monitor`:r?`download`:i?`terminal`:`server`,s=[t.builtin?`Built-in`:t.bundled?`Bundled`:`Installed`,a,`v`+(t.version||`?`)];t.healthy?t.enabled||s.push(`Disabled`):s.push(`Error`);let c=!t.builtin&&!!t.config_schema&&t.config_schema.length>0&&t.id!==`opencode`,f=t.kind===`tool_source`,u=c&&(t.enabled||f),d=u&&!!e.openPluginPanels[t.id],l=v;n&&t.enabled&&t.id===`command-review`?l=e._commandReviewStatusLine(t.status):n&&t.enabled?l=e._serviceStatusLine(t.status):i&&(l=e._toolSourceStatusLine(t.status));let m=i?e._probeStatusLine(t.last_probe):v;return p`
    <div
      class="plugin-row ${t.healthy?``:`is-error`} ${t.enabled?``:`is-disabled`}"
      data-plugin-row=${t.id}
    >
      <div class="plugin-head">
        <span class="plugin-icon" aria-hidden="true">${D(o)}</span>
        <div class="plugin-main">
          <div class="plugin-name-row">
            <strong>${t.name}</strong>
            ${s.map(e=>p`<span
                  class="plugin-badge ${e===`Error`?`is-error`:e===`Disabled`?`is-muted`:``}"
                >${e}</span>`)}
          </div>
          <p>${t.description||``}</p>
          ${!t.healthy&&t.error?p`<p class="plugin-error">${D(`alert`)}<span>${t.error}</span></p>`:v}
          ${l}
          ${m}
          ${t.id===`opencode`?p`<button class="link-btn" type="button" data-plugin-settings="1" @click=${e._opencodePluginSettings}>Configure in Settings</button>`:v}
        </div>
        <div class="plugin-actions">
          ${r?p`<button
                class="btn btn-small btn-secondary"
                type="button"
                data-model-browse=${t.id}
                ?disabled=${!t.enabled}
                @click=${e._browseModels}
              >Browse</button>`:v}
          ${c&&u?p`<button
                class="btn btn-small btn-secondary"
                type="button"
                data-plugin-expand=${t.id}
                aria-expanded=${d?`true`:`false`}
                @click=${()=>e._togglePluginPanel(t.id)}
              >${d?`Close`:`Configure`}</button>`:v}
          ${t.builtin?v:p`<label class="switch" title="Enable plugin">
                <input
                  type="checkbox"
                  data-plugin-toggle=${t.id}
                  .checked=${t.enabled}
                  aria-label=${`Enable `+t.name}
                  @change=${n=>{let r=n.target;e._togglePlugin(t.id,r.checked,r)}}
                >
                <span></span>
              </label>`}
        </div>
      </div>
      ${c?p`<div class="plugin-config" data-plugin-config-panel=${t.id} ?hidden=${!d}>
            ${d?function(e,t){let n=t.id,r=e._busy(`plugin:${n}:test`),i=e._busy(`plugin:${n}:save`),a=e.pluginProbeLines[n];return p`
    <div class="plugin-config-form">
      ${(t.config_schema||[]).map(r=>function(e,t,n,r){let i=n.key,a=e.pluginDrafts[t]||{},o=r.config||{},s=a[i],c=n.description?p`<button
        type="button"
        class="info-dot"
        data-hint=${n.description}
        title=${n.description}
        aria-label=${`About `+(n.label||i)}
      >i</button>`:v,f=p`<span>${n.label||i}${n.optional?p` <em>optional</em>`:v}${c}</span>`;if(n.type===`switch`)return p`
      <div class="switch-row compact">
        <div>
          <strong>${n.label||i}${c}</strong>
        </div>
        <label class="switch">
          <input
            type="checkbox"
            data-plugin-field=${i}
            .checked=${!!s}
            aria-label=${n.label||i}
            @change=${n=>e._setPluginDraft(t,i,n.target.checked)}
          >
          <span></span>
        </label>
      </div>
    `;if(n.type===`secret_textarea`){let n=o[i+`__set`]?`Saved secret — leave blank to keep`:`Optional secret`;return p`
      <label class="field">
        ${f}
        <textarea
          data-plugin-field=${i}
          rows="3"
          placeholder=${n}
          spellcheck="false"
          .value=${String(s??``)}
          @input=${n=>e._setPluginDraft(t,i,n.target.value)}
        ></textarea>
      </label>
    `}if(n.type===`textarea`)return p`
      <label class="field">
        ${f}
        <textarea
          data-plugin-field=${i}
          rows="3"
          spellcheck="false"
          .value=${String(s??``)}
          @input=${n=>e._setPluginDraft(t,i,n.target.value)}
        ></textarea>
      </label>
    `;if(n.type===`select`)return p`
      <label class="field">
        ${f}
        <select
          data-plugin-field=${i}
          @change=${n=>e._setPluginDraft(t,i,n.target.value)}
        >
          ${(n.options||[]).map(e=>p`<option
                value=${e.value}
                .selected=${String(e.value)===String(s??``)}
              >${e.label}</option>`)}
        </select>
      </label>
    `;let u=n.type===`secret`?`password`:n.type===`number`?`number`:`text`,d=n.type===`secret`?o[i+`__set`]?`Saved secret — leave blank to keep`:`Optional secret`:``,l=n.type===`secret`?``:String(s??``);return p`
    <label class="field">
      ${f}
      <input
        type=${u}
        data-plugin-field=${i}
        .value=${l}
        placeholder=${d}
        spellcheck="false"
        @input=${n=>e._setPluginDraft(t,i,n.target.value)}
      >
    </label>
  `}(e,n,r,t))}
    </div>
    <div class="inline-actions">
      ${(t.config_actions||[]).map(t=>{let r=e._busy(`plugin:${n}:action:${t.id}`);return p`
          <button
            class="btn btn-secondary btn-small"
            type="button"
            data-plugin-action=${t.id}
            ?disabled=${r}
            @click=${()=>e._runPluginAction(n,t.id)}
          >${r?`Sending…`:t.label||t.id}</button>
        `})}
      <button
        class="btn btn-secondary btn-small"
        type="button"
        data-plugin-test
        ?disabled=${r||i}
        @click=${()=>e._testPlugin(n)}
      >${r?`Testing…`:`Test connection`}</button>
      <span class="spacer"></span>
      <button
        class="btn btn-secondary btn-small"
        type="button"
        data-plugin-collapse
        @click=${()=>e._collapsePluginConfig(n)}
      >Cancel</button>
      <button
        class="btn btn-primary btn-small"
        type="button"
        data-plugin-save
        ?disabled=${i}
        @click=${()=>e._savePluginConfig(n)}
      >${i?`Saving…`:`Save plugin settings`}</button>
    </div>
    <p
      class="hint plugin-probe ${a&&!a.ok?`is-error`:``}"
      ?hidden=${!a}
      data-plugin-probe
    >${a?a.text:``}</p>
  `}(e,t):v}
          </div>`:v}
    </div>
  `}function j(e,t,n=`pluginErrors`){let r=t.filter(e=>!e.healthy);return p`
    <div class="app-error" id=${n} ?hidden=${r.length===0}>
      ${D(`alert`)}
      <span id=${n+`Text`}>
        ${r.map((t,n)=>p`${n>0?` `:``}<button
              class="link-btn"
              type="button"
              data-plugin-goto=${t.id}
              @click=${()=>e._gotoPlugin(t.id)}
            >${t.id}${t.error?`: `+t.error:``}</button>`)}
      </span>
    </div>
  `}function M(e){if(e==null||!Number.isFinite(Number(e)))return`—`;let t=Math.max(0,Number(e));return t<1e3?`${Math.round(t)} ms`:b(t)}function N(e){let t=Number(e);if(!Number.isFinite(t)||t<=0)return`—`;try{return o(new Date(t*1e3).toISOString())}catch{return`—`}}var P=h`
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
`,F=class extends _{render(){return p`<slot></slot>`}};F=m([e(`settings-section`)],F);var I=class extends d{constructor(...e){super(...e),this.schema=[],this.loaded=!1,this.loadError=``,this.values={},this.meta={},this.savedValues={},this.detected=[],this.llama={},this.sandbox=null,this.gpu=null,this.pluginList=[],this.pluginErrors=[],this.system=null,this.modelProfiles=null,this.selectedProfile=``,this.opencodeModels=[],this.opencodeAuth=[],this.opencodeTotal=0,this.opencodeError=``,this.opencodeLoading=!0,this.apiModels=[],this.ggufModels=[],this.installOptions=null,this.installer={},this.llamaVariant=``,this.llamaInstallOptionsError=``,this.workspaceImport={},this.workspaceRepoUrl=``,this.workspaceRepoBranch=``,this.backups=null,this.backupsError=``,this.backupsOpen=C(`hr-backups-open`,`0`)===`1`,this.collapsedBackupRuns={},this.backupChecks={},this.engineCollapsed=C(`hr-engine-open`,`1`)!==`1`,this.pluginsCollapsed=C(`hr-plugins-open`,`1`)!==`1`,this.openPluginPanels={},this.pluginDrafts={},this.pluginProbeLines={},this.pending={},this.modal=null,this.activeSection=`settings-engine`,this.initialSection=`settings-engine`,this.runnerId=`default`,this.runnerOptions=[],this.runnerIsDefault=!0,this.diagnostics=null,this.diagnosticsLoading=!1,this.diagnosticsError=``,this.pollInFlight=!1,this.seenInstallBinary=``,this.seenInstallError=``,this.installerInitialized=!1,this.prevWorkspaceState=``,this._confirmRestoreBackup=async()=>{let e=this.modal;if(e&&e.kind===`backup-restore`&&!e.pending&&e.confirmChecked){this.modal={...e,pending:!0};try{let t=await r.restoreBackup(e.run,e.snapshotName);this.backups=t.backups,this.backupChecks={},this.collapsedBackupRuns={},this.modal&&this.modal.kind===`backup-restore`&&(this.modal=null),x(`Restored ${e.snapshotName}.`,`success`)}catch(t){this.modal&&this.modal.kind===`backup-restore`&&(this.modal={...e,pending:!1}),x(t?.message||`Could not restore backup.`,`error`)}}},this._onProfileChange=e=>{let t=e.target.value;this.selectedProfile=t;let n=this.modelProfiles?.profiles?.[t];n&&this._applyModelProfile(n)},this._reloadProfiles=async()=>{await this._loadModelProfiles()},this._openProfileSaveModal=()=>{this._openModal({kind:`profile-name`,nameValue:``,pending:!1})},this._confirmProfileName=async()=>{let e=this.modal;if(!e||e.kind!==`profile-name`||e.pending)return;let t=e.nameValue||``;if(!t)this._closeModal();else{this.modal={...e,pending:!0};try{let e=await r.saveModelProfile(t,this._profilePayload());this._applyModelProfiles(e),this.modal&&this.modal.kind===`profile-name`&&(this.modal=null),x(`Profile saved successfully.`,`success`)}catch(t){this.modal&&this.modal.kind===`profile-name`&&(this.modal={...e,pending:!1}),x(`Failed to save profile: `+(t?.message||`Unknown error`),`error`)}}},this._updateProfile=async()=>{if(!this.selectedProfile)x(`Please select a profile to update.`,`info`);else{this._setBusy(`profileUpdate`,!0);try{let e=await r.saveModelProfile(this.selectedProfile,this._profilePayload());this._applyModelProfiles(e),x(`Profile updated successfully.`,`success`)}catch(e){x(`Failed to update profile: `+(e?.message||`Unknown error`),`error`)}finally{this._setBusy(`profileUpdate`,!1)}}},this._deleteProfile=()=>{if(!this.selectedProfile){x(`Please select a profile to delete.`,`info`);return}let e=this.selectedProfile;this._openConfirm({title:`Delete model profile?`,text:`Are you sure you want to delete the profile "${e}"?`,confirm:`Delete profile`,danger:!0,onConfirm:async()=>{try{let t=await r.deleteModelProfile(e);this._applyModelProfiles(t),x(`Profile deleted successfully.`,`success`)}catch(e){throw Error(`Failed to delete profile: `+(e?.message||`Unknown error`))}}})},this._discardSettings=()=>{this._discardSilent(),x(`Changes discarded.`,`info`)},this._onFormEvent=e=>{let t=e.target;if(!t)return;let n=t.name,r;n&&n!==`opencode_auto`&&(r=t instanceof HTMLInputElement&&t.type===`checkbox`?t.checked?`1`:`0`:t.value,this._setValue(n,r))},this._onSubmit=e=>{e.preventDefault(),this._saveSettings()},this._onAutoApproveChange=e=>{let t=e.target;t.checked?(t.checked=!1,this._openConfirm({title:`Enable auto-approve?`,text:`With --auto, the agent can modify files and run tools without asking for confirmation. Only enable this for handoffs you trust.`,confirm:`Enable auto-approve`,danger:!0,onConfirm:()=>{this._setValue(`opencode_auto`,`1`)}})):this._setValue(`opencode_auto`,`0`)},this._dirtyDialogDiscard=e=>{this._discardSilent(),e.kind===`dirty-leave`?this._finishDirtyLeave(!0):(this.modal=null,this._runDirtyActionAfter(e))},this._dirtyDialogSave=async e=>{if(e.pending)return;let t=e.kind,n={...e,pending:!0};this.modal=n;let r=await this._saveSettings({silent:!0}),i=this.modal;r?t===`dirty-leave`?i&&i.kind===`dirty-leave`&&this._finishDirtyLeave(!0):i&&i.kind===`dirty-action`&&(this.modal=null,this._runDirtyActionAfter(i)):i&&i.kind===t&&(this.modal={...n,pending:!1})},this._closeModal=()=>{let e=this.modal;e&&e.kind===`dirty-leave`?this._finishDirtyLeave(!1):this.modal=null},this._confirmModalAction=async()=>{let e=this.modal;if(!e||e.kind!==`confirm`||e.pending)return;let t={...e,pending:!0};this.modal=t;try{await e.onConfirm(),this.modal===t&&(this.modal=null)}catch(e){this.modal===t&&(this.modal={...t,pending:!1}),x(e?.message||`Action failed.`,`error`)}},this._onWindowKey=e=>{if(this.modal){if(e.key===`Escape`){e.preventDefault(),this._closeModal();return}if(e.key===`Tab`){let t=this.renderRoot,n=t.querySelector(`.modal`);if(!n)return;let r=Array.from(n.querySelectorAll(`button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`)).filter(e=>e.offsetParent!==null);if(!r.length){e.preventDefault();return}let i=r[0],a=r[r.length-1],o=t.activeElement;e.shiftKey&&o===i?(e.preventDefault(),a.focus()):!e.shiftKey&&o===a&&(e.preventDefault(),i.focus())}}else(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),this._saveSettings())},this._onBeforeUnload=e=>{this._isDirty()&&(e.preventDefault(),e.returnValue=``)}}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,this._onWindowKey),window.addEventListener(`beforeunload`,this._onBeforeUnload)}disconnectedCallback(){if(super.disconnectedCallback(),window.removeEventListener(`keydown`,this._onWindowKey),window.removeEventListener(`beforeunload`,this._onBeforeUnload),this.pollTimer&&=(window.clearInterval(this.pollTimer),void 0),this.dirtyLeaveResolver){let e=this.dirtyLeaveResolver;this.dirtyLeaveResolver=void 0,e(!1)}}updated(e){e.has(`initialSection`)&&this.initialSection&&this.activeSection!==this.initialSection&&(this.activeSection=this.initialSection,this.activeSection===`settings-diagnostics`&&this._loadDiagnostics())}async firstUpdated(){this.initialSection&&(this.activeSection=this.initialSection),await g(),this.runnerOptions=l.get().runners,this.runnerId=l.get().activeRunnerId||`default`;let e=this.runnerOptions.find(e=>e.id===this.runnerId);this.runnerIsDefault=!e||e.is_default,await this._loadAll(),this.activeSection===`settings-diagnostics`&&this._loadDiagnostics()}async _onRunnerChange(e){let t=e.target,n=t.value||`default`;if(n===this.runnerId)return;if(this._isDirty()&&!window.confirm(`Discard unsaved settings changes and switch runner configuration?`)){t.value=this.runnerId;return}y(n),this.runnerId=n;let r=this.runnerOptions.find(e=>e.id===n);this.runnerIsDefault=!r||r.is_default,await this._loadAll()}_busy(e){return!!this.pending[e]}_setBusy(e,t){!!this.pending[e]!==t&&(this.pending={...this.pending,[e]:t})}_val(e){return this.values[e]??``}_checked(e){return this._val(e)===`1`}_formSchema(){return this.schema.filter(e=>e.key!==`llama_variant`&&e.key!==`llama_tag`)}_booleanKeys(){return new Set(this.schema.filter(e=>e.type===`boolean`).map(e=>e.key))}_buildValues(e){let t={},n=this._booleanKeys(),r=e||{};for(let e of this._formSchema()){let i=r[e.key];n.has(e.key)?t[e.key]=i?`1`:`0`:t[e.key]=i==null?``:String(i)}return t.engine=String(r.engine||t.engine||`opencode`),t.api_key=``,t}_buildPayload(){let e={},t=this._booleanKeys();for(let n of this._formSchema()){let r=n.key,i=this._val(r);e[r]=t.has(r)?i===`1`:n.type===`integer`||n.type===`float`||n.type===`number`?i===``?0:Number(i):i}return e.engine=this._val(`engine`)||`opencode`,e}_isDirty(){let e=this.savedValues||{},t=this.values||{},n=new Set([...Object.keys(e),...Object.keys(t)]);for(let r of n)if((e[r]??``)!==(t[r]??``))return!0;return!1}_notifyPerfEnabled(){this.dispatchEvent(new CustomEvent(`perf-enabled-changed`,{detail:!!this.meta?.perf_enabled,bubbles:!0,composed:!0}))}_setValue(e,t){this.values[e]!==t&&(this.values={...this.values,[e]:t})}_pluginById(e){return(this.pluginList||[]).find(t=>t.id===e)}_hintDot(e){let t=this.schema.find(t=>t.key===e),n=t?.hint;return n?p`<button
      type="button"
      class="info-dot"
      data-hint=${n}
      aria-label=${`About `+(t?.label||e)}
      title=${n}
    >i</button>`:v}_renderField(e,t,n={}){let r=!!n.hidden||!!n.planOnly&&!this._checked(`plan_then_code`),i=p`<span>${t}${n.optional?p` <em>${n.optional}</em>`:v}${this._hintDot(e)}</span>`,a;return a=n.textarea?p`<textarea
        name=${e}
        rows=${n.rows??3}
        .value=${n.valueOverride??this._val(e)}
        spellcheck=${T(n.spellcheck===void 0?void 0:n.spellcheck?`true`:`false`)}
        ?disabled=${!!n.disabled}
      ></textarea>`:p`<input
        name=${e}
        type=${n.type??`text`}
        .value=${n.valueOverride??this._val(e)}
        placeholder=${T(n.placeholder)}
        list=${T(n.list)}
        min=${T(n.min)}
        max=${T(n.max)}
        step=${T(n.step)}
        autocomplete=${T(n.autocomplete)}
        spellcheck=${T(n.spellcheck===void 0?void 0:n.spellcheck?`true`:`false`)}
        ?disabled=${!!n.disabled}
      >`,p`
      <label class="field" ?hidden=${r}>
        ${i}
        ${a}
        ${n.fieldHint?p`<small class="field-hint">${n.fieldHint}</small>`:v}
      </label>
    `}_renderSelect(e,t,n,r={}){let i=!!r.hidden||!!r.planOnly&&!this._checked(`plan_then_code`);return p`
      <label class="field" ?hidden=${i}>
        <span>${t}${r.optional?p` <em>${r.optional}</em>`:v}${this._hintDot(e)}</span>
        <select name=${e} ?disabled=${!!r.disabled}>
          ${n.map(t=>p`<option value=${t.value} .selected=${this._val(e)===t.value}>${t.label}</option>`)}
        </select>
        ${r.fieldHint?p`<small class="field-hint">${r.fieldHint}</small>`:v}
      </label>
    `}_renderSwitch(e,t,n,r={}){let i=!!r.hidden||!!r.planOnly&&!this._checked(`plan_then_code`),a=`switch-row`+(r.compact?` compact`:``)+(r.track?` switch-row-compact`:``),o=typeof t==`string`?t:e;return p`
      <div class=${a} ?hidden=${i}>
        <div>
          <strong>${t}${this._hintDot(e)}</strong>
          <p class="muted">${n}</p>
        </div>
        <label class="switch">
          <input
            type="checkbox"
            name=${e}
            .checked=${this._checked(e)}
            aria-label=${o}
            @change=${r.autoConfirm?this._onAutoApproveChange:void 0}
          >
          <span></span>
        </label>
      </div>
    `}async _loadAll(){this.loadError=``;let[e,t,n,i]=await Promise.allSettled([r.getSettings(this.runnerId),r.getPlugins(),r.getSystem(),r.getModelProfiles()]);if(e.status===`fulfilled`){let t=e.value;this.schema=t.schema||[],this.meta=t.settings||{},t.runner&&(this.runnerIsDefault=!!t.runner.is_default),this.detected=t.detected||[],this.llama=t.llama||{},this.sandbox=t.sandbox||this.sandbox;let n=this._buildValues(this.meta);this.values=n,this.savedValues={...n},this._notifyPerfEnabled()}else this.loadError=e.reason?.message||`Could not load settings.`;t.status===`fulfilled`&&(this.pluginList=t.value.plugins||[],this.pluginErrors=t.value.errors||[]),n.status===`fulfilled`&&this._applySystem(n.value),i.status===`fulfilled`&&this._applyModelProfiles(i.value),this.loaded=!0,this.loadError?x(this.loadError,`error`):(await Promise.allSettled([this._loadInstallerStatus(!0),this._loadWorkspaceImport(),this._loadBackups()]),this._startPolling(),await this.updateComplete,this._val(`engine`)===`opencode`&&this._loadOpenCodeModels(!1),this._loadGgufModels(!1),this._loadLlamaInstallOptions(!1))}_applySystem(e){this.system=e,e?.sandbox&&(this.sandbox=e.sandbox),e?.gpu&&(this.gpu=e.gpu)}async _loadSystem(){try{let e=await r.getSystem();return this._applySystem(e),this._loadBackups(),!0}catch{return!1}}_applyModelProfiles(e){this.modelProfiles=e;let t=e.profiles||{},n=this.selectedProfile;n&&t[n]||(this.selectedProfile=e.active&&t[e.active]?e.active:``)}async _loadModelProfiles(){try{let e=await r.getModelProfiles();this._applyModelProfiles(e)}catch{}}_startPolling(){this.pollTimer||=window.setInterval(()=>this._poll(),1500)}async _poll(){if(!this.pollInFlight){this.pollInFlight=!0;try{let[e,t,n]=await Promise.allSettled([r.getLlamaStatus(),r.getLlamaInstallStatus(),r.getWorkspaceImport()]);if(e.status===`fulfilled`){let t=e.value||{};JSON.stringify(t)!==JSON.stringify(this.llama)&&(this.llama=t)}t.status===`fulfilled`&&this._handleInstallerPoll(t.value),n.status===`fulfilled`&&this._handleWorkspaceStatus(n.value)}finally{this.pollInFlight=!1}}}async _loadOpenCodeModels(e=!1){this.opencodeModels.length||(this.opencodeLoading=!0);try{let t=await r.getOpenCodeModels(e);if(t?.error)throw Error(t.error);return this.opencodeModels=t.models||[],this.opencodeAuth=t.auth||[],this.opencodeTotal=Number(t.total)||0,this.opencodeError=``,this.opencodeLoading=!1,!0}catch(e){return this.opencodeModels=[],this.opencodeAuth=[],this.opencodeTotal=0,this.opencodeError=e?.message||`Could not load OpenCode models.`,this.opencodeLoading=!1,!1}}async _refreshOpenCode(){this._setBusy(`opencodeRefresh`,!0);let e=await this._loadOpenCodeModels(!0);this._setBusy(`opencodeRefresh`,!1),e?x(`Models refreshed.`,`success`):x(`Could not refresh OpenCode models.`,`error`)}async _loadGgufModels(e=!1){try{let e=await r.getGgufModels();return this.ggufModels=e.models||[],!0}catch(t){return e&&x(t?.message||`Could not scan for models.`,`error`),!1}}async _refreshGguf(){this._setBusy(`ggufRefresh`,!0);let e=await this._loadGgufModels(!0);if(this._setBusy(`ggufRefresh`,!1),e){let e=this.ggufModels.length;x(`${e} model file${e===1?``:`s`} found.`,`success`)}else x(`Could not scan for models.`,`error`)}async _loadApiModels(){let e=this._val(`api_base_url`).trim(),t=this._val(`api_key`);if(!e)x(`Set the Local API base URL first.`,`info`);else{this._setBusy(`apiRefresh`,!0);try{let n=await r.getLocalApiModels(e,t);this.apiModels=n.models||[],this.apiModels.length&&!this._val(`api_model`).trim()&&this._setValue(`api_model`,this.apiModels[0].id);let i=this.apiModels.length;x(`${i} model${i===1?``:`s`} loaded.`,`success`)}catch(e){this.apiModels=[],x(e?.message||`Could not load Local API models.`,`error`)}finally{this._setBusy(`apiRefresh`,!1)}}}_variantLabel(e){let t=(this.installOptions?.variants||[]).find(t=>t.id===e);return t?t.label:{cpu:`CPU`,vulkan:`Vulkan`,rocm:`ROCm`,metal:`Metal`,cuda12:`CUDA 12.x`,cuda13:`CUDA 13.x`,"cuda12-bundled":`CUDA 12.x + runtime`,"cuda13-bundled":`CUDA 13.x + runtime`}[e]||e||``}_platformText(){let e=this.installOptions?.gpu||this.gpu||this.system?.gpu||{},t=[];return e.platform&&t.push(`${e.platform.os||``} ${e.platform.arch||``}`.trim()),e.name&&t.push(String(e.name).split(`
`)[0]),e.vram_mb&&t.push(`${Math.round(Number(e.vram_mb)/1024)} GB VRAM`),e.vulkan&&t.push(`Vulkan`),e.rocm&&t.push(`ROCm`),t.filter(Boolean).join(` · `)}_formatSpeed(e){let t=Number(e)||0;return t?` · `+a(t)+`/s`:``}async _loadLlamaInstallOptions(e=!1){try{let t=await r.getLlamaInstallOptions(e);this.installOptions=t,this.llamaInstallOptionsError=``,t?.gpu&&(this.gpu=t.gpu)}catch(e){this.llamaInstallOptionsError=e?.message||`Could not load llama.cpp install options.`}}async _loadInstallerStatus(e=!1){try{let t=await r.getLlamaInstallStatus()||{};if(e){this.installer=t,this.installerInitialized=!0;return}this._handleInstallerPoll(t)}catch{e&&(this.installerInitialized=!0)}}_handleInstallerPoll(e){let t=e||{},n=this.installer?.state||``;JSON.stringify(t)!==JSON.stringify(this.installer)&&(this.installer=t),this.installerInitialized?(t.state===`done`&&n!==`done`&&this._applyInstalledBinary(t),t.state===`error`&&n!==`error`&&t.message&&this.seenInstallError!==t.message&&(this.seenInstallError=t.message,x(t.message,`error`))):this.installerInitialized=!0}_applyInstalledBinary(e){if(!e||e.state!==`done`||!e.binary||this.seenInstallBinary===e.binary)return;this.seenInstallBinary=e.binary;let t=e.variant===`cpu`?`0`:`99`;this.values={...this.values,llama_binary:e.binary,llama_gpu_layers:t},this.savedValues={...this.savedValues,llama_binary:e.binary,llama_gpu_layers:t},this.meta={...this.meta,llama_binary:e.binary,llama_gpu_layers:t,llama_variant:e.variant||``,llama_tag:e.tag||``},this._loadGgufModels(!1),x(`llama.cpp installed and selected.`,`success`)}_effectiveVariant(){let e=this.installOptions?.variants||[];return this.llamaVariant&&e.some(e=>e.id===this.llamaVariant)?this.llamaVariant:e.find(e=>e.recommended)?.id||e[0]?.id||``}async _installLlama(){let e=this._effectiveVariant();if(!e)x(`Choose a llama.cpp variant first.`,`info`);else{this._setBusy(`llamaInstall`,!0);try{let t=await r.startLlamaInstall(e);this.seenInstallBinary=``,this.seenInstallError=``,this.installer=t||{},x(`Downloading llama.cpp…`,`info`)}catch(e){x(e?.message||`Could not start the llama.cpp install.`,`error`)}finally{this._setBusy(`llamaInstall`,!1)}}}async _cancelLlamaInstall(){try{let e=await r.cancelLlamaInstall();this.installer=e||{},x(`Cancelling install…`,`info`)}catch(e){x(e?.message||`Could not cancel the install.`,`error`)}}async _startLlama(){this._setBusy(`llamaStart`,!0);try{if(this._isDirty()&&!await this._saveSettings({silent:!0}))return;let e=this._val(`model_path`);await r.llamaStart(e),x(`Loading the local model…`,`info`)}catch(e){x(e?.message||`Could not start the local model.`,`error`)}finally{this._setBusy(`llamaStart`,!1)}}async _stopLlama(){this._setBusy(`llamaStop`,!0);try{await r.llamaStop(),x(`Stopping the local model…`,`info`)}catch(e){x(e?.message||`Could not stop the local model.`,`error`)}finally{this._setBusy(`llamaStop`,!1)}}async _previewLlamaCommand(){this._setBusy(`llamaPreview`,!0);try{let e=await r.previewLlamaCommand({llama_binary:this._val(`llama_binary`),model_path:this._val(`model_path`),llama_port:this._val(`llama_port`),llama_ctx:this._val(`llama_ctx`),llama_gpu_layers:this._val(`llama_gpu_layers`),llama_threads:this._val(`llama_threads`),llama_extra_args:this._val(`llama_extra_args`),llama_flash_attn:this._val(`llama_flash_attn`),llama_kv_type_k:this._val(`llama_kv_type_k`),llama_kv_type_v:this._val(`llama_kv_type_v`),llama_batch_size:this._val(`llama_batch_size`),llama_ubatch_size:this._val(`llama_ubatch_size`),llama_parallel:this._val(`llama_parallel`),llama_jinja:this._val(`llama_jinja`),llama_mmap:this._val(`llama_mmap`),llama_mlock:this._val(`llama_mlock`),llama_split_mode:this._val(`llama_split_mode`),llama_tensor_split:this._val(`llama_tensor_split`),llama_main_gpu:this._val(`llama_main_gpu`),llama_cache_reuse:this._val(`llama_cache_reuse`)});this._openModal({kind:`llama-preview`,command:String(e.command||``),missingBinary:!!e.missing?.binary,missingModel:!!e.missing?.model,skipped:Array.isArray(e.skipped)?e.skipped.map(String):[]})}catch(e){x(e?.message||`Could not build the command preview.`,`error`)}finally{this._setBusy(`llamaPreview`,!1)}}async _loadWorkspaceImport(){try{let e=await r.getWorkspaceImport();this._handleWorkspaceStatus(e)}catch{}}_handleWorkspaceStatus(e){let t=e||{},n=this.prevWorkspaceState;this.prevWorkspaceState=t.state||``,JSON.stringify(t)!==JSON.stringify(this.workspaceImport)&&(this.workspaceImport=t),t.state===`done`&&n!==`done`&&this._mirrorWorkspaceDone(t)}_mirrorWorkspaceDone(e){if(e.state!==`done`||!e.workdir)return;let t={...this.values},n=!1;t.workdir!==e.workdir&&(t.workdir=e.workdir,n=!0),e.workspace_root&&t.workspace_root!==e.workspace_root&&(t.workspace_root=e.workspace_root,n=!0),n&&(this.values=t);let r={...this.savedValues,workdir:String(e.workdir)};e.workspace_root&&(r.workspace_root=String(e.workspace_root)),this.savedValues=r,this.meta={...this.meta,workdir:e.workdir,...e.workspace_root?{workspace_root:e.workspace_root}:{}}}async _startWorkspaceImport(){let e=this.workspaceRepoUrl.trim();if(!e)x(`Enter a repository URL first.`,`info`);else{this._setBusy(`workspaceImport`,!0);try{let t=await r.startWorkspaceImport(e,this.workspaceRepoBranch.trim());this.workspaceImport=t||{},this.prevWorkspaceState=t?.state||``}catch(e){x(e?.message||`Could not start the repository import.`,`error`)}finally{this._setBusy(`workspaceImport`,!1)}}}async _cancelWorkspaceImport(){try{let e=await r.cancelWorkspaceImport();this.workspaceImport={...this.workspaceImport,...e||{}},this.prevWorkspaceState=e?.state||this.prevWorkspaceState}catch(e){x(e?.message||`Could not cancel the import.`,`error`)}}_restoreWorkspaceBackup(e){this._openConfirm({title:`Restore workspace backup?`,text:`Restore this backup over its workspace folder? The current contents are backed up first.`,confirm:`Restore`,onConfirm:async()=>{let t=await r.restoreWorkspaceImportBackup(e);this.workspaceImport=t||{},this.prevWorkspaceState=t?.state||``}})}async _deleteWorkspaceBackup(e){try{let t=await r.deleteWorkspaceImportBackup(e);this.workspaceImport={...this.workspaceImport,backups:t.backups||[]}}catch(e){x(e?.message||`Could not delete the backup.`,`error`)}}async _loadBackups(){try{let e=await r.getBackups();return this.backups=e,this.backupsError=``,this.backupChecks={},this.collapsedBackupRuns={},!0}catch(e){return this.backupsError=e?.message||`Unknown error`,!1}}async _refreshBackupList(){this._setBusy(`backupsRefresh`,!0);let e=await this._loadBackups();this._setBusy(`backupsRefresh`,!1),e?x(`Backups refreshed.`,`success`):x(`Could not load backups.`,`error`)}async _pruneBackups(){this._setBusy(`backupPrune`,!0);try{let e=await r.pruneBackups();this.backups=e.backups,this.backupChecks={},this.collapsedBackupRuns={};let t=e.prune&&e.prune.deleted&&e.prune.deleted.length||0;x(t?`Deleted ${t} old snapshot${t===1?``:`s`}.`:`No snapshots needed pruning.`,`success`)}catch(e){x(e?.message||`Could not prune backups.`,`error`)}finally{this._setBusy(`backupPrune`,!1)}}_backupFormatLabel(e){return e.format===`zip`?`.zip`:e.format===`tar.gz`?`legacy .tar.gz`:`folder`}_setBackupCheck(e,t){this.backupChecks={...this.backupChecks,[e]:t}}_toggleBackupRun(e){this.collapsedBackupRuns={...this.collapsedBackupRuns,[e]:!this.collapsedBackupRuns[e]}}async _deleteBackupSelection(e,t){let n=await r.deleteBackups(e,t??void 0);this.backups=n.backups,this.backupChecks={},this.collapsedBackupRuns={}}_confirmDeleteBackupRun(e){this._openConfirm({title:`Delete this backup run?`,text:`This removes every snapshot in ${e}. Handoff files and the working directory are untouched.`,confirm:`Delete run`,danger:!0,onConfirm:async()=>{await this._deleteBackupSelection(e,null),x(`Backup run deleted.`,`success`)}})}_confirmDeleteBackupSnapshots(e,t){t.length&&this._openConfirm({title:`Delete selected snapshots?`,text:`This removes ${t.length} snapshot${t.length===1?``:`s`} from ${e}.`,confirm:`Delete snapshots`,danger:!0,onConfirm:async()=>{await this._deleteBackupSelection(e,t),x(`Selected snapshots deleted.`,`success`)}})}_findBackupSnapshot(e,t){let n=(this.backups&&this.backups.runs||[]).find(t=>t.name===e);return n&&(n.snapshots||[]).find(e=>e.name===t)||null}_openBackupRestoreModal(e,t){let n=this._findBackupSnapshot(e,t);n&&this._openModal({kind:`backup-restore`,run:e,snapshotName:n.name,workdir:String(this.meta?.workdir||``),confirmChecked:!1,pending:!1})}_renderStatusLine(e){return p`<p class="hint plugin-status">${e}</p>`}_serviceStatusLine(e){if(!e)return v;let t=[e.running?`Running`:`Stopped`];if(e.sent&&t.push(e.sent+` sent`),e.failed&&t.push(e.failed+` failed`),e.dropped&&t.push(e.dropped+` dropped`),e.last_alert){let r=e.last_alert;t.push(`last: `+r.rule+` → `+r.provider+(r.ok?``:` (failed)`)+` · `+n(r.at))}return e.stopped_runs&&t.push(e.stopped_runs+` run`+(e.stopped_runs===1?``:`s`)+` stopped`),e.retries&&t.push(e.retries+` retr`+(e.retries===1?`y`:`ies`)),e.last_error&&t.push(`error: `+e.last_error),this._renderStatusLine(t.join(` · `))}_commandReviewStatusLine(e){if(!e)return v;let t=[e.running?`Running`:`Stopped`];if(e.reviewed&&t.push(e.reviewed+` reviewed`),e.auto_allowed&&t.push(e.auto_allowed+` auto-allowed`),e.auto_denied&&t.push(e.auto_denied+` auto-denied`),e.escalated&&t.push(e.escalated+` escalated`),t.push(`model: `+(e.model||`unknown`)+(e.model_name?` · `+e.model_name:``)),e.last_verdict){let r=e.last_verdict;t.push(`last: `+r.decision+` (`+r.risk+` risk, `+(r.source===`model`?`local model`:`judge`)+`) · `+n(r.at))}if(e.last_triage){let n=e.last_triage;t.push(`triage: `+n.severity+` `+n.category+(n.real?``:` (expected)`))}return e.last_error&&t.push(`error: `+e.last_error),this._renderStatusLine(t.join(` · `))}_toolSourceStatusLine(e){if(!e)return v;let t=[e.configured?`Configured`:`Not configured`];return e.transport&&t.push(e.transport),this._renderStatusLine(t.join(` · `))}_probeStatusLine(e){if(!e)return v;if(e.ok){let t=(e.tools||[]).slice(0,5).join(`, `),n=Number(e.tool_count)||0;return this._renderStatusLine(`Last test: reachable · `+n+` tool`+(n===1?``:`s`)+(t?` (`+t+(n>5?`, …`:``)+`)`:``))}return p`<p class="plugin-error">${D(`alert`)}<span>${`Last test failed: `+(e.error||`unreachable`)}</span></p>`}_initPluginDraft(e){let t=e.config||{},n={};for(let r of e.config_schema||[]){let e=r.key,i=t[e];n[e]=r.type===`switch`?[`1`,`true`,`on`,`yes`].includes(String(i??``).toLowerCase()):r.type===`secret`||r.type===`secret_textarea`||i==null?``:String(i)}this.pluginDrafts={...this.pluginDrafts,[e.id]:n}}_setPluginDraft(e,t,n){let r=this.pluginDrafts[e];r&&(this.pluginDrafts={...this.pluginDrafts,[e]:{...r,[t]:n}})}_collectPluginPayload(e){let t=this.pluginDrafts[e.id]||{},n={};for(let r of e.config_schema||[]){let e=r.key,i=t[e];n[e]=r.type===`switch`?!!i:i==null?``:String(i)}return n}_expandPluginConfig(e,t={}){let n=this._pluginById(e);if(!n||!(!n.builtin&&n.config_schema&&n.config_schema.length>0&&n.id!==`opencode`))return;this._initPluginDraft(n),this.openPluginPanels={...this.openPluginPanels,[e]:!0};let r={...this.pluginProbeLines};delete r[e],this.pluginProbeLines=r,t.focus!==!1&&this.updateComplete.then(()=>{let t=this.renderRoot.querySelector(`[data-plugin-row="${e}"]`);if(!t)return;let n=t.querySelector(`[data-plugin-field]`);n&&n.focus(),t.scrollIntoView({behavior:`smooth`,block:`nearest`})})}_collapsePluginConfig(e){let t={...this.openPluginPanels};delete t[e],this.openPluginPanels=t;let n={...this.pluginDrafts};delete n[e],this.pluginDrafts=n;let r={...this.pluginProbeLines};delete r[e],this.pluginProbeLines=r}_togglePluginPanel(e){this.openPluginPanels[e]?this._collapsePluginConfig(e):this._expandPluginConfig(e)}_resetPluginPanels(e){if(this.pluginProbeLines={},e){this.openPluginPanels={[e]:!0};let t={},n=this._pluginById(e);if(n){let r=n.config||{},i={};for(let e of n.config_schema||[]){let t=e.key,n=r[t];i[t]=e.type===`switch`?[`1`,`true`,`on`,`yes`].includes(String(n??``).toLowerCase()):e.type===`secret`||e.type===`secret_textarea`||n==null?``:String(n)}t[e]=i}this.pluginDrafts=t}else this.openPluginPanels={},this.pluginDrafts={}}async _reloadPlugins(){this._setBusy(`pluginsReload`,!0);try{let e=await r.reloadPlugins();this.pluginList=e.plugins||[],this.pluginErrors=e.errors||[],this._resetPluginPanels(),x(`Plugins reloaded.`,`success`)}catch(e){x(e?.message||`Could not reload plugins.`,`error`)}finally{this._setBusy(`pluginsReload`,!1)}}async _togglePlugin(e,t,n){try{let n=await r.enablePlugin(e,t);if(this.pluginList=n.plugins||this.pluginList,this.pluginErrors=n.errors||this.pluginErrors,n.settings){this.meta=n.settings;let e=this.meta.plan_then_code?`1`:`0`;(this.values.plan_then_code!==e||this.savedValues.plan_then_code!==e)&&(this.values={...this.values,plan_then_code:e},this.savedValues={...this.savedValues,plan_then_code:e})}this._resetPluginPanels(),x(`${t?`Enabled `:`Disabled `}${e}.`,`success`)}catch(e){n&&(n.checked=!t),x(e?.message||`Could not update the plugin.`,`error`),this.requestUpdate()}}_copyPluginsFolder(){let e=(this.system?.paths?.base||``)+`/plugins`;navigator.clipboard.writeText(e).then(()=>x(`Plugins folder path copied.`,`success`),()=>x(`Could not copy the plugins folder path.`,`error`))}_gotoPlugin(e){let t=this.renderRoot.querySelector(`[data-plugin-row="${e}"]`);t&&t.scrollIntoView({behavior:`smooth`,block:`center`})}_opencodePluginSettings(){this._jumpTo(`settings-engine`)}_browseModels(){this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`models`,bubbles:!0,composed:!0}))}_configurePluginFromEngine(e){let t=()=>{this.activeSection=`settings-plugins`,this._expandPluginConfig(e)};this._isDirty()?this._openDirtyActionDialog(`settings`,t):t()}async _runPluginAction(e,t){let n=`plugin:${e}:action:${t}`;this._setBusy(n,!0);try{let n=(await r.runPluginAction(e,t)).result||{};if(n.ok)x(n.message||(n.results?`Test notification sent.`:`Action completed.`),`success`);else{let e=(n.results||[]).filter(e=>!e.ok).map(e=>`${e.provider}: ${e.error}`).join(` · `);x(`Some notifications failed. `+(e||`Unknown error`),`error`)}}catch(e){x(e?.message||`Plugin action failed.`,`error`)}finally{this._setBusy(n,!1)}}async _testPlugin(e){let t=this._pluginById(e);if(!t)return;let n=this._collectPluginPayload(t),i=`plugin:${e}:test`;this._setBusy(i,!0);try{let t=await r.testPlugin(e,n);this.pluginList=t.plugins||this.pluginList,this._resetPluginPanels(e);let i=t.probe;if(i){let t=Number(i.tool_count)||0,n=i.tools||[],r=i.ok?`Reachable · ${t} tool${t===1?``:`s`}${n.length?`: `+n.slice(0,8).join(`, `):``}.`:`${i.error||`Unreachable.`}${i.hint?` `+i.hint:``}`;this.pluginProbeLines={[e]:{ok:!!i.ok,text:r}}}x(i&&i.ok?`Server reachable.`:`Server unreachable.`,i&&i.ok?`success`:`error`)}catch(e){x(e?.message||`Could not test the plugin.`,`error`)}finally{this._setBusy(i,!1)}}async _savePluginConfig(e){let t=this._pluginById(e);if(!t)return;let n=this._collectPluginPayload(t),i=`plugin:${e}:save`;this._setBusy(i,!0);try{let t=await r.savePluginConfig(e,n);if(this.pluginList=t.plugins||this.pluginList,this.pluginErrors=t.errors||this.pluginErrors,t.settings){this.meta=t.settings;let e=this._buildValues(this.meta);this.values=e,this.savedValues={...e},this._loadModelProfiles()}this._resetPluginPanels(e),x(`Plugin settings saved.`,`success`)}catch(e){x(e?.message||`Could not save plugin settings.`,`error`)}finally{this._setBusy(i,!1)}}async _previewCliCommand(){let e=this._val(`command_template`)||``,t=null;try{t=((await r.getState()).files||[])[0]||null}catch{t=null}if(!t){x(`Add a handoff first so the command can be previewed.`,`info`);return}if(!e.trim()){x(`Set a command template first.`,`info`);return}let n=String(this.meta?.handoff_dir||``).replace(/\/$/,``),i={file:n+`/`+t.filename,filename:t.filename,content:`<handoff contents>`,dir:n,workdir:String(this.meta?.workdir||``),model:this._val(`cli_model`)},a=e.replace(/\{(file|filename|content|dir|workdir|model)\}/g,(e,t)=>t===`content`?`'<handoff contents>'`:s(i[t]));this._openModal({kind:`cli-preview`,command:a})}_profileHint(){let e=this.modelProfiles;if(!e)return`Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores.`;let t=e.errors||[];return t.length?`Profile file: ${t[0]}`:e.active&&e.profiles&&e.profiles[e.active]?`Active profile "${e.active}" applies at startup. File: ${e.path||``}`:`Profiles fill the engine and model fields. They live in data/model-profiles.json, which git ignores.`}_applyModelProfile(e){let t={...this.values},n={...e.settings||{}};e.engine&&(n.engine=e.engine);let r=this._booleanKeys(),i=new Set(this._formSchema().map(e=>e.key));for(let[e,a]of Object.entries(n))i.has(e)&&(t[e]=r.has(e)?String(a)===`1`||a===!0?`1`:`0`:a==null?``:String(a));this.values=t}_profilePayload(){let e={};for(let t of this._formSchema())e[t.key]=this._val(t.key);return{engine:this._val(`engine`)||``,settings:e}}async _saveSettings(e={}){if(!this.loaded||this.loadError||this._busy(`save`))return!1;let t=Date.now();this._setBusy(`save`,!0);try{let n=this._buildPayload(),i=await r.saveSettings(n,this.runnerId),a=i.settings||{};this.meta=a;let o=this._buildValues(this.meta);return this.values=o,this.savedValues={...o},i.detected&&(this.detected=i.detected),i.llama&&(this.llama=i.llama),i.sandbox&&(this.sandbox=i.sandbox),this._notifyPerfEnabled(),f(!!a.diagnostics_enabled),this._loadModelProfiles(),e.silent||x(`Settings saved.`,`success`),(this.activeSection===`settings-diagnostics`||`diagnostics_enabled`in n)&&this._loadDiagnostics(),this._val(`engine`)===`opencode`&&this._loadOpenCodeModels(!1),this._loadSystem(),c(`save_settings`,{ok:!0,duration_ms:Date.now()-t}),!0}catch(e){return c(`save_settings`,{ok:!1,duration_ms:Date.now()-t,error:e}),x(e?.message||`Could not save settings.`,`error`),!1}finally{this._setBusy(`save`,!1)}}_discardSilent(){let e=this._buildValues(this.meta);this.values=e,this.savedValues={...e}}async confirmLeave(){return!this._isDirty()||!this.modal&&new Promise(e=>{this.dirtyLeaveResolver=e,this._openModal({kind:`dirty-leave`,pending:!1})})}_openDirtyActionDialog(e,t){this._openModal({kind:`dirty-action`,nextTab:e,after:t,pending:!1})}_runDirtyActionAfter(e){e.nextTab&&e.nextTab!==`settings`&&this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:e.nextTab,bubbles:!0,composed:!0})),e.after&&e.after()}_finishDirtyLeave(e){this.modal=null;let t=this.dirtyLeaveResolver;this.dirtyLeaveResolver=void 0,t?.(e)}_openModal(e){this.modal=e,this.updateComplete.then(()=>{let t=this.renderRoot,n=e.kind===`profile-name`?`[data-modal-input]`:e.kind===`cli-preview`||e.kind===`llama-preview`?`.modal-close`:`[data-focus-cancel]`,r=t.querySelector(n)||t.querySelector(`.modal`);r&&(r.focus(),r instanceof HTMLInputElement&&r.select())})}_openConfirm(e){this._openModal({kind:`confirm`,title:e.title,text:e.text,confirm:e.confirm,danger:e.danger,pending:!1,onConfirm:e.onConfirm})}async _refreshSystem(){this._setBusy(`systemRefresh`,!0);let e=await this._loadSystem();this._setBusy(`systemRefresh`,!1),e?x(`System information refreshed.`,`success`):x(`Could not load system information.`,`error`)}_copyPath(e){navigator.clipboard.writeText(e).then(()=>x(`Path copied.`,`success`),()=>x(`Could not copy the path.`,`error`))}_copyField(e){navigator.clipboard.writeText(e).then(()=>x(`Path copied.`,`success`),()=>x(`Could not copy the path.`,`error`))}_toggleEngineCollapsed(){this.engineCollapsed=!this.engineCollapsed,S(`hr-engine-open`,this.engineCollapsed?`0`:`1`)}_togglePluginsCollapsed(){this.pluginsCollapsed=!this.pluginsCollapsed,S(`hr-plugins-open`,this.pluginsCollapsed?`0`:`1`)}_toggleBackupsOpen(){this.backupsOpen=!this.backupsOpen,S(`hr-backups-open`,this.backupsOpen?`1`:`0`)}async _jumpTo(e){this.activeSection===e?e===`settings-diagnostics`&&this._loadDiagnostics():(this.activeSection=e,e===`settings-diagnostics`&&this._loadDiagnostics(),await this.updateComplete,this.scrollIntoView({behavior:`auto`,block:`start`}))}_engineOptions(){let e=[{id:`preview`,label:`Preview (cat)`,description:`Stream the handoff file without running a model or command.`,icon:`eye`},{id:`opencode`,label:`OpenCode Go`,description:`Paid Go subscription models through the OpenCode CLI.`,icon:`spark`},{id:`cli`,label:`Custom CLI`,description:`Any command template: Claude Code, Codex, Aider, or your own.`,icon:`terminal`},{id:`local`,label:`Local llama.cpp`,description:`Download or run a managed GGUF model locally.`,icon:`chip`},{id:`api`,label:`Local API`,description:`Use an existing OpenAI-compatible server such as LM Studio, Ollama, or vLLM.`,icon:`server`}].map(e=>{let t=this._pluginById(e.id),n=!1,r=``;if(!t)e.id===`opencode`&&(n=!0,r=`The OpenCode plugin is not installed.`);else{let e=!t.healthy||!t.enabled;n=e,r=e?t.error||(t.enabled?`Plugin is unhealthy`:`Plugin is disabled in Plugins.`):t.description||``}return{...e,disabled:n,title:r}});for(let t of this.pluginList||[]){if(t.kind!==`provider`||t.builtin||t.id===`opencode`)continue;let n=!t.healthy||!t.enabled;e.push({id:t.id,label:t.name,description:t.description||`External provider plugin.`,icon:`server`,disabled:n,title:n?t.error||(t.enabled?`Plugin is unhealthy`:`Plugin is disabled in Plugins.`):t.description||``,plugin:!0})}return e}_resolveEngine(e){let t=e.find(e=>e.id===this._val(`engine`));if(t&&!t.disabled)return{engine:t.id,usable:!0};let n=e.find(e=>e.id===`preview`&&!e.disabled)||e.find(e=>!e.disabled)||null;return{engine:n?n.id:this._val(`engine`),usable:!1}}_selectEngine(e){let t=this._engineOptions().find(t=>t.id===e);t&&!t.disabled&&(this._setValue(`engine`,e),e===`opencode`&&this._loadOpenCodeModels(!1),e===`local`&&(this._loadGgufModels(!1),this._loadLlamaInstallOptions(!1)))}_renderSavebar(e){return p`
      <div class="settings-savebar ${e?`is-dirty`:`hidden`}" id="settingsSavebar">
        <span class="save-state ${e?`is-dirty`:``}" id="saveState">${e?`Unsaved changes`:`All changes saved`}</span>
        <div class="settings-savebar-actions">
          <button class="btn btn-secondary" id="discardBtn" type="button" ?disabled=${!e} @click=${this._discardSettings}>Discard</button>
          <button class="btn btn-primary" id="saveBtn" type="submit" ?disabled=${this._busy(`save`)}>${this._busy(`save`)?`Saving…`:`Save settings`}</button>
        </div>
      </div>
    `}async _loadDiagnostics(){if(!this.diagnosticsLoading){this.diagnosticsLoading=!0,this.diagnosticsError=``;try{this.diagnostics=await r.getDiagnosticsSummary()}catch(e){this.diagnosticsError=e?.message||`Could not load diagnostics.`}finally{this.diagnosticsLoading=!1}}}_resetDiagnostics(){this._openConfirm({title:`Reset local diagnostics?`,text:`Delete all locally stored diagnostic events. This cannot be undone and does not affect runs or settings.`,confirm:`Reset diagnostics`,danger:!0,onConfirm:async()=>{let e=await r.resetDiagnostics();this.diagnostics=e,x(`Local diagnostics reset.`,`success`)}})}async _exportDiagnostics(){try{let e=await r.exportDiagnostics(),t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`handoff-diagnostics.json`,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3),x(`Diagnostics exported.`,`success`)}catch(e){x(e?.message||`Could not export diagnostics.`,`error`)}}_renderModal(){let e=this.modal;if(!e)return v;let t=``,n=``,r=v,i=v;return e.kind===`dirty-leave`||e.kind===`dirty-action`?(t=`Unsaved settings`,n=`You have changes that have not been saved.`,r=p`<p class="modal-text">Save them before leaving Settings, discard them, or stay here and keep editing.</p>`,i=p`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-secondary"
          type="button"
          @click=${()=>this._dirtyDialogDiscard(e)}
        >Discard changes</button>
        <button
          class="btn btn-primary"
          type="button"
          ?disabled=${!!e.pending}
          @click=${()=>this._dirtyDialogSave(e)}
        >${e.pending?`Saving…`:`Save & continue`}</button>
      `):e.kind===`confirm`?(t=e.title,r=p`<p class="modal-text">${e.text}</p>`,i=p`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn ${e.danger?`btn-danger`:`btn-primary`}"
          type="button"
          ?disabled=${!!e.pending}
          @click=${this._confirmModalAction}
        >${e.pending?`Working…`:e.confirm}</button>
      `):e.kind===`profile-name`?(t=`Save model profile`,r=p`
        <label class="field">
          <span>Profile name</span>
          <input
            type="text"
            data-modal-input
            spellcheck="false"
            placeholder="e.g. work-laptop"
            .value=${e.nameValue}
            @input=${e=>{let t=this.modal;t&&t.kind===`profile-name`&&(this.modal={...t,nameValue:e.target.value})}}
            @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),this._confirmProfileName())}}
          >
        </label>
        <p class="hint">
          Profiles fill the engine and model fields. They live in <code>data/model-profiles.json</code>,
          which git ignores.
        </p>
      `,i=p`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-primary"
          type="button"
          ?disabled=${!!e.pending}
          @click=${this._confirmProfileName}
        >${e.pending?`Saving…`:`Save profile`}</button>
      `):e.kind===`cli-preview`?(t=`Command preview`,n=`The first handoff, with placeholders shell-quoted exactly as the runner does.`,r=p`
        <pre class="code-block" id="commandPreview">${e.command}</pre>
        <p class="hint">
          This preview does not execute anything. The real command substitutes the full handoff
          contents for <code>{content}</code>.
        </p>
      `,i=p`<button class="btn btn-secondary" type="button" @click=${this._closeModal}>Close</button>`):e.kind===`llama-preview`?(t=`Command preview`,n=`The llama-server command from the current Local llama.cpp settings.`,r=p`
        <pre class="code-block" id="commandPreview">${e.command}</pre>
        ${e.missingBinary||e.missingModel?p`
              <p class="hint">
                ${e.missingBinary&&e.missingModel?`The llama-server binary and model paths are placeholders until you set them.`:e.missingBinary?`The llama-server binary path is a placeholder until you set it.`:`The model path is a placeholder until you set it.`}
              </p>
            `:v}
        ${e.skipped.length?p`<p class="hint">
              This llama-server build does not support ${e.skipped.join(`, `)}; those flags are
              omitted.
            </p>`:v}
        <p class="hint">
          This preview does not launch anything. Host, port, alias, and server-owned flags are
          included exactly as the app passes them.
        </p>
      `,i=p`<button class="btn btn-secondary" type="button" @click=${this._closeModal}>Close</button>`):e.kind===`backup-restore`&&(t=`Restore snapshot?`,n=e.snapshotName,r=p`
        <p class="modal-text">Restore this snapshot into your saved working directory?</p>
        <label class="field">
          <span>Target working directory</span>
          <input class="mono" .value=${e.workdir} readonly>
        </label>
        <div class="safety-note is-warning">
          ${D(`alert`)}<span>Files in the snapshot are overwritten. Files created after the snapshot and absent from it are left alone.</span>
        </div>
        <p class="hint">A pre-restore backup is created in <code>data/backups/</code> before anything is written.</p>
        <label class="backup-confirm">
          <input
            type="checkbox"
            id="restoreConfirm"
            .checked=${e.confirmChecked}
            @change=${e=>{let t=this.modal;t&&t.kind===`backup-restore`&&(this.modal={...t,confirmChecked:e.target.checked})}}
          >
          <span>I understand that this overwrites files in the working directory.</span>
        </label>
      `,i=p`
        <button class="btn btn-secondary" type="button" data-focus-cancel @click=${this._closeModal}>Cancel</button>
        <button
          class="btn btn-danger"
          type="button"
          ?disabled=${!e.confirmChecked||!!e.pending}
          @click=${this._confirmRestoreBackup}
        >${e.pending?`Restoring…`:`Restore snapshot`}</button>
      `),p`
      <div
        class="modal-backdrop is-active"
        @mousedown=${e=>{e.target===e.currentTarget&&this._closeModal()}}
      >
        <div
          class="modal is-active"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          aria-describedby=${T(n?`modalSub`:void 0)}
          tabindex="-1"
        >
          <div class="modal-head">
            <div>
              <h2 id="modalTitle">${t}</h2>
              ${n?p`<p class="modal-sub" id="modalSub">${n}</p>`:v}
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" @click=${this._closeModal}>
              ${D(`x`)}
            </button>
          </div>
          <div class="modal-body" id="modalBody">${r}</div>
          <div class="modal-foot">${i}</div>
        </div>
      </div>
    `}render(){var e;let r=this._isDirty(),i=this._engineOptions(),s=this._resolveEngine(i);return p`
      <div class="page-head">
        <div>
          <p class="eyebrow">Settings</p>
          <h1>Configuration</h1>
          <p class="page-sub">Choose how handoffs run, where files live, and what is backed up.</p>
        </div>
        <label class="field" style="min-width:220px">
          <span>Runner configuration</span>
          <select @change=${this._onRunnerChange}>
            ${this.runnerOptions.map(e=>p`<option value=${e.id} ?selected=${e.id===this.runnerId}>
                ${e.name}${e.is_default?` (global default)`:``}
              </option>`)}
          </select>
        </label>
      </div>

      <nav class="settings-nav" aria-label="Settings categories" role="tablist">
        ${[{id:`settings-engine`,label:`Engine`},{id:`settings-workspace`,label:`Workspace`},{id:`settings-sandbox`,label:`Sandbox & limits`},{id:`settings-data`,label:`Data & backups`},{id:`settings-performance`,label:`Performance`},{id:`settings-diagnostics`,label:`Diagnostics`},{id:`settings-plugins`,label:`Plugins`},{id:`settings-mcps`,label:`MCPs`},{id:`settings-system`,label:`System`}].map(e=>p`
            <button
              type="button"
              role="tab"
              aria-selected=${this.activeSection===e.id?`true`:`false`}
              class=${this.activeSection===e.id?`is-active`:``}
              data-settings-jump=${e.id}
              @click=${()=>this._jumpTo(e.id)}
            >${e.label}</button>
          `)}
      </nav>

      ${this.loaded?this.loadError?p`
            <div class="app-error">
              ${D(`alert`)}
              <span>${this.loadError}</span>
              <button class="btn btn-small btn-secondary" type="button" @click=${()=>this._loadAll()}>Retry</button>
            </div>
          `:p`
            <form
              id="settingsForm"
              class="settings-grid"
              autocomplete="off"
              novalidate
              @submit=${this._onSubmit}
              @input=${this._onFormEvent}
              @change=${this._onFormEvent}
            >
              ${this._renderSavebar(r)}
              ${this.runnerIsDefault?v:p`
                    <div class="app-error" style="background:var(--surface-2);border:1px solid var(--border);color:var(--text);padding:10px 12px;border-radius:8px;">
                      <span>
                        Editing saved runner “${this.runnerOptions.find(e=>e.id===this.runnerId)?.name||this.runnerId}”.
                        Execution settings (engine, models, timeouts, approvals, llama.cpp, working folder) are stored on this runner.
                        Workspace import, backups, plugins, MCPs, performance, and system paths stay global.
                      </span>
                    </div>
                  `}
              ${this.activeSection===`settings-engine`?function(e,n,r){let i=e.modelProfiles?.profiles||{},o=n.find(e=>e.id===r.engine),s=o?o.description:``,c=e.engineCollapsed?`Expand engine settings`:`Collapse engine settings`;return p`
    <settings-section class="card settings-card" id="settings-engine">
      <div class="card-head">
        <div>
          <h2>Execution engine</h2>
          <p class="muted">Choose how each handoff reaches a model.</p>
        </div>
        <button
          class="icon-btn"
          id="engineCollapseBtn"
          type="button"
          aria-expanded=${!e.engineCollapsed}
          aria-controls="engineBody"
          aria-label=${c}
          title=${c}
          @click=${e._toggleEngineCollapsed}
        >${D(e.engineCollapsed?`chevronDown`:`chevronUp`)}</button>
      </div>

      <input type="hidden" id="engineInput" name="engine" .value=${e._val(`engine`)||`opencode`}>
      <div class="engine-layout" id="engineBody" ?hidden=${e.engineCollapsed}>
        <div class="field-row model-profile-row">
          <label class="field">
            <span>Model profile <em>optional, per machine</em></span>
            <select id="modelProfileSelect" aria-label="Model profile" @change=${e._onProfileChange}>
              <option value="" .selected=${!e.selectedProfile}>Custom / saved settings</option>
              ${Object.entries(i).map(([t,n])=>p`<option value=${t} .selected=${e.selectedProfile===t}>${n.label&&n.label!==t?`${n.label} · ${t}`:t}</option>`)}
            </select>
          </label>
          <button
            class="btn btn-secondary btn-small field-button"
            id="modelProfileReload"
            type="button"
            @click=${e._reloadProfiles}
          >Reload profiles</button>
          <button
            class="btn btn-secondary btn-small field-button"
            id="modelProfileSave"
            type="button"
            @click=${e._openProfileSaveModal}
          >Save current as profile</button>
        </div>
        <div class="field-row model-profile-actions">
          <button
            class="btn btn-secondary btn-small field-button"
            id="modelProfileUpdate"
            type="button"
            ?disabled=${e._busy(`profileUpdate`)}
            @click=${e._updateProfile}
          >${e._busy(`profileUpdate`)?`Updating...`:`Update`}</button>
          <button
            class="btn btn-danger btn-small field-button"
            id="modelProfileDelete"
            type="button"
            ?disabled=${e._busy(`profileDelete`)}
            @click=${e._deleteProfile}
          >${e._busy(`profileDelete`)?`Deleting...`:`Delete`}</button>
        </div>
        <p class="hint" id="modelProfileHint">${e._profileHint()}</p>

        <div class="engine-picker" id="enginePicker" role="tablist" aria-label="Execution engine">
          ${n.map(t=>p`
              <button
                class="engine-option ${r.engine===t.id?`is-selected`:``}"
                type="button"
                data-engine=${t.id}
                aria-pressed=${r.engine===t.id?`true`:`false`}
                ?disabled=${t.disabled}
                title=${t.title||``}
                @click=${()=>e._selectEngine(t.id)}
              >
                <span class="engine-option-icon">${D(t.icon)}</span>
                <strong>${t.label}</strong>
                <small>${t.description}</small>
              </button>
            `)}
        </div>

        <div class="engine-panels">
          <p class="engine-description" id="engineDescription">${s}</p>
          <div class="safety-note is-warning" id="engineUnavailableNote" ?hidden=${r.usable}>
            ${r.usable?``:`The saved engine “${e._val(`engine`)}” is unavailable. Pick another engine before running.`}
          </div>
          ${function(e,t){return p`
    <div class="engine-panel" data-engine-panel="preview" ?hidden=${t}>
      <div class="note">
        Preview reads each handoff file and streams it to the Runner. No model, shell command,
        or filesystem write is performed. This is the safest queue smoke test.
      </div>
    </div>
  `}(e,r.engine!==`preview`)}
          ${function(e,t){let n;n=e.opencodeLoading?`Checking your OpenCode Go models…`:e.opencodeError?e.opencodeError:e.opencodeAuth.length?`Signed in · `+e.opencodeAuth.join(` · `)+(e.opencodeModels.length?``:` — no opencode-go models on this account.`):`No OpenCode credentials found. Run “opencode auth login” in a terminal.`;let r=[];e.opencodeModels.length&&r.push(p`<span class="chip"><span class="dot"></span>opencode-go · ${e.opencodeModels.length}</span>`);let i=Math.max(0,(e.opencodeTotal||0)-e.opencodeModels.length);i&&r.push(p`<span class="chip is-muted">${i} other models</span>`);let a=e.opencodeModels.length?`${e.opencodeModels.length} Go models`:``;return p`
    <div class="engine-panel" data-engine-panel="opencode" ?hidden=${t}>
      <div class="field-row">
        ${e._renderField(`opencode_binary`,`opencode binary`,{placeholder:`opencode`,spellcheck:!1})}
        <button
          class="btn btn-secondary btn-small field-button"
          id="opencodeRefresh"
          type="button"
          ?disabled=${e._busy(`opencodeRefresh`)}
          @click=${e._refreshOpenCode}
        >${e._busy(`opencodeRefresh`)?`Refreshing…`:`Refresh models`}</button>
      </div>
      ${e._renderField(`opencode_model`,p`Go model${a?p` <em>${a}</em>`:v}`,{list:`opencodeModels`,placeholder:`opencode-go/deepseek-v4-pro`,spellcheck:!1})}
      <div class="chips" id="opencodeProviders">${r}</div>
      ${e._renderField(`opencode_agent`,`Agent`,{optional:`optional`,placeholder:`build`,spellcheck:!1})}
      ${e._renderField(`opencode_plan_agent`,`Plan agent`,{optional:`used for plan-then-code`,placeholder:`plan`,spellcheck:!1,planOnly:!0})}
      ${e._renderField(`opencode_plan_model`,`Plan model`,{optional:`optional, plan-then-code`,list:`opencodeModels`,placeholder:`Defaults to the Go model`,spellcheck:!1,planOnly:!0})}
      ${e._renderSwitch(`opencode_auto`,`Auto-approve tool actions`,p`Passes <code>--auto</code>. Only use on handoffs you trust.`,{autoConfirm:!0})}
      <div class="safety-note is-warning" id="autoSafetyNote" ?hidden=${!e._checked(`opencode_auto`)}>
        ${D(`alert`)}<span>Auto-approve is on. The agent can change files without asking.</span>
      </div>
      ${e._renderSwitch(`opencode_attach_file`,`Attach file instead of inlining`,`Better for long handoffs; the model is told to read the attachment.`)}
      ${e._renderSwitch(`opencode_thinking`,`Show thinking blocks`,p`Passes <code>--thinking</code> so model reasoning blocks appear in the output.`)}
      ${e._renderSwitch(`opencode_live_output`,`Stream output in a terminal`,`Uses a pseudo-terminal so the OpenCode CLI flushes progress live.`)}
      <div class="note" id="opencodeAuth">${n}</div>
    </div>
  `}(e,r.engine!==`opencode`)}
          ${function(e,t){let n=[{label:`Preview (cat)`,command:`cat {file}`}];for(let t of e.detected||[])n.push({label:String(t.label??``),command:String(t.preset??``)});return p`
    <div class="engine-panel" data-engine-panel="cli" ?hidden=${t}>
      <label class="field">
        <span>Command template${e._hintDot(`command_template`)}</span>
        <textarea name="command_template" rows="3" spellcheck="false" .value=${e._val(`command_template`)}></textarea>
      </label>
      <div class="chips" id="cliPresets">
        ${n.map(t=>p`
            <button
              class="chip"
              type="button"
              data-preset=${t.command}
              @click=${()=>e._setValue(`command_template`,t.command)}
            ><span class="dot"></span>${t.label}</button>
          `)}
      </div>
      ${e._renderField(`cli_model`,`Model`,{optional:`optional`,placeholder:`Model name passed to {model} and HANDOFF_MODEL`,spellcheck:!1})}
      ${e._renderField(`cli_plan_model`,`Plan model`,{optional:`optional, plan-then-code`,placeholder:`Defaults to the model above`,spellcheck:!1,planOnly:!0})}
      <p class="hint">
        Placeholders: <code>{file}</code> <code>{filename}</code> <code>{content}</code>
        <code>{dir}</code> <code>{workdir}</code> <code>{model}</code>. Values are shell-quoted for you.
      </p>
      <div class="inline-actions">
        <button
          class="btn btn-secondary btn-small"
          id="cliPreviewBtn"
          type="button"
          @click=${e._previewCliCommand}
        >Preview command</button>
      </div>
    </div>
  `}(e,r.engine!==`cli`)}
          ${function(e,t){let n=e.apiModels.length,r=n?`${n} models`:``,i;i=n?`Found ${n} model${n===1?``:`s`} on ${e.meta?.api_base_url||`the local API`}.`:e.meta?.api_key_set?`A server-side API key is saved. Enter a base URL and load models.`:`Enter a base URL and load models, or type a model id manually.`;let a=e.meta?.api_key_set?`Saved key — leave blank to keep`:`Optional bearer token`;return p`
    <div class="engine-panel" data-engine-panel="api" ?hidden=${t}>
      <div class="field-row">
        ${e._renderField(`api_base_url`,`Base URL`,{placeholder:`http://127.0.0.1:1234`,spellcheck:!1})}
        <button
          class="btn btn-secondary btn-small field-button"
          id="apiRefresh"
          type="button"
          ?disabled=${e._busy(`apiRefresh`)}
          @click=${e._loadApiModels}
        >${e._busy(`apiRefresh`)?`Loading…`:`Refresh models`}</button>
      </div>
      <p class="hint">
        OpenAI-compatible endpoint. <code>/v1</code> is added when needed. Works with LM Studio,
        Ollama, vLLM, and llama.cpp servers.
      </p>
      ${e._renderField(`api_model`,p`Model${r?p` <em>${r}</em>`:v}`,{list:`apiModels`,placeholder:`model-id`,spellcheck:!1})}
      <div class="note" id="apiNote">${i}</div>
      ${e._renderField(`api_plan_model`,`Plan model`,{optional:`optional, plan-then-code`,list:`apiModels`,placeholder:`Defaults to the model above`,spellcheck:!1,planOnly:!0})}
      ${e._renderField(`api_key`,`API key`,{optional:`optional, stored server-side`,type:`password`,placeholder:a,autocomplete:`new-password`,spellcheck:!1})}
      ${e._renderField(`api_system_prompt`,`System prompt`,{textarea:!0,rows:3})}
      <div class="field-grid two">
        ${e._renderField(`api_temperature`,`Temperature`,{type:`number`,min:0,max:2,step:.1})}
        ${e._renderField(`api_max_tokens`,`Max tokens`,{type:`number`,min:-1,step:1})}
      </div>
      <div class="field-grid two">
        ${e._renderSelect(`api_thinking`,`Thinking`,[{value:`auto`,label:`auto (server default)`},{value:`on`,label:`on`},{value:`off`,label:`off`}])}
        ${e._renderSelect(`api_reasoning_effort`,`Thinking effort`,[{value:`default`,label:`default`},{value:`none`,label:`none`},{value:`minimal`,label:`minimal`},{value:`low`,label:`low`},{value:`medium`,label:`medium`},{value:`high`,label:`high`},{value:`xhigh`,label:`xhigh`},{value:`max`,label:`max`}])}
      </div>
    </div>
  `}(e,r.engine!==`api`)}
          ${function(e,n){let r=!!e.meta?.llama_binary,i=[{value:`auto`,label:`auto`},{value:`on`,label:`on`},{value:`off`,label:`off`}],o=[{value:`default`,label:`default`},{value:`minimal`,label:`minimal`},{value:`low`,label:`low`},{value:`medium`,label:`medium`},{value:`high`,label:`high`},{value:`xhigh`,label:`xhigh`},{value:`max`,label:`max`}],s=[{value:`auto`,label:`auto (server default)`},{value:`none`,label:`none`},{value:`deepseek`,label:`deepseek`},{value:`deepseek-legacy`,label:`deepseek-legacy`}],c=[{value:`default`,label:`server default`},{value:`f16`,label:`f16`},{value:`q8_0`,label:`q8_0`},{value:`q4_0`,label:`q4_0`},{value:`q4_1`,label:`q4_1`},{value:`iq4_nl`,label:`iq4_nl`},{value:`q5_0`,label:`q5_0`},{value:`q5_1`,label:`q5_1`}];return p`
    <div class="engine-panel" data-engine-panel="local" ?hidden=${n}>
      ${function(e){let t=e.installer||{},n=e.installOptions,r=e.meta?.llama_binary||``,i=[`resolving`,`downloading`,`extracting`,`verifying`,`cancelling`].includes(t.state),o=!!r,s=t.state===`error`?`is-error`:i?`is-loading`:o?`is-running`:``,c=o?`llama-server ready`:`llama-server not found`,f=o?r+(e.meta?.llama_variant?` · `+e._variantLabel(e.meta.llama_variant):``):`Download a managed build, or point the binary field at an existing llama-server.`,u=n?.variants||[],d=e._effectiveVariant(),l=u.find(e=>e.recommended),m=i&&(t.percent!=null||t.state===`downloading`||t.state===`extracting`),h;return h=t.state===`error`?t.message||`Install failed.`:i?(t.message||`Working…`)+(t.percent==null?``:` · `+t.percent+`%`)+(t.bytes&&t.total?` · `+a(t.bytes)+` / `+a(t.total):``)+e._formatSpeed(t.speed):n?e._platformText()+` · `+n.tag+(l?` · recommended `+l.label+` (`+a(l.size)+`)`:``):e.llamaInstallOptionsError?e.llamaInstallOptionsError:e._platformText()||`Detecting platform and GPU…`,p`
    <div class="toolchain-card" id="llamaToolchain">
      <div class="toolchain-main">
        <span class="status-dot ${s}" id="llamaInstallDot"></span>
        <div>
          <strong id="llamaInstallTitle">${c}</strong>
          <p class="muted" id="llamaInstallLine">${f}</p>
        </div>
      </div>
      <div class="toolchain-actions">
        <select
          id="llamaVariant"
          aria-label="llama.cpp acceleration variant"
          @change=${t=>{e.llamaVariant=t.target.value}}
        >
          ${u.map(e=>p`<option value=${e.id} .selected=${e.id===d}>${e.label+(e.recommended?` · recommended`:``)+` · `+a(e.size)}</option>`)}
        </select>
        <button
          class="btn btn-secondary btn-small"
          id="llamaInstallBtn"
          type="button"
          ?disabled=${i||!n||e._busy(`llamaInstall`)}
          @click=${e._installLlama}
        >${i?`Installing…`:o?`Update / reinstall`:`Download llama.cpp`}</button>
        <button
          class="btn btn-secondary btn-small"
          id="llamaInstallCancel"
          type="button"
          ?hidden=${!i}
          @click=${e._cancelLlamaInstall}
        >Cancel</button>
      </div>
      <div class="download-progress" id="llamaInstallProgress" ?hidden=${!m}>
        <div
          class="download-progress-fill"
          id="llamaInstallProgressFill"
          style=${`width:${m&&t.percent||0}%`}
        ></div>
      </div>
      <p class="hint" id="llamaInstallMeta">${h}</p>
    </div>
  `}(e)}

      <div class="field-row">
        ${e._renderField(`llama_binary`,`llama-server binary`,{placeholder:`/path/to/llama-server`,spellcheck:!1})}
        <button
          class="btn btn-secondary btn-small field-button"
          id="llamaRefresh"
          type="button"
          ?disabled=${e._busy(`ggufRefresh`)}
          @click=${e._refreshGguf}
        >${e._busy(`ggufRefresh`)?`Scanning…`:`Refresh models`}</button>
      </div>

      ${e._renderField(`model_path`,`Model file`,{placeholder:`/path/to/model.gguf`,list:`ggufModels`,spellcheck:!1})}
      <div class="inline-actions">
        <button class="btn btn-secondary btn-small" id="browseModelsBtn" type="button" @click=${e._browseModels}>Browse models</button>
      </div>
      ${e._renderField(`local_plan_model`,`Plan model`,{optional:`optional, plan-then-code`,placeholder:`A smaller GGUF, loaded only for planning`,list:`ggufModels`,spellcheck:!1,planOnly:!0,fieldHint:`The managed server swaps models between the plan and code passes.`})}
      ${e._renderField(`models_dir`,`Models folder`,{placeholder:`/path/to/models`,spellcheck:!1})}
      ${e._renderField(`llama_port`,`Port`,{type:`number`,min:1,max:65535})}

      <div class="field-grid two">
        ${e._renderSelect(`llama_reasoning`,`Thinking`,[{value:`auto`,label:`auto (template default)`},{value:`on`,label:`on`},{value:`off`,label:`off`}])}
        ${e._renderSelect(`llama_reasoning_effort`,`Thinking effort`,o)}
      </div>
      <div class="field-grid two">
        ${e._renderField(`llama_reasoning_budget`,`Thinking budget`,{optional:`tokens`,type:`number`,min:-1,max:4e6,step:1,placeholder:`-1`})}
        ${e._renderSelect(`llama_reasoning_format`,`Thinking format`,s)}
      </div>

      <details class="advanced">
        <summary>Advanced model options</summary>
        <div class="field-grid two">
          ${e._renderField(`llama_threads`,`Threads`,{optional:`optional`,placeholder:`auto`,spellcheck:!1})}
          ${e._renderField(`llama_extra_args`,`Extra args`,{placeholder:`--flash-attn on`,spellcheck:!1})}
        </div>
        ${e._renderField(`local_system_prompt`,`System prompt`,{textarea:!0,rows:3})}
        <div class="field-grid two">
          ${e._renderField(`local_temperature`,`Temperature`,{type:`number`,min:0,max:2,step:.1})}
          ${e._renderField(`local_max_tokens`,`Max tokens`,{type:`number`,min:-1,step:1})}
        </div>
        <div class="field-grid two">
          ${e._renderField(`local_seed`,`Seed`,{optional:`-1 random`,type:`number`,min:-1,max:0x7fffffff,step:1})}
          ${e._renderField(`local_top_k`,`Top K`,{optional:`0 off`,type:`number`,min:0,max:1e3,step:1})}
        </div>
        <div class="field-grid two">
          ${e._renderField(`local_top_p`,`Top P`,{type:`number`,min:0,max:1,step:.01})}
          ${e._renderField(`local_repeat_penalty`,`Repeat penalty`,{type:`number`,min:0,max:2,step:.01})}
        </div>
      </details>

      <details class="advanced">
        <summary>Server tuning</summary>
        <div class="field-grid three">
          ${e._renderField(`llama_ctx`,`Context`,{type:`number`,min:0,step:512})}
          ${e._renderField(`llama_gpu_layers`,`GPU layers`,{placeholder:`auto`})}
          ${e._renderField(`llama_parallel`,`Parallel slots`,{optional:`0 default`,type:`number`,min:0,max:256,step:1})}
        </div>
        <div class="field-grid two">
          ${e._renderSelect(`llama_flash_attn`,`Flash attention`,i)}
          ${e._renderSelect(`llama_jinja`,`Jinja templates`,i)}
        </div>
        <div class="field-grid three">
          ${e._renderField(`llama_batch_size`,`Batch size`,{optional:`0 default`,type:`number`,min:0,max:65536,step:1})}
          ${e._renderField(`llama_ubatch_size`,`Micro-batch`,{optional:`0 default`,type:`number`,min:0,max:65536,step:1})}
          ${e._renderField(`llama_cache_reuse`,`Prefix cache`,{optional:`0 off`,type:`number`,min:0,max:65536,step:1})}
        </div>
        <div class="field-grid two">
          ${e._renderSelect(`llama_kv_type_k`,`KV cache K`,c)}
          ${e._renderSelect(`llama_kv_type_v`,`KV cache V`,c)}
        </div>
        ${e._renderSwitch(`llama_mmap`,`Memory-map model file`,`Off loads the whole model into RAM instead of mapping it.`)}
        ${e._renderSwitch(`llama_mlock`,`Lock model in RAM`,`Prevents swapping; needs enough memory for the full model.`)}
        <div class="field-grid three">
          ${e._renderSelect(`llama_split_mode`,`Split mode`,[{value:`default`,label:`server default`},{value:`none`,label:`none`},{value:`layer`,label:`layer`},{value:`row`,label:`row`},{value:`tensor`,label:`tensor`}])}
          ${e._renderField(`llama_tensor_split`,`Tensor split`,{placeholder:`3,1`,spellcheck:!1})}
          ${e._renderField(`llama_main_gpu`,`Main GPU`,{optional:`0 default`,type:`number`,min:0,max:16,step:1})}
        </div>
      </details>

      ${function(e){let n=e.llama?.state||`stopped`,r=n===`running`?`is-running`:n===`loading`?`is-loading`:n===`error`?`is-error`:``,i=n===`running`?`Local model ready`:n===`loading`?`Loading model…`:n===`error`?`Model error`:n===`stopping`?`Stopping model…`:`Local model idle`,a=e.llama?.message||t(e.meta?.model_path)||`No model loaded`,o=n===`running`||n===`loading`||n===`stopping`;return p`
    <div class="llama-status-card" id="llamaSettingsStatus">
      <div class="llama-status-main">
        <span class="status-dot ${r}" id="llamaSettingsDot"></span>
        <div>
          <strong id="llamaSettingsTitle">${i}</strong>
          <p class="muted" id="llamaSettingsLine">${a}</p>
        </div>
      </div>
      <div class="head-actions">
        <button
          class="btn btn-secondary btn-small"
          id="llamaStartBtn"
          type="button"
          ?disabled=${o||e._busy(`llamaStart`)}
          @click=${e._startLlama}
        >Start</button>
        <button
          class="btn btn-secondary btn-small"
          id="llamaStopBtn"
          type="button"
          ?disabled=${!o||e._busy(`llamaStop`)}
          @click=${e._stopLlama}
        >Stop</button>
      </div>
    </div>
  `}(e)}

      <div class="inline-actions">
        <button
          class="btn btn-secondary btn-small"
          id="llamaPreviewBtn"
          type="button"
          ?disabled=${e._busy(`llamaPreview`)}
          @click=${e._previewLlamaCommand}
        >${e._busy(`llamaPreview`)?`Building…`:`Preview command`}</button>
      </div>

      ${r?v:p`
            <div class="note" id="llamaBuildNote">
              Needs <code>llama-server</code>. Build it from llama.cpp with
              <code>cmake -B build &amp;&amp; cmake --build build -t llama-server</code>,
              then point the binary field at it.
            </div>
          `}
    </div>
  `}(e,r.engine!==`local`)}
          ${n.filter(e=>e.plugin).map(t=>function(e,t,n){return p`
    <div class="engine-panel" data-engine-panel=${t.id} data-plugin-panel="1" ?hidden=${n}>
      <div class="note">${t.description}</div>
      <p class="hint">Configure this provider in Settings → Plugins.</p>
      <div class="inline-actions">
        <button
          class="btn btn-secondary btn-small"
          type="button"
          data-plugin-configure=${t.id}
          @click=${()=>e._configurePluginFromEngine(t.id)}
        >Configure in Settings</button>
      </div>
    </div>
  `}(e,t,r.engine!==t.id))}
        </div>
        <datalist id="opencodeModels">
          ${e.opencodeModels.map(e=>p`<option value=${e.id}></option>`)}
        </datalist>
        <datalist id="apiModels">
          ${e.apiModels.map(e=>p`<option value=${e.id}>${e.name||e.id}</option>`)}
        </datalist>
        <datalist id="ggufModels">
          ${e.ggufModels.map(e=>p`<option value=${e.path}>${`${e.name} · ${a(e.size)}`}</option>`)}
        </datalist>
      </div>
    </settings-section>
  `}(this,i,s):v}
              ${this.activeSection===`settings-workspace`?function(e){let t=e.workspaceImport||{},r=O.includes(t.state),i=Array.isArray(t.backups)?t.backups:[],o=t.state===`error`?`is-error`:r?`is-loading`:t.state===`done`?`is-running`:``,s=t.target?`Target: `+t.target:`Clone a GitHub repository into the workspace and make it the working directory.`,c=t.retention_days||3,f;f=t.state===`error`?t.error||t.message||`Import failed.`:r?(t.message||`Working…`)+(t.percent==null?``:` · `+t.percent+`%`):t.state===`done`||t.state===`cancelled`?t.message||``:`The repository is cloned into the workspace folder and the folder it replaces is backed up for `+c+` days.`;let u=r&&t.percent!=null;return p`
    <settings-section class="card settings-card" id="settings-workspace">
      <div class="card-head">
        <div>
          <h2>Workspace &amp; safety</h2>
          <p class="muted">Where handoffs live and where agents do their work.</p>
        </div>
      </div>

      ${e._renderField(`handoff_dir`,`Handoff folder`,{spellcheck:!1})}
      ${e._renderField(`workdir`,`Working directory`,{spellcheck:!1})}
      ${e._renderField(`workspace_root`,`Workspace root`,{optional:`optional`,spellcheck:!1,fieldHint:`Repository imports are placed here. Leave blank to use the working directory.`})}

      <div class="toolchain-card" id="workspaceImport">
        <div class="toolchain-main">
          <span class="status-dot ${o}" id="workspaceImportDot"></span>
          <div>
            <strong id="workspaceImportTitle">Import a repository</strong>
            <p class="muted" id="workspaceImportLine">${s}</p>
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
              .value=${e.workspaceRepoUrl}
              @input=${t=>{e.workspaceRepoUrl=t.target.value}}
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
              .value=${e.workspaceRepoBranch}
              @input=${t=>{e.workspaceRepoBranch=t.target.value}}
            >
          </label>
        </div>
        <div class="toolchain-actions">
          <button
            class="btn btn-secondary btn-small"
            id="workspaceImportBtn"
            type="button"
            ?disabled=${r||e._busy(`workspaceImport`)}
            @click=${e._startWorkspaceImport}
          >${r?`Importing…`:`Import repository`}</button>
          <button
            class="btn btn-secondary btn-small"
            id="workspaceImportCancel"
            type="button"
            ?hidden=${!r}
            @click=${e._cancelWorkspaceImport}
          >Cancel</button>
        </div>
        <div class="download-progress" id="workspaceImportProgress" ?hidden=${!u}>
          <div
            class="download-progress-fill"
            id="workspaceImportProgressFill"
            style=${`width:${r&&t.percent||0}%`}
          ></div>
        </div>
        <p class="hint" id="workspaceImportMeta">${f}</p>
        <div class="workspace-import-backups" id="workspaceImportBackups" ?hidden=${i.length===0}>
          ${i.map(t=>{let i=t.created_at?n(t.created_at):``,o=t.archive_bytes?a(t.archive_bytes):``,s=t.target||t.name||t.path;return p`
              <div class="workspace-backup">
                <div class="workspace-backup-main">
                  <strong>${s}</strong>
                  <span>${[i,o].filter(Boolean).join(` · `)}</span>
                </div>
                <button
                  class="btn btn-secondary btn-small"
                  type="button"
                  ?disabled=${r||!t.restorable}
                  @click=${()=>e._restoreWorkspaceBackup(String(t.path))}
                >Restore</button>
                <button
                  class="btn btn-secondary btn-small"
                  type="button"
                  ?disabled=${r}
                  @click=${()=>e._deleteWorkspaceBackup(String(t.path))}
                >Delete</button>
              </div>
            `})}
        </div>
      </div>

      ${e._renderSwitch(`stop_on_failure`,`Stop on failure`,`Don't continue the queue after a failed handoff.`,{compact:!0})}

      ${e._renderSwitch(`plan_then_code`,`Plan first, then code`,`Run a read-only planning session, save the result as a new handoff, then execute that handoff. Each engine can use a separate, faster plan model.`)}
      ${e._renderSwitch(`enable_step_models`,`Per-step model overrides`,`Choose a different model for the handoff and for individual sub-steps.`)}
      ${e._renderSwitch(`step_models_all_engines`,`Suggest models from every engine`,`Include OpenCode, Local API, and llama.cpp models in the override suggestions.`,{hidden:!e._checked(`enable_step_models`)})}

      <h3 class="settings-subhead">Local agent loop <em>Local API &amp; llama.cpp</em></h3>
      <div class="field-grid two">
        ${e._renderField(`local_max_steps`,`Max tool steps`,{type:`number`,min:0,max:200,step:1,fieldHint:`1–200 steps per handoff. Set to 0 for unlimited.`})}
        ${e._renderSelect(`tool_approval_mode`,`Tool approval`,[{value:`auto_safe`,label:`Ask before writes & commands`},{value:`always`,label:`Ask before every tool`},{value:`command_review`,label:`Auto (Command Review) — prompt, auto-allow safe`},{value:`never`,label:`Never ask (unsafe)`}])}
      </div>
      ${e._renderSelect(`live_output_detail`,`Live output detail`,[{value:`quiet`,label:`Quiet — final text, writes & commands`},{value:`normal`,label:`Normal — text, tools, steps`},{value:`verbose`,label:`Verbose — also reasoning & token streaming`}],{fieldHint:`How much agent activity appears in the live output.`})}
      <div
        class="safety-note is-warning"
        id="approvalSafetyNote"
        ?hidden=${e._val(`tool_approval_mode`)!==`never`}
      >
        ${D(`alert`)}<span>Tool approval is off. The local model can write files and run commands without asking.</span>
      </div>

      <div class="note">Confinement and resource limits live in <strong>Sandbox &amp; limits</strong>.</div>
    </settings-section>
  `}(this):v}
              ${this.activeSection===`settings-sandbox`?function(e){let t=!e.sandbox||e.sandbox.available!==!1,n=!e.sandbox||e.sandbox.prlimit!==!1,r=e._checked(`sandbox_runs`),i=`safety-note `+(t?`is-ok`:`is-warning`),a=t?r?`bubblewrap detected. Agent commands and custom actions are confined to the working directory.`:`bubblewrap detected. Turn this on to confine agent commands and custom actions.`:`bubblewrap was not found. Runs continue without confinement, even when this is on.`,o=[`sandbox_memory_limit_mb`,`sandbox_max_file_size_mb`,`sandbox_cpu_seconds`,`sandbox_max_procs`,`sandbox_max_open_files`,`sandbox_tmpfs_size_mb`].some(t=>Number(e._val(t)||0)>0);return p`
    <settings-section class="card settings-card" id="settings-sandbox">
      <div class="card-head">
        <div>
          <h2>Sandbox &amp; limits</h2>
          <p class="muted">Confinement and resource limits for agent commands and custom actions.</p>
        </div>
      </div>

      ${e._renderSwitch(`sandbox_runs`,`Confine agents to the working directory`,`Uses bubblewrap when installed so commands can only write inside the working directory (and their own config folders).`)}
      <div class=${i} id="sandboxNote">${a}</div>

      <h3 class="settings-subhead">Network, processes &amp; timeouts</h3>
      <div class="field-grid two">
        ${e._renderSelect(`sandbox_unshare_net`,`Network isolation`,[{value:`off`,label:`Off — network allowed`},{value:`plan_only`,label:`Read-only planning passes only`},{value:`all_runs`,label:`Every run — no network`}],{fieldHint:`Give the sandbox its own network namespace so it cannot reach the network.`})}
        ${e._renderField(`per_file_timeout`,`Per-file timeout`,{optional:`seconds`,type:`number`,min:0,step:30,fieldHint:`Wall-clock seconds one handoff or custom action may run. 0 = no timeout.`})}
      </div>
      ${e._renderSwitch(`sandbox_unshare_pid`,`Isolate process IDs`,`Give the sandbox its own PID namespace so agent processes only see themselves. Needs bubblewrap and may confuse tools that inspect host processes.`)}

      <h3 class="settings-subhead">Resource limits <em>0 = off</em></h3>
      <div class="field-grid two">
        ${e._renderField(`sandbox_memory_limit_mb`,`Memory limit`,{optional:`MB`,type:`number`,min:0,max:524288,step:64,placeholder:`0`,fieldHint:`Address space per process in MB (RLIMIT_AS). Too low a value can break memory-mapped tools.`})}
        ${e._renderField(`sandbox_max_file_size_mb`,`Max file size`,{optional:`MB`,type:`number`,min:0,max:102400,step:16,placeholder:`0`,fieldHint:`Largest single file an agent may write (RLIMIT_FSIZE).`})}
        ${e._renderField(`sandbox_cpu_seconds`,`CPU time limit`,{optional:`seconds`,type:`number`,min:0,max:86400,step:30,placeholder:`0`,fieldHint:`CPU-seconds one process may consume (RLIMIT_CPU), not wall-clock time.`})}
        ${e._renderField(`sandbox_max_procs`,`Max processes`,{optional:`processes`,type:`number`,min:0,max:16384,step:1,placeholder:`0`,fieldHint:`Processes/threads one agent may create (RLIMIT_NPROC); stops fork bombs.`})}
        ${e._renderField(`sandbox_max_open_files`,`Max open files`,{optional:`files`,type:`number`,min:0,max:1048576,step:64,placeholder:`0`,fieldHint:`Open file descriptors one agent may hold (RLIMIT_NOFILE); 0 keeps the server default.`})}
        ${e._renderField(`sandbox_tmpfs_size_mb`,`Scratch space size`,{optional:`MB`,type:`number`,min:0,max:32768,step:64,placeholder:`0`,fieldHint:`Private /tmp inside the sandbox; 0 uses the system default. Thrown away when the command ends.`})}
      </div>
      ${!n&&o?p`<div class="safety-note is-warning" id="sandboxLimitsNote">
            ${D(`alert`)}<span>Resource limits are configured but prlimit is missing; runs will be refused until it is installed.</span>
          </div>`:v}
    </settings-section>
  `}(this):v}
              ${this.activeSection===`settings-data`?function(e){let t=e._val(`backup_retention_mode`)||`keep_all`,n=t===`keep_last`,r=t===`keep_days`,i=e.backups?.totals||{},s=e.backups?`${i.runs||0} run${i.runs===1?``:`s`} · ${i.snapshots||0} snapshot${i.snapshots===1?``:`s`} · ${a(i.bytes||0)}`:`Loading snapshots…`,c=e.backups?.runs||[];return p`
    <settings-section class="card settings-card" id="settings-data">
      <div class="card-head">
        <div>
          <h2>Data &amp; backups</h2>
          <p class="muted">Run history, snapshots, and what gets pruned.</p>
        </div>
      </div>

      ${e._renderField(`history_retention_runs`,`Keep history`,{optional:`runs`,type:`number`,min:0,step:1,fieldHint:`0 = keep every run. Older runs are pruned at startup.`})}
      ${e._renderSwitch(`llama_log_window`,`Show llama.cpp log window`,p`Stream <code>llama-server</code> output in a separate window below Live output. Logs are always saved in the background so load errors, OOM, and GPU failures can be inspected later.`)}
      ${e._renderField(`llama_log_max_lines`,`llama.cpp log lines`,{optional:`per run`,type:`number`,min:100,max:1e5,step:100,fieldHint:`Caps how much server output is stored for one run. 100–100000 lines.`})}

      <h3 class="settings-subhead">Backups</h3>
      ${e._renderSwitch(`backup_before_run`,`Back up before each handoff`,p`Copy the working directory to <code>data/backups/</code> before every handoff, so you can roll back to the step that broke.`)}
      ${e._renderSwitch(`backup_per_substep`,`Back up before each sub-step`,`Take a fresh snapshot before every task inside a handoff, not just once per handoff.`,{hidden:!e._checked(`backup_before_run`)})}
      ${e._renderSelect(`backup_retention_mode`,`Backup retention policy`,[{value:`keep_all`,label:`Never prune`},{value:`keep_last`,label:`Keep last N runs`},{value:`keep_days`,label:`Keep snapshots for N days`}])}
      <div class="field-grid two">
        ${e._renderField(`max_backups`,`Keep last`,{optional:`runs`,type:`number`,min:1,step:1,hidden:!n,disabled:!n})}
        ${e._renderField(`backup_retention_days`,`Keep for`,{optional:`days`,type:`number`,min:1,step:1,hidden:!r,disabled:!r})}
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
          ?disabled=${e._busy(`backupPrune`)}
          @click=${e._pruneBackups}
        >${D(`refresh`)}${e._busy(`backupPrune`)?`Pruning…`:`Prune backups now`}</button>
      </div>

      <div class="data-browser">
        <button
          class="data-browser-toggle"
          id="backupsCollapseBtn"
          type="button"
          aria-expanded=${e.backupsOpen?`true`:`false`}
          aria-controls="backupsBody"
          @click=${e._toggleBackupsOpen}
        >
          <span class="data-browser-title">Browse snapshots</span>
          <span class="muted" id="backupsSummary">${s}</span>
          <span class="data-browser-chevron">${D(`chevronDown`)}</span>
        </button>
        <div class="data-browser-body" id="backupsBody" ?hidden=${!e.backupsOpen}>
          <div class="inline-actions">
            <button
              class="btn btn-small btn-secondary"
              id="backupsRefreshBtn"
              type="button"
              ?disabled=${e._busy(`backupsRefresh`)}
              @click=${e._refreshBackupList}
            >${D(`refresh`)}Refresh</button>
          </div>
          <div class="backups-error" id="backupsError" ?hidden=${!e.backupsError}>
            ${e.backupsError?`Could not load backups: `+e.backupsError:``}
          </div>
          <div class="backups-list" id="backupsList">
            ${c.map(t=>{let n=t.snapshots||[],r=!!e.collapsedBackupRuns[t.name],i=n.filter(n=>e.backupChecks[`${t.name}|${n.name}`]).map(e=>e.name),s=i.length,c=t.loose?`Loose snapshots`:t.name;return p`
                <article class="backup-run ${s?`has-selection`:``}" data-backup-run=${t.name}>
                  <div class="backup-run-head">
                    <button
                      class="backup-run-toggle ${r?`is-collapsed`:``}"
                      type="button"
                      data-backup-toggle
                      aria-expanded=${r?`false`:`true`}
                      @click=${()=>e._toggleBackupRun(t.name)}
                    >${D(`chevronDown`)}<span class="backup-run-name">${c}</span></button>
                    <div class="backup-run-meta">
                      <span>${o(t.created_at)}</span>
                      <span>${n.length} snapshot${n.length===1?``:`s`}</span>
                      <span>${a(t.bytes||0)}</span>
                    </div>
                    <div class="backup-run-actions">
                      <button class="link-btn" type="button" data-copy-path=${t.path} @click=${()=>e._copyPath(String(t.path))}>Copy path</button>
                      ${t.loose?v:p`<button
                            class="btn btn-small btn-danger"
                            type="button"
                            data-backup-delete-run
                            data-run=${t.name}
                            @click=${()=>e._confirmDeleteBackupRun(t.name)}
                          >Delete run</button>`}
                    </div>
                  </div>
                  <div class="backup-snapshots" ?hidden=${r}>
                    ${n.map(n=>{let r=`${t.name}|${n.name}`;return p`
                        <div class="backup-snapshot-row">
                          <label class="backup-check-wrap">
                            <input
                              type="checkbox"
                              data-backup-check
                              data-run=${t.name}
                              data-snapshot=${n.name}
                              .checked=${!!e.backupChecks[r]}
                              aria-label=${`Select `+n.name}
                              @change=${t=>e._setBackupCheck(r,t.target.checked)}
                            >
                          </label>
                          <div class="backup-snapshot-main">
                            <span class="backup-snapshot-name">${n.name}</span>
                            <span class="backup-snapshot-meta">${o(n.modified_at)} · ${n.files||0} file${n.files===1?``:`s`} · ${a(n.bytes||0)}</span>
                          </div>
                          <span class="backup-badge ${n.format===`zip`?`is-current`:``}">${e._backupFormatLabel(n)}</span>
                          <div class="backup-snapshot-actions">
                            <button class="link-btn" type="button" data-copy-path=${n.path} @click=${()=>e._copyPath(String(n.path))}>Copy path</button>
                            <button
                              class="link-btn"
                              type="button"
                              data-backup-restore
                              data-run=${t.name}
                              data-snapshot=${n.name}
                              @click=${()=>e._openBackupRestoreModal(t.name,n.name)}
                            >Restore…</button>
                          </div>
                        </div>
                      `})}
                    <div class="backup-run-foot">
                      <button
                        class="btn btn-small btn-danger"
                        type="button"
                        data-backup-delete-selected
                        data-run=${t.name}
                        ?disabled=${s===0}
                        @click=${()=>e._confirmDeleteBackupSnapshots(t.name,i)}
                      >${s?`Delete selected (${s})`:`Delete selected`}</button>
                    </div>
                  </div>
                </article>
              `})}
          </div>
          <div class="empty backup-empty" id="backupsEmpty" ?hidden=${!e.backups||c.length!==0}>
            <span class="empty-icon">${D(`folder`)}</span>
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
  `}(this):v}
              ${this.activeSection===`settings-performance`?(e=this,p`
    <settings-section class="card settings-card" id="settings-performance">
      <div class="card-head">
        <div>
          <h2>Performance</h2>
          <p class="muted">Opt-in telemetry for the app, the local AI, and the host.</p>
        </div>
      </div>
      ${e._renderSwitch(`perf_enabled`,`Track performance`,`Samples CPU, memory, GPU, temperatures, and disk I/O in the background and shows a Performance tab. Off by default; no database is created until you enable it.`)}
      <div class="field-grid two">
        ${e._renderField(`perf_sample_seconds`,`Sample every`,{optional:`seconds`,type:`number`,min:1,max:3600,step:1,fieldHint:`1–3600 seconds. 5 seconds is a good balance.`})}
        ${e._renderField(`perf_history_days`,`Keep`,{optional:`days of history`,type:`number`,min:1,max:3650,step:1,fieldHint:`Older samples are pruned automatically.`})}
      </div>
      ${e._renderField(`perf_max_mb`,`Storage cap`,{optional:`MB`,type:`number`,min:0,max:1e5,step:1,fieldHint:`0 = no size cap. The oldest samples are dropped first.`})}
      <h3 class="settings-subhead">What to sample</h3>
      <div class="perf-track-grid">
        ${e._renderSwitch(`perf_track_ai`,`AI processes`,`RSS and CPU for llama.cpp and agent subprocesses.`,{track:!0})}
        ${e._renderSwitch(`perf_track_gpu`,`GPU`,p`Utilisation, VRAM, and temperature via <code>nvidia-smi</code> or sysfs.`,{track:!0})}
        ${e._renderSwitch(`perf_track_power`,`Power`,`GPU watts plus RAPL package energy when readable.`,{track:!0})}
        ${e._renderSwitch(`perf_track_temps`,`Temperatures`,p`CPU, GPU, and NVMe sensors from <code>/sys/class/hwmon</code>.`,{track:!0})}
        ${e._renderSwitch(`perf_track_disk_io`,`Disk I/O`,p`Physical device throughput from <code>/proc/diskstats</code>.`,{track:!0})}
      </div>
      <div class="note">
        <strong>Running in Docker?</strong>
        Temperatures and package power need <code>/sys/class/hwmon</code> and
        <code>/sys/class/powercap</code> mounted read-only into the container.
        Everything else degrades to “unavailable” when a probe is missing.
      </div>
    </settings-section>
  `):v}
              ${this.activeSection===`settings-diagnostics`?function(e){let t=e.diagnostics,n=t?.enabled===!0&&e._checked(`diagnostics_enabled`),r=t?.totals||{},i=t?.js||{},o=t?.api||{},s=t?.tabs||{},c=t?.sessions||{},f=t?.actions||{},u=t?.timings||{},d=t?.performance,l=t?.privacy||`Stored only on this machine in data/diagnostics.db. No prompts, file contents, request bodies, query strings, or model data are recorded.`,m=o.errors_by_status||{},h=Array.from(new Set([`401`,`404`,`409`,`500`,...Object.keys(m).sort()])),g=Array.isArray(i.recent)?i.recent:[],_=Array.isArray(o.recent_errors)?o.recent_errors:[],y=Array.isArray(f.recent_failures)?f.recent_failures:[],b=Array.isArray(f.by_name)?f.by_name:[],x=s.views||{},S=s.durations||{},C=Array.from(new Set([...Object.keys(x),...Object.keys(S)])),w=u.page_load?.latest||null,T=d?.enabled===!0,E=d?.averages||{},O=d?.totals?.today||{};return p`
    <settings-section class="card settings-card" id="settings-diagnostics">
      <div class="card-head">
        <div>
          <h2>Diagnostics</h2>
          <p class="muted">Local, opt-in product diagnostics. Nothing is sent off this machine.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-small btn-secondary" type="button" ?disabled=${e.diagnosticsLoading} @click=${()=>e._loadDiagnostics()}>
            ${D(`refresh`)}Refresh
          </button>
          <button class="btn btn-small btn-secondary" type="button" ?disabled=${!n} @click=${()=>e._exportDiagnostics()}>
            ${D(`download`)}Export JSON
          </button>
          <button class="btn btn-small btn-danger" type="button" ?disabled=${!n} @click=${()=>e._resetDiagnostics()}>
            Reset
          </button>
        </div>
      </div>
      ${e._renderSwitch(`diagnostics_enabled`,`Save local diagnostics`,`Opt-in, local-only collection of JavaScript errors, API error counts, tab/session usage, action failures, and timing summaries. Off by default; no database is created until enabled.`)}
      <div class="diag-note">
        <strong>Privacy:</strong> ${l}
        Diagnostics never include prompts, handoff contents, file contents, request bodies, query strings, cookies, or model payloads. Turning this off stops collection and clears unsent client diagnostics.
      </div>
      ${e.diagnosticsLoading&&!t?p`<p class="hint">Loading diagnostics…</p>`:e.diagnosticsError?p`<div class="app-error"><span>${e.diagnosticsError}</span><button class="btn btn-small" type="button" @click=${()=>e._loadDiagnostics()}>Retry</button></div>`:n?t?p`
                  <div class="diag-grid">
                    <div class="system-row">
                      <span>JS errors</span>
                      <strong>${Number(i.total||0)} total</strong>
                    </div>
                    <div class="system-row">
                      <span>API errors</span>
                      <strong>${Number(o.error_total||0)} total</strong>
                    </div>
                    <div class="system-row">
                      <span>Action failures</span>
                      <strong>${Number(f.failure||0)} / ${Number(f.total||0)}</strong>
                    </div>
                    <div class="system-row">
                      <span>Sessions</span>
                      <strong>${Number(c.starts||0)} · ${M(c.avg_ms)} avg</strong>
                    </div>
                  </div>
                  <div class="diag-grid">
                    <div class="diag-block">
                      <h3>JS errors <em>${Number(i.errors||0)} errors · ${Number(i.rejections||0)} rejections</em></h3>
                      <div class="diag-list">
                        ${g.length?g.map(e=>p`
                              <div class="diag-item">
                                <strong>${e.name||e.kind}</strong>
                                <span>${e.message||`(no message)`}</span>
                                <span>${N(e.ts)} · ${e.kind}</span>
                              </div>
                            `):p`<span class="hint">No JavaScript errors recorded.</span>`}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>API errors <em>${Number(o.error_total||0)} total</em></h3>
                      <div class="diag-statuses">
                        ${h.map(e=>p`
                          <span class="diag-status ${Number(m[e]||0)?`is-bad`:``}">
                            ${e}: ${Number(m[e]||0)}
                          </span>
                        `)}
                      </div>
                      <div class="diag-list">
                        ${_.length?_.map(e=>p`
                              <div class="diag-item">
                                <strong>${e.method} ${e.route} → ${e.status}</strong>
                                <span>${N(e.ts)}${e.duration_ms==null?``:` · ${M(e.duration_ms)}`}</span>
                              </div>
                            `):p`<span class="hint">No API errors recorded.</span>`}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>Tab &amp; session usage <em>${Number(c.starts||0)} sessions</em></h3>
                      <div class="diag-row"><span>Completed session time</span><strong>${M(c.total_ms)}</strong></div>
                      <div class="diag-row"><span>Average session</span><strong>${M(c.avg_ms)}</strong></div>
                      <div class="diag-list">
                        ${C.length?C.map(e=>p`
                              <div class="diag-row">
                                <span>${e}</span>
                                <strong>${Number(x[e]||0)} views · ${M(S[e]?.total_ms)}</strong>
                              </div>
                            `):p`<span class="hint">No tab usage recorded yet.</span>`}
                      </div>
                    </div>
                    <div class="diag-block">
                      <h3>Action failures <em>${Number(f.success||0)} ok · ${Number(f.failure||0)} failed</em></h3>
                      <div class="diag-list">
                        ${b.length?b.map(e=>p`
                              <div class="diag-row">
                                <span>${e.name}</span>
                                <strong>${Number(e.failure||0)} failed / ${Number(e.total||0)} · ${M(e.avg_ms)} avg</strong>
                              </div>
                            `):p`<span class="hint">No actions recorded yet.</span>`}
                      </div>
                      ${y.length?p`
                            <div class="diag-list">
                              ${y.slice(0,6).map(e=>p`
                                <div class="diag-item">
                                  <strong>${e.name}: ${e.message||`failed`}</strong>
                                  <span>${N(e.ts)}${e.duration_ms==null?``:` · ${M(e.duration_ms)}`}</span>
                                </div>
                              `)}
                            </div>
                          `:v}
                    </div>
                  </div>
                  <div class="diag-block">
                    <h3>Performance summary timings</h3>
                    <div class="diag-grid" style="margin:0">
                      <div class="diag-row"><span>API requests</span><strong>${M(u.api?.avg_ms)} avg · ${M(u.api?.max_ms)} max (${Number(u.api?.count||0)})</strong></div>
                      <div class="diag-row"><span>Client actions</span><strong>${M(u.actions?.avg_ms)} avg · ${M(u.actions?.max_ms)} max (${Number(u.actions?.count||0)})</strong></div>
                      <div class="diag-row"><span>Tab dwell</span><strong>${M(u.tabs?.avg_ms)} avg · ${M(u.tabs?.max_ms)} max (${Number(u.tabs?.count||0)})</strong></div>
                      <div class="diag-row"><span>Page load</span><strong>${w?`${M(w.duration_ms)} load · ${M(w.ttfb_ms)} TTFB · ${M(w.dom_ms)} DOM`:`—`}</strong></div>
                    </div>
                    ${T?p`
                          <div class="diag-note">
                            Performance sampler: ${d?.running?`running`:`not running`} ·
                            ${Number(d?.status?.samples||0)} samples ·
                            today ${Number(O.runs||0)} run${Number(O.runs||0)===1?``:`s`} ·
                            avg CPU ${E.cpu_pct==null?`—`:Number(E.cpu_pct).toFixed(1)+`%`} ·
                            avg app RAM ${E.rss_bytes==null?`—`:a(E.rss_bytes)} ·
                            avg GPU ${E.gpu_util==null?`—`:Number(E.gpu_util).toFixed(0)+`%`} ·
                            avg KV ${E.kv_cache_pct==null?`—`:Number(E.kv_cache_pct).toFixed(1)+`%`}
                          </div>
                        `:p`<p class="hint">Performance tracking is off. Enable it in Settings → Performance to include sampler timings here.</p>`}
                  </div>
                  <p class="hint">
                    Stored events: ${Number(r.events||0)} · database ${a(Number(r.db_bytes||0))}${r.last_event_at?` · last event ${N(r.last_event_at)}`:``}
                  </p>
                `:v:p`<p class="hint">Local diagnostics are off. Enable them above and save settings to start collecting.</p>`}
    </settings-section>
  `}(this):v}
              ${this.activeSection===`settings-plugins`?function(e){let t=(e.pluginList||[]).filter(e=>e.kind!==`tool_source`),n=e.pluginsCollapsed?`Expand plugins settings`:`Collapse plugins settings`;return p`
    <settings-section class="card settings-card" id="settings-plugins">
      <div class="card-head">
        <div>
          <h2>Plugins</h2>
          <p class="muted">Enable, configure, and inspect extensions.</p>
        </div>
        <button
          class="icon-btn"
          id="pluginsCollapseBtn"
          type="button"
          aria-expanded=${!e.pluginsCollapsed}
          aria-controls="pluginsBody"
          aria-label=${n}
          title=${n}
          @click=${e._togglePluginsCollapsed}
        >${D(e.pluginsCollapsed?`chevronDown`:`chevronUp`)}</button>
      </div>

      <div id="pluginsBody" ?hidden=${e.pluginsCollapsed}>
        ${j(e,t)}

        ${k.map(n=>{let r=t.filter(e=>e.kind===n.kind);return p`
            <section class="card plugins-card">
              <div class="card-head">
                <div>
                  <h2>${n.heading}</h2>
                  <p class="muted">${n.description}</p>
                </div>
              </div>
              <div class="plugin-list" id=${n.root}>
                ${r.length?r.map(t=>A(e,t)):p`<div class="empty compact"><p>${n.empty}</p></div>`}
              </div>
            </section>
          `})}

        <div class="card-foot">
          <button
            class="btn btn-small btn-secondary"
            id="pluginsFolderBtn"
            type="button"
            @click=${e._copyPluginsFolder}
          >${D(`folder`)}Plugins folder</button>
          <button
            class="btn btn-small btn-secondary"
            id="pluginsReloadBtn"
            type="button"
            ?disabled=${e._busy(`pluginsReload`)}
            @click=${e._reloadPlugins}
          >${D(`refresh`)}Reload plugins</button>
        </div>
        <p class="hint plugins-hint">
          Drop a plugin folder into <code>plugins/</code> with a <code>plugin.json</code> manifest,
          then press Reload. Plugins are trusted local Python code.
        </p>
      </div>
    </settings-section>
  `}(this):v}
              ${this.activeSection===`settings-mcps`?function(e){let t=(e.pluginList||[]).filter(e=>e.kind===`tool_source`);return p`
    <settings-section class="card settings-card" id="settings-mcps">
      <div class="card-head">
        <div>
          <h2>MCPs</h2>
          <p class="muted">
            MCP servers that add tools to the local agent loop (llama.cpp and Local API engines).
          </p>
        </div>
      </div>

      ${j(e,t,`mcpErrors`)}
      <div class="plugin-list" id="pluginToolSources">
        ${t.length?t.map(t=>A(e,t)):p`<div class="empty compact"><p>No MCP servers installed.</p></div>`}
      </div>

      <div class="card-foot">
        <button
          class="btn btn-small btn-secondary"
          id="mcpsFolderBtn"
          type="button"
          @click=${e._copyPluginsFolder}
        >${D(`folder`)}Plugins folder</button>
        <button
          class="btn btn-small btn-secondary"
          id="mcpsReloadBtn"
          type="button"
          ?disabled=${e._busy(`pluginsReload`)}
          @click=${e._reloadPlugins}
        >${D(`refresh`)}Reload plugins</button>
      </div>
      <p class="hint plugins-hint">
        Drop an MCP plugin folder into <code>plugins/</code> with a <code>plugin.json</code>
        manifest, then press Reload. Plugins are trusted local Python code.
      </p>
    </settings-section>
  `}(this):v}
              ${this.activeSection===`settings-system`?function(e){let t=e.system,n=`—`;if(t?.backups){let e=t.backups.runs||0,r=(t.backups.archives||0)+(t.backups.legacy||0);n=`${e} run${e===1?``:`s`} · ${r} snapshot${r===1?``:`s`} · ${a(t.backups.bytes||0)}`}let r=t?.paths?.data||``,i=t?.paths?.backups||``;return p`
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
          ?disabled=${e._busy(`systemRefresh`)}
          @click=${e._refreshSystem}
        >${D(`refresh`)}Refresh</button>
      </div>
      <div class="system-grid">
        <div class="system-row">
          <span>Version</span>
          <strong id="systemVersion">${t?.version||`—`}</strong>
        </div>
        <div class="system-row">
          <span>Backups</span>
          <strong id="systemBackups">${n}</strong>
        </div>
      </div>
      <label class="field">
        <span>Data folder</span>
        <div class="path-field">
          <input id="systemDataPath" readonly spellcheck="false" .value=${r}>
          <button
            class="icon-btn"
            type="button"
            aria-label="Copy data folder path"
            @click=${()=>e._copyField(r)}
          >${D(`copy`)}</button>
        </div>
      </label>
      <label class="field">
        <span>Backups folder</span>
        <div class="path-field">
          <input id="systemBackupsPath" readonly spellcheck="false" .value=${i}>
          <button
            class="icon-btn"
            type="button"
            aria-label="Copy backups folder path"
            @click=${()=>e._copyField(i)}
          >${D(`copy`)}</button>
        </div>
      </label>
    </settings-section>
  `}(this):v}
            </form>
          `:p`<div class="card"><p class="muted">Loading settings…</p></div>`}
      ${this._renderModal()}
    `}},L=(I.styles=P,I);m([u()],L.prototype,`schema`,void 0),m([u()],L.prototype,`loaded`,void 0),m([u()],L.prototype,`loadError`,void 0),m([u()],L.prototype,`values`,void 0),m([u()],L.prototype,`meta`,void 0),m([u()],L.prototype,`savedValues`,void 0),m([u()],L.prototype,`detected`,void 0),m([u()],L.prototype,`llama`,void 0),m([u()],L.prototype,`sandbox`,void 0),m([u()],L.prototype,`gpu`,void 0),m([u()],L.prototype,`pluginList`,void 0),m([u()],L.prototype,`pluginErrors`,void 0),m([u()],L.prototype,`system`,void 0),m([u()],L.prototype,`modelProfiles`,void 0),m([u()],L.prototype,`selectedProfile`,void 0),m([u()],L.prototype,`opencodeModels`,void 0),m([u()],L.prototype,`opencodeAuth`,void 0),m([u()],L.prototype,`opencodeTotal`,void 0),m([u()],L.prototype,`opencodeError`,void 0),m([u()],L.prototype,`opencodeLoading`,void 0),m([u()],L.prototype,`apiModels`,void 0),m([u()],L.prototype,`ggufModels`,void 0),m([u()],L.prototype,`installOptions`,void 0),m([u()],L.prototype,`installer`,void 0),m([u()],L.prototype,`llamaVariant`,void 0),m([u()],L.prototype,`llamaInstallOptionsError`,void 0),m([u()],L.prototype,`workspaceImport`,void 0),m([u()],L.prototype,`workspaceRepoUrl`,void 0),m([u()],L.prototype,`workspaceRepoBranch`,void 0),m([u()],L.prototype,`backups`,void 0),m([u()],L.prototype,`backupsError`,void 0),m([u()],L.prototype,`backupsOpen`,void 0),m([u()],L.prototype,`collapsedBackupRuns`,void 0),m([u()],L.prototype,`backupChecks`,void 0),m([u()],L.prototype,`engineCollapsed`,void 0),m([u()],L.prototype,`pluginsCollapsed`,void 0),m([u()],L.prototype,`openPluginPanels`,void 0),m([u()],L.prototype,`pluginDrafts`,void 0),m([u()],L.prototype,`pluginProbeLines`,void 0),m([u()],L.prototype,`pending`,void 0),m([u()],L.prototype,`modal`,void 0),m([u()],L.prototype,`activeSection`,void 0),m([i({type:String})],L.prototype,`initialSection`,void 0),m([u()],L.prototype,`runnerId`,void 0),m([u()],L.prototype,`runnerOptions`,void 0),m([u()],L.prototype,`runnerIsDefault`,void 0),m([u()],L.prototype,`diagnostics`,void 0),m([u()],L.prototype,`diagnosticsLoading`,void 0),m([u()],L.prototype,`diagnosticsError`,void 0),L=m([e(`settings-panel`)],L);export{L as SettingsPanel};