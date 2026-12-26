import{$ as e,B as t,F as n,I as r,J as i,Q as a,V as o,Z as s,et as c,f as l,m as u,nt as d,p as f,q as p,r as m,rt as h,tt as g,z as _}from"./index-BLanxqHC.js";import{t as v}from"./toast-YjA_9LuT.js";import{t as y}from"./icons-SZaGOY18.js";import{n as b,t as x}from"./prefs-DcheTJYc.js";var S,C={terminal:`<path d="m4 17 6-6-6-6"/><path d="M12 19h8"/>`};function w(e){if(!e||!Array.isArray(e.items))return null;let t=e.items.filter(e=>e.status===`running`);return t.find(e=>e.parent_id)||t[0]||null}var T=(S=class extends c{constructor(...e){super(...e),this.engineLabel=`—`,this.showLlamaLogs=!0,this.logs=[],this.partialLines={},this.run=null,this.runState=`idle`,this.context=null,this.showTime=x(`hr-term-time`,window.innerWidth<600?`0`:`1`)===`1`,this.wrap=x(`hr-term-wrap`,`1`)===`1`,this.autoScroll=x(`hr-auto-scroll`,`1`)===`1`,this.pinned=!0,this.unseen=0,this.clearedCount=0,this.hiddenPartials={},this.llamaPinned=!0,this.llamaUnseen=0,this.llamaScrollPending=!0,this.now=Date.now(),this.previousRunId=null,this.scrollPending=!0}connectedCallback(){super.connectedCallback(),this._sync(u.get()),this.unsubscribe=u.subscribe(e=>this._sync(e)),this.timer=window.setInterval(()=>{(this.runState===`running`||this.runState===`stopping`)&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.timer&&=(window.clearInterval(this.timer),void 0)}_sync(e){let t=this.logs,n=e.logs||[],r=t.filter(e=>e.stream!==`llama`),i=n.filter(e=>e.stream!==`llama`),a=t.filter(e=>e.stream===`llama`),o=n.filter(e=>e.stream===`llama`),s=e.run,c=s?s.id:null,l=c!==this.previousRunId,u=this.partialLines,d=this.clearedCount,f=this.unseen,p=this.pinned,m=this.hiddenPartials,h=this.llamaPinned,g=this.llamaUnseen,_=this.llamaScrollPending;if(l)f=d=0,p=!0,m={},this.scrollPending=!0,h=!0,g=0,_=!0;else if(n.length<t.length)f=d=0,p=!0,m={},this.scrollPending=!0,h=!0,g=0,_=!0;else{if(i.length<r.length)f=d=0,p=!0,m={},this.scrollPending=!0;else if(i.length>r.length){let e=i.length-r.length;this.autoScroll&&p?this.scrollPending=!0:f+=e}else r.length>0&&i.length>0&&i[0]!==r[0]&&(f=d=0,p=!0,m={},this.scrollPending=!0);if(o.length<a.length)h=!0,g=0,_=!0;else if(o.length>a.length){let e=o.length-a.length;h?_=!0:g+=e}else a.length>0&&o.length>0&&o[0]!==a[0]&&(h=!0,g=0,_=!0)}e.partialLines!==u&&this.autoScroll&&p&&(this.scrollPending=!0),this.previousRunId=c,this.logs=n,this.partialLines=e.partialLines||{},this.run=s,this.runState=e.state,this.context=e.context,this.clearedCount=d,this.unseen=f,this.pinned=p,this.hiddenPartials=m,this.llamaPinned=h,this.llamaUnseen=g,this.llamaScrollPending=_}updated(){if(this.scrollPending){let e=this.shadowRoot?.querySelector(`#terminal`);e&&(e.scrollTop=e.scrollHeight,this.scrollPending=!1)}if(this.llamaScrollPending){let e=this.shadowRoot?.querySelector(`#llamaTerminal`);e&&(e.scrollTop=e.scrollHeight,this.llamaScrollPending=!1)}}_visibleLogs(){let e=Math.min(this.clearedCount,this.logs.length);return this.logs.slice(e)}_visibleMainLogs(){return this._visibleLogs().filter(e=>e.stream!==`llama`)}_visibleLlamaLogs(){return this._visibleLogs().filter(e=>e.stream===`llama`)}_visiblePartials(e=!1){return Object.entries(this.partialLines||{}).filter(([t,n])=>this.hiddenPartials[t]!==n&&(t.split(`:`).slice(1).join(`:`)||`stdout`)===`llama`===e)}_terminalText(){return this._visibleMainLogs().map(e=>(e.ts?`[${r(e.ts)}] `:``)+e.text).join(`
`)}_runDurationMs(){let e=this.run;if(!e||!e.started_at)return null;let t=new Date(e.started_at).getTime(),n=e.finished_at?new Date(e.finished_at).getTime():this.now;return Number.isNaN(t)||Number.isNaN(n)?null:Math.max(0,n-t)}_onScroll(e){let t=e.currentTarget;t.scrollHeight-t.scrollTop-t.clientHeight<40?(this.pinned=!0,this.unseen=0):this.pinned=!1}_onLlamaScroll(e){let t=e.currentTarget;t.scrollHeight-t.scrollTop-t.clientHeight<40?(this.llamaPinned=!0,this.llamaUnseen=0):this.llamaPinned=!1}_jumpLlamaLatest(){this.llamaPinned=!0,this.llamaUnseen=0,this.llamaScrollPending=!0}_toggleTime(){this.showTime=!this.showTime,b(`hr-term-time`,this.showTime?`1`:`0`)}_toggleWrap(){this.wrap=!this.wrap,b(`hr-term-wrap`,this.wrap?`1`:`0`)}_onAutoScroll(e){let t=e.target.checked;this.autoScroll=t,b(`hr-auto-scroll`,t?`1`:`0`),t&&(this.pinned=!0,this.unseen=0,this.scrollPending=!0)}_jumpLatest(){this.autoScroll=!0,b(`hr-auto-scroll`,`1`),this.pinned=!0,this.unseen=0,this.scrollPending=!0}async _copy(){let e=this._terminalText();if(!e)v(`There is no output to copy yet.`,`info`);else try{await navigator.clipboard.writeText(e),v(`Output copied.`,`success`)}catch{v(`Could not copy the output.`,`error`)}}_download(){let e=this._terminalText();if(!e){v(`There is no output to save yet.`,`info`);return}let t=new Blob([e],{type:`text/plain;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`handoff-run-`+(this.run?this.run.id:`output`)+`.log`,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3),v(`Output saved.`,`success`)}_clear(){this.clearedCount=this.logs.length,this.hiddenPartials={...this.partialLines},this.unseen=0,this.llamaUnseen=0,this.llamaPinned=!0,v(`Visible output cleared. New output will keep streaming.`,`info`)}_streamClass(e){let t=e.stream||`stdout`,n=String(e.text||``),r=``;return t===`tool`&&(n.startsWith(`→`)?r=` log-tool-start`:n.startsWith(`←`)&&(r=` log-tool-result`)),`log-line log-${t}${r}`}_renderStatusBar(){let e=(this.runState===`running`||this.runState===`stopping`)&&!!this.run,n=this.context||{},r=n.context_tokens,i=n.context_window,a=r!=null&&Number.isFinite(Number(r)),s=i!=null&&Number.isFinite(Number(i))&&Number(i)>0,c=`—`;if(a){let e=Math.max(0,Math.round(Number(r)));c=s?o(e)+` / `+o(Math.round(Number(i))):o(e)+` tok`}let l=n.kv_cache_pct,u=l!=null&&Number.isFinite(Number(l))?Math.round(Math.max(0,Math.min(100,Number(l))))+`%`:`—`,f=w(this.run),p=`—`;return f?p=f.filename||`—`:this.runState===`stopping`?p=`Stopping…`:e&&(p=`Starting…`),d`
      <div class="runner-status-bar ${e?`is-active`:``}" id="runnerStatusBar" ?hidden=${!e}>
        <div class="status-bar-content">
          <div class="status-item">
            <span class="status-label">Context</span>
            <span class="status-value" id="statusContext">${c}</span>
          </div>
          <div class="status-item">
            <span class="status-label">KV Cache</span>
            <span class="status-value" id="statusKv">${u}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Engine</span>
            <span class="status-value" id="statusEngine">${this.engineLabel}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Elapsed</span>
            <span class="status-value" id="statusElapsed">${t(this._runDurationMs())}</span>
          </div>
          <div class="status-item">
            <span class="status-label">Step</span>
            <span class="status-value" id="statusStep">${p}</span>
          </div>
        </div>
      </div>
    `}render(){let e=this.run?`Live output · Run #${this.run.id}`:`Live output`,t=this._visibleMainLogs(),n=this._visibleLlamaLogs(),i=this._visiblePartials(!1),a=this._visiblePartials(!0),o=this.runState===`running`||this.runState===`stopping`,s=w(this.run),c=`Waiting for a run`,l=`Output will stream here line by line.`;o&&(c=s?`Starting ${s.filename}…`:`Preparing the run…`,l=`Output will appear as soon as the engine writes to the log.`);let u=this.logs.length>=4e3&&this.clearedCount===0,f=`${this.showTime?``:`hide-time`} ${this.wrap?``:`nowrap`}`;return d`
      <div class="terminal-pane main-pane">
        <div class="terminal-head">
          <div class="terminal-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="terminal-title" id="termTitle">${e}</span>
          <div class="terminal-tools">
            <button
              class="term-tool"
              id="termTimeBtn"
              type="button"
              title="Show timestamps"
              aria-pressed=${this.showTime?`true`:`false`}
              @click=${this._toggleTime}
            >12:00</button>
            <button
              class="term-tool"
              id="termWrapBtn"
              type="button"
              title="Toggle line wrapping"
              aria-pressed=${this.wrap?`true`:`false`}
              @click=${this._toggleWrap}
            >Wrap</button>
            <button class="term-tool" id="termCopyBtn" type="button" title="Copy all output" @click=${this._copy}>Copy</button>
            <button class="term-tool" id="termDownloadBtn" type="button" title="Download output" @click=${this._download}>Save</button>
            <button class="term-tool" id="termClearBtn" type="button" title="Clear the visible output" @click=${this._clear}>Clear</button>
            <label class="mini-check">
              <input
                type="checkbox"
                id="autoScroll"
                .checked=${this.autoScroll}
                @change=${this._onAutoScroll}
              ><span>Auto-scroll</span>
            </label>
          </div>
        </div>

        <div
          class="terminal ${f}"
          id="terminal"
          role="log"
          aria-live="off"
          aria-relevant="additions"
          @scroll=${this._onScroll}
        >
          ${t.length===0&&i.length===0?d`
                <div class="terminal-empty">
                  ${y(`terminal`,C)}
                  <strong>${c}</strong>
                  <span>${l}</span>
                </div>
              `:d`
                ${u?d`<div class="log-line log-meta log-more">
                      <span class="log-time"></span>
                      <span class="log-text">Earlier output omitted — open History for the full log.</span>
                    </div>`:g}
                ${t.map(e=>d`<div class=${this._streamClass(e)}>
                    <span class="log-time" ?hidden=${!e.ts}>${e.ts?r(e.ts):``}</span>
                    <span class="log-text">${e.text}</span>
                  </div>`)}
                ${i.map(([e,t])=>{let n=e.split(`:`).slice(1).join(`:`)||`stdout`;return d`<div class="log-line log-${n} log-partial" data-partial=${e}>
                    <span class="log-time"></span>
                    <span class="log-text">${t}</span>
                  </div>`})}
              `}
        </div>

        <button
          class="jump-latest"
          id="jumpLatestBtn"
          type="button"
          ?hidden=${this.unseen<=0}
          @click=${this._jumpLatest}
        >Jump to latest <span id="jumpLatestCount">${this.unseen}</span></button>
      </div>

      <div class="llama-window" id="llamaLogWindow" ?hidden=${!this.showLlamaLogs}>
        <div class="terminal-head llama-head">
          <div class="terminal-dots" aria-hidden="true"><span></span><span></span></div>
          <span class="terminal-title" id="llamaTitle">llama.cpp logs</span>
          <div class="terminal-tools">
            <span class="llama-meta" id="llamaLogCount">
              ${n.length} line${n.length===1?``:`s`}
            </span>
            ${this.llamaUnseen>0?d`<button
                  class="term-tool"
                  id="llamaJumpLatestBtn"
                  type="button"
                  @click=${this._jumpLlamaLatest}
                >Latest (${this.llamaUnseen})</button>`:g}
          </div>
        </div>
        <div
          class="terminal llama-terminal ${f}"
          id="llamaTerminal"
          role="log"
          aria-live="off"
          aria-relevant="additions"
          aria-label="llama.cpp logs"
          @scroll=${this._onLlamaScroll}
        >
          ${n.length===0&&a.length===0?d`
                <div class="terminal-empty">
                  <strong>No llama.cpp output yet</strong>
                  <span>llama-server logs will stream here during local model runs.</span>
                </div>
              `:d`
                ${n.map(e=>d`<div class=${this._streamClass(e)}>
                    <span class="log-time" ?hidden=${!e.ts}>${e.ts?r(e.ts):``}</span>
                    <span class="log-text">${e.text}</span>
                  </div>`)}
                ${a.map(([e,t])=>d`<div class="log-line log-llama log-partial" data-partial=${e}>
                  <span class="log-time"></span>
                  <span class="log-text">${t}</span>
                </div>`)}
              `}
        </div>
      </div>

      ${this._renderStatusBar()}
    `}},S.styles=h`
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
      position: relative;
    }
    .terminal-pane {
      display: flex;
      flex-direction: column;
      flex: 1 1 58%;
      min-height: 0;
      position: relative;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    .terminal-head {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px 10px;
      min-height: 46px;
      padding: 7px 12px;
      background: var(--terminal-head);
      border-bottom: 1px solid var(--terminal-line);
      flex: none;
    }
    .terminal-dots { display: flex; gap: 6px; }
    .terminal-dots span {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #3a3d44;
    }
    .terminal-dots span:nth-child(1) { background: #ff5f57; }
    .terminal-dots span:nth-child(2) { background: #febc2e; }
    .terminal-dots span:nth-child(3) { background: #28c840; }
    .terminal-title {
      flex: 1;
      min-width: 90px;
      font-size: 11.5px;
      font-weight: 550;
      color: #9aa1ad;
      letter-spacing: 0.01em;
    }
    .terminal-tools {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      margin-left: auto;
    }
    .term-tool {
      height: 24px;
      padding: 0 8px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.05);
      color: #9aa1ad;
      font-size: 10px;
      font-weight: 600;
      transition: background 0.15s, color 0.15s;
    }
    .term-tool:hover { background: rgba(255, 255, 255, 0.12); color: #e7ebf1; }
    .term-tool[aria-pressed="false"] { opacity: 0.55; }
    .mini-check {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: #8b929e;
      cursor: pointer;
      user-select: none;
    }
    .mini-check input {
      width: 13px;
      height: 13px;
      accent-color: var(--accent);
      cursor: pointer;
    }
    .terminal {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 14px 17px 20px;
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.62;
      color: var(--terminal-text);
      scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
    }
    .llama-window {
      display: flex;
      flex-direction: column;
      flex: 1 1 34%;
      min-height: 150px;
      border-top: 1px solid var(--terminal-line);
      background: var(--terminal-bg);
    }
    .llama-window[hidden] { display: none; }
    .llama-head {
      min-height: 36px;
      padding: 5px 12px;
      background: rgba(255, 255, 255, 0.025);
    }
    .llama-meta {
      font-size: 10px;
      color: #7f8794;
      font-variant-numeric: tabular-nums;
    }
    .llama-terminal {
      padding: 10px 17px 14px;
      font-size: 11.5px;
    }
    .llama-window .terminal-empty {
      min-height: 0;
      padding: 10px;
      gap: 4px;
      font-size: 11.5px;
    }
    .llama-window .terminal-empty svg { display: none; }
    .terminal-empty {
      height: 100%;
      min-height: 360px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 7px;
      color: #69707d;
      font-family: var(--font);
      font-size: 12.5px;
      line-height: 1.5;
    }
    .terminal-empty strong { color: #9ba3b0; font-size: 13.5px; font-weight: 600; }
    .terminal-empty svg { width: 26px; height: 26px; margin-bottom: 4px; opacity: 0.55; }
    .log-line {
      display: flex;
      gap: 12px;
      padding: 1px 0;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      animation: log-in 0.16s ease-out both;
    }
    .log-time {
      flex: none;
      width: 58px;
      color: var(--terminal-dim);
      font-size: 10.5px;
      padding-top: 1px;
      user-select: none;
    }
    .log-text { min-width: 0; flex: 1; }
    .log-system .log-text { color: #8fb7ff; }
    .log-system .log-time { color: #42506a; }
    .log-error .log-text { color: #ff8b84; }
    .log-meta .log-text { color: #8b929e; font-style: italic; }
    .log-llama .log-text { color: #7d8aa0; }
    .log-tool .log-text { color: #c9a7ff; }
    .log-tool .log-time { color: #5e5473; }
    .log-tool.log-tool-start .log-text { color: #8fb7ff; }
    .log-tool.log-tool-result .log-text { color: #9be7b0; }
    .terminal.hide-time .log-time { display: none; }
    .terminal.nowrap .log-line { white-space: pre; }
    .terminal.nowrap .log-text { white-space: pre; overflow-wrap: normal; }
    .log-more .log-text { color: #c7a96b; }
    .log-partial { opacity: 0.75; }
    .terminal::-webkit-scrollbar { width: 10px; }
    .terminal::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.14);
      border-radius: 99px;
      border: 3px solid transparent;
      background-clip: padding-box;
    }
    .jump-latest {
      position: absolute;
      right: 18px;
      bottom: 12px;
      z-index: 2;
      height: 30px;
      padding: 0 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 999px;
      background: rgba(20, 21, 24, 0.92);
      color: #dbe1ea;
      font-size: 11px;
      font-weight: 600;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(10px);
    }
    .jump-latest span {
      display: inline-grid;
      place-items: center;
      min-width: 18px;
      height: 18px;
      margin-left: 4px;
      padding: 0 5px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      font-size: 10px;
      font-variant-numeric: tabular-nums;
    }
    .runner-status-bar {
      background: var(--surface-2);
      border-top: 1px solid var(--border);
      padding: 8px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      color: var(--text-secondary);
      flex: none;
    }
    .status-bar-content {
      display: flex;
      align-items: center;
      gap: 16px;
      width: 100%;
      flex-wrap: wrap;
    }
    .status-item { display: flex; align-items: center; gap: 4px; }
    .status-label { white-space: nowrap; }
    .status-value {
      font-family: var(--mono);
      font-size: 11px;
      color: var(--text);
      font-variant-numeric: tabular-nums;
    }
    @keyframes log-in {
      from { opacity: 0; transform: translateY(2px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @media (prefers-reduced-motion: reduce) {
      .log-line { animation: none; }
    }
    @media (max-width: 760px) {
      .terminal-dots { display: none; }
      .terminal-tools { gap: 3px; }
      .term-tool { height: 22px; padding: 0 6px; font-size: 9px; }
      .mini-check { width: 100%; justify-content: flex-end; margin-top: 2px; }
      .terminal { padding: 12px 12px 16px; font-size: 11.5px; }
      .log-time { width: 56px; font-size: 9.5px; }
      .runner-status-bar { padding: 6px 12px; font-size: 11px; }
      .status-bar-content { gap: 8px; }
      .status-item { flex-direction: column; align-items: flex-start; gap: 0; }
      .status-label { font-size: 9px; color: var(--text-tertiary); }
      .status-value { font-size: 10px; }
    }
  `,S);m([a({type:String})],T.prototype,`engineLabel`,void 0),m([a({type:Boolean})],T.prototype,`showLlamaLogs`,void 0),m([s()],T.prototype,`logs`,void 0),m([s()],T.prototype,`partialLines`,void 0),m([s()],T.prototype,`run`,void 0),m([s()],T.prototype,`runState`,void 0),m([s()],T.prototype,`context`,void 0),m([s()],T.prototype,`showTime`,void 0),m([s()],T.prototype,`wrap`,void 0),m([s()],T.prototype,`autoScroll`,void 0),m([s()],T.prototype,`pinned`,void 0),m([s()],T.prototype,`unseen`,void 0),m([s()],T.prototype,`clearedCount`,void 0),m([s()],T.prototype,`hiddenPartials`,void 0),m([s()],T.prototype,`llamaPinned`,void 0),m([s()],T.prototype,`llamaUnseen`,void 0),m([s()],T.prototype,`llamaScrollPending`,void 0),m([s()],T.prototype,`now`,void 0),T=m([e(`terminal-view`)],T);var E,D={stop:`<rect x="6" y="6" width="12" height="12" rx="2.6" fill="currentColor" stroke="none"/>`,refresh:`<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>`,history:`<path d="M3 12a9 9 0 1 0 2.6-6.3"/><path d="M3 4.5V9h4.5"/><path d="M12 8v4.5l3 1.8"/>`},O=e=>y(e,D),k={preview:`Preview`,opencode:`OpenCode`,cli:`Custom CLI`,local:`llama.cpp`,api:`Local API`},A=(E=class extends c{constructor(...e){super(...e),this.now=Date.now(),this.settings={},this.showLlamaLogs=!0,this.llama={},this.llamaLastLog=``,this.plugins=[],this.taskOutputTaskId=null,this.switchingLlama=!1,this.retryWhole=x(`hr-retry-whole`,`0`)===`1`,this.offs=[],this.lastActiveItemId=null}connectedCallback(){super.connectedCallback(),this.unsubscribe=u.subscribe(()=>this.requestUpdate()),this.offs.push(p.on(`llama`,e=>{this.llama=e&&typeof e==`object`?e:{}})),this.offs.push(p.on(`llama_log`,e=>{e&&e.text!=null&&(this.llamaLastLog=String(e.text))})),this.timer=window.setInterval(()=>{let e=u.get(),t=e.state===`running`||e.state===`stopping`,n=e.tasks.some(e=>e.status===`running`||e.status===`waiting`);(t||n)&&(this.now=Date.now())},1e3),this._loadInitial()}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.unsubscribe=void 0,this.timer&&=(window.clearInterval(this.timer),void 0);for(let e of this.offs)try{e()}catch{}this.offs=[]}async _loadInitial(){let[e,t,n]=await Promise.allSettled([i.getSettingsValues(),i.getLlamaStatus(),i.getPlugins()]);if(e.status===`fulfilled`){this.settings=e.value||{};let t=this.settings.llama_log_window;this.showLlamaLogs=t==null||![`0`,``,`false`,`no`,`off`].includes(String(t).trim().toLowerCase())}t.status===`fulfilled`&&(this.llama=t.value||{}),n.status===`fulfilled`&&(this.plugins=Array.isArray(n.value?.plugins)?n.value.plugins:[]),u.get().seenSnapshot||await f.refreshSnapshot(),await f.refreshTasks()}updated(){let e=u.get().run,t=this._currentItem(e);if(t&&this.lastActiveItemId!==t.id){this.lastActiveItemId=t.id;let e=this.shadowRoot?.querySelector(`#runItems`),n=this.shadowRoot?.querySelector(`#runItems [data-item-id="${t.id}"]`);if(e&&n){let t=e.getBoundingClientRect(),r=n.getBoundingClientRect();(r.top<t.top||r.bottom>t.bottom)&&(e.scrollTop+=r.top-t.top-(e.clientHeight-r.height)/2)}}else e||(this.lastActiveItemId=null)}_engineLabel(e){if(!e)return`—`;if(k[e])return k[e];let t=this.plugins.find(t=>t.kind===`provider`&&t.id===e);return t?t.name:e}_runEngineLabel(e){if(!e)return`—`;if(e.engine)return this._engineLabel(e.engine);let t=String(e.command_template||``);return t.startsWith(`OpenCode`)?`OpenCode`:t.startsWith(`llama.cpp`)?`llama.cpp`:t.startsWith(`Local API`)?`Local API`:`Custom CLI`}_currentItem(e){if(!e||!Array.isArray(e.items))return null;let t=e.items.filter(e=>e.status===`running`);return t.find(e=>e.parent_id)||t[0]||null}_shortModel(e){let t=String(e||``),n=t.split(/[\\/]/).pop()||t;return n.length>24?n.slice(0,23)+`…`:n}_durationOf(e){if(!e||!e.started_at)return null;let t=new Date(e.started_at).getTime(),n=e.finished_at?new Date(e.finished_at).getTime():this.now;return Number.isNaN(t)||Number.isNaN(n)?null:Math.max(0,n-t)}_taskElapsed(e){let t=e.started_at||e.created_at;if(!t)return``;let n=e.finished_at?new Date(e.finished_at).getTime():this.now,r=new Date(t).getTime();return Number.isNaN(r)||Number.isNaN(n)?``:_(Math.max(0,n-r))}_formatApprovalDetail(e){let t=e.tool_name||`tool`,n=e.arguments&&typeof e.arguments==`object`?e.arguments:{},r=``;if(t===`run_command`)r=String(n.command||e.summary||``);else if(t===`write_file`)r=`Path: `+String(n.path||``)+`

`+String(n.content||``);else if(t===`edit_file`)r=`Path: `+String(n.path||``)+`

--- old ---
`+String(n.old_text||``)+`

+++ new +++
`+String(n.new_text||``);else try{r=JSON.stringify(n,null,2)}catch{r=String(n)}return r.length>8e3&&(r=r.slice(0,8e3)+`
…`),r}_approvalVerdict(e,t){if(!e)return null;let n=t.pendingReview;return!n||n.approval_id!==e.id||!n.verdict?null:n.verdict}_verdictLabel(e){return{allow:`Review says: safe to allow`,deny:`Review says: do not run`,escalate:`Review says: your call`}[String(e.decision||``)]||`Review verdict`}_verdictClass(e){let t=String(e.decision||``);return t===`allow`||t===`deny`||t===`escalate`?`is-`+t:``}_verdictMeta(e){return[e.risk+` risk`,e.confidence+` confidence`,e.source===`model`?`local model`:`deterministic judge`].join(` · `)}async _stopRun(){u.get().busy.stop||(await f.stopRun()?v(`Stopping the run…`,`info`):v(u.get().lastError||`Could not stop the run.`,`error`))}async _rerun(){let e=u.get().run;if(!e||!Array.isArray(e.items)||!e.items.length)return;let t=[...new Set(e.items.filter(e=>!e.parent_id).map(e=>e.filename))];if(!t.length)return;let n=new Set;try{let e=await i.getQueue();n=new Set((e.items||[]).map(e=>e.filename))}catch{n=new Set}let r=t.filter(e=>n.has(e));r.length?(r.length<t.length&&v(t.length-r.length+` missing file(s) will be skipped.`,`info`),await f.startRun(r)||v(u.get().lastError||`Could not start the run.`,`error`)):v(`Those handoff files are no longer in the folder.`,`error`)}async _retryFailed(){let e=u.get().run;e&&(l(e).length?await f.retryFailed(this.retryWhole)||v(u.get().lastError||`Could not retry the run.`,`error`):v(`There are no failed handoffs to retry.`,`info`))}_onRetryWholeChange(e){this.retryWhole=e.target.checked,b(`hr-retry-whole`,this.retryWhole?`1`:`0`)}_goHistory(){this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`history`,bubbles:!0,composed:!0}))}async _decideApproval(e){await f.decideApproval(e)||v(u.get().lastError||`Could not answer the approval.`,`error`)}async _showTaskOutput(e){this.taskOutputTaskId=e,await f.loadTaskOutput(e,{offset:0})||v(u.get().lastError||`Could not load task output.`,`error`)}async _refreshTaskOutput(){this.taskOutputTaskId&&(await f.loadTaskOutput(this.taskOutputTaskId,{offset:0})||v(u.get().lastError||`Could not load task output.`,`error`))}_closeTaskOutput(){this.taskOutputTaskId=null}async _stopTask(e){let t=await f.stopTask(e);v(t?`Stopping background task…`:u.get().lastError||`Could not stop the task.`,t?`info`:`error`)}async _toggleLlama(){if(this.switchingLlama)return;let e=String(this.llama?.state||`stopped`),t=e===`running`||e===`loading`||e===`stopping`;this.switchingLlama=!0;try{if(t){let e=await i.llamaStop();e&&(this.llama=e),v(`Stopping the local model…`,`info`)}else{let e=await i.llamaStart(String(this.settings.model_path||``));e?.status&&(this.llama=e.status),v(`Loading the local model…`,`info`)}}catch(e){v(e?.message||`Could not control the local model.`,`error`)}finally{this.switchingLlama=!1}}_renderApproval(e){let t=e.pendingApproval;if(!t)return d`<section class="card approval-banner" id="approvalBanner" hidden aria-live="assertive"></section>`;let n=t.tool_name||`tool`,r=this._approvalVerdict(t,e),i=!!e.busy.approval;return d`
      <section class="card approval-banner" id="approvalBanner" aria-live="assertive">
        <div class="approval-head">
          <span class="status-dot is-warning" aria-hidden="true"></span>
          <div>
            <strong id="approvalTitle">Approval needed · ${n}</strong>
            <p class="muted" id="approvalSub">
              ${t.summary?`Requested: `+t.summary:`The local model wants to use a tool that can change the workspace.`}
            </p>
          </div>
        </div>
        <pre class="approval-args" id="approvalArgs">${this._formatApprovalDetail(t)}</pre>
        <div class="approval-verdict" id="approvalVerdict" ?hidden=${!r}>
          ${r?d`
                <span class="approval-verdict-badge ${this._verdictClass(r)}" id="approvalVerdictBadge">${this._verdictLabel(r)}</span>
                <div class="approval-verdict-body">
                  <p class="muted" id="approvalVerdictMeta">${this._verdictMeta(r)}</p>
                  <p id="approvalVerdictReason">${r.reason||``}</p>
                </div>
              `:g}
        </div>
        <div class="approval-actions">
          <button
            class="btn btn-danger btn-small"
            id="approvalDenyBtn"
            type="button"
            ?disabled=${i}
            @click=${()=>this._decideApproval(`deny`)}
          >Deny</button>
          <button
            class="btn btn-secondary btn-small"
            id="approvalRunBtn"
            type="button"
            ?disabled=${i}
            @click=${()=>this._decideApproval(`allow_all_run`)}
          >Allow for this run</button>
          <button
            class="btn btn-primary btn-small"
            id="approvalAllowBtn"
            type="button"
            ?disabled=${i}
            @click=${()=>this._decideApproval(`allow`)}
          >Allow</button>
        </div>
      </section>
    `}_renderLlamaStrip(){let e=this.llama||{},t=String(e.state||`stopped`),r=this.settings.engine===`local`||u.get().run?.engine===`local`,i=t===`running`?`is-running`:t===`loading`?`is-loading`:t===`error`?`is-error`:``,a=t===`running`?`Local model ready`:t===`loading`?`Loading model…`:t===`error`?`Model error`:t===`stopping`?`Stopping model…`:`Local model idle`,o=this.llamaLastLog||e.message||n(this.settings.model_path)||`No model loaded`,s=t===`running`||t===`loading`||t===`stopping`;return d`
      <div class="llama-strip" id="llamaStrip" ?hidden=${!r}>
        <div class="llama-strip-main">
          <span class="status-dot ${i}" id="llamaDot"></span>
          <div>
            <strong id="llamaTitle">${a}</strong>
            <p id="llamaLine" title=${o}>${o}</p>
          </div>
        </div>
        <button
          class="btn btn-small btn-secondary"
          id="llamaToggle"
          type="button"
          aria-label="Start local model"
          ?disabled=${this.switchingLlama}
          @click=${this._toggleLlama}
        >${s?`Stop model`:`Start model`}</button>
      </div>
    `}_renderRunItemRow(e,t,n,r){let i=e.status,a=i===`running`||i===`waiting_on_tasks`?d`<span class="mini-spinner"></span>`:d`<span
          class="status-dot ${i===`success`?`is-running`:i===`failed`?`is-error`:``}"
        ></span>`,o=``;if(e.started_at&&e.finished_at){let t=new Date(e.started_at).getTime(),n=new Date(e.finished_at).getTime();!Number.isNaN(t)&&!Number.isNaN(n)&&(o=` · `+_(n-t))}let s=e.note&&i!==`success`?String(e.note):``,c=!!s&&(i===`skipped`||i===`cancelled`),l=t?(e.step_index||0)+`/`+n+` · `+(e.title||e.filename):e.filename,u=!(!r||r.id!==e.id||!t&&n!==0);return d`
      <div
        class="run-item ${t?`is-substep`:``} is-${i}"
        data-item-id=${e.id}
        aria-current=${u?`step`:g}
        title=${e.note||``}
      >
        ${a}
        <span class="run-item-name">${l}</span>
        ${e.kind===`action`?d`<span class="run-item-badge is-action">Action</span>`:g}
        ${!t&&n?d`<span class="run-item-badge">${n} step${n===1?``:`s`}</span>`:g}
        ${e.model?d`<span class="run-item-model" title=${e.model}>${this._shortModel(e.model)}</span>`:g}
        ${s?d`<span class="run-item-note" title=${s}>${s}</span>`:g}
        <span class="run-item-state">
          ${c?``:i+o}
        </span>
      </div>
    `}_renderRunItems(e,t){if(!e||!Array.isArray(e.items)||!e.items.length)return d`<div class="run-item"><span class="run-item-name muted">No steps yet</span></div>`;let n=e.items.filter(e=>!e.parent_id),r=new Map;for(let t of e.items)if(t.parent_id!=null){let e=r.get(t.parent_id)||[];e.push(t),r.set(t.parent_id,e)}return n.map(e=>{let n=r.get(e.id)||[];return d`
        ${this._renderRunItemRow(e,!1,n.length,t)}
        ${n.map(e=>this._renderRunItemRow(e,!0,n.length,t))}
      `})}_renderTaskRow(e){let t=e.status,n=t===`running`||t===`waiting`,r=n?d`<span class="mini-spinner"></span>`:d`<span
          class="status-dot ${t===`success`?`is-running`:t===`failed`||t===`interrupted`?`is-error`:``}"
        ></span>`,i=this._taskElapsed(e);return d`
      <div class="run-task is-${t}" data-task-id=${e.id}>
        ${r}
        <span class="run-task-name" title=${e.title||e.id}>${e.title||e.id}</span>
        <span class="run-task-state">${t}${i?` · `+i:``}</span>
        <span class="run-task-actions">
          <button class="term-tool" type="button" @click=${()=>this._showTaskOutput(e.id)}>Output</button>
          ${n?d`<button class="term-tool is-danger" type="button" @click=${()=>this._stopTask(e.id)}>Stop</button>`:g}
        </span>
      </div>
    `}_renderTaskOutput(e){let t=this.taskOutputTaskId,n=t?e.tasks.find(e=>e.id===t):null,r=t?e.taskOutputs[t]||`(no output yet)`:``;return d`
      <div class="task-output" id="taskOutput" ?hidden=${!t}>
        <div class="task-output-head">
          <strong id="taskOutputTitle">
            ${n?n.title||t:t?`Task `+t:`Task output`}
          </strong>
          <div>
            <button class="term-tool" id="taskOutputRefresh" type="button" @click=${this._refreshTaskOutput}>Refresh</button>
            <button class="term-tool" id="taskOutputClose" type="button" @click=${this._closeTaskOutput}>Close</button>
          </div>
        </div>
        <pre id="taskOutputText">${r}</pre>
      </div>
    `}render(){let e=u.get(),n=e.run,r=e.state,i=r===`running`||r===`stopping`,a=this._currentItem(n),o=i?r===`stopping`?`stopping`:`running`:n?n.status:`idle`,s=o.charAt(0).toUpperCase()+o.slice(1),c=i?o===`stopping`?`is-stopping`:`is-running`:n?`is-`+n.status:``,f=this._durationOf(n),p=this._runEngineLabel(n),m=`No active run`,h=`Start the queue and every handoff will stream here.`;if(n){m=i?a?a.filename:r===`stopping`?`Stopping…`:`Starting…`:`Run #`+n.id;let t=n.completed_steps??n.completed_items??0,o=n.total_steps??n.total_items??0,s=n.completed_items??0,c=n.total_items??0,l=n.total_steps!=null&&n.total_steps!==n.total_items,u=(e.tasks||[]).filter(e=>e.status===`running`||e.status===`waiting`),d=Array.isArray(n.items)&&n.items.some(e=>e.status===`waiting_on_tasks`);h=i?d&&u.length?`Agent finished · waiting for `+u.length+` background task`+(u.length===1?``:`s`)+`.`:l?`Working through `+t+` of `+o+` steps · `+s+` of `+c+` files.`:`Working through `+s+` of `+c+` handoffs.`:n.status===`success`?`Everything finished cleanly.`:n.status===`cancelled`?`Stopped before the queue finished.`:n.status===`failed`?`One or more handoffs failed. Open history for the full output.`:`Run finished.`}let v=`Start the queue and every handoff will stream here.`;i&&n?v=`Running `+(n.completed_items||0)+` of `+n.total_items+(a?` · `+a.filename:` · preparing`):n&&(v=`Last run #`+n.id+` · `+n.status+` · `+_(f)+(n.runner_name?` · `+n.runner_name:``));let y=n?n.completed_steps??n.completed_items??0:0,b=n?n.total_steps??n.total_items??0:0,x=b?Math.min(100,Math.round(y/b*100)):0,S=i?a?a.filename:`…`:`—`,C=l(n).length,w=(e.context||{}).kv_cache_pct,T=w!=null&&Number.isFinite(Number(w)),E=T?Math.max(0,Math.min(100,Number(w))):0,D=e.tasks||[],k=D.filter(e=>e.status===`running`||e.status===`waiting`).length;return d`
      <div class="page-head">
        <div>
          <p class="eyebrow">Runner</p>
          <h1>Live output</h1>
          <p class="page-sub" id="runnerHeadSub">${v}</p>
        </div>
        <div class="page-head-actions">
          <button
            class="btn btn-small btn-secondary"
            id="runnerRetryBtn"
            type="button"
            ?disabled=${i||C===0||!!e.busy.retry}
            title=${C?`Retry ${C} failed item(s)`:`No failed items`}
            aria-label="Retry failed steps"
            @click=${this._retryFailed}
          >${O(`refresh`)}<span>Retry failed${C?` (${C})`:``}</span></button>
          <label class="mini-check" title="Retry the whole handoff instead of only the failed steps">
            <input
              type="checkbox"
              id="retryWholeHandoff"
              .checked=${this.retryWhole}
              @change=${this._onRetryWholeChange}
            ><span>Whole handoff</span>
          </label>
          <button
            class="btn btn-small btn-secondary"
            id="runnerHistoryBtn"
            type="button"
            aria-label="Open history"
            @click=${this._goHistory}
          >${O(`history`)}<span>Open history</span></button>
        </div>
      </div>

      ${this._renderApproval(e)}

      <div class="grid runner-grid">
        <section class="card run-card">
          <div class="run-head">
            <span class="pill ${c}" id="runPill">${s}</span>
            <span class="mono muted" id="runElapsed">${t(f)}</span>
          </div>
          <h2 id="runTitle">${m}</h2>
          <p class="muted" id="runSubtitle">${h}</p>

          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" id="runProgress" style=${`width:${x}%`}></div>
          </div>

          <div class="run-stats">
            <div>
              <span>Current</span>
              <strong id="runCurrent" title=${a?a.filename:``}>${S}</strong>
            </div>
            <div>
              <span>Completed</span>
              <strong id="runCount">${y} / ${b}</strong>
            </div>
            <div>
              <span>Engine</span>
              <strong id="runEngine">${p}</strong>
            </div>
            ${n?.runner_name?d`<div>
                  <span>Runner</span>
                  <strong id="runRunner">${n.runner_name}</strong>
                </div>`:g}
            ${T?d`<div id="runKvStat" title=${`llama.cpp KV cache ${Number(w).toFixed(1)}% full`}>
                  <span>KV cache</span>
                  <strong id="runKv">${Math.round(E)}%</strong>
                </div>`:g}
          </div>

          <div class="run-controls">
            <button
              class="btn btn-danger"
              id="stopBtn"
              type="button"
              ?disabled=${!i||!!e.busy.stop}
              aria-label="Stop current run"
              @click=${this._stopRun}
            >${O(`stop`)}<span>Stop</span></button>
            <button
              class="btn btn-secondary"
              id="rerunBtn"
              type="button"
              ?disabled=${i||!n||!n.items||!n.items.length||!!e.busy.start}
              aria-label="Run again"
              @click=${this._rerun}
            >${O(`refresh`)}<span>Run again</span></button>
          </div>

          ${this._renderLlamaStrip()}

          <div class="run-items-wrap">
            <h3>Steps</h3>
            <div class="run-items" id="runItems">${this._renderRunItems(n,a)}</div>
          </div>

          <div class="run-tasks-wrap" id="runTasksWrap" ?hidden=${D.length===0}>
            <h3>
              Background tasks
              <span class="muted" id="runTasksCount">
                ${k?`(${k} active)`:`(${D.length})`}
              </span>
            </h3>
            <div class="run-tasks" id="runTasks">${D.map(e=>this._renderTaskRow(e))}</div>
          </div>

          ${this._renderTaskOutput(e)}
        </section>

        <section class="card terminal-card">
          <terminal-view
            .engineLabel=${p}
            .showLlamaLogs=${this.showLlamaLogs}
          ></terminal-view>
        </section>
      </div>
    `}},E.styles=h`
    :host {
      display: block;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 28px 88px;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    h1, h2, h3, p { margin: 0; }
    .muted { color: var(--text-secondary); }
    .mono { font-family: var(--mono); }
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
    .page-head-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
      flex-wrap: wrap;
    }
    .mini-check {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: var(--text-secondary);
      cursor: pointer;
      user-select: none;
    }
    .mini-check input {
      width: 13px;
      height: 13px;
      accent-color: var(--accent);
      cursor: pointer;
    }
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
    .btn-primary { background: var(--brand-gradient); color: var(--brand-surface); }
    .btn-secondary { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .btn-secondary:hover { background: rgba(120, 120, 128, 0.2); }
    .btn-danger { background: var(--red-soft); color: var(--red); }
    .btn-danger:hover { background: rgba(255, 59, 48, 0.2); }
    .btn-small { height: 32px; padding: 0 13px; font-size: 12.5px; }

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
    .grid { display: grid; gap: 20px; }
    .runner-grid {
      grid-template-columns: 370px minmax(0, 1fr);
      align-items: stretch;
      height: calc(100dvh - 221px);
      min-height: 520px;
    }
    .run-card {
      display: flex;
      flex-direction: column;
      min-height: 0;
      min-width: 0;
      overflow: hidden;
    }
    .run-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 15px;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 24px;
      padding: 0 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 650;
      letter-spacing: 0.015em;
      background: rgba(120, 120, 128, 0.13);
      color: var(--text-secondary);
    }
    .pill.is-running { background: var(--live-soft); color: var(--live); }
    .pill.is-stopping { background: var(--amber-soft); color: var(--amber); }
    .pill.is-success { background: var(--green-soft); color: var(--green); }
    .pill.is-failed { background: var(--red-soft); color: var(--red); }
    .pill.is-cancelled { background: var(--amber-soft); color: var(--amber); }
    .run-card h2 {
      font-size: 21px;
      font-weight: 650;
      letter-spacing: -0.03em;
      line-height: 1.2;
      overflow-wrap: anywhere;
    }
    .run-card > .muted {
      margin-top: 5px;
      font-size: 12.5px;
      line-height: 1.5;
    }
    .progress-track {
      height: 6px;
      border-radius: 99px;
      background: rgba(120, 120, 128, 0.18);
      overflow: hidden;
      margin: 22px 0 18px;
    }
    .progress-fill {
      height: 100%;
      width: 0;
      border-radius: inherit;
      background: var(--brand-gradient);
      transition: width 0.5s var(--spring);
      box-shadow: 0 0 12px rgba(16, 185, 129, 0.28);
    }
    .run-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
      gap: 10px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border);
    }
    .run-stats div { min-width: 0; }
    .run-stats span {
      display: block;
      font-size: 10.5px;
      font-weight: 550;
      color: var(--text-tertiary);
      letter-spacing: 0.02em;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .run-stats strong {
      display: block;
      font-size: 12.5px;
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .run-controls { display: flex; gap: 9px; margin-top: 18px; }
    .run-controls .btn { flex: 1; }
    .llama-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-top: 14px;
      padding: 11px 13px;
      border-radius: 13px;
      background: var(--surface-2);
      border: 1px solid var(--border);
    }
    .llama-strip-main { display: flex; align-items: flex-start; gap: 9px; min-width: 0; }
    .llama-strip-main .status-dot { margin-top: 6px; }
    .llama-strip-main strong { display: block; font-size: 12px; font-weight: 650; }
    .llama-strip-main p {
      font-size: 10.5px;
      color: var(--text-tertiary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      max-width: 190px;
    }
    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--text-tertiary);
      flex: none;
      transition: background 0.25s, box-shadow 0.25s;
    }
    .status-dot.is-warning {
      background: #f5a524;
      box-shadow: 0 0 0 4px rgba(245, 165, 36, 0.15);
    }
    .status-dot.is-running {
      background: var(--green-bright);
      box-shadow: 0 0 0 3px var(--green-soft);
    }
    .status-dot.is-loading {
      background: var(--amber-bright);
      box-shadow: 0 0 0 3px var(--amber-soft);
      animation: pulse 1.4s infinite;
    }
    .status-dot.is-error {
      background: var(--red-bright);
      box-shadow: 0 0 0 3px var(--red-soft);
    }
    @keyframes pulse { 50% { opacity: 0.5; } }
    @keyframes spin { to { transform: rotate(360deg); } }
    .mini-spinner {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 1.6px solid var(--accent-soft);
      border-top-color: var(--accent);
      animation: spin 0.8s linear infinite;
      flex: none;
    }

    .run-items-wrap {
      margin-top: 20px;
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }
    .run-items-wrap h3,
    .run-tasks-wrap h3 {
      font-size: 10.5px;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-tertiary);
      margin-bottom: 9px;
    }
    .run-items {
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: none;
      flex: 1;
      min-height: 0;
      overflow-y: auto;
    }
    .run-items::-webkit-scrollbar { width: 10px; }
    .run-items::-webkit-scrollbar-thumb {
      background: rgba(120, 120, 128, 0.28);
      border-radius: 99px;
      border: 3px solid transparent;
      background-clip: padding-box;
    }
    .run-item {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 7px 8px;
      border-radius: 8px;
      font-size: 12px;
      color: var(--text-secondary);
      flex: none;
      min-width: 0;
    }
    .run-item.is-substep { padding-left: 28px; }
    .run-item.is-running { background: var(--accent-soft); color: var(--text); }
    .run-item.is-waiting_on_tasks {
      background: var(--amber-soft, var(--accent-soft));
      color: var(--text);
    }
    .run-item.is-waiting_on_tasks .run-item-state { color: var(--amber); }
    .run-item-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }
    .run-item-badge {
      flex: none;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--code-bg);
      color: var(--text-secondary);
      font-size: 10px;
      font-weight: 600;
      white-space: nowrap;
    }
    .run-item-badge.is-action { background: var(--accent-soft); color: var(--accent); }
    .run-item-model {
      flex: none;
      max-width: 130px;
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--code-bg);
      color: var(--text-tertiary);
      font-family: var(--mono);
      font-size: 10px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .run-item-note {
      flex: 0 1 auto;
      max-width: 38%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 10.5px;
      color: var(--red);
    }
    .run-item.is-cancelled .run-item-note,
    .run-item.is-skipped .run-item-note { color: var(--amber); }
    .run-item-state {
      flex: none;
      margin-left: auto;
      font-size: 10.5px;
      color: var(--text-tertiary);
      text-transform: capitalize;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .run-item.is-success .run-item-state { color: var(--green); }
    .run-item.is-failed .run-item-state { color: var(--red); }
    .run-item.is-cancelled .run-item-state,
    .run-item.is-skipped .run-item-state { color: var(--amber); }

    .run-tasks-wrap { margin-top: 18px; }
    .run-tasks {
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-height: 180px;
      overflow-y: auto;
    }
    .run-task {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 7px 8px;
      border-radius: 8px;
      font-size: 12px;
      color: var(--text-secondary);
    }
    .run-task.is-running,
    .run-task.is-waiting { background: var(--accent-soft); color: var(--text); }
    .run-task-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
    }
    .run-task-state { flex: none; font-size: 10.5px; color: var(--text-tertiary); }
    .run-task.is-success .run-task-state { color: var(--green); }
    .run-task.is-failed .run-task-state,
    .run-task.is-interrupted .run-task-state { color: var(--red); }
    .run-task-actions { flex: none; display: flex; gap: 4px; }
    .term-tool {
      height: 24px;
      padding: 0 8px;
      border: 1px solid var(--border);
      border-radius: 6px;
      background: var(--surface);
      color: var(--text-secondary);
      font-size: 10px;
      font-weight: 600;
    }
    .term-tool:hover { background: var(--surface-2); color: var(--text); }
    .term-tool.is-danger { color: var(--red); }

    .task-output {
      margin-top: 14px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--terminal-bg);
      overflow: hidden;
    }
    .task-output-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      border-bottom: 1px solid var(--border);
      font-size: 12px;
      color: var(--terminal-text);
    }
    .task-output pre {
      margin: 0;
      padding: 10px;
      max-height: 260px;
      overflow: auto;
      font-family: var(--mono);
      font-size: 11.5px;
      line-height: 1.5;
      color: var(--terminal-text);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .terminal-card {
      display: flex;
      flex-direction: column;
      padding: 0;
      overflow: hidden;
      background: var(--terminal-bg);
      border-color: rgba(255, 255, 255, 0.08);
      box-shadow: var(--shadow-md);
      min-height: 520px;
      min-width: 0;
    }

    .approval-banner {
      margin-bottom: 16px;
      border: 1px solid rgba(245, 165, 36, 0.45);
      background: rgba(245, 165, 36, 0.07);
    }
    .approval-head { display: flex; align-items: flex-start; gap: 12px; }
    .approval-head .status-dot { margin-top: 5px; }
    .approval-head p { margin: 4px 0 0; }
    .approval-args {
      margin: 14px 0;
      padding: 12px 14px;
      max-height: 280px;
      overflow: auto;
      border-radius: 10px;
      background: rgba(0, 0, 0, 0.28);
      color: var(--text);
      font-family: var(--mono);
      font-size: 12px;
      line-height: 1.5;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    .approval-verdict {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin: 0 0 14px;
      padding: 10px 14px;
      border-radius: 10px;
      background: var(--code-bg);
    }
    .approval-verdict[hidden] { display: none; }
    .approval-verdict-badge {
      flex: none;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }
    .approval-verdict-badge.is-allow { color: var(--green); background: var(--green-soft); }
    .approval-verdict-badge.is-deny { color: var(--red); background: var(--red-soft); }
    .approval-verdict-badge.is-escalate { color: var(--amber); background: var(--amber-soft); }
    .approval-verdict-body { min-width: 0; }
    .approval-verdict-body p { margin: 0; }
    .approval-verdict-body .muted { margin-bottom: 2px; font-size: 11px; }
    .approval-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }

    @media (max-width: 980px) {
      .runner-grid { grid-template-columns: minmax(0, 1fr); height: auto; min-height: 0; }
      .terminal-card { min-height: 420px; }
    }
    @media (max-width: 760px) {
      :host { padding: 0 14px 64px; }
      .page-head { align-items: flex-start; flex-direction: column; gap: 14px; padding: 22px 0 18px; }
      .page-head h1 { font-size: 24px; }
      .page-head-actions { width: 100%; }
      .runner-grid { display: flex; flex-direction: column; }
      .terminal-card { order: 1; min-height: 60dvh; }
      .run-card { order: 2; }
      .run-item { flex-wrap: wrap; row-gap: 2px; }
      .run-item-note { max-width: 52%; }
      .run-item-state { font-size: 9.5px; }
      .card { padding: 18px; }
      .terminal-card { padding: 0; }
    }
  `,E);m([s()],A.prototype,`now`,void 0),m([s()],A.prototype,`settings`,void 0),m([s()],A.prototype,`showLlamaLogs`,void 0),m([s()],A.prototype,`llama`,void 0),m([s()],A.prototype,`llamaLastLog`,void 0),m([s()],A.prototype,`plugins`,void 0),m([s()],A.prototype,`taskOutputTaskId`,void 0),m([s()],A.prototype,`switchingLlama`,void 0),m([s()],A.prototype,`retryWhole`,void 0),A=m([e(`runner-panel`)],A);export{A as RunnerPanel};