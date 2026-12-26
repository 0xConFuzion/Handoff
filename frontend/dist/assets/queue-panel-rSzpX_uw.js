import{$ as e,G as t,J as n,K as r,L as i,Q as a,R as o,X as s,Z as c,a as l,c as C,et as d,h as f,i as v,l as h,m,nt as g,o as _,p,r as y,rt as b,s as x,tt as S,u}from"./index-BLanxqHC.js";import{t as w}from"./toast-YjA_9LuT.js";import{t as T}from"./icons-SZaGOY18.js";var E,D={play:`<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>`,eye:`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,more:`<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="2.6"/>`,edit:`<path d="M4 20h4l10-10-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>`},O=e=>T(e,D),k=(E=class extends d{constructor(...e){super(...e),this.index=0,this.total=0,this.isRunning=!1,this.modelSettings={},this.modelSuggestions=[],this.menuOpen=!1,this.showPreview=!1,this.dragging=!1,this.dragOver=!1,this.repositionMenu=()=>{if(!this.menuOpen)return;let e=this.shadowRoot?.querySelector(`.row-menu`);e&&this.positionMenu(e)},this.onDocumentClick=e=>{this.menuOpen&&(e.composedPath().includes(this)||this.setMenuOpen(!1))}}relTime(e){if(!e)return``;let t=new Date(e),n=Date.now()-t.getTime(),r=Math.floor(n/1e3);if(r<60)return`${r}s ago`;let i=Math.floor(r/60);if(i<60)return`${i}m ago`;let a=Math.floor(i/60);return a<24?`${a}h ago`:`${Math.floor(a/24)}d ago`}connectedCallback(){super.connectedCallback(),document.addEventListener(`click`,this.onDocumentClick),window.addEventListener(`resize`,this.repositionMenu),window.addEventListener(`scroll`,this.repositionMenu,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`click`,this.onDocumentClick),window.removeEventListener(`resize`,this.repositionMenu),window.removeEventListener(`scroll`,this.repositionMenu,!0)}updated(){if(!this.menuOpen)return;let e=this.shadowRoot?.querySelector(`.row-menu`);if(e){if(typeof e.showPopover==`function`)try{e.matches(`:popover-open`)||e.showPopover()}catch{}this.positionMenu(e)}}positionMenu(e){let t=this.shadowRoot?.querySelector(`.row-menu-trigger`);if(!t)return;let n=t.getBoundingClientRect(),r=e.getBoundingClientRect(),i=r.width||207,a=r.height||222,o=Math.max(8,Math.min(n.right-i,window.innerWidth-i-8)),s=n.bottom+5;if(s+a>window.innerHeight-8){let e=n.top-a-5;s=e>=8?e:Math.max(8,window.innerHeight-a-8)}e.style.left=`${Math.round(o)}px`,e.style.top=`${Math.round(s)}px`}setMenuOpen(e){this.menuOpen=e,e?this.setAttribute(`data-menu-open`,``):this.removeAttribute(`data-menu-open`),this.requestUpdate()}move(e){this.dispatchEvent(new CustomEvent(`queue-row-move`,{detail:{dir:e,filename:this.file.filename},bubbles:!0,composed:!0}))}toggleEnabled(e){let t=e?.target?.checked??!this.file.enabled;this.dispatchEvent(new CustomEvent(`queue-row-toggle`,{detail:{filename:this.file.filename,enabled:t},bubbles:!0,composed:!0}))}deleteFile(){this.dispatchEvent(new CustomEvent(`queue-row-delete`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}runFile(){this.dispatchEvent(new CustomEvent(`queue-row-run`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}editFile(){this.dispatchEvent(new CustomEvent(`queue-row-edit`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}openMenu(){this.setMenuOpen(!this.menuOpen),this.dispatchEvent(new CustomEvent(`queue-row-menu`,{detail:{filename:this.file.filename,open:this.menuOpen},bubbles:!0,composed:!0}))}menuAction(e){this.setMenuOpen(!1);let t={filename:this.file.filename};e===`preview`?this.dispatchEvent(new CustomEvent(`queue-row-preview`,{detail:t,bubbles:!0,composed:!0})):e===`edit`?this.dispatchEvent(new CustomEvent(`queue-row-edit`,{detail:t,bubbles:!0,composed:!0})):e===`mode`?this.dispatchEvent(new CustomEvent(`queue-row-set-mode`,{detail:{...t,mode:this.file.mode===`steps`?`single`:`steps`},bubbles:!0,composed:!0})):e===`github-readonly`?this.dispatchEvent(new CustomEvent(`queue-row-github-readonly`,{detail:{...t,enabled:!this.file.githubReadonly},bubbles:!0,composed:!0})):e===`up`?this.move(`up`):e===`down`?this.move(`down`):e===`delete`&&this.deleteFile()}togglePreview(){this.showPreview=!this.showPreview,this.requestUpdate()}onKeyDown(e){e.altKey&&(e.key===`ArrowUp`?(e.preventDefault(),this.move(`up`)):e.key===`ArrowDown`&&(e.preventDefault(),this.move(`down`)))}onDragStart(e){this.isRunning||this.showPreview?e.preventDefault():(this.dragging=!0,this.requestUpdate(),e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,this.file.filename),this.dispatchEvent(new CustomEvent(`queue-row-drag-start`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0})))}onDragOver(e){this.isRunning||this.showPreview||(e.preventDefault(),e.dataTransfer.dropEffect=`move`,this.dragOver=!0,this.requestUpdate())}onDragLeave(){this.dragOver=!1,this.requestUpdate()}onDrop(e){if(this.isRunning)return;e.preventDefault(),e.stopPropagation(),this.dragOver=!1,this.requestUpdate();let t=e.dataTransfer?.getData(`text/plain`);t&&t!==this.file.filename&&this.dispatchEvent(new CustomEvent(`queue-row-drop`,{detail:{from:t,to:this.file.filename},bubbles:!0,composed:!0}))}onDragEnd(){this.dragging=!1,this.dragOver=!1,this.requestUpdate(),this.dispatchEvent(new CustomEvent(`queue-row-drag-end`,{detail:{filename:this.file.filename},bubbles:!0,composed:!0}))}modelEditingEnabled(){return!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported)}activeEngine(){return String(this.modelSettings?.engine||``)}engineForModel(e){let t=this.modelSuggestions.find(t=>t.value===e);return t?t.engine:``}ignoredBadge(e){let t=this.activeEngine();return!e||!t||e===t?S:g`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${e}</span>`}changeHandoffModel(e){let t=e.target.value.trim(),n=t&&t===(this.file.model||``)?this.file.modelEngine||``:this.engineForModel(t);this.dispatchEvent(new CustomEvent(`queue-row-model-change`,{detail:{filename:this.file.filename,model:t,engine:n},bubbles:!0,composed:!0}))}changeStepModel(e,t){let n=t.target.value.trim(),r=this.file.stepModels?.[e],i=n&&r&&r.model===n?r.engine||``:this.engineForModel(n);this.dispatchEvent(new CustomEvent(`queue-row-step-model-change`,{detail:{filename:this.file.filename,stepKey:e,model:n,engine:i},bubbles:!0,composed:!0}))}modelOptionsList(e){return g`
      <datalist id=${e}>
        ${this.modelSuggestions.map(e=>g`
          <option value=${e.value}>${e.engine?`${e.engine}`:``}</option>
        `)}
      </datalist>
    `}renderModelConfig(e){if(!this.modelSettings?.enable_step_models)return S;if(!this.modelSettings?.model_supported)return g`<div class="model-hint">Model overrides are not available for this engine.</div>`;let t=this.activeEngine(),n=i(this.modelSettings),a=`queue-row-models-${this.file.filename.replace(/[^a-zA-Z0-9_-]+/g,`-`)}`,o=this.file.model||``,s=this.file.modelEngine||``,c=e.length?e.map(e=>{if(e.action)return g`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${e.index+1}. ${e.title}</span>
                  <span class="preview-meta">action · ${r(e.action)} · lines ${e.start_line}–${e.end_line}</span>
                </div>
              </div>
            `;let t=this.file.stepModels?.[e.key],i=t?.model||``,s=`Default · ${o||n}`;return g`
            <div class="preview-item">
              <div class="preview-item-main">
                <span class="preview-title">${e.index+1}. ${e.title}</span>
                <span class="preview-meta">${e.kind} · lines ${e.start_line}–${e.end_line}${e.completed?` · completed`:``}${e.modelOverride?` · ${e.modelOverride}`:``}</span>
              </div>
              <label class="model-field step-model">
                <span>Model</span>
                <input
                  class="model-input"
                  type="text"
                  list=${a}
                  spellcheck="false"
                  .value=${i}
                  placeholder=${s}
                  ?disabled=${this.isRunning}
                  @change=${t=>this.changeStepModel(e.key,t)}
                >
                ${this.ignoredBadge(t?.engine||``)}
              </label>
            </div>
          `}):[g`<div class="empty">No tasks detected; this handoff runs as one step.</div>`];return g`
      <div class="model-config">
        <label class="model-field">
          <span>Handoff model</span>
          <input
            class="model-input"
            type="text"
            list=${a}
            spellcheck="false"
            .value=${o}
            placeholder=${`Default · ${n}`}
            ?disabled=${this.isRunning}
            @change=${this.changeHandoffModel}
          >
          ${this.ignoredBadge(s||``)}
        </label>
        <span class="model-hint">Applies to all steps unless overridden below${t?` · engine ${t}`:``}.</span>
      </div>
      ${this.file.stepsError?g`<div class="error">Error: ${this.file.stepsError}</div>`:S}
      ${e.length?g`<div class="preview-section">${c}</div>`:c[0]}
      ${this.modelOptionsList(a)}
    `}renderPreview(e){let t=new Map;for(let n of e){let e=n.section?.trim()||`General`;t.has(e)||t.set(e,[]),t.get(e).push(n)}let n=Array.from(t.entries()),i=!!(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported),a=n.length?n.map(([e,t])=>g`
          <div class="preview-section">
            <div class="preview-section-title">${e}</div>
            ${t.map(e=>g`
              <div class="preview-item">
                <div class="preview-item-main">
                  <span class="preview-title">${e.index+1}. ${e.title}${e.completed?g`<span class="done-tag">Done</span>`:S}</span>
                  <span class="preview-meta">${e.action?`action · ${r(e.action)}`:e.kind} · lines ${e.start_line}–${e.end_line}</span>
                </div>
              </div>
            `)}
          </div>
        `):g`<div class="empty">No tasks detected; this handoff runs as one step.</div>`;return g`
      <div class="subpanel preview">
        <div class="subpanel-head">
          <div>
            <strong>Tasks &amp; models</strong>
            <span class="subpanel-meta">${e.length} task${e.length===1?``:`s`}</span>
          </div>
          <button class="btn-small" type="button" @click=${this.editFile} ?disabled=${this.isRunning}>
            ${O(`edit`)}Edit handoff &amp; steps…
          </button>
        </div>
        ${i?this.renderModelConfig(e):g`
              ${this.renderModelConfig(e)}
              ${a}
            `}
      </div>
    `}render(){if(!this.file)return g``;let e=this.file.steps||[],n=[`task`,this.file.enabled?``:`paused`,this.isRunning?`running`:``,this.dragging?`dragging`:``,this.dragOver?`dragover`:``].filter(Boolean).join(` `);return g`
      <div
        class=${n}
        draggable=${!this.isRunning&&!this.showPreview}
        tabindex="0"
        @keydown=${this.onKeyDown}
        @dragstart=${this.onDragStart}
        @dragover=${this.onDragOver}
        @dragleave=${this.onDragLeave}
        @drop=${this.onDrop}
        @dragend=${this.onDragEnd}
        role="listitem"
        aria-grabbed=${this.isRunning?`true`:`false`}
      >
        <div class="task-head">
          <span class="handle" title="Drag to reorder" ?aria-disabled=${this.isRunning} aria-label="Drag handle">⋮⋮</span>
          <span class="index" title=${`Position ${this.index+1} of ${this.total}`}>${String(this.index+1).padStart(2,`0`)}</span>
          <div class="task-main">
            <div class="title-row">
              <span class="task-title" title=${this.file.filename}>${this.file.title}</span>
              ${this.file.enabled?g`<span class="badge is-on">Enabled</span>`:g`<span class="badge">Paused</span>`}
              ${this.file.githubReadonly?g`<span class="badge">GitHub RO</span>`:S}
              ${this.file.stepsMode?g`<span class="badge is-steps">Steps</span>`:S}
              ${this.file.changedSinceRun?g`<span class="badge is-warn">Changed</span>`:S}
              ${this.isRunning?g`<span class="badge is-live">Working</span>`:S}
              ${this.file.lastRun?g`<span class="badge is-${this.file.lastRun.status}">${t(this.file.lastRun.status)} ${this.relTime(this.file.lastRun.finished_at)}</span>`:S}
            </div>
            <div class="task-sub">
              <span class="filename" title=${this.file.filename}>${this.file.filename}</span>
              ${this.file.stepsMode?g`
                    <select
                      class="parser-select"
                      aria-label=${`Step parser for ${this.file.filename}`}
                      ?disabled=${this.isRunning}
                      .value=${this.file.stepParser||`auto`}
                      @change=${e=>this.dispatchEvent(new CustomEvent(`queue-row-parser-change`,{detail:{filename:this.file.filename,parser:e.target.value},bubbles:!0,composed:!0}))}
                    >
                      <option value="auto">auto parser</option>
                      <option value="checkbox">checkbox</option>
                      <option value="numbered">numbered</option>
                      <option value="headings">headings</option>
                    </select>
                  `:S}
            </div>
          </div>
          <div class="task-actions">
            <label class="switch" title=${this.file.enabled?`Pause handoff`:`Enable handoff`}>
              <input type="checkbox" ?checked=${this.file.enabled} ?disabled=${this.isRunning} @change=${this.toggleEnabled} aria-label=${`Enable ${this.file.filename}`}>
              <span class="slider"></span>
            </label>
            <button
              class="icon-btn run-btn"
              type="button"
              @click=${this.runFile}
              ?disabled=${this.isRunning||!this.file.enabled}
              title=${this.isRunning?`Running`:this.file.enabled?`Run handoff`:`Enable handoff to run`}
              aria-label=${`Run ${this.file.filename}`}
            >${O(`play`)}</button>
            <button
              class="icon-btn"
              type="button"
              @click=${this.togglePreview}
              title="Tasks & models"
              aria-label="Tasks & models"
              aria-expanded=${this.showPreview?`true`:`false`}
            >${O(`eye`)}</button>
            <span class="row-menu-wrap">
              <button
                class="icon-btn row-menu-trigger"
                type="button"
                @click=${this.openMenu}
                title="More actions"
                aria-label="More actions"
                aria-haspopup="menu"
                aria-expanded=${this.menuOpen?`true`:`false`}
              >${O(`more`)}</button>
              ${this.menuOpen?g`
                    <div class="row-menu" role="menu" popover="manual">
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`preview`)}>Preview content</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`edit`)} ?disabled=${this.isRunning}>Edit handoff, steps &amp; models…</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`mode`)} ?disabled=${this.isRunning}>
                        ${this.file.mode===`steps`?`Run as single handoff`:`Run as steps`}
                      </button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`github-readonly`)} ?disabled=${this.isRunning}>
                        GitHub read-only: ${this.file.githubReadonly?`on`:`off`}
                      </button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`up`)} ?disabled=${this.isRunning||this.index===0}>Move up</button>
                      <button role="menuitem" type="button" @click=${()=>this.menuAction(`down`)} ?disabled=${this.isRunning||this.index===this.total-1}>Move down</button>
                      <button class="is-danger" role="menuitem" type="button" @click=${()=>this.menuAction(`delete`)} ?disabled=${this.isRunning}>Delete</button>
                    </div>
                  `:S}
            </span>
          </div>
        </div>
        ${this.showPreview?this.renderPreview(e):S}
      </div>
    `}},E.styles=b`
    :host { display:block; position:relative; }
    :host([data-menu-open]) { z-index:50; }
    .task {
      position:relative;
      padding:12px 14px;
      border:1px solid var(--border);
      border-radius:12px;
      background:var(--surface-2, rgba(120,120,128,.05));
      transition:border-color .18s var(--ease, ease), box-shadow .18s var(--ease, ease), opacity .18s ease;
    }
    .task:hover { border-color:var(--border-strong, var(--border)); }
    .task.paused { opacity:.68; }
    .task.running { border-color:var(--accent); }
    .task.dragging { opacity:.38; }
    .task.dragover { box-shadow:0 0 0 2px var(--accent) inset; }
    .task:focus-within { outline:2px solid var(--accent-soft, rgba(4,120,87,.18)); outline-offset:2px; }
    .task-head { display:flex; align-items:center; gap:10px; }
    .handle { cursor:grab; user-select:none; color:var(--text-tertiary); font-size:15px; line-height:1; padding:0 2px; letter-spacing:-2px; flex:none; }
    .handle[aria-disabled="true"] { cursor:not-allowed; opacity:.4; }
    .index { flex:none; width:28px; height:28px; display:grid; place-items:center; border-radius:8px; background:var(--surface, var(--bg)); border:1px solid var(--border); color:var(--text-secondary); font-family:var(--mono, ui-monospace, monospace); font-size:11px; font-weight:600; }
    .task-main { flex:1; min-width:0; display:grid; gap:4px; }
    .title-row { display:flex; align-items:center; gap:6px; flex-wrap:wrap; min-width:0; }
    .task-title { font-size:13.5px; font-weight:650; letter-spacing:-.01em; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:100%; }
    .task-sub { display:flex; align-items:center; gap:8px; flex-wrap:wrap; min-width:0; }
    .filename { color:var(--text-secondary); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .badge { padding:2px 6px; border-radius:5px; background:rgba(120,120,128,.14); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-on { background:var(--green-soft, rgba(52,199,89,.14)); color:var(--green, #248a3d); }
    .badge.is-steps { background:var(--accent-soft, rgba(4,120,87,.12)); color:var(--accent); }
    .badge.is-warn { background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); }
    .badge.is-live { background:var(--live-soft, rgba(14,116,144,.12)); color:var(--live, #0e7490); }
    .badge.is-success { background:var(--green-soft, rgba(52,199,89,.14)); color:var(--green, #248a3d); }
    .badge.is-failed { background:var(--red-soft, rgba(255,59,48,.12)); color:var(--red, #d70015); }
    .badge.is-cancelled { background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); }
    .task-actions { display:flex; align-items:center; gap:6px; flex:none; }
    .icon-btn { width:32px; height:32px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; padding:0; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .icon-btn:disabled { opacity:.4; cursor:not-allowed; }
    .icon-btn svg { width:15px; height:15px; }
    .icon-btn.run-btn { background:var(--accent); border-color:var(--accent); color:var(--accent-ink, #fff); }
    .icon-btn.run-btn:hover:not(:disabled) { background:var(--accent-hover, var(--accent)); }
    .icon-btn.run-btn:disabled { background:var(--surface, var(--bg)); color:var(--text-secondary); }
    .parser-select, .model-input { font-size:11.5px; padding:4px 7px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); }
    .switch { position:relative; display:inline-block; width:36px; height:20px; flex:none; }
    .switch input { opacity:0; width:0; height:0; }
    .slider { position:absolute; cursor:pointer; inset:0; background:rgba(120,120,128,.32); transition:.2s; border-radius:20px; }
    .slider:before { position:absolute; content:""; height:16px; width:16px; left:2px; bottom:2px; background:white; transition:.2s; border-radius:50%; box-shadow:0 1px 2px rgba(0,0,0,.2); }
    input:checked + .slider { background:var(--switch-on, var(--accent)); }
    input:checked + .slider:before { transform:translateX(16px); }
    .switch input:disabled + .slider { opacity:.5; cursor:not-allowed; }
    .row-menu-wrap { position:relative; display:inline-block; }
    .row-menu {
      position:fixed;
      inset:auto;
      margin:0;
      z-index:999;
      background:var(--surface, #ffffff);
      color:var(--text, #1d1d1f);
      border:1px solid var(--border);
      border-radius:10px;
      padding:5px 0;
      min-width:205px;
      max-height:min(70dvh, 360px);
      overflow-y:auto;
      box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18));
      display:grid;
    }
    .row-menu:not(:popover-open) { display:none; }
    :host-context([data-theme="dark"]) .row-menu {
      background:var(--surface, #1c1c1e);
      color:var(--text, #f5f5f7);
    }
    .row-menu button { display:block; width:100%; text-align:left; padding:8px 12px; border:none; border-radius:0; background:transparent; color:var(--text); white-space:nowrap; font-size:12.5px; cursor:pointer; }
    .row-menu button:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.1)); }
    .row-menu button:disabled { opacity:.42; cursor:not-allowed; }
    .row-menu button.is-danger { color:var(--red, #d70015); }
    .subpanel { margin-top:12px; padding-top:12px; border-top:1px solid var(--border); display:grid; gap:10px; }
    .subpanel-head { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .subpanel-head strong { font-size:12.5px; }
    .subpanel-meta { color:var(--text-secondary); font-size:11.5px; margin-left:6px; }
    .btn-small { display:inline-flex; align-items:center; gap:5px; padding:4px 8px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--text); cursor:pointer; font-size:11.5px; }
    .btn-small:hover:not(:disabled) { background:var(--surface-2); }
    .btn-small svg { width:12px; height:12px; }
    .model-config { display:flex; align-items:center; gap:10px; flex-wrap:wrap; padding:9px 10px; border:1px solid var(--border); border-radius:9px; background:var(--surface, var(--bg)); }
    .model-field { display:flex; align-items:center; gap:6px; font-size:11.5px; color:var(--text-secondary); min-width:0; }
    .model-field input { width:220px; max-width:100%; }
    .model-field.step-model input { width:190px; }
    .model-hint { color:var(--text-tertiary); font-size:11px; }
    .model-badge { padding:2px 6px; border-radius:5px; background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .preview-section { display:grid; gap:4px; }
    .preview-section-title { font-size:10.5px; font-weight:650; text-transform:uppercase; letter-spacing:.05em; color:var(--text-tertiary); margin-top:2px; }
    .preview-item { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:6px 0; border-bottom:1px solid var(--border); font-size:12px; }
    .preview-item:last-child { border-bottom:none; }
    .preview-item-main { min-width:0; display:grid; gap:2px; }
    .preview-title { font-weight:550; }
    .preview-meta { color:var(--text-secondary); font-size:11px; }
    .done-tag { color:var(--green, #248a3d); font-size:10.5px; font-weight:600; margin-left:4px; }
    .empty { color:var(--text-secondary); font-size:12px; padding:4px 0; }
    .error { color:var(--red, #d70015); font-size:12px; }
    @media (max-width: 760px) {
      .task-head { flex-wrap:wrap; align-items:flex-start; }
      .task-main { flex-basis:calc(100% - 80px); }
      .task-actions { width:100%; justify-content:flex-end; padding-top:2px; }
      .model-config { align-items:stretch; }
      .model-field { flex-direction:column; align-items:flex-start; }
      .model-field input { width:100%; }
      .preview-item { align-items:flex-start; flex-direction:column; }
    }
  `,E);y([a({type:Object})],k.prototype,`file`,void 0),y([a({type:Number})],k.prototype,`index`,void 0),y([a({type:Number})],k.prototype,`total`,void 0),y([a({type:Boolean})],k.prototype,`isRunning`,void 0),y([a({attribute:!1})],k.prototype,`modelSettings`,void 0),y([a({attribute:!1})],k.prototype,`modelSuggestions`,void 0),y([c()],k.prototype,`menuOpen`,void 0),k=y([e(`queue-row`)],k);var A=`# New handoff

## Context

What has already happened?

## Goal

What should the next agent accomplish?

## Constraints

- Keep changes focused.
- Leave a short summary when done.
`;function j(e){let t=e.replace(/\r\n?/g,`
`),n=t.endsWith(`
`),r=t.split(`
`);return n&&r.pop(),{lines:r,trailingNewline:n}}function M(e,t){return e.length?e.join(`
`)+(t?`
`:``):``}function N(e,t,n){if(t<0||t>=e.length||n.has(t))return 0;let r=/^(#{1,6})[ \t]+\S/.exec(e[t]);return r?r[1].length:0}var P=class extends d{constructor(...e){super(...e),this.loading=!0,this.runActive=!1,this.filter=``,this.dragOver=!1,this.dragOverFiles=!1,this.runnerMenuOpen=!1,this.uploadDialog=null,this.newDialog=null,this.fileDialog=null,this.editDialog=null,this.importDialog=null,this.modelSettings={},this.modelSuggestions=[],this.availableEngines=[],this.dragDepth=0,this.onWindowKeyDown=e=>{e.key===`Escape`&&(this.runnerMenuOpen?this.runnerMenuOpen=!1:(this.uploadDialog||this.newDialog||this.fileDialog||this.editDialog||this.importDialog)&&this.closeDialogs())},this.onDocumentDragEnter=e=>{this.hasDraggedFiles(e)&&(e.dataTransfer?.files&&e.dataTransfer.files.length>0&&e.preventDefault(),this.dragDepth+=1,this.dragOverFiles=!0)},this.onDocumentDragOver=e=>{this.hasDraggedFiles(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`))},this.onDocumentDragLeave=e=>{this.hasDraggedFiles(e)&&(this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth===0||e.relatedTarget===null)&&(this.dragDepth=0,this.dragOverFiles=!1)},this.onDocumentDrop=e=>{if(!this.hasDraggedFiles(e))return;e.preventDefault(),this.dragDepth=0,this.dragOverFiles=!1;let t=e.dataTransfer?.files;t&&t.length&&this.handleUploadFiles(t)},this.closeDialogsOnBackdrop=e=>{e.target===e.currentTarget&&this.closeDialogs()},this.handlePreviewRow=e=>{let{filename:t}=e.detail;this.openFileDialog(`preview`,t)},this.handleEditRow=e=>{let{filename:t}=e.detail;this.runActive||this.openEditHandoff(t)}}connectedCallback(){super.connectedCallback(),this.unsubscribeQueue=f.subscribe(()=>this.requestUpdate()),this.unsubscribeRunners=h.subscribe(()=>{let e=h.get().activeRunnerId;f.activeRunnerId!==e&&f.setActiveRunner(e),this.requestUpdate()}),this.unsubscribeRunner=m.subscribe(e=>{let t=e.state===`running`||e.state===`stopping`||!!e.busy.start;t!==this.runActive&&(this.runActive=t,this.requestUpdate())}),this.runActive=m.get().state===`running`||m.get().state===`stopping`,document.addEventListener(`dragenter`,this.onDocumentDragEnter),document.addEventListener(`dragover`,this.onDocumentDragOver),document.addEventListener(`dragleave`,this.onDocumentDragLeave),document.addEventListener(`drop`,this.onDocumentDrop),window.addEventListener(`keydown`,this.onWindowKeyDown)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeQueue?.(),this.unsubscribeRunners?.(),this.unsubscribeRunner?.(),document.removeEventListener(`dragenter`,this.onDocumentDragEnter),document.removeEventListener(`dragover`,this.onDocumentDragOver),document.removeEventListener(`dragleave`,this.onDocumentDragLeave),document.removeEventListener(`drop`,this.onDocumentDrop),window.removeEventListener(`keydown`,this.onWindowKeyDown)}currentRunnerId(){return h.get().activeRunnerId||`default`}hasDraggedFiles(e){let t=e.dataTransfer;return t?t.files&&t.files.length?!0:Array.from(t.types||[]).includes(`Files`):!1}async loadQueue(e){f.setLoading(!0),f.setError(null);try{let{items:t}=await n.getQueue(e),r=await Promise.all(t.map(async t=>{try{let r=t.stepsMode?t.stepParser||`auto`:void 0,i=await n.getFileSteps(t.filename,r);return{...t,runnerId:e,steps:i,stepsError:null}}catch{return{...t,runnerId:e,steps:[],stepsError:`Failed to load steps`}}}));f.setFiles(r,e)}catch(t){f.setFiles([],e),f.setError(t?.message||`Could not load the queue.`)}finally{f.setLoading(!1),this.loading=!1}}async firstUpdated(){await x();let e=this.currentRunnerId();f.setActiveRunner(e),await Promise.all([this.loadModelContext(e),this.loadQueue(e)])}async loadModelContext(e){try{let[t,r]=await Promise.all([n.getSettingsValues(e),n.getPlugins().catch(()=>null)]);this.modelSettings=t||{};let i=Array.isArray(r?.plugins)?r.plugins:[];if(this.availableEngines=i.filter(e=>e?.kind===`provider`).map(e=>({id:String(e.id||``),name:String(e.name||e.id||``),enabled:e.enabled!==!1})).filter(e=>!!e.id),!t?.enable_step_models){this.modelSuggestions=[];return}let a=new Map,o=(e,t,n)=>{for(let r of e||[]){let e=typeof r==`string`?r:String(r?.[t]||``);e&&(a.has(e)||a.set(e,new Set),a.get(e).add(n))}},s=String(t.engine||``),c=!!t.step_models_all_engines,l=[];(c||s===`opencode`)&&l.push(n.getOpenCodeModels().then(e=>o(e?.models||[],`id`,`opencode`)).catch(()=>{})),(c||s===`api`)&&l.push(n.getLocalApiModels(String(t.api_base_url||``),``).then(e=>o(e?.models||[],`id`,`api`)).catch(()=>{})),(c||s===`local`)&&l.push(n.getGgufModels().then(e=>o(e?.models||[],`path`,`local`)).catch(()=>{})),await Promise.all(l),this.modelSuggestions=Array.from(a,([e,t])=>{let n=``;return!t.has(s)&&t.size===1&&(n=Array.from(t)[0]),{value:e,engine:n}}).sort((e,t)=>e.value.localeCompare(t.value))}catch{this.modelSettings={},this.modelSuggestions=[]}}async refreshQueue(){await x();let e=this.currentRunnerId();await Promise.all([this.loadModelContext(e),this.loadQueue(e)]),w(`Queue refreshed.`,`info`)}engineForModel(e){let t=this.modelSuggestions.find(t=>t.value===e);return t?t.engine:``}ignoredEngineBadge(e){let t=String(this.modelSettings?.engine||``);return!e||!t||e===t?S:g`<span class="model-badge" title="Saved for another engine; ignored while running the current engine">ignored · ${e}</span>`}updateQueueFile(e,t){let n=this.currentRunnerId(),r=f.getFiles(n).map(n=>n.filename===e?{...n,...t}:n);f.setFiles(r,n)}async handleModelChange(e){let{filename:t,model:r,engine:i}=e.detail,a=this.currentRunnerId();try{await n.setHandoffModel(t,r,i,a),this.updateQueueFile(t,{model:r,modelEngine:i}),w(r?`Handoff model override saved`:`Handoff model override cleared`)}catch(e){s(`set_model_override`,{ok:!1,error:e}),w(e?.message||`Could not save the model override.`,`error`),await this.loadQueue(a)}}async handleStepModelChange(e){let{filename:t,stepKey:r,model:i,engine:a}=e.detail,o=this.currentRunnerId();try{let e=await n.setStepModel(t,r,i,a,o),s=f.getFiles(o).find(e=>e.filename===t),c=e?.steps&&typeof e.steps==`object`?e.steps:{...s?.stepModels||{},...i?{[r]:{model:i,engine:a}}:{}};!i&&e?.steps==null&&c[r]&&delete c[r],this.updateQueueFile(t,{stepModels:c}),w(i?`Step model override saved`:`Step model override cleared`)}catch(e){s(`set_step_model_override`,{ok:!1,error:e}),w(e?.message||`Could not save the step model override.`,`error`),await this.loadQueue(o)}}async handleModeChange(e){let{filename:t,mode:r}=e.detail,i=this.currentRunnerId();try{await n.setFileMode(t,r,i),this.updateQueueFile(t,{mode:r,stepsMode:r===`steps`}),w(r===`steps`?`Handoff will run as steps`:`Handoff will run as one handoff`)}catch(e){s(`queue_set_mode`,{ok:!1,error:e}),w(e?.message||`Could not update the run mode.`,`error`),await this.loadQueue(i)}}closeDialogs(){this.editDialog?.saving||(this.uploadDialog=null,this.newDialog=null,this.fileDialog=null,this.editDialog=null,this.importDialog=null)}async handleMove(e){let{dir:t,filename:n}=e.detail,r=this.currentRunnerId(),i=[...f.getFiles(r)],a=i.findIndex(e=>e.filename===n);if(a===-1)return;let o=t===`up`?a-1:a+1;o<0||o>=i.length||([i[a],i[o]]=[i[o],i[a]],await this.applyReorder(i,r))}async handleDropRow(e){let{from:t,to:n}=e.detail;if(!t||!n||t===n||this.runActive)return;let r=this.currentRunnerId(),i=[...f.getFiles(r)],a=i.findIndex(e=>e.filename===t),o=i.findIndex(e=>e.filename===n);if(a===-1||o===-1)return;let[s]=i.splice(a,1),c=a<o?o-1:o;i.splice(c,0,s),await this.applyReorder(i,r)}async applyReorder(e,t){let r=e.map(e=>e.filename);try{await n.reorderQueue(r,t),f.setFiles(e,t),w(`Queue reordered`)}catch(e){s(`queue_reorder`,{ok:!1,error:e}),f.setError(e?.message||`Failed to reorder queue`),w(e?.message||`Reorder failed`,`error`)}}async handleToggle(e){let{filename:t,enabled:r}=e.detail,i=this.currentRunnerId();try{await n.setFileEnabled(t,r,i);let e=f.getFiles(i).map(e=>e.filename===t?{...e,enabled:r}:e);f.setFiles(e,i),await x(),w(r?`Handoff enabled`:`Handoff paused`)}catch(e){s(`queue_toggle`,{ok:!1,error:e}),f.setError(e?.message||`Failed to toggle handoff`),w(e?.message||`Toggle failed`,`error`)}}async handleGithubReadonly(e){let{filename:t,enabled:r}=e.detail,i=this.currentRunnerId();try{await n.setGithubReadonly(t,r,i);let e=f.getFiles(i).map(e=>e.filename===t?{...e,githubReadonly:r}:e);f.setFiles(e,i),w(`GitHub read-only ${r?`enabled`:`disabled`} for ${t}`)}catch(e){s(`queue_github_readonly`,{ok:!1,error:e}),w(e?.message||`Could not update GitHub read-only.`,`error`)}}async handleDelete(e){let{filename:t}=e.detail,r=this.currentRunnerId();if(!this.runActive)try{let e=await n.getQueueFileUsage(t,r),i=v()?.name||r,a=!!e?.shared,o=(e?.other_runners||[]).map(e=>String(e?.name||e?.id||``)).filter(Boolean).join(`, `),s=a?`Remove handoff "${t}" from runner "${i}"? It will remain available in: ${o}.`:`Delete handoff "${t}" globally? It is not used by any other runner. This removes the file from the handoff folder.`;if(!confirm(s))return;let c=await n.deleteQueueFile(t,r,!a),l=f.getFiles(r).filter(e=>e.filename!==t);f.setFiles(l,r),await x(),w(c?.file_deleted?`Handoff deleted`:`Removed from this runner`)}catch(e){s(`delete_handoff`,{ok:!1,error:e}),f.setError(e?.message||`Failed to delete handoff`),w(e?.message||`Delete failed`,`error`)}}async handleParserChange(e){let{filename:t,parser:r}=e.detail,i=this.currentRunnerId();try{await n.setStepParser(t,r,i);let e=[];try{e=await n.getFileSteps(t,r)}catch{e=[]}let a=f.getFiles(i).map(n=>n.filename===t?{...n,stepParser:r,steps:e}:n);f.setFiles(a,i),w(`Step parser set to ${r}`)}catch(e){s(`set_step_parser`,{ok:!1,error:e}),w(e?.message||`Parser update failed`,`error`)}}updateEdit(e){this.editDialog&&={...this.editDialog,...e}}closeEditDialog(){this.editDialog?.saving||(this.editDialog=null)}migrateStepInputs(e,t,n){let r={},i=new Set(t.map(e=>e.key)),a=new Set;for(let e of t)n[e.key]!==void 0&&(r[e.key]=n[e.key],a.add(e.key));let o=[],s=new Map(e.map(e=>[e.key,e]));for(let[e,c]of Object.entries(n)){if(!c.trim()||i.has(e))continue;let n=s.get(e),l=n?.title||e;if(!n){o.push(l);continue}let C=t.filter(e=>!a.has(e.key)&&!(r[e.key]||``).trim()&&e.title===n.title&&(e.section||``)===(n.section||``)),d=C.length===1?C[0]:null;if(!d){let e=t.filter(e=>!a.has(e.key)&&!(r[e.key]||``).trim()&&e.title===n.title);e.length===1&&(d=e[0])}d?(r[d.key]=c,a.add(d.key)):o.push(l)}return{inputs:r,dropped:o}}normalizeParsedSteps(e){return(e||[]).map(e=>({index:Number(e.index)||0,title:String(e.title||``),key:String(e.key||``),kind:String(e.kind||`task`),completed:!!e.completed,start_line:Number(e.start_line)||0,end_line:Number(e.end_line)||0,section:e.section?String(e.section):void 0,excerpt:String(e.excerpt||``),action:e.action&&typeof e.action==`object`?e.action:void 0}))}editStepBlocks(e){let{lines:t}=j(e.content),n=function(e){let t=new Set,n=0;if(e.length&&/^(---|\.\.\.)[ \t]*$/.test(e[0])){for(let r=1;r<e.length;r+=1)if(/^(---|\.\.\.)[ \t]*$/.test(e[r])){for(let e=0;e<=r;e+=1)t.add(e);n=r+1;break}}let r=``,i=0;for(;n<e.length;){let a=e[n],o=/^[ \t]{0,3}(`{3,}|~{3,})(.*)$/.exec(a);r?(t.add(n),o&&o[1][0]===r&&o[1].length>=i&&!o[2].trim()&&(r=``,i=0)):o&&(r=o[1][0],i=o[1].length,t.add(n)),n+=1}return t}(t),r=this.editStepFormat(e),i=e.parsedSteps.map(e=>Math.max(0,e.start_line-1)).filter(e=>e<t.length).sort((e,t)=>e-t),a=e=>{let n=i.find(t=>t>e);return n===void 0?t.length:n};return e.parsedSteps.map(e=>{let i=Math.max(0,e.start_line-1);if(i>=t.length)return{step:e,start:i,end:i};if(e.kind===`document`)return{step:e,start:i,end:t.length};if(e.kind===`heading`||e.kind===`sections`||e.kind===`action`&&r===`heading`){let n=a(i),r=Math.max(i+1,Number(e.end_line)||i+1),o=Math.min(t.length,r);return n<o&&(o=n),{step:e,start:i,end:Math.max(i+1,o)}}let o=a(i),s=i+1,c=i+1;for(;c<t.length&&c<o;){let e=t[c];if(!e.trim())c+=1;else{if(N(t,c,n)>0)break;if(/^[ \t]+/.test(e))s=c+1,c+=1;else break}}return{step:e,start:i,end:s}})}editStepFormat(e){if(e.parser===`document`)return null;if(e.parser===`checkbox`)return`checkbox`;if(e.parser===`numbered`)return`numbered`;if(e.parser===`sections`)return`heading`;let t=e.parsedSteps.find(e=>e.kind!==`action`);if(t?.kind===`document`)return null;if(t?.kind===`numbered`)return`numbered`;if(t?.kind===`heading`||t?.kind===`sections`)return`heading`;if(t?.kind===`checkbox`)return`checkbox`;let{lines:n}=j(e.content);for(let t of e.parsedSteps){let e=n[Math.max(0,t.start_line-1)]||``;if(/^[ \t]*#{1,6}[ \t]+/.test(e))return`heading`;if(/^[ \t]*\d{1,3}[.)][ \t]+/.test(e))return`numbered`;if(/^[ \t]*[-*+][ \t]+\[[ xX]\]/.test(e))return`checkbox`}return`checkbox`}updateStepDraft(e){this.editDialog&&this.updateEdit({stepDraft:{...this.editDialog.stepDraft,...e}})}async applyEditMarkdown(e,t={}){this.editDialog&&(this.editDialog={...this.editDialog,...t,content:e,parseError:``,stepDraft:t.stepDraft||{...this.editDialog.stepDraft,placement:`end`}},await this.reparseEditTasks())}moveEditStep(e,t){let n=this.editDialog;if(!n||n.loading||n.saving||n.reparsing)return;let r=this.editStepBlocks(n),i=e+t;if(e<0||i<0||e>=r.length||i>=r.length)return;let a=Math.min(e,i),o=Math.max(e,i),s=r[a],c=r[o];if(s.end>c.start)return;let{lines:l,trailingNewline:C}=j(n.content),d=l.slice(s.start,s.end),f=l.slice(c.start,c.end),v=l.slice(s.end,c.start),h=[...l.slice(0,s.start),...f,...v,...d,...l.slice(c.end)];this.applyEditMarkdown(M(h,C))}deleteEditStep(e){let t=this.editDialog;if(!t||t.loading||t.saving||t.reparsing)return;let n=this.editStepBlocks(t)[e];if(!n||n.end<=n.start)return;let{lines:r,trailingNewline:i}=j(t.content),a=[...r.slice(0,n.start),...r.slice(n.end)];this.applyEditMarkdown(M(a,i))}addEditStep(){let e=this.editDialog;if(!e||e.loading||e.saving||e.reparsing)return;let t=e.stepDraft,n=this.editStepFormat(e);if(!n){this.updateEdit({parseError:`Whole-document mode runs this file as one step. Choose another step parser to add steps.`});return}let r=t.type||`prompt`,i=null,a=t.title.trim();if(r===`prompt`){if(!a){this.updateEdit({parseError:`Enter a title for the new step.`});return}}else if(r===`backup`)i={type:`backup`},a||=`Backup checkpoint`;else if(r===`agent`){let e=t.engine.trim(),n=t.model.trim();if(!e&&!n){this.updateEdit({parseError:`Choose an engine or enter a model for the change agent action.`});return}i={type:`agent`,...e?{engine:e}:{},...n?{model:n}:{}},a||=`Change agent`}else if(r===`command`){let e=t.command.replace(/\r\n?/g,`
`).trim();if(!e){this.updateEdit({parseError:`Enter the command for the custom action.`});return}if(e.includes(`\0`)){this.updateEdit({parseError:`The command cannot contain a null byte.`});return}let n=t.timeout.trim(),r;if(n){if(!/^\d+$/.test(n)){this.updateEdit({parseError:`Timeout must be a whole number of seconds between 1 and 86400.`});return}if(r=Number(n),!Number.isInteger(r)||r<1||r>86400){this.updateEdit({parseError:`Timeout must be between 1 and 86400 seconds.`});return}}i={type:`command`,command:e,...r===void 0?{}:{timeout:r}},a||=`Custom action`}else{this.updateEdit({parseError:`Unknown step type.`});return}let{lines:o,trailingNewline:s}=j(e.content),c=this.editStepBlocks(e),l=t.placement||`end`,C=/^after:(\d+)$/.exec(l),d=C?Number(C[1]):-1,f=d>=0?c[d]:void 0,v=t.type===`prompt`?t.body.replace(/\r\n?/g,`
`).trim():``;if(i){let e={...i};delete e.type,v=Object.keys(e).length?JSON.stringify(e,null,2):``}let h=i?`[action:${i.type}] ${a}`:a,m,g;if(n===`heading`){let t=2;if(f){let e=o[f.start]||``,n=/^(#{1,6})[ \t]+/.exec(e);n&&(t=n[1].length)}else if(e.parsedSteps.length){let n=o[Math.max(0,e.parsedSteps[0].start_line-1)]||``,r=/^(#{1,6})[ \t]+/.exec(n);r&&(t=r[1].length)}m=[`${`#`.repeat(t)} ${h}`],v&&m.push(``,...v.split(`
`))}else if(n===`numbered`){let t=e.parsedSteps.length+1;if(f){let e=/^[ \t]*(\d{1,3})[.)][ \t]+/.exec(o[f.start]||``);e&&(t=Number(e[1])+1)}m=[`${t}. ${h}`],v&&m.push(...v.split(`
`).map(e=>e?`  ${e}`:``))}else m=[`- [ ] ${h}`],v&&m.push(...v.split(`
`).map(e=>e?`  ${e}`:``));if(f)g=f.end;else for(g=o.length;g>0&&!o[g-1].trim();)--g;let _=[];n===`heading`?(g>0&&o[g-1]?.trim()&&_.push(``),_.push(...m),g<o.length&&o[g]?.trim()&&_.push(``)):(!f&&g>0&&o[g-1]?.trim()&&_.push(``),_.push(...m));let p=[...o.slice(0,g),..._,...o.slice(g)];this.applyEditMarkdown(M(p,s),{stepDraft:{type:`prompt`,title:``,body:``,placement:`end`,engine:``,model:``,command:``,timeout:``}})}async openEditHandoff(e){let t=this.currentRunnerId(),r=f.getFiles(t).find(t=>t.filename===e);if(!r)return;let i={...r.stepModels||{}},a={};for(let[e,t]of Object.entries(i))a[e]=t?.model||``;let o=r.stepParser||`auto`;this.editDialog={filename:e,content:``,originalContent:``,loading:!0,saving:!1,error:``,mode:r.mode===`steps`?`steps`:`single`,stepsImporter:r.stepsImporter||`markdown-tasks`,parser:o,enabled:r.enabled,model:r.model||``,modelEngine:r.modelEngine||``,rawModel:r.model||``,parsedSteps:r.steps||[],stepInputs:a,savedStepModels:i,reparsing:!1,parseError:``,droppedOverrides:[],stepDraft:{type:`prompt`,title:``,body:``,placement:`end`,engine:``,model:``,command:``,timeout:``}};try{let[t,i]=await Promise.all([n.getFileContent(e),n.getFileSteps(e,o).catch(()=>r.steps||[])]);if(!this.editDialog||this.editDialog.filename!==e)return;this.editDialog={...this.editDialog,content:t.content||``,originalContent:t.content||``,parsedSteps:i||[],loading:!1}}catch(t){if(!this.editDialog||this.editDialog.filename!==e)return;this.editDialog={...this.editDialog,loading:!1,error:t?.message||`Could not load the handoff.`}}}async reparseEditTasks(e=!0){let t=this.editDialog;if(!t||t.reparsing)return null;e&&(this.editDialog={...t,reparsing:!0,parseError:``});try{let e=await n.previewImporter(t.stepsImporter||`markdown-tasks`,{content:t.content,source_name:t.filename,mode:t.parser}),r=this.normalizeParsedSteps(e?.tasks||[]),i=this.editDialog;if(!i||i.filename!==t.filename)return null;let a=this.migrateStepInputs(i.parsedSteps,r,i.stepInputs);return this.editDialog={...i,parsedSteps:r,stepInputs:a.inputs,droppedOverrides:a.dropped,reparsing:!1,parseError:``},r}catch(t){return e&&this.editDialog&&(this.editDialog={...this.editDialog,reparsing:!1,parseError:t?.message||`Could not parse tasks in this handoff.`}),null}}async saveEditHandoff(){let e=this.editDialog;if(!e||e.loading||e.saving)return;if(this.runActive){w(`Stop the active run before editing a handoff.`,`info`);return}let t=this.currentRunnerId();this.editDialog={...e,saving:!0,reparsing:!1,error:``,parseError:``};try{let e=this.editDialog,r;try{r=await n.previewImporter(e.stepsImporter||`markdown-tasks`,{content:e.content,source_name:e.filename,mode:e.parser})}catch(t){this.editDialog={...e,saving:!1,reparsing:!1,error:t?.message||`Could not parse tasks before saving.`};return}let i=this.normalizeParsedSteps(r.tasks||[]),a=this.migrateStepInputs(e.parsedSteps,i,e.stepInputs);e={...e,parsedSteps:i,stepInputs:a.inputs,droppedOverrides:a.dropped},this.editDialog=e;let o=e.content.replace(/\r\n?/g,`
`);o!==e.originalContent.replace(/\r\n?/g,`
`)&&(await n.updateFile(e.filename,o),e={...e,content:o,originalContent:o},this.editDialog=e);let s={filename:e.filename,mode:e.mode,importer:e.stepsImporter||`markdown-tasks`,steps_mode:e.parser,enabled:e.enabled};if(this.modelSettings?.enable_step_models&&this.modelSettings?.model_supported){let t=e.model.trim(),n=t&&t===e.rawModel?e.modelEngine||``:this.engineForModel(t);s.model=t,s.engine=n;let r={};for(let t of e.parsedSteps){if(t.action||t.kind===`action`)continue;let n=String(e.stepInputs[t.key]??``).trim();if(!n)continue;let i=e.savedStepModels?.[t.key],a=i&&i.model===n?i.engine||``:this.engineForModel(n);r[t.key]={model:n,engine:a}}s.replace_step_models=!0,s.step_models=r}await n.patchQueueFile(e.filename,s,t),this.editDialog=null,w(`Handoff saved.`,`success`),await x(),await this.loadQueue(t)}catch(e){s(`edit_handoff`,{ok:!1,error:e}),this.editDialog&&={...this.editDialog,saving:!1,reparsing:!1,error:e?.message||`Could not save the handoff.`}}}async handleRun(e){let{filename:t}=e.detail,n=this.currentRunnerId();await p.startRun([t],n)?(w(`Run started`,`success`),this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`runner`,bubbles:!0,composed:!0}))):w(m.get().lastError||`Could not start the run.`,`error`)}async runQueue(){let e=this.currentRunnerId(),t=f.getFiles(e).filter(e=>e.enabled);t.length?await p.startRun(t.map(e=>e.filename),e)?(w(`Queue started`,`success`),this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`runner`,bubbles:!0,composed:!0}))):w(m.get().lastError||`Could not start the queue.`,`error`):w(`Enable at least one handoff before starting the queue.`,`info`)}async stopQueue(){await p.stopRun()?w(`Stopping run…`,`info`):w(m.get().lastError||`No run is in progress.`,`info`)}async handleRunnerChange(e){let t=e.target.value;u(t),f.setActiveRunner(t),this.runnerMenuOpen=!1,await Promise.all([this.loadModelContext(t),this.loadQueue(t)])}async addRunner(){let e=`Runner ${h.get().runners.length+1}`,t=window.prompt(`New runner name`,e);if(t&&t.trim())try{let e=await l(t.trim(),this.currentRunnerId());if(!e)return;f.setActiveRunner(e.id),await this.loadQueue(e.id),w(`Runner "${e.name}" added`)}catch(e){s(`add_runner`,{ok:!1,error:e}),w(e?.message||`Could not add runner.`,`error`)}}async renameRunner(){let e=v();if(!e||e.is_default)return;let t=window.prompt(`Rename runner`,e.name);if(t&&t.trim()&&t.trim()!==e.name)try{await C(e.id,t.trim()),w(`Runner renamed`)}catch(e){s(`rename_runner`,{ok:!1,error:e}),w(e?.message||`Could not rename runner.`,`error`)}}async removeRunner(){let e=v();if(e&&!e.is_default&&confirm(`Remove runner "${e.name}"? Its saved queue and configuration will be deleted.`))try{await _(e.id);let t=this.currentRunnerId();f.setActiveRunner(t),await this.loadQueue(t),w(`Runner removed`)}catch(e){s(`remove_runner`,{ok:!1,error:e}),w(e?.message||`Could not remove runner.`,`error`)}}configureRunner(){this.runnerMenuOpen=!1,this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`settings`,bubbles:!0,composed:!0}))}triggerFilePicker(){this.renderRoot.querySelector(`#queueFileInput`)?.click()}onFileInputChange(e){let t=e.target,n=Array.from(t.files||[]);t.value=``,n.length&&this.handleUploadFiles(n)}async resolveImporterId(){try{let e=await n.getPlugins(),t=(Array.isArray(e?.plugins)?e.plugins:[]).find(e=>e.kind===`importer`&&e.enabled&&e.healthy!==!1);return t?String(t.id):``}catch{return``}}async handleUploadFiles(e){let t=Array.from(e),r=t.filter(e=>/\.md$/i.test(e.name));if(!r.length){w(`Only .md files can be added.`,`error`);return}r.length<t.length&&w(`${t.length-r.length} non-markdown file(s) skipped.`,`info`);let i=await Promise.all(r.map(async e=>{let t=await e.text();return{name:e.name,content:t,title:function(e){for(let t of e.split(`
`,200)){let e=t.trim().replace(/^#+\s*/,``);if(e)return e.slice(0,120)}return`Untitled handoff`}(t),tasks:null,error:``}})),a=await this.resolveImporterId();a&&await Promise.all(i.map(async e=>{try{e.tasks=((await n.previewImporter(a,{content:e.content,source_name:e.name,mode:`auto`,include_completed:!1})).tasks||[]).filter(e=>!e.completed).length}catch(t){e.error=t?.message||`Preview failed`}})),this.uploadDialog={entries:i,asSteps:!!a,enabled:!0,importerId:a,saving:!1}}uploadModeLabel(e,t){if(e.error)return`Preview failed`;let n=e.tasks??0;return t&&n>=2?`Steps · ${n} tasks`:n===1?`Single task`:n===0?`No tasks`:`Single handoff`}async confirmUploads(){let e=this.uploadDialog;if(!e||e.saving)return;let t=this.currentRunnerId();this.uploadDialog={...e,saving:!0};let r=[],i=[];try{for(let t of e.entries)try{let a=(await n.createFile(t.name,t.content)).filename||t.name;a!==t.name&&i.push(`${t.name} → ${a}`),r.push({filename:a,steps:e.asSteps&&(t.tasks??0)>=2})}catch(e){w(`${t.name}: ${e?.message||`Could not add file.`}`,`error`)}for(let i of r)try{i.steps&&await n.setFileMode(i.filename,`steps`,t,{importer:e.importerId||`markdown-tasks`}),e.enabled||await n.setFileEnabled(i.filename,!1,t)}catch(e){w(`${i.filename}: ${e?.message||`Could not update queue row.`}`,`error`)}}finally{this.uploadDialog&&={...this.uploadDialog,saving:!1}}this.uploadDialog=null,r.length&&(w(`Added ${r.length} handoff${r.length===1?``:`s`}`+(i.length?` · saved as ${i.join(`, `)}`:``)+`.`,`success`),await x(),await this.loadQueue(t))}openNewHandoff(){this.newDialog={filename:`handoff.md`,content:A,saving:!1}}async confirmNewHandoff(){let e=this.newDialog;if(!e||e.saving)return;let t=e.filename.trim()||`handoff.md`;this.newDialog={...e,saving:!0};try{let r=await n.createFile(t,e.content);this.newDialog=null,w(`Handoff created as ${r.filename||t}.`,`success`),await x(),await this.loadQueue(this.currentRunnerId())}catch(e){s(`create_handoff`,{ok:!1,error:e}),w(e?.message||`Could not create the handoff.`,`error`),this.newDialog&&={...this.newDialog,saving:!1}}}async openFileDialog(e,t){this.fileDialog={mode:e,filename:t,content:``,loading:!0,saving:!1,error:``};try{let e=await n.getFileContent(t);if(!this.fileDialog||this.fileDialog.filename!==t)return;this.fileDialog={...this.fileDialog,content:e.content||``,loading:!1}}catch(e){if(!this.fileDialog||this.fileDialog.filename!==t)return;this.fileDialog={...this.fileDialog,loading:!1,error:e?.message||`Could not load the file.`}}}async saveFileDialog(){let e=this.fileDialog;if(e&&e.mode===`edit`&&!e.saving){this.fileDialog={...e,saving:!0,error:``};try{await n.updateFile(e.filename,e.content),this.fileDialog=null,w(`Saved ${e.filename}.`,`success`),await this.loadQueue(this.currentRunnerId())}catch(e){s(`edit_handoff`,{ok:!1,error:e}),this.fileDialog&&={...this.fileDialog,saving:!1,error:e?.message||`Could not save the file.`}}}}async openImportDialog(){let e=await this.resolveImporterId();e?this.importDialog={importerId:e,content:``,sourceName:`tasks.md`,mode:`auto`,url:``,loading:!1,fetching:!1,saving:!1,error:``,preview:null,selected:[],includeCompleted:!1,enabled:!0,addMode:`files`}:w(`No enabled task importer is available. Enable one in Settings → Plugins.`,`info`)}updateImport(e){this.importDialog&&={...this.importDialog,...e}}async fetchImportUrl(){let e=this.importDialog;if(!e||e.fetching)return;let t=e.url.trim();if(!t)this.updateImport({error:`Enter a URL to fetch.`});else{this.updateImport({fetching:!0,error:``});try{let r=await n.fetchImporter(e.importerId,t);this.updateImport({fetching:!1,content:r.content||``,sourceName:r.source_name||e.sourceName||`imported.md`,preview:null,selected:[]}),w(`Fetched markdown; review and preview tasks.`,`success`)}catch(e){s(`fetch_import`,{ok:!1,error:e}),this.updateImport({fetching:!1,error:e?.message||`Could not fetch URL.`})}}}async previewImport(){let e=this.importDialog;if(e&&!e.loading){if(!e.content.trim())this.updateImport({error:`Paste or fetch some markdown first.`});else{this.updateImport({loading:!0,error:``,preview:null});try{let t=await n.previewImporter(e.importerId,{content:e.content,source_name:e.sourceName||`tasks.md`,mode:e.mode}),r=t.tasks||[],i=r.filter(e=>!e.completed).map(e=>e.index);this.updateImport({loading:!1,preview:t,selected:i,addMode:(r.length,`files`)})}catch(e){s(`preview_import`,{ok:!1,error:e}),this.updateImport({loading:!1,preview:null,error:e?.message||`Could not preview tasks.`})}}}}toggleImportTask(e){let t=this.importDialog;if(!t||e.completed&&!t.includeCompleted)return;let n=t.selected.includes(e.index)?t.selected.filter(t=>t!==e.index):[...t.selected,e.index];this.updateImport({selected:n})}toggleIncludeCompleted(e){let t=this.importDialog;if(!t)return;let n=e.target.checked,r=t.preview?.tasks||[],i=new Set(r.filter(e=>e.completed).map(e=>e.index)),a=n?[...t.selected,...r.filter(e=>e.completed&&!t.selected.includes(e.index)).map(e=>e.index)]:t.selected.filter(e=>!i.has(e));this.updateImport({includeCompleted:n,selected:a})}async commitImport(){let e=this.importDialog;if(!e||e.saving)return;let t=e.preview;if(!t||!t.preview_hash||!t.source?.hash){this.updateImport({error:`Preview the source before adding tasks.`});return}if(!e.selected.length){this.updateImport({error:`Select at least one task to add.`});return}this.updateImport({saving:!0,error:``});let r={content:e.content,source_name:t.source?.name||e.sourceName||`tasks.md`,source_hash:t.source.hash,preview_hash:t.preview_hash,indexes:e.selected,mode:e.mode,include_completed:e.includeCompleted,enabled:e.enabled};try{let t=e.addMode===`substeps`&&e.selected.length>=2?await n.addImporterSubsteps(e.importerId,r):await n.addImporter(e.importerId,r),i=Array.isArray(t?.added)?t.added.length:0;this.importDialog=null,w(`Added ${i} handoff${i===1?``:`s`}.`,`success`),await x(),await this.loadQueue(this.currentRunnerId())}catch(e){s(`import_tasks`,{ok:!1,error:e}),this.importDialog&&={...this.importDialog,saving:!1,error:e?.message||`The import failed.`}}}handleDrop(e){e.dataTransfer?.files&&e.dataTransfer.files.length&&(e.preventDefault(),e.stopPropagation(),this.dragOver=!1,this.dragOverFiles=!1,this.handleUploadFiles(e.dataTransfer.files))}render(){let e=v(),t=this.currentRunnerId(),n=f.getFiles(t),a=this.filter.trim().toLowerCase(),s=n.filter(e=>!a||e.filename.toLowerCase().includes(a)||e.title.toLowerCase().includes(a)),c=n.some(e=>e.enabled),l=h.get().runners,C=n.filter(e=>e.enabled).length;return g`
      <input
        id="queueFileInput"
        type="file"
        accept=".md,text/markdown"
        multiple
        style="display:none"
        @change=${this.onFileInputChange}
      >
      <div class="drop-overlay" ?hidden=${!this.dragOverFiles}>Drop markdown files to add handoffs</div>
      <div class="page-head">
        <div>
          <p class="eyebrow">Queue</p>
          <h1>Handoffs</h1>
          <p class="page-sub">
            Each saved runner keeps its own queue and configuration. Only one run executes at a time.
          </p>
        </div>
        <div class="head-actions">
          <button class="btn" type="button" ?disabled=${this.runActive||this.loading||f.loading} @click=${this.refreshQueue}>Refresh</button>
          ${this.runActive?g`<button class="btn btn-danger" type="button" @click=${this.stopQueue}>Stop run</button>`:g`<button class="btn btn-primary" type="button" @click=${this.runQueue} ?disabled=${!c||!!h.get().busy.create}>▶ Run queue</button>`}
        </div>
      </div>

      <section class="card">
        <div class="queue-toolbar">
          <div class="runner-control">
            <span class="control-label">Runner</span>
            <div class="runner-row">
              <select class="runner-select" aria-label="Runner" @change=${this.handleRunnerChange} ?disabled=${this.runActive}>
                ${l.map(e=>g`<option value=${e.id} ?selected=${e.id===t}>
                      ${e.name}${e.is_default?``:` (${e.enabled_count}/${e.queue_count})`}
                    </option>`)}
              </select>
              <button
                class="icon-btn"
                type="button"
                @click=${()=>this.runnerMenuOpen=!this.runnerMenuOpen}
                title="Runner settings"
                aria-label="Runner settings"
                aria-expanded=${this.runnerMenuOpen?`true`:`false`}
              >⚙</button>
              ${this.runnerMenuOpen?function(e){let t=v();return g`
    <div class="runner-menu" role="menu">
      <button role="menuitem" @click=${()=>{e.runnerMenuOpen=!1,e.addRunner()}}>
        Add runner…
      </button>
      <button
        role="menuitem"
        @click=${()=>{e.runnerMenuOpen=!1,e.renameRunner()}}
        ?disabled=${!t||t.is_default}
      >Rename runner…</button>
      <button
        role="menuitem"
        @click=${()=>{e.runnerMenuOpen=!1,e.removeRunner()}}
        ?disabled=${!t||t.is_default}
      >Remove runner…</button>
      <button role="menuitem" @click=${()=>e.configureRunner()}>
        Configure runner settings…
      </button>
    </div>
  `}(this):``}
            </div>
            <span class="runner-meta">
              ${e?`${e.enabled_count} enabled of ${e.queue_count} handoff${e.queue_count===1?``:`s`}`:``}
            </span>
          </div>
          <div class="toolbar-actions">
            <button class="btn" type="button" @click=${this.triggerFilePicker} ?disabled=${this.runActive}>Choose files</button>
            <button class="btn" type="button" @click=${this.openNewHandoff} ?disabled=${this.runActive}>+ New handoff</button>
            <button class="btn" type="button" @click=${this.openImportDialog} ?disabled=${this.runActive}>Import tasks</button>
          </div>
        </div>

        <div class="list-toolbar">
          <label class="search">
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="Filter handoffs"
              aria-label="Filter handoffs"
              .value=${this.filter}
              @input=${e=>this.filter=e.target.value}
            >
            ${this.filter?g`<button class="search-clear" type="button" title="Clear filter" aria-label="Clear filter" @click=${()=>this.filter=``}>✕</button>`:S}
          </label>
          <span class="list-count">
            ${n.length?`${s.length} shown · ${C} enabled of ${n.length}`:`No handoffs`}
          </span>
        </div>

        ${!c&&n.length?g`<div class="notice is-warn">No handoff enabled — enable at least one file to run this runner's queue.</div>`:S}
        ${f.error?g`<div class="notice is-error">Error: ${f.error}</div>`:S}
        ${h.get().error?g`<div class="notice is-error">Error: ${h.get().error}</div>`:S}

        <div
          class="tree ${this.dragOver?`dragover`:``}"
          @queue-row-move=${this.handleMove}
          @queue-row-toggle=${this.handleToggle}
          @queue-row-delete=${this.handleDelete}
          @queue-row-run=${this.handleRun}
          @queue-row-preview=${this.handlePreviewRow}
          @queue-row-edit=${this.handleEditRow}
          @queue-row-github-readonly=${this.handleGithubReadonly}
          @queue-row-parser-change=${this.handleParserChange}
          @queue-row-drop=${this.handleDropRow}
          @dragover=${e=>{e.preventDefault(),this.dragOver=!0}}
          @dragleave=${()=>this.dragOver=!1}
          @drop=${this.handleDrop}
        >
          ${this.loading||f.loading?g`<div class="spinner">Loading queue…</div>`:s.length?s.map((e,t)=>g`<queue-row
                      .file=${e}
                      .index=${t}
                      .total=${s.length}
                      .isRunning=${this.runActive}
                      .modelSettings=${this.modelSettings}
                      .modelSuggestions=${this.modelSuggestions}
                      @queue-row-model-change=${this.handleModelChange}
                      @queue-row-step-model-change=${this.handleStepModelChange}
                      @queue-row-set-mode=${this.handleModeChange}
                    ></queue-row>`):n.length&&a?g`
                    <div class="empty">
                      <h3>No handoffs match “${this.filter.trim()}”</h3>
                      <p>Try a different filename or title, or clear the filter.</p>
                      <div class="empty-actions">
                        <button class="btn btn-small" type="button" @click=${()=>this.filter=``}>Clear filter</button>
                      </div>
                    </div>
                  `:g`
                    <div class="empty">
                      <h3>Queue empty</h3>
                      <p>Drop markdown handoffs here, choose files from disk, or create a new handoff.</p>
                      <div class="empty-actions">
                        <button class="btn btn-small" type="button" ?disabled=${this.runActive} @click=${this.triggerFilePicker}>Choose files</button>
                        <button class="btn btn-small btn-primary" type="button" ?disabled=${this.runActive} @click=${this.openNewHandoff}>+ New handoff</button>
                      </div>
                    </div>
                  `}
        </div>
      </section>
      ${function(e){let t=e.uploadDialog;return t?g`
    <div class="modal-backdrop" @mousedown=${e.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="Add handoffs">
        <div class="modal-head">
          <div>
            <h3>Add handoffs</h3>
            <p class="modal-sub">Review what will be added before it reaches the queue.</p>
          </div>
          <button class="btn" @click=${()=>e.uploadDialog=null} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          <div class="preview-list">
            ${t.entries.map((n,r)=>{let i=e.uploadModeLabel(n,t.asSteps);return g`
                <div class="upload-row">
                  <div class="upload-row-main">
                    <strong title=${n.name}>${n.name}</strong>
                    <span class="muted">${n.error||`${n.title} · ${o(new Blob([n.content]).size)}`}</span>
                  </div>
                  <span class="badge ${i.startsWith(`Steps`)?`is-steps`:``}">${i}</span>
                </div>
              `})}
          </div>
          ${t.importerId?g`
                <div class="switch-row">
                  <div>
                    <strong>Auto-detect sub-steps</strong>
                    <p>Files with 2+ tasks are added in Steps mode.</p>
                  </div>
                  <label>
                    <input
                      type="checkbox"
                      .checked=${t.asSteps}
                      @change=${n=>e.uploadDialog={...t,asSteps:n.target.checked}}
                    >
                    On
                  </label>
                </div>
              `:S}
          <div class="switch-row">
            <div>
              <strong>Add enabled</strong>
              <p>Uncheck to add the new handoffs paused.</p>
            </div>
            <label>
              <input
                type="checkbox"
                .checked=${t.enabled}
                @change=${n=>e.uploadDialog={...t,enabled:n.target.checked}}
              >
              Enabled
            </label>
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn" @click=${()=>e.uploadDialog=null} ?disabled=${t.saving}>Cancel</button>
          <button class="btn btn-primary" @click=${e.confirmUploads} ?disabled=${t.saving}>
            ${t.saving?`Adding…`:`Add ${t.entries.length} handoff${t.entries.length===1?``:`s`}`}
          </button>
        </div>
      </div>
    </div>
  `:S}(this)}
      ${function(e){let t=e.newDialog;return t?g`
    <div class="modal-backdrop" @mousedown=${e.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="New handoff">
        <div class="modal-head">
          <div>
            <h3>New handoff</h3>
            <p class="modal-sub">Saved into your handoff folder and added to the queue.</p>
          </div>
          <button class="btn" @click=${()=>e.newDialog=null} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          <label class="field">
            <span>Filename</span>
            <input
              .value=${t.filename}
              spellcheck="false"
              @input=${n=>e.newDialog={...t,filename:n.target.value}}
            >
          </label>
          <label class="field">
            <span>Content</span>
            <textarea
              class="code"
              .value=${t.content}
              @input=${n=>e.newDialog={...t,content:n.target.value}}
              @keydown=${t=>{(t.metaKey||t.ctrlKey)&&t.key===`Enter`&&e.confirmNewHandoff()}}
            ></textarea>
          </label>
        </div>
        <div class="modal-foot">
          <button class="btn" @click=${()=>e.newDialog=null} ?disabled=${t.saving}>Cancel</button>
          <button class="btn btn-primary" @click=${e.confirmNewHandoff} ?disabled=${t.saving}>
            ${t.saving?`Creating…`:`Create handoff`}
          </button>
        </div>
      </div>
    </div>
  `:S}(this)}
      ${function(e){let t=e.fileDialog;if(!t)return S;let n=t.mode===`edit`;return g`
    <div class="modal-backdrop" @mousedown=${e.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label=${n?`Edit handoff`:`Preview handoff`}>
        <div class="modal-head">
          <div>
            <h3>${n?`Edit handoff`:`Preview handoff`}</h3>
            <p class="modal-sub">${t.filename}</p>
          </div>
          <button class="btn" @click=${()=>e.fileDialog=null} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          ${t.error?g`<div class="error">${t.error}</div>`:S}
          ${t.loading?g`<p class="hint">Loading…</p>`:n?g`
                  <label class="field">
                    <span>Content</span>
                    <textarea
                      class="code"
                      .value=${t.content}
                      @input=${n=>e.fileDialog={...t,content:n.target.value}}
                    ></textarea>
                  </label>
                `:g`<pre class="content">${t.content}</pre>`}
        </div>
        <div class="modal-foot">
          <button class="btn" @click=${()=>e.fileDialog=null} ?disabled=${t.saving}>
            ${n?`Cancel`:`Close`}
          </button>
          ${n?g`
                <button
                  class="btn btn-primary"
                  @click=${e.saveFileDialog}
                  ?disabled=${t.loading||t.saving}
                >${t.saving?`Saving…`:`Save file`}</button>
              `:S}
        </div>
      </div>
    </div>
  `}(this)}
      ${function(e){let t=e.editDialog;if(!t)return S;let n=!!e.modelSettings?.enable_step_models,a=!!(n&&e.modelSettings?.model_supported);String(e.modelSettings?.engine||``);let o=i(e.modelSettings),s=`edit-handoff-model-options`,c=t.model.trim(),l=c&&c===t.rawModel?t.modelEngine:e.engineForModel(c),C=String(e.modelSettings?.engine||``),d=[...e.availableEngines.length?e.availableEngines:[{id:`opencode`,name:`OpenCode`,enabled:!0},{id:`cli`,name:`Custom CLI`,enabled:!0},{id:`local`,name:`Local llama.cpp`,enabled:!0},{id:`api`,name:`Local API`,enabled:!0}]];C&&!d.some(e=>e.id===C)&&d.unshift({id:C,name:`${C} (current)`,enabled:!0});let f=t.stepDraft.type||`prompt`,v={prompt:`e.g. Update the changelog`,backup:`Backup checkpoint`,agent:`Change agent`,command:`Custom action`};return g`
    <div class="modal-backdrop" @mousedown=${e.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label=${`Edit ${t.filename}`}>
        <div class="modal-head">
          <div>
            <h3>Edit ${t.filename}</h3>
            <p class="modal-sub">Update the markdown and how this handoff runs.</p>
          </div>
          <button class="btn" type="button" @click=${e.closeEditDialog} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          ${t.error?g`<div class="notice is-error">${t.error}</div>`:S}
          ${t.loading?g`<p class="hint">Loading handoff…</p>`:g`
                <label class="field">
                  <span>Content</span>
                  <textarea
                    class="code"
                    spellcheck="false"
                    .value=${t.content}
                    ?disabled=${t.saving}
                    @input=${t=>e.updateEdit({content:t.target.value})}
                  ></textarea>
                </label>
                <div class="edit-state-grid">
                  <label class="field">
                    <span>Run mode</span>
                    <select
                      .value=${t.mode}
                      ?disabled=${t.saving}
                      @change=${t=>e.updateEdit({mode:t.target.value})}
                    >
                      <option value="single">Single run</option>
                      <option value="steps">Steps</option>
                    </select>
                  </label>
                  <label class="field">
                    <span>Step parser</span>
                    <select
                      .value=${t.parser}
                      ?disabled=${t.saving||t.reparsing}
                      @change=${t=>{e.updateEdit({parser:t.target.value}),e.reparseEditTasks()}}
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
                      .checked=${t.enabled}
                      ?disabled=${t.saving}
                      @change=${t=>e.updateEdit({enabled:t.target.checked})}
                    >
                    <span>Enabled in queue</span>
                  </label>
                </div>
                ${n?e.modelSettings?.model_supported?g`
                        <label class="field model-edit-field">
                          <span>Handoff model override</span>
                          <div class="model-edit-line">
                            <input
                              type="text"
                              list=${s}
                              spellcheck="false"
                              placeholder=${`Default · ${o}`}
                              .value=${t.model}
                              ?disabled=${t.saving}
                              @input=${t=>e.updateEdit({model:t.target.value})}
                            >
                            ${e.ignoredEngineBadge(l||``)}
                          </div>
                        </label>
                      `:g`<p class="hint">Model overrides are not available for this engine.</p>`:g`<p class="hint">Model overrides are off. Enable “Per-step model overrides” in Settings → Engine to configure handoff and step models.</p>`}
                <div class="edit-steps-section">
                  <div class="edit-steps-head">
                    <div>
                      <strong>Tasks &amp; step models</strong>
                      <span class="hint">${t.parsedSteps.length} task${t.parsedSteps.length===1?``:`s`} · applied when run mode is Steps</span>
                    </div>
                    <button
                      class="btn btn-small"
                      type="button"
                      ?disabled=${t.loading||t.saving||t.reparsing}
                      @click=${()=>void e.reparseEditTasks()}
                    >${t.reparsing?`Parsing…`:`Reparse tasks`}</button>
                  </div>
                  ${t.parseError?g`<div class="notice is-error">${t.parseError}</div>`:S}
                  ${t.droppedOverrides.length?g`<div class="notice is-warn">Saved model override${t.droppedOverrides.length===1?``:`s`} for ${t.droppedOverrides.join(`, `)} no longer match a task after re-parsing and will be removed on save.</div>`:S}
                  ${t.reparsing?g`<p class="hint">Parsing tasks…</p>`:t.parsedSteps.length?t.parsedSteps.map(n=>{let i=t.stepInputs[n.key]??``,c=t.savedStepModels?.[n.key],l=i.trim(),C=l&&c&&c.model===l?c.engine||``:e.engineForModel(l),d=t.loading||t.saving||t.reparsing;return g`
                            <div class="edit-step-row">
                              <div class="edit-step-main">
                                <strong>${n.index+1}. ${n.title}${n.completed?` ✓`:``}</strong>
                                <span>${n.action?`action · ${r(n.action,70)} · lines ${n.start_line}–${n.end_line}${n.section?` · ${n.section}`:``}`:`${n.kind} · lines ${n.start_line}–${n.end_line}${n.section?` · ${n.section}`:``}`}</span>
                              </div>
                              <div class="edit-step-side">
                                ${a&&!n.action&&n.kind!==`action`?g`
                                      <label class="edit-step-model">
                                        <span>Model</span>
                                        <input
                                          type="text"
                                          list=${s}
                                          spellcheck="false"
                                          placeholder=${`Default · ${t.model.trim()||o}`}
                                          .value=${i}
                                          ?disabled=${t.saving}
                                          @input=${r=>e.updateEdit({stepInputs:{...t.stepInputs,[n.key]:r.target.value}})}
                                        >
                                        ${e.ignoredEngineBadge(C||``)}
                                      </label>
                                    `:S}
                                ${e.editStepFormat(t)?g`
                                      <div class="edit-step-actions">
                                        <button
                                          class="btn step-mini"
                                          type="button"
                                          title="Move step up"
                                          aria-label=${`Move ${n.title} up`}
                                          ?disabled=${d||n.index===0}
                                          @click=${()=>e.moveEditStep(n.index,-1)}
                                        >↑</button>
                                        <button
                                          class="btn step-mini"
                                          type="button"
                                          title="Move step down"
                                          aria-label=${`Move ${n.title} down`}
                                          ?disabled=${d||n.index===t.parsedSteps.length-1}
                                          @click=${()=>e.moveEditStep(n.index,1)}
                                        >↓</button>
                                        <button
                                          class="btn btn-small btn-danger"
                                          type="button"
                                          title="Delete step from markdown"
                                          aria-label=${`Delete ${n.title}`}
                                          ?disabled=${d}
                                          @click=${()=>e.deleteEditStep(n.index)}
                                        >Delete</button>
                                      </div>
                                    `:S}
                              </div>
                            </div>
                          `}):g`<p class="hint">No tasks detected. In single mode this handoff still runs as one step.</p>`}
                  ${e.editStepFormat(t)?g`
                        <div class="edit-step-add">
                          <div class="edit-step-add-head">
                            <strong>Add step or action</strong>
                            <span class="hint">Writes a new task into the markdown; the parser stays the source of truth.</span>
                          </div>
                          <div class="edit-step-add-grid ${f===`prompt`?``:`is-action`}">
                            <label class="field">
                              <span>Type</span>
                              <select
                                class="step-add-type"
                                .value=${f}
                                ?disabled=${t.saving||t.reparsing}
                                @change=${t=>e.updateStepDraft({type:t.target.value})}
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
                                .value=${t.stepDraft.placement}
                                ?disabled=${t.saving||t.reparsing}
                                @change=${t=>e.updateStepDraft({placement:t.target.value})}
                              >
                                <option value="end">End of handoff</option>
                                ${t.parsedSteps.map(e=>g`<option value=${`after:${e.index}`}>Step ${e.index+1}: ${e.title}</option>`)}
                              </select>
                            </label>
                            <label class="field">
                              <span>Title</span>
                              <input
                                type="text"
                                spellcheck="false"
                                placeholder=${v[f]||v.prompt}
                                .value=${t.stepDraft.title}
                                ?disabled=${t.saving||t.reparsing}
                                @input=${t=>e.updateStepDraft({title:t.target.value})}
                              >
                            </label>
                          </div>
                          ${f===`prompt`?g`
                                <label class="field">
                                  <span>Step body (optional)</span>
                                  <textarea
                                    rows="3"
                                    spellcheck="false"
                                    placeholder="Extra instructions for this step"
                                    .value=${t.stepDraft.body}
                                    ?disabled=${t.saving||t.reparsing}
                                    @input=${t=>e.updateStepDraft({body:t.target.value})}
                                  ></textarea>
                                </label>
                              `:S}
                          ${f===`agent`?g`
                                <div class="edit-step-add-grid">
                                  <label class="field">
                                    <span>Engine</span>
                                    <select
                                      class="step-add-engine"
                                      .value=${t.stepDraft.engine}
                                      ?disabled=${t.saving||t.reparsing}
                                      @change=${t=>e.updateStepDraft({engine:t.target.value})}
                                    >
                                      <option value="">Keep current engine</option>
                                      ${d.map(e=>g`<option value=${e.id} ?disabled=${!e.enabled}>${e.name}${e.enabled?``:` (disabled)`}</option>`)}
                                    </select>
                                  </label>
                                  <label class="field">
                                    <span>Model (optional)</span>
                                    <input
                                      type="text"
                                      list=${s}
                                      spellcheck="false"
                                      placeholder="Keep engine default"
                                      .value=${t.stepDraft.model}
                                      ?disabled=${t.saving||t.reparsing}
                                      @input=${t=>e.updateStepDraft({model:t.target.value})}
                                    >
                                  </label>
                                </div>
                              `:S}
                          ${f===`command`?g`
                                <div class="edit-step-add-grid">
                                  <label class="field">
                                    <span>Command</span>
                                    <textarea
                                      rows="3"
                                      spellcheck="false"
                                      placeholder="npm test"
                                      .value=${t.stepDraft.command}
                                      ?disabled=${t.saving||t.reparsing}
                                      @input=${t=>e.updateStepDraft({command:t.target.value})}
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
                                      .value=${t.stepDraft.timeout}
                                      ?disabled=${t.saving||t.reparsing}
                                      @input=${t=>e.updateStepDraft({timeout:t.target.value})}
                                    >
                                  </label>
                                </div>
                              `:S}
                          ${f===`backup`?g`<p class="hint">Creates a backup checkpoint snapshot in the backups folder before the following step runs.</p>`:S}
                          <div class="edit-step-add-actions">
                            <button
                              class="btn btn-small"
                              type="button"
                              ?disabled=${t.saving||t.reparsing}
                              @click=${e.addEditStep}
                            >+ ${f===`prompt`?`Add step`:`Add action`}</button>
                            <span class="hint">Reordering and deleting also rewrite the markdown task lines.</span>
                          </div>
                        </div>
                      `:g`<p class="hint">Whole-document mode runs the file as one step. Choose another step parser to add, reorder, or delete steps.</p>`}
                </div>
                <datalist id=${s}>
                  ${e.modelSuggestions.map(e=>g`<option value=${e.value}>${e.engine||``}</option>`)}
                </datalist>
              `}
        </div>
        <div class="modal-foot">
          <button class="btn" type="button" @click=${e.closeEditDialog} ?disabled=${t.saving}>Cancel</button>
          <button
            class="btn btn-primary"
            type="button"
            @click=${e.saveEditHandoff}
            ?disabled=${t.loading||t.saving||t.reparsing}
          >${t.saving?`Saving…`:`Save changes`}</button>
        </div>
      </div>
    </div>
  `}(this)}
      ${function(e){let t=e.importDialog;if(!t)return S;let n=t.preview,r=n?.tasks||[];return g`
    <div class="modal-backdrop" @mousedown=${e.closeDialogsOnBackdrop}>
      <div class="modal is-wide" role="dialog" aria-modal="true" aria-label="Import tasks">
        <div class="modal-head">
          <div>
            <h3>Import tasks</h3>
            <p class="modal-sub">Paste markdown or fetch a URL, preview the tasks, then add selected tasks.</p>
          </div>
          <button class="btn" @click=${()=>e.importDialog=null} aria-label="Close">✕</button>
        </div>
        <div class="modal-body">
          ${t.error?g`<div class="error">${t.error}</div>`:S}
          <div class="row-actions">
            <label class="field" style="flex:1;min-width:220px">
              <span>Fetch markdown URL</span>
              <input
                placeholder="https://example.com/plan.md"
                .value=${t.url}
                @input=${t=>e.updateImport({url:t.target.value})}
              >
            </label>
            <button class="btn" @click=${e.fetchImportUrl} ?disabled=${t.fetching}>
              ${t.fetching?`Fetching…`:`Fetch`}
            </button>
          </div>
          <div class="row-actions">
            <label class="field" style="min-width:220px">
              <span>Source name</span>
              <input
                .value=${t.sourceName}
                @input=${t=>e.updateImport({sourceName:t.target.value})}
              >
            </label>
            <label class="field">
              <span>Mode</span>
              <select
                .value=${t.mode}
                @change=${t=>e.updateImport({mode:t.target.value})}
              >
                <option value="auto">Auto (detect)</option>
                <option value="checkbox">Checkboxes</option>
                <option value="numbered">Numbered list</option>
                <option value="sections">Sections (headings)</option>
                <option value="document">Whole document</option>
              </select>
            </label>
            <button class="btn" @click=${e.previewImport} ?disabled=${t.loading}>
              ${t.loading?`Previewing…`:`Preview tasks`}
            </button>
          </div>
          <label class="field">
            <span>Markdown source</span>
            <textarea
              class="code"
              style="min-height:150px"
              placeholder="# Plan&#10;&#10;- [ ] First task&#10;- [ ] Second task"
              .value=${t.content}
              @input=${t=>e.updateImport({content:t.target.value,preview:null,selected:[]})}
            ></textarea>
          </label>
          ${n?g`
                <div class="switch-row">
                  <div>
                    <strong>${r.length} task${r.length===1?``:`s`} found</strong>
                    <p>${n.completed||0} already completed. Source: ${n.source?.name||t.sourceName}</p>
                  </div>
                  <label>
                    <input
                      type="checkbox"
                      .checked=${t.includeCompleted}
                      @change=${e.toggleIncludeCompleted}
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
                    .value=${t.addMode}
                    @change=${t=>e.updateImport({addMode:t.target.value})}
                  >
                    <option value="files">Separate handoffs</option>
                    <option value="substeps" ?disabled=${t.selected.length<2}>Combined steps handoff</option>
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
                      .checked=${t.enabled}
                      @change=${t=>e.updateImport({enabled:t.target.checked})}
                    >
                    Enabled
                  </label>
                </div>
                <div class="preview-list">
                  ${r.map(n=>{var r;let i=n.completed&&!t.includeCompleted,a=t.selected.includes(n.index);return g`
                      <label class="import-row ${i?`is-disabled`:``}">
                        <input
                          type="checkbox"
                          .checked=${a}
                          ?disabled=${i}
                          @change=${()=>e.toggleImportTask(n)}
                        >
                        <div class="upload-row-main">
                          <strong>${n.index+1}. ${n.title}</strong>
                          <span class="muted">
                            ${(r=n.kind)===`checkbox`?`Checkbox`:r===`numbered`?`Numbered`:r===`heading`||r===`sections`?`Section`:r===`document`?`Document`:r||`Task`} · lines ${n.start_line}–${n.end_line}${n.section?` · ${n.section}`:``}
                            ${n.completed?` · completed`:``}
                          </span>
                        </div>
                      </label>
                    `})}
                </div>
              `:S}
        </div>
        <div class="modal-foot">
          <button class="btn" @click=${()=>e.importDialog=null} ?disabled=${t.saving}>Cancel</button>
          <button
            class="btn btn-primary"
            @click=${e.commitImport}
            ?disabled=${t.saving||!n||!t.selected.length}
          >${t.saving?`Adding…`:`Add ${t.selected.length||``} selected`}</button>
        </div>
      </div>
    </div>
  `}(this)}
    `}},F=(P.styles=b`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); position:relative; }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .head-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; white-space:nowrap; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:var(--accent-ink, #fff); }
    .btn-primary:hover:not(:disabled) { background:var(--accent-hover, var(--accent)); }
    .btn-danger { color:var(--red, #c00); }
    .btn-small { padding:5px 9px; font-size:12px; }
    .icon-btn { width:34px; height:34px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:8px; background:var(--bg); color:var(--text); cursor:pointer; padding:0; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2); }
    .icon-btn:disabled { opacity:.45; cursor:not-allowed; }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:16px; padding:18px; box-shadow:var(--shadow-sm, none); display:grid; gap:14px; }
    .queue-toolbar { display:flex; align-items:flex-start; justify-content:space-between; gap:14px; flex-wrap:wrap; }
    .runner-control { display:flex; align-items:center; gap:10px; flex-wrap:wrap; position:relative; }
    .control-label { font-size:10.5px; font-weight:650; text-transform:uppercase; letter-spacing:.05em; color:var(--text-tertiary); }
    .runner-row { display:flex; align-items:center; gap:6px; position:relative; }
    select, .field select, .field input, .field textarea { padding:7px 9px; border-radius:8px; border:1px solid var(--border); background:var(--bg); color:var(--text); font:inherit; }
    .runner-select { min-width:190px; font-weight:600; }
    .runner-meta { font-size:12px; color:var(--text-secondary); }
    .runner-menu { position:absolute; top:calc(100% + 6px); left:0; z-index:40; background:var(--surface, #ffffff); color:var(--text, #1d1d1f); border:1px solid var(--border); border-radius:10px; padding:5px 0; box-shadow:var(--shadow-md, 0 8px 24px rgba(0,0,0,.18)); min-width:220px; display:grid; }
    :host-context([data-theme="dark"]) .runner-menu { background:var(--surface, #1c1c1e); color:var(--text, #f5f5f7); }
    .runner-menu button { display:block; width:100%; text-align:left; padding:8px 12px; background:transparent; border:none; border-radius:0; cursor:pointer; color:var(--text); font-size:12.5px; }
    .runner-menu button:hover:not(:disabled) { background:var(--surface-2); }
    .runner-menu button:disabled { opacity:.45; cursor:not-allowed; }
    .toolbar-actions { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
    .list-toolbar { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
    .search { display:flex; align-items:center; gap:6px; padding:6px 10px; border:1px solid var(--border); border-radius:8px; background:var(--bg); flex:1; min-width:210px; max-width:380px; }
    .search input { border:none; background:transparent; outline:none; color:var(--text); width:100%; padding:0; }
    .search-clear { border:none; background:transparent; color:var(--text-secondary); cursor:pointer; padding:0 2px; font-size:14px; line-height:1; }
    .list-count { color:var(--text-secondary); font-size:12px; margin-left:auto; white-space:nowrap; }
    .tree { display:grid; gap:10px; min-height:60px; }
    .tree.dragover { outline:2px dashed var(--accent); outline-offset:4px; border-radius:12px; }
    .notice { display:flex; align-items:center; gap:8px; padding:9px 11px; border-radius:9px; font-size:12.5px; border:1px solid var(--border); background:var(--surface-2, rgba(120,120,128,.05)); color:var(--text-secondary); line-height:1.45; }
    .notice.is-warn { border-color:rgba(255,149,0,.35); background:var(--amber-soft, rgba(255,149,0,.12)); color:var(--amber, #b25000); }
    .notice.is-error { border-color:rgba(255,59,48,.3); background:var(--red-soft, rgba(255,59,48,.1)); color:var(--red, #d70015); }
    .empty { display:grid; justify-items:center; gap:8px; padding:44px 20px; text-align:center; color:var(--text-secondary); border:1px dashed var(--border-strong, var(--border)); border-radius:12px; background:var(--surface-2, rgba(120,120,128,.04)); }
    .empty h3 { margin:0; font-size:15px; color:var(--text); }
    .empty p { max-width:520px; font-size:12.5px; line-height:1.5; }
    .empty-actions { display:flex; gap:8px; flex-wrap:wrap; justify-content:center; margin-top:2px; }
    .spinner { color:var(--text-secondary); font-size:12.5px; padding:26px; text-align:center; }
    .drop-overlay { position:fixed; inset:0; z-index:100; background:rgba(4,120,87,.12); backdrop-filter:blur(2px); border:3px dashed var(--accent); display:flex; align-items:center; justify-content:center; pointer-events:none; color:var(--text); font-size:20px; font-weight:650; }
    .drop-overlay[hidden] { display:none; }
    .modal-backdrop { position:fixed; inset:0; z-index:90; background:rgba(0,0,0,.42); display:flex; align-items:center; justify-content:center; padding:24px; }
    .modal { width:min(680px, 100%); max-height:calc(100vh - 48px); display:flex; flex-direction:column; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:16px; box-shadow:var(--shadow-lg, 0 18px 60px rgba(0,0,0,.35)); overflow:hidden; }
    .modal.is-wide { width:min(820px, 100%); }
    .modal-head { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:16px 18px; border-bottom:1px solid var(--border); }
    .modal-head h3 { margin:0; font-size:17px; }
    .modal-sub { margin:4px 0 0; color:var(--text-secondary); font-size:12.5px; }
    .modal-body { padding:16px 18px; overflow:auto; display:grid; gap:12px; }
    .modal-foot { display:flex; justify-content:flex-end; gap:8px; padding:12px 18px; border-top:1px solid var(--border); }
    .field { display:grid; gap:5px; font-size:12.5px; color:var(--text-secondary); }
    .field input, .field select, .field textarea { width:100%; color:var(--text); }
    .field textarea { resize:vertical; font-family:inherit; }
    .field textarea.code { min-height:240px; font-family:var(--mono, ui-monospace, monospace); font-size:12.5px; }
    .row-actions { display:flex; gap:8px; flex-wrap:wrap; align-items:end; }
    .upload-row, .import-row { display:flex; align-items:flex-start; gap:10px; padding:10px 11px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, var(--bg)); }
    .upload-row-main { flex:1; min-width:0; display:grid; gap:2px; }
    .upload-row-main strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .muted { color:var(--text-secondary); font-size:12px; }
    .badge { padding:2px 6px; border-radius:4px; background:var(--surface-2, rgba(120,120,128,.14)); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-steps { background:var(--accent-soft, rgba(4,120,87,.12)); color:var(--accent); }
    .preview-list { display:grid; gap:6px; max-height:270px; overflow:auto; }
    .import-row { cursor:pointer; }
    .import-row.is-disabled { opacity:.55; cursor:not-allowed; }
    .import-row input { margin-top:3px; }
    .switch-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:9px 11px; border:1px solid var(--border); border-radius:9px; }
    .switch-row strong { display:block; font-size:12.5px; }
    .switch-row p { margin:2px 0 0; color:var(--text-secondary); font-size:11.5px; }
    .switch-row label { display:inline-flex; align-items:center; gap:6px; font-size:12px; }
    pre.content { margin:0; padding:12px; border:1px solid var(--border); border-radius:8px; background:var(--surface-2, var(--bg)); white-space:pre-wrap; overflow-wrap:anywhere; max-height:55vh; overflow:auto; font-family:var(--mono, ui-monospace, monospace); font-size:12.5px; }
    .hint { font-size:12px; color:var(--text-secondary); }
    .model-badge { padding:2px 6px; border-radius:5px; background:var(--amber-soft, rgba(255,149,0,.14)); color:var(--amber, #b25000); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .edit-state-grid { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:10px; align-items:end; }
    .edit-state-grid .check-field { display:flex; align-items:center; gap:7px; font-size:12.5px; color:var(--text); padding:8px 0; }
    .check-field input { accent-color:var(--accent); }
    .model-edit-field input { max-width:420px; }
    .model-edit-line { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .edit-steps-section { border:1px solid var(--border); border-radius:10px; padding:12px; display:grid; gap:9px; background:var(--surface-2, rgba(120,120,128,.05)); }
    .edit-steps-head { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; }
    .edit-steps-head strong { font-size:12.5px; }
    .edit-steps-head .hint { margin-left:6px; }
    .edit-step-row { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:8px 10px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); }
    .edit-step-main { min-width:0; display:grid; gap:2px; }
    .edit-step-main strong { font-size:12px; font-weight:600; }
    .edit-step-main span { font-size:11px; color:var(--text-secondary); }
    .edit-step-side { flex:none; display:flex; align-items:center; gap:6px; flex-wrap:wrap; justify-content:flex-end; }
    .edit-step-model { flex:none; display:flex; align-items:center; gap:6px; font-size:11.5px; color:var(--text-secondary); }
    .edit-step-model input { width:210px; max-width:100%; }
    .edit-step-actions { display:flex; align-items:center; gap:4px; }
    .step-mini { padding:4px 7px; min-width:28px; font-size:11.5px; line-height:1.2; }
    .edit-step-add { border:1px dashed var(--border-strong, var(--border)); border-radius:9px; padding:10px; display:grid; gap:8px; background:var(--surface, var(--bg)); }
    .edit-step-add-head { display:flex; align-items:baseline; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .edit-step-add-head strong { font-size:12px; }
    .edit-step-add-grid { display:grid; grid-template-columns:200px minmax(0, 1fr); gap:8px; }
    .edit-step-add-grid.is-action { grid-template-columns:200px minmax(0, 1fr) 200px; }
    .edit-step-add textarea { min-height:54px; font-family:var(--mono, ui-monospace, monospace); font-size:12px; }
    .edit-step-add-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .filter { display:none; }
    @media (max-width: 760px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .card { padding:14px; border-radius:13px; }
      .queue-toolbar { align-items:stretch; }
      .runner-control, .toolbar-actions { width:100%; }
      .runner-select { flex:1; min-width:0; }
      .list-count { margin-left:0; }
      .search { max-width:none; }
      .edit-state-grid { grid-template-columns:1fr; }
      .edit-step-row { align-items:flex-start; flex-direction:column; }
      .edit-step-side { width:100%; justify-content:flex-start; }
      .edit-step-model, .edit-step-model input { width:100%; }
      .edit-step-add-grid { grid-template-columns:1fr; }
    }
  `,P);y([c()],F.prototype,`loading`,void 0),y([c()],F.prototype,`runActive`,void 0),y([c()],F.prototype,`filter`,void 0),y([c()],F.prototype,`dragOver`,void 0),y([c()],F.prototype,`dragOverFiles`,void 0),y([c()],F.prototype,`runnerMenuOpen`,void 0),y([c()],F.prototype,`uploadDialog`,void 0),y([c()],F.prototype,`newDialog`,void 0),y([c()],F.prototype,`fileDialog`,void 0),y([c()],F.prototype,`editDialog`,void 0),y([c()],F.prototype,`importDialog`,void 0),y([c()],F.prototype,`modelSettings`,void 0),y([c()],F.prototype,`modelSuggestions`,void 0),y([c()],F.prototype,`availableEngines`,void 0),F=y([e(`queue-panel`)],F);export{F as QueuePanel};