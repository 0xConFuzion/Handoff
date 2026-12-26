import{$ as e,A as t,G as n,I as r,M as i,N as a,O,P as s,Q as c,U as l,Z as u,et as d,f,j as _,k as h,m,nt as g,p,r as v,rt as y,tt as b,z as x}from"./index-BLanxqHC.js";import{t as S}from"./toast-YjA_9LuT.js";var C,w={preview:`Preview`,opencode:`OpenCode`,cli:`Custom CLI`,local:`llama.cpp`,api:`Local API`};function T(e){if(!e)return`—`;if(e.engine)return w[e.engine]||e.engine;let t=String(e.command_template||``);return t.startsWith(`OpenCode`)?`OpenCode`:t.startsWith(`llama.cpp`)?`llama.cpp`:t.startsWith(`Local API`)?`Local API`:t.startsWith(`Preview`)?`Preview`:`Custom CLI`}function E(e){let t=T(e),n=[];return e.runner_name&&n.push(e.runner_name),n.push(t),e.command_template&&!String(e.command_template).startsWith(t)&&n.push(String(e.command_template)),n.filter(Boolean).join(` · `)}function D(e,t,n=`text/plain;charset=utf-8`){let r=new Blob([t],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)}var o=(C=class extends d{constructor(...e){super(...e),this.initialRunId=null,this.openItemIds=new Set,this.hideLlamaLogs=!1,this.retryWhole=!1,this.now=Date.now(),this.lastRouteRunId=void 0,this.onWindowKeyDown=e=>{e.key===`Escape`&&i.get().detailRunId!=null&&this.closeDetail()}}connectedCallback(){super.connectedCallback(),this.unsubscribeHistory=i.subscribe(()=>this.requestUpdate()),this.unsubscribeRunner=m.subscribe(()=>this.requestUpdate()),window.addEventListener(`keydown`,this.onWindowKeyDown),this.timer=window.setInterval(()=>{let e=m.get();(e.state===`running`||e.state===`stopping`)&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeHistory?.(),this.unsubscribeRunner?.(),window.removeEventListener(`keydown`,this.onWindowKeyDown),this.timer&&=(window.clearInterval(this.timer),void 0)}async firstUpdated(){await t.loadHistory(),await this.syncRoute(this.initialRunId)}updated(e){e.has(`initialRunId`)&&this.syncRoute(this.initialRunId)}async syncRoute(e){let n=e??null;this.lastRouteRunId!==n&&(this.lastRouteRunId=n,n==null?(i.get().detailRunId!=null&&t.closeRunDetail(),this.openItemIds=new Set):i.get().detailRunId===n&&i.get().detail||this.openDetail(n,!1))}isRunningActive(){let e=m.get();return e.state===`running`||e.state===`stopping`}runIsActive(e){let t=m.get();return(t.state===`running`||t.state===`stopping`)&&t.run?.id===e}duration(e){if(!e)return null;if(e.started_at&&!e.finished_at){let t=new Date(e.started_at).getTime();if(!Number.isNaN(t))return Math.max(0,this.now-t)}return s(e)}async openDetail(e,n=!0){if(this.openItemIds=new Set,this.hideLlamaLogs=!1,n){this.lastRouteRunId=e;let t=`#history/${e}`;window.location.hash!==t&&window.history.pushState({tab:`history`,runId:e},``,t)}await t.loadRunDetail(e,{lazy:!0});let r=i.get().detail;if(!r||r.id!==e)return;let a=(r.items||[]).filter(e=>e.status===`failed`);this.openItemIds=new Set(a.map(e=>e.id)),await Promise.all(a.map(e=>t.loadItemLogs(r.id,e.id)))}closeDetail(){t.closeRunDetail(),this.openItemIds=new Set,this.lastRouteRunId=null,window.location.hash.startsWith(`#history/`)&&window.history.replaceState({tab:`history`},``,`#history`)}newCounts(e){return _(e)}renderFilters(e){let n=this.newCounts(e.runs),r=[[`all`,`All`,n.all],[`success`,`Success`,n.success],[`failed`,`Failed`,n.failed],[`cancelled`,`Cancelled`,n.cancelled]];return g`
      <div class="filters" role="group" aria-label="Filter runs by status">
        ${r.map(([n,r,i])=>g`
            <button
              class="filter-chip ${e.status===n?`is-active`:``}"
              type="button"
              aria-pressed=${e.status===n?`true`:`false`}
              @click=${()=>t.setStatus(n)}
            >${r} <span>${i}</span></button>
          `)}
      </div>
    `}renderCounts(e){let t=Number(e.success_count||0),n=Number(e.failed_count||0),r=Number(e.cancelled_count||0),i=Number(e.skipped_count||0),a=Number(e.llama_errors||0),O=Number(e.llama_warnings||0);return g`
      ${t?g`<span class="count-chip ok">${t} ok</span>`:b}
      ${n?g`<span class="count-chip bad">${n} failed</span>`:b}
      ${r?g`<span class="count-chip warn">${r} stopped</span>`:b}
      ${i?g`<span class="count-chip">${i} skipped</span>`:b}
      ${a?g`<span class="count-chip bad" title="llama.cpp errors">${a} llama error${a===1?``:`s`}</span>`:b}
      ${O?g`<span class="count-chip warn" title="llama.cpp warnings">${O} llama warning${O===1?``:`s`}</span>`:b}
    `}renderRow(e){let t=this.duration(e),r=(e.items||[]).filter(e=>e.status===`failed`).map(e=>e.note||`${e.filename} failed`).filter(Boolean),a=this.runIsActive(e.id);return g`
      <div
        class="history-row"
        data-run-id=${e.id}
        tabindex="0"
        role="button"
        aria-label=${`Run #${e.id}, ${e.status}, ${e.total_items||0} files`}
        @click=${()=>this.openDetail(e.id)}
        @keydown=${t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.openDetail(e.id))}}
      >
        <div class="history-main">
          <span class="pill is-${e.status}">${n(e.status,`idle`)}</span>
          <div style="min-width:0">
            <div class="history-title">
              Run #${e.id} <span>· ${e.total_items||e.item_count||0} file${(e.total_items||e.item_count||0)===1?``:`s`}</span>
            </div>
            <div class="history-sub" title=${E(e)}>${E(e)}</div>
            ${r.length?g`<div class="failed-note" title=${r.join(`
`)}>${r[0]}</div>`:b}
          </div>
        </div>
        <div class="history-meta">${l(e.started_at)} · ${x(t)}</div>
        <div class="history-counts">${this.renderCounts(e)}</div>
        <div class="history-actions">
          <button
            class="icon-btn"
            type="button"
            title="Export log"
            aria-label=${`Export log for run ${e.id}`}
            @click=${t=>{t.stopPropagation(),this.exportRun(e.id)}}
          >⇩</button>
          <button
            class="icon-btn is-danger"
            type="button"
            title=${a?`Stop the current run before deleting it`:`Delete run`}
            aria-label=${`Delete run ${e.id}`}
            ?disabled=${a||i.get().deletingRunId!=null}
            @click=${t=>{t.stopPropagation(),this.confirmDelete(e)}}
          >🗑</button>
        </div>
      </div>
    `}async confirmDelete(e){this.runIsActive(e.id)?S(`Stop the current run before deleting it.`,`info`):confirm(`Delete run #${e.id}? This deletes the recorded run and all of its output. Handoff files are untouched.`)&&(await t.deleteRun(e.id)?(i.get().detailRunId===e.id&&this.closeDetail(),S(`Run #${e.id} deleted.`,`success`)):S(i.get().lastError||`Could not delete the run.`,`error`))}async clearHistory(){this.isRunningActive()?S(`Stop the current run before clearing history.`,`info`):i.get().runs.length&&confirm(`Clear all run history? This deletes every recorded run and its output. Handoff files are untouched.`)&&(await t.clearHistory()?(this.closeDetail(),this.openItemIds=new Set,S(`History cleared.`,`success`)):S(i.get().lastError||`Could not clear history.`,`error`))}async exportRun(e){let n=i.get().detail&&i.get().detail?.id===e?i.get().detail:null;if(n&&n.logs&&n.logs.length||(n=await t.getFullRun(e)),!n){S(i.get().lastError||`Could not load the run for export.`,`error`);return}let a=[`Handoff Runner — Run #${n.id}`,`Status: ${n.status}`,`Started: ${n.started_at}`,`Finished: ${n.finished_at||`—`}`,`Runner: ${n.runner_name||`Default`}`,`Engine: ${T(n)}`,`Command: ${n.command_template||``}`,`Workdir: ${n.workdir||``}`,``];for(let e of n.items||[]){let t=e.parent_id?`${e.filename} step ${e.step_index||0}: ${e.title||``}`.trim():e.filename;a.push(`=== ${t} [${e.status}] ===`),e.note&&a.push(`Note: ${e.note}`),e.exit_code!=null&&a.push(`Exit code: ${e.exit_code}`);let i=(n.logs||[]).filter(t=>t.item_id===e.id);for(let e of i)a.push(`[${r(e.ts)}] ${e.text}`);a.push(``)}D(`handoff-run-${n.id}.log`,a.join(`
`)),S(`Log exported.`,`success`)}async onItemToggle(e,n){let r=n.currentTarget.open,a=new Set(this.openItemIds);r?a.add(e):a.delete(e),this.openItemIds=a;let O=i.get().detail;r&&O&&await t.loadItemLogs(O.id,e)}failedIds(e){return(e.items||[]).filter(e=>e.status===`failed`).map(e=>e.id)}async expandFailed(){let e=i.get().detail;if(!e)return;let n=this.failedIds(e);this.openItemIds=new Set([...this.openItemIds,...n]),await Promise.all(n.map(n=>t.loadItemLogs(e.id,n)))}collapseAll(){this.openItemIds=new Set}async jumpToFailure(){let e=i.get().detail;if(!e)return;let n=f(e);if(!n.length){S(`This run has no failed steps.`,`info`);return}let r=n[0].id;this.openItemIds=new Set([...this.openItemIds,r]),await t.loadItemLogs(e.id,r),await this.updateComplete,this.renderRoot.querySelector(`[data-item-id="${r}"]`)?.scrollIntoView({block:`nearest`,behavior:`smooth`})}async retryFailed(){let e=i.get().detail;if(!e)return;let t=f(e);t.length?this.isRunningActive()?S(`A run is already in progress. Stop it before starting a new one.`,`error`):await p.retryItems(e.id,t.map(e=>e.id),this.retryWhole)?(this.closeDetail(),S(`Retry started.`,`success`),this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`runner`,bubbles:!0,composed:!0}))):S(m.get().lastError||`Could not retry the run.`,`error`):S(`There are no failed handoffs to retry.`,`info`)}formatLogs(e,t,n){let i=this.hideLlamaLogs?n.filter(e=>e.stream!==`llama`):n;return n.length?this.hideLlamaLogs&&!i.length?`(llama.cpp output hidden)`:i.map(e=>`[${r(e.ts)}] ${e.text}`).join(`
`):`(no output recorded)`}renderItemLogs(e,t){let n=i.get(),r=a(e.id,t.id);if(n.itemLogsLoading[r])return g`Loading output…`;if(n.itemLogsError[r])return g`(could not load output: ${n.itemLogsError[r]})`;let O=n.itemLogs[r];return O?g`${this.formatLogs(e.id,t.id,O)}`:g`Expand to load output.`}renderItem(e,t,r){let i=this.openItemIds.has(t.id),a=t.started_at&&t.finished_at?x(new Date(t.finished_at).getTime()-new Date(t.started_at).getTime()):``,O=r?`${t.step_index||0}/${r} · ${t.title||t.filename}`:t.filename;return g`
      <details
        class="history-item is-${t.status} ${r?`is-substep`:``}"
        data-item-id=${t.id}
        ?open=${i}
        @toggle=${e=>this.onItemToggle(t.id,e)}
      >
        <summary>
          <span class="pill is-${t.status}">${n(t.status,`idle`)}</span>
          <span class="hi-name">${O}</span>
          ${t.kind===`action`?g`<span class="hi-action">Action</span>`:b}
          ${t.model?g`<span class="hi-model" title=${t.model}>${function(e){let t=String(e||``),n=t.split(/[\\/]/).pop()||t;return n.length>24?n.slice(0,23)+`…`:n}(t.model)}</span>`:b}
          <span class="item-note" title=${t.note||``}>
            ${t.note||(t.exit_code==null?``:`exit ${t.exit_code}`)}
          </span>
          <span class="hi-duration">${a}</span>
        </summary>
        <pre>${this.renderItemLogs(e,t)}</pre>
      </details>
    `}renderIssues(e){let t=Array.isArray(e.llama_issues)?e.llama_issues:[];if(!t.length)return b;let n=e=>t.filter(t=>t.severity===e).reduce((e,t)=>e+(Number(t.count)||1),0),r=n(`error`),i=n(`warning`);return g`
      <div class="llama-issues">
        <div class="llama-issues-head">
          <strong>llama.cpp issues</strong>
          <span class="llama-issues-counts">
            ${[r?`${r} error${r===1?``:`s`}`:``,i?`${i} warning${i===1?``:`s`}`:``].filter(Boolean).join(` · `)}
          </span>
        </div>
        <ul>
          ${t.map(e=>g`
            <li class="llama-issue is-${e.severity||`info`}">
              <span class="llama-issue-msg">${e.message||e.category||`Issue`}${Number(e.count)>1?` ×${e.count}`:``}</span>
              ${e.line?g`<code>${e.line}</code>`:b}
            </li>
          `)}
        </ul>
      </div>
    `}renderDetail(){let e=i.get();if(e.detailRunId==null&&!e.detail&&!e.detailLoading&&!e.detailError)return b;let t=e.detail;return g`
      <div class="modal-backdrop" @mousedown=${e=>{e.target===e.currentTarget&&this.closeDetail()}}>
        <div class="modal" role="dialog" aria-modal="true" aria-label=${t?`Run #${t.id}`:`Run detail`}>
          <div class="modal-head">
            <div>
              <h2>${t?`Run #${t.id}`:e.detailLoading?`Loading run…`:`Run detail`}</h2>
              ${t?g`<p class="modal-sub">${t.command_template||``}${t.workdir?` · ${t.workdir}`:``}</p>`:b}
            </div>
            <button class="btn" type="button" @click=${()=>this.closeDetail()} aria-label="Close">✕</button>
          </div>
          <div class="modal-body">
            ${e.detailLoading?g`<div class="spinner">Loading run details…</div>`:e.detailError?g`<div class="error">${e.detailError}</div>`:t?g`
                      <div class="detail-summary">
                        <div class="detail-stat"><span>Status</span><strong>${n(t.status,`idle`)}</strong></div>
                        <div class="detail-stat"><span>Started</span><strong>${l(t.started_at)}</strong></div>
                        <div class="detail-stat"><span>Duration</span><strong>${x(this.duration(t))}</strong></div>
                        <div class="detail-stat"><span>Engine</span><strong>${T(t)}</strong></div>
                      </div>
                      <div class="detail-path">
                        <span>Working directory</span>
                        <code>${t.workdir||`—`}</code>
                      </div>
                      <div class="detail-toolbar">
                        <button class="link-btn" type="button" @click=${()=>this.expandFailed()}>Expand failed</button>
                        <button class="link-btn" type="button" @click=${()=>this.collapseAll()}>Collapse all</button>
                        <button class="link-btn" type="button" @click=${()=>this.jumpToFailure()}>Jump to first failure</button>
                        ${Number(t.llama_log_lines||0)>0?g`
                              <button
                                class="link-btn"
                                type="button"
                                aria-pressed=${this.hideLlamaLogs?`true`:`false`}
                                @click=${()=>{this.hideLlamaLogs=!this.hideLlamaLogs}}
                              >${this.hideLlamaLogs?`Show llama.cpp logs`:`Hide llama.cpp logs`}</button>
                            `:b}
                      </div>
                      ${this.renderIssues(t)}
                      ${this.renderDetailItems(t)}
                    `:b}
          </div>
          ${t?g`
                <div class="modal-foot">
                  <button class="btn" type="button" @click=${()=>this.exportRun(t.id)}>Export log</button>
                  <button
                    class="btn"
                    type="button"
                    ?disabled=${!f(t).length||this.isRunningActive()}
                    @click=${()=>this.retryFailed()}
                  >Retry failed${f(t).length?` (${f(t).length})`:``}</button>
                  <label class="mini-check" title="Retry the whole handoff instead of only the failed steps">
                    <input
                      type="checkbox"
                      .checked=${this.retryWhole}
                      @change=${e=>{this.retryWhole=e.target.checked}}
                    >Whole handoff
                  </label>
                  <button
                    class="btn btn-danger"
                    type="button"
                    ?disabled=${this.runIsActive(t.id)||i.get().deletingRunId!=null}
                    @click=${()=>this.confirmDelete(t)}
                  >Delete run</button>
                  <span class="spacer"></span>
                  <button class="btn" type="button" @click=${()=>this.closeDetail()}>Close</button>
                </div>
              `:b}
        </div>
      </div>
    `}renderDetailItems(e){let t=e.items||[],r=t.filter(e=>!e.parent_id),i=new Map;for(let e of t)e.parent_id!=null&&(i.has(e.parent_id)||i.set(e.parent_id,[]),i.get(e.parent_id).push(e));return r.length?g`
      <div class="history-items">
        ${r.map(t=>{let r=i.get(t.id)||[];return r.length?g`
            <div class="history-group">
              <span class="pill is-${t.status}">${n(t.status,`idle`)}</span>
              <span class="hi-name">${t.filename}</span>
              <span class="history-group-count">${r.length} steps</span>
            </div>
            ${r.map(t=>this.renderItem(e,t,r.length))}
          `:this.renderItem(e,t,0)})}
      </div>
    `:g`<p class="spinner">This run has no recorded items.</p>`}render(){let e=i.get(),n=O(e.runs,e.status,e.filter);_(e.runs);let r=e.runs.reduce((e,t)=>e+Number(t.total_items||0),0),a=e.runs.reduce((e,t)=>e+Number(t.success_count||0),0),c=e.runs.filter(e=>e.finished_at).map(e=>s(e)).filter(e=>e!=null),l=r?Math.round(a/r*100):0,u=function(e){if(!e.length)return null;let t=[...e].sort((e,t)=>e-t),n=Math.floor(t.length/2);return t.length%2?t[n]:Math.round((t[n-1]+t[n])/2)}(c),d=e.filter.trim(),f=`Every run, with full output.`;e.runs.length&&(f=e.status!==`all`||d?`${n.length} of ${e.runs.length} runs shown`:`${e.runs.length} run${e.runs.length===1?``:`s`} · ${r} handoff${r===1?``:`s`} · ${l}% success`+(u==null?``:` · median ${x(u)}`));let m=this.isRunningActive(),p=h(e);return g`
      <div class="page-head">
        <div>
          <p class="eyebrow">History</p>
          <h1>Runs</h1>
          <p class="page-sub">${f}</p>
        </div>
        <div class="head-actions">
          <div class="search">
            <span aria-hidden="true">🔍</span>
            <input
              placeholder="Search runs"
              aria-label="Search runs"
              .value=${e.filter}
              @input=${e=>t.setFilter(e.target.value)}
            >
          </div>
          <button class="btn" type="button" ?disabled=${e.loading} @click=${()=>t.loadHistory({force:!0})}>
            ${e.loading?`Refreshing…`:`Refresh`}
          </button>
          <button
            class="btn btn-danger"
            type="button"
            title=${m?`Stop the current run before clearing history`:`Delete every recorded run`}
            ?disabled=${m||!e.runs.length||e.clearing}
            @click=${()=>this.clearHistory()}
          >${e.clearing?`Clearing…`:`Clear history`}</button>
        </div>
      </div>

      ${this.renderFilters(e)}
      ${e.error?g`<div class="error" style="margin-bottom:12px">${e.error}</div>`:b}
      ${e.lastError?g`<div class="error" style="margin-bottom:12px">${e.lastError}</div>`:b}

      <section class="card">
        ${e.loading&&!e.loaded?g`<div class="spinner">Loading history…</div>`:e.runs.length?n.length?g`
                  <div class="history-list">
                    ${n.slice(0,500).map(e=>this.renderRow(e))}
                  </div>
                  ${p?g`
                        <div class="load-more">
                          <button
                            class="btn"
                            type="button"
                            ?disabled=${e.loadingMore}
                            @click=${()=>t.loadMoreHistory()}
                          >${e.loadingMore?`Loading more…`:`Load more (${e.runs.length} of up to 500)`}</button>
                        </div>
                      `:b}
                `:g`
                  <div class="empty">
                    <h3>No runs match${d?` “${d}”`:``}</h3>
                    <p>Try another search or status filter.</p>
                    <button
                      class="btn"
                      type="button"
                      @click=${()=>t.clearFilters()}
                    >Clear filters</button>
                  </div>
                `:g`
                <div class="empty">
                  <h3>No runs yet</h3>
                  <p>Queue a handoff and press Run. Results land here.</p>
                </div>
              `}
      </section>
      ${this.renderDetail()}
    `}},C.styles=y`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .head-actions { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:white; }
    .btn-danger { color:var(--red, #c00); }
    .search { display:flex; align-items:center; gap:6px; padding:6px 10px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); }
    .search input { border:none; background:transparent; outline:none; color:var(--text); min-width:190px; }
    .filters { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:14px; }
    .filter-chip { display:inline-flex; align-items:center; gap:6px; padding:5px 10px; border:1px solid var(--border); border-radius:999px; background:transparent; color:var(--text-secondary); cursor:pointer; font-size:12px; }
    .filter-chip span { font-size:11px; opacity:.8; }
    .filter-chip.is-active { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); border-color:var(--accent); }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:12px; padding:14px; box-shadow:var(--shadow-sm, none); }
    .history-list { display:grid; gap:8px; }
    .history-row { display:grid; grid-template-columns:minmax(220px, 1fr) auto auto auto; gap:14px; align-items:center; padding:12px 14px; border:1px solid var(--border); border-radius:10px; background:var(--surface-2, rgba(120,120,128,.05)); cursor:pointer; outline:none; }
    .history-row:hover { border-color:var(--accent); }
    .history-row:focus-visible { box-shadow:0 0 0 3px var(--accent-soft, rgba(59,130,246,.2)); }
    .history-main { display:flex; align-items:center; gap:10px; min-width:0; }
    .history-title { font-weight:650; font-size:14px; }
    .history-title span { color:var(--text-secondary); font-weight:450; }
    .history-sub { color:var(--text-secondary); font-size:12px; margin-top:3px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:620px; }
    .history-meta { color:var(--text-secondary); font-size:12px; white-space:nowrap; text-align:right; }
    .history-counts { display:flex; gap:5px; flex-wrap:wrap; justify-content:flex-end; max-width:260px; }
    .count-chip { padding:2px 6px; border-radius:4px; background:rgba(120,120,128,.14); font-size:11px; white-space:nowrap; }
    .count-chip.ok { color:var(--green, #16803c); background:var(--green-soft, rgba(22,128,60,.12)); }
    .count-chip.bad { color:var(--red, #c00); background:var(--red-soft, rgba(220,38,38,.12)); }
    .count-chip.warn { color:var(--amber, #b45309); background:var(--amber-soft, rgba(245,158,11,.14)); }
    .history-actions { display:flex; align-items:center; gap:5px; }
    .icon-btn { width:30px; height:30px; display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--border); border-radius:7px; background:var(--bg); color:var(--text); cursor:pointer; }
    .icon-btn:hover:not(:disabled) { background:var(--surface-2); }
    .icon-btn:disabled { opacity:.4; cursor:not-allowed; }
    .icon-btn.is-danger { color:var(--red, #c00); }
    .pill { display:inline-flex; align-items:center; padding:2px 8px; border-radius:999px; font-size:11px; font-weight:650; text-transform:capitalize; background:rgba(120,120,128,.14); color:var(--text-secondary); white-space:nowrap; }
    .pill.is-success { background:var(--green-soft, rgba(22,128,60,.14)); color:var(--green, #16803c); }
    .pill.is-failed { background:var(--red-soft, rgba(220,38,38,.14)); color:var(--red, #c00); }
    .pill.is-cancelled { background:var(--amber-soft, rgba(245,158,11,.16)); color:var(--amber, #b45309); }
    .pill.is-running { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); }
    .empty { text-align:center; padding:42px 20px; color:var(--text-secondary); display:grid; gap:8px; justify-items:center; }
    .empty h3 { color:var(--text); margin:0; }
    .error { color:var(--red, #c00); background:var(--red-soft, rgba(220,38,38,.08)); border:1px solid rgba(220,38,38,.25); padding:9px 11px; border-radius:8px; font-size:13px; }
    .load-more { display:flex; justify-content:center; padding-top:12px; }
    .failed-note { color:var(--red, #c00); font-size:12px; margin-top:3px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .modal-backdrop { position:fixed; inset:0; z-index:90; background:rgba(0,0,0,.44); display:flex; align-items:center; justify-content:center; padding:22px; }
    .modal { width:min(920px, 100%); max-height:calc(100vh - 44px); display:flex; flex-direction:column; background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:14px; box-shadow:0 22px 70px rgba(0,0,0,.4); overflow:hidden; }
    .modal-head { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:16px 18px; border-bottom:1px solid var(--border); }
    .modal-head h2 { font-size:19px; margin:0; }
    .modal-sub { color:var(--text-secondary); font-size:12px; margin-top:4px; overflow-wrap:anywhere; }
    .modal-body { padding:16px 18px; overflow:auto; display:grid; gap:14px; }
    .modal-foot { display:flex; align-items:center; gap:8px; flex-wrap:wrap; padding:12px 18px; border-top:1px solid var(--border); }
    .spacer { flex:1; }
    .detail-summary { display:grid; grid-template-columns:repeat(4, minmax(120px, 1fr)); gap:10px; }
    .detail-stat { padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); display:grid; gap:3px; }
    .detail-stat span { color:var(--text-secondary); font-size:11px; text-transform:uppercase; letter-spacing:.04em; }
    .detail-stat strong { font-size:13px; overflow-wrap:anywhere; }
    .detail-path { display:flex; gap:10px; align-items:center; padding:9px 11px; border:1px solid var(--border); border-radius:8px; font-size:12px; overflow-wrap:anywhere; }
    .detail-path span { color:var(--text-secondary); flex:none; }
    .detail-path code { font-family:ui-monospace, monospace; }
    .detail-toolbar { display:flex; gap:10px; flex-wrap:wrap; align-items:center; }
    .link-btn { border:none; background:transparent; color:var(--accent); cursor:pointer; padding:2px 0; font-size:12px; }
    .link-btn:hover { text-decoration:underline; }
    .llama-issues { border:1px solid rgba(245,158,11,.35); border-radius:10px; padding:11px 12px; background:rgba(245,158,11,.06); display:grid; gap:8px; }
    .llama-issues-head { display:flex; justify-content:space-between; gap:10px; align-items:center; }
    .llama-issues-counts { color:var(--text-secondary); font-size:12px; }
    .llama-issues ul { margin:0; padding-left:18px; display:grid; gap:6px; }
    .llama-issue { font-size:12.5px; }
    .llama-issue.is-error { color:var(--red, #c00); }
    .llama-issue.is-warning { color:var(--amber, #b45309); }
    .llama-issue-msg { font-weight:600; }
    .llama-issue code { display:block; margin-top:3px; padding:5px 7px; border-radius:5px; background:rgba(0,0,0,.06); color:var(--text); font-family:ui-monospace, monospace; font-size:11px; white-space:pre-wrap; overflow-wrap:anywhere; }
    .history-items { display:grid; gap:8px; }
    .history-group { display:flex; align-items:center; gap:9px; padding:8px 4px 2px; font-weight:600; font-size:13px; }
    .history-group-count { color:var(--text-secondary); font-weight:450; font-size:12px; margin-left:auto; }
    details.history-item { border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); overflow:hidden; }
    details.history-item.is-failed { border-color:rgba(220,38,38,.35); }
    details.history-item.is-substep { margin-left:18px; }
    details.history-item summary { display:flex; align-items:center; gap:8px; padding:9px 11px; cursor:pointer; list-style:none; font-size:12.5px; }
    details.history-item summary::-webkit-details-marker { display:none; }
    details.history-item summary::after { content:'▸'; margin-left:auto; color:var(--text-secondary); }
    details.history-item[open] summary::after { content:'▾'; }
    .hi-name { font-weight:600; overflow-wrap:anywhere; }
    .hi-model { color:var(--text-secondary); font-family:ui-monospace, monospace; font-size:11px; }
    .hi-action { padding:1px 6px; border-radius:999px; background:var(--accent-soft); color:var(--accent); font-size:10px; font-weight:650; }
    .item-note { color:var(--text-secondary); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:280px; }
    .hi-duration { color:var(--text-secondary); font-size:11px; white-space:nowrap; }
    details.history-item pre { margin:0; padding:11px 12px; border-top:1px solid var(--border); background:rgba(0,0,0,.04); font-family:ui-monospace, monospace; font-size:11.5px; line-height:1.5; white-space:pre-wrap; overflow-wrap:anywhere; max-height:380px; overflow:auto; }
    .mini-check { display:inline-flex; align-items:center; gap:5px; font-size:12px; color:var(--text-secondary); cursor:pointer; }
    .spinner { color:var(--text-secondary); padding:24px; text-align:center; }
    @media (max-width: 820px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .history-row { grid-template-columns:1fr auto; }
      .history-meta, .history-counts { grid-column:1 / -1; text-align:left; justify-content:flex-start; }
      .detail-summary { grid-template-columns:repeat(2, minmax(120px, 1fr)); }
    }
  `,C);v([c({attribute:!1})],o.prototype,`initialRunId`,void 0),v([u()],o.prototype,`openItemIds`,void 0),v([u()],o.prototype,`hideLlamaLogs`,void 0),v([u()],o.prototype,`retryWhole`,void 0),v([u()],o.prototype,`now`,void 0),o=v([e(`history-panel`)],o);export{o as HistoryPanel};