import{$ as e,C as t,D as n,E as r,F as i,H as a,J as o,Q as s,R as c,S,T as u,Z as d,_,b,et as m,g,nt as h,r as f,rt as p,tt as C,v,w,x,y}from"./index-BLanxqHC.js";import{t as l}from"./toast-YjA_9LuT.js";var T=class extends m{constructor(...e){super(...e),this.selected=!1}use(){this.dispatchEvent(new CustomEvent(`model-use`,{detail:{path:this.model.path},bubbles:!0,composed:!0}))}async copyPath(){try{await navigator.clipboard.writeText(this.model.path),l(`Model path copied.`,`success`)}catch{l(`Could not copy the model path.`,`error`)}}render(){let e=this.model,t=function(e){let t=String(e||``).match(/(IQ\d+_[A-Z0-9]+|Q\d+_K_[SML]|Q\d+_K|Q\d+_\d|Q\d+_[A-Z0-9]+)/i);return t?t[0].toUpperCase():`GGUF`}(e.name);return h`
      <div class="row ${this.selected?`is-selected`:``}">
        <div class="main">
          <div class="name">
            <strong title=${e.name}>${e.name}</strong>
            ${this.selected?h`<span class="badge">Selected</span>`:``}
          </div>
          <span class="meta" title=${e.path}>
            ${t} · ${c(e.size)}${e.directory?` · ${e.directory}`:``}
          </span>
        </div>
        <div class="actions">
          <button type="button" @click=${this.copyPath} title="Copy full path">Copy path</button>
          <button
            type="button"
            class=${this.selected?``:`primary`}
            ?disabled=${this.selected}
            @click=${this.use}
          >${this.selected?`Selected`:`Use`}</button>
        </div>
      </div>
    `}},E=(T.styles=p`
    :host { display:block; }
    .row {
      display:flex;
      align-items:center;
      gap:10px;
      padding:10px 12px;
      border:1px solid var(--border);
      border-radius:9px;
      background:var(--surface-2, rgba(120,120,128,.05));
    }
    .row.is-selected { border-color:var(--accent); box-shadow:0 0 0 1px var(--accent) inset; }
    .main { flex:1; min-width:0; display:grid; gap:3px; }
    .name { display:flex; align-items:center; gap:7px; font-weight:650; font-size:13px; min-width:0; }
    .name strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .meta { color:var(--text-secondary); font-size:11.5px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .badge { padding:2px 6px; border-radius:4px; background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); font-size:10px; font-weight:650; white-space:nowrap; }
    .actions { display:flex; gap:6px; flex:none; }
    button { padding:5px 9px; border:1px solid var(--border); border-radius:7px; background:var(--bg); color:var(--text); cursor:pointer; font:inherit; font-size:12px; }
    button:hover:not(:disabled) { background:var(--surface); }
    button.primary { background:var(--accent); border-color:var(--accent); color:white; }
    button:disabled { opacity:.55; cursor:default; }
  `,T);f([s({type:Object})],E.prototype,`model`,void 0),f([s({type:Boolean})],E.prototype,`selected`,void 0),E=f([e(`model-card`)],E);var D=class extends m{constructor(...e){super(...e),this.view=`local`,this.vramMb=0,this.llamaCtx=8192}connectedCallback(){super.connectedCallback(),this.unsubscribe=r.subscribe(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribe?.(),this.searchTimer&&=(window.clearTimeout(this.searchTimer),void 0)}async firstUpdated(){await Promise.all([u.loadModelsTab(),this.loadContext()])}async loadContext(){let[e,t]=await Promise.allSettled([o.getSettingsValues(),o.getState()]);if(e.status===`fulfilled`){let t=Number(e.value?.llama_ctx);this.llamaCtx=Number.isFinite(t)&&t>0?t:8192}if(t.status===`fulfilled`){let e=t.value?.gpu||{},n=Number(e.vram_mb??e.vramMb??0);this.vramMb=Number.isFinite(n)?n:0}}async refresh(){await Promise.all([u.loadModelsTab({force:!0}),this.loadContext()]);let e=r.get();e.sourcesError||e.localError||e.downloadsError?l(e.sourcesError||e.localError||e.downloadsError||`Models refresh failed.`,`error`):l(`Models refreshed.`,`info`)}goPlugins(){this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:{tab:`settings`,section:`settings-plugins`},bubbles:!0,composed:!0}))}async selectModelPath(e){await u.selectModelPath(e)?(l(`Selected ${i(e)}.`,`success`),await this.loadContext()):l(r.get().lastError||`Could not select the model.`,`error`)}localSearch(e){u.setLocalSearch(e.target.value)}localSort(e){u.setLocalSort(e.target.value)}browseQueryInput(e){u.setQuery(e.target.value),this.searchTimer&&window.clearTimeout(this.searchTimer),this.searchTimer=window.setTimeout(()=>{this.searchTimer=void 0,u.searchModels({reset:!0})},350)}async browseSearchNow(){this.searchTimer&&=(window.clearTimeout(this.searchTimer),void 0),await u.searchModels({reset:!0})}browseSort(e){u.setSort(e.target.value),this.browseSearchNow()}async changeSource(e){let t=e.target.value;await u.selectSource(t)}async openDetail(e){await u.openModelDetail(e)}async toggleSource(e,t,n){await u.setModelSourceEnabled(e,t)?l(`${n} ${t?`enabled`:`disabled`}.`,`success`):l(r.get().pluginsError||`Could not update the model source.`,`error`)}async startDownload(e,t){await u.startModelDownload(e,t)?l(`Downloading ${t}…`,`info`):l(r.get().downloadError||`Could not start the download.`,`error`)}async useExisting(e){await u.loadLocalModels();let t=r.get(),n=t.localModels.find(t=>String(t.path).endsWith(e)),i=t.selectedModelPath&&t.selectedModelPath.endsWith(e)?t.selectedModelPath:t.download?.path&&t.download.path.endsWith(e)?t.download.path:``,a=n?.path||i;a?await this.selectModelPath(a):l(`That file is not in the local model list yet. Refresh and try again.`,`info`)}manifestFor(e,t){return r.get().downloads.find(n=>!n.orphan&&n.repo===e&&(n.files||[]).includes(t)&&n.state!==`done`)||null}async cancelDownload(){await u.cancelModelDownload()?l(`Cancelling model download…`,`info`):l(r.get().downloadError||`Could not cancel the download.`,`error`)}async resumeActiveDownload(){let e=r.get().download;e.repo&&e.file&&(await u.startModelDownload(e.repo,e.file,e.source_id||void 0)?l(`Resuming ${e.file}…`,`info`):l(r.get().downloadError||`Could not resume the download.`,`error`))}async resumeManifest(e){await u.resumeDownload(e)?l(`Resuming ${e.repo||`download`}…`,`info`):l(r.get().downloadError||`Could not resume the download.`,`error`)}async deleteManifest(e){let t=e.manifest||e.path||``;if(!t)return;let n=e.orphan?i(e.path):e.repo||`download record`;confirm(`Delete ${n} and its partial files? The model folder is not otherwise changed.`)&&(await u.deleteDownload(t)?l(`Saved download deleted.`,`success`):l(r.get().downloadsError||`Could not delete the download.`,`error`))}renderSourceManager(){let e=r.get();return e.pluginsLoading&&!e.pluginsLoaded?h`<div class="source-manager"><span class="muted">Loading model sources…</span></div>`:e.pluginsError?h`
        <div class="source-manager">
          <span class="source-error">${e.pluginsError}</span>
          <button class="link-btn" type="button" @click=${()=>u.loadModelPlugins()}>Retry</button>
        </div>
      `:e.modelPlugins.length?h`
      <div class="source-manager">
        <span class="label">Model sources</span>
        ${e.modelPlugins.map(e=>h`
          <span class="source-chip ${e.enabled?``:`is-disabled`}">
            <span class="dot ${e.enabled?e.healthy?``:`is-error`:`is-off`}"></span>
            <span>${e.name}</span>
            ${e.enabled?h`
                  <button class="link-btn" type="button" @click=${this.goPlugins}>Configure</button>
                  <button class="link-btn" type="button" @click=${()=>this.toggleSource(e.id,!1,e.name)}>Disable</button>
                `:h`
                  <button class="link-btn" type="button" @click=${()=>this.toggleSource(e.id,!0,e.name)}>Enable</button>
                  <button class="link-btn" type="button" @click=${this.goPlugins}>Configure</button>
                `}
            ${!e.healthy&&e.error?h`<span class="source-error" title=${e.error}>unhealthy</span>`:C}
          </span>
        `)}
      </div>
    `:C}renderDownloadCard(e){let t=e.download;if(!(n(t)||e.downloadError))return C;let r=x(t),i=String(t.state||``),a=Number(t.percent||0),o=i===`done`?`is-done`:i===`error`?`is-error`:i===`cancelled`?`is-cancelled`:``,s=!!(t.path&&e.selectedModelPath===t.path);return h`
      <div class="download-card" role="status" aria-live="polite">
        <div class="download-head">
          <strong>${t.repo?`${t.repo}${t.file?` · ${t.file}`:``}`:`Model download`}</strong>
          ${i?h`<span class="badge ${i===`done`?`is-ok`:i===`error`?`is-bad`:i===`cancelled`?`is-warn`:`is-steps`}">${i}</span>`:C}
        </div>
        <div class="download-line">
          ${t.message||`Preparing download…`}
          ${t.percent==null?``:` · ${t.percent}%`}
          ${t.bytes&&t.total?` · ${c(t.bytes)} / ${c(t.total)}`:``}
          ${function(e){let t=Number(e||0);return t>0?` · ${c(t)}/s`:``}(t.speed)}${function(e){if(e==null||!Number.isFinite(Number(e)))return``;let t=Math.max(0,Math.round(Number(e)));return t<60?` · ETA ${t}s`:` · ETA ${Math.floor(t/60)}m ${t%60}s`}(t.eta)}
        </div>
        <div class="progress-track">
          <div class="progress-fill ${o}" style=${`width:${Math.max(0,Math.min(100,a))}%`}></div>
        </div>
        ${e.downloadError?h`<div class="error-box"><span>${e.downloadError}</span></div>`:C}
        <div class="download-actions">
          ${r?h`<button class="btn btn-small" type="button" @click=${this.cancelDownload}>Cancel</button>`:C}
          ${!r&&(i===`cancelled`||i===`error`)&&t.repo&&t.file?h`<button class="btn btn-small btn-primary" type="button" @click=${this.resumeActiveDownload}>Resume</button>`:C}
          ${i===`done`&&t.path?h`<button class="btn btn-small ${s?``:`btn-primary`}" type="button" ?disabled=${s} @click=${()=>this.selectModelPath(t.path)}>${s?`Selected`:`Use model`}</button>`:C}
        </div>
      </div>
    `}renderLocalView(e){let t=_(e),n=e.localModels.reduce((e,t)=>e+Number(t.size||0),0),r;return r=e.localLoading&&!e.localLoaded?`Scanning for GGUF files…`:e.localError&&!e.localModels.length?`Could not scan for local GGUF files.`:e.localModels.length?`${e.localModels.length} GGUF file${e.localModels.length===1?``:`s`} · ${c(n)} total`:`No GGUF files found in your models folders.`,h`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Local models</h2>
            <p>${r}</p>
          </div>
          <div class="head-actions">
            <div class="search">
              <span aria-hidden="true">🔍</span>
              <input
                type="search"
                placeholder="Search local models"
                aria-label="Search local models"
                .value=${e.localSearch}
                @input=${this.localSearch}
              >
            </div>
            <select aria-label="Sort local models" .value=${e.localSort} @change=${this.localSort}>
              <option value="name">Name (A-Z)</option>
              <option value="size-asc">Size (smallest first)</option>
              <option value="size-desc">Size (largest first)</option>
            </select>
          </div>
        </div>
        ${e.localDirs.length?h`<div class="status-line">Folders: ${e.localDirs.join(` · `)}</div>`:C}
        ${e.localError?h`
              <div class="error-box">
                <span>${e.localError}</span>
                <button class="btn btn-small" type="button" @click=${()=>u.loadLocalModels()}>Retry</button>
              </div>
            `:C}
        ${e.localLoading&&!e.localLoaded?h`<div class="spinner">Scanning for GGUF files…</div>`:e.localModels.length?t.length?h`
                  <div class="local-list">
                    ${t.map(t=>h`
                      <model-card
                        .model=${t}
                        .selected=${!!(e.selectedModelPath&&e.selectedModelPath===t.path)}
                        @model-use=${e=>this.selectModelPath(e.detail.path)}
                      ></model-card>
                    `)}
                  </div>
                `:h`
                  <div class="empty">
                    <h3>No local models match “${e.localSearch}”</h3>
                    <button class="btn btn-small" type="button" @click=${()=>u.setLocalSearch(``)}>Clear search</button>
                  </div>
                `:h`
                <div class="empty">
                  <h3>No GGUF models yet</h3>
                  <p>Download one from a model source, drop files into your models folder, or select a model path in Settings.</p>
                  <button class="btn btn-small" type="button" @click=${()=>this.view=`browse`}>Browse models</button>
                </div>
              `}
      </section>
    `}renderModelDetail(e){var n;let r=g(e);if(e.detailLoading)return h`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${()=>u.closeModelDetail()}>← Back to results</button>
          <div class="spinner" style="text-align:left;padding-left:0">Loading model files…</div>
        </div>
      `;if(e.detailError)return h`
        <div class="detail-head">
          <button class="link-btn" type="button" @click=${()=>u.closeModelDetail()}>← Back to results</button>
        </div>
        <div class="error-box">
          <span>${e.detailError}</span>
          <button class="btn btn-small" type="button" @click=${()=>this.openDetail(e.detailRepo)}>Retry</button>
        </div>
      `;let i=e.detail;if(!i)return C;let a=t(i.files||[]),o=typeof(n=i.url)==`string`&&/^https?:\/\//i.test(n)?n:``,s=x(e.download);return h`
      <div class="detail-head">
        <button class="link-btn" type="button" @click=${()=>u.closeModelDetail()}>← Back to results</button>
        <h3>${i.id}</h3>
        <div class="detail-meta">
          ${i.license||`License unknown`} · ${i.pipeline_tag||`GGUF model`} ·
          ${Number(i.downloads||0).toLocaleString()} downloads
          ${i.gated?h`<span class="badge is-warn" style="margin-left:6px">Gated</span>`:C}
        </div>
        ${o?h`<a class="link-btn" href=${o} target="_blank" rel="noreferrer">Open on ${r?.name||`source`} ↗</a>`:C}
      </div>
      <div class="file-list">
        ${a.length?a.map(t=>{let n=S(e.selectedModelPath,t.name),r=e.localModels.find(e=>String(e.path).endsWith(t.name)),a=this.manifestFor(i.id,t.name),o=s&&e.download.repo===i.id&&e.download.file===t.name,u=y(t.groupSize,this.vramMb,this.llamaCtx),d=t.is_mmproj||e.downloadLoading||s&&!n,_=n?`Use existing`:t.is_mmproj?`Projector`:o?`Downloading…`:a?`Resume`:`Download`;return h`
                <div class="file-row ${t.name===i.recommended?`is-recommended`:``}">
                  <div class="file-main">
                    <strong>
                      ${t.name}${t.name===i.recommended?h`<span class="rec">Recommended</span>`:``}
                    </strong>
                    <span>
                      ${b(t)}
                      ${t.groupFiles.length>1?` · ${t.groupFiles.length} shards · ${c(t.groupSize)}`:``}
                    </span>
                  </div>
                  <span class="fit ${u.className}">${u.text}</span>
                  <button
                    class="btn btn-small ${n?``:`btn-primary`}"
                    type="button"
                    ?disabled=${d}
                    @click=${()=>{n?r?this.selectModelPath(r.path):this.useExisting(t.name):a?this.resumeManifest(a):this.startDownload(i.id,t.name)}}
                  >${_}</button>
                </div>
              `}):h`<div class="empty"><h3>No downloadable files</h3><p>This repository did not list any GGUF files.</p></div>`}
      </div>
    `}renderBrowseView(e){if(e.sourcesLoading&&!e.sourcesLoaded)return h`<section class="card"><div class="spinner">Loading model sources…</div></section>`;if(e.sourcesError)return h`
        <section class="card">
          <div class="error-box">
            <span>${e.sourcesError}</span>
            <button class="btn btn-small" type="button" @click=${()=>u.loadModelSources()}>Retry</button>
          </div>
        </section>
      `;if(!e.sources.length)return h`
        <section class="card">
          <div class="empty">
            <h3>No model sources enabled</h3>
            <p>Enable Hugging Face, ModelScope, or another model source in Settings → Plugins to browse and download models.</p>
            <button class="btn btn-small" type="button" @click=${this.goPlugins}>Open Plugins</button>
          </div>
          ${this.renderSourceManager()}
        </section>
      `;let t=g(e),n=v(e),r=Array.from(new Set([`Q4_K_M`,`Q5_K_M`,`Q6_K`,`Q8_0`,...e.results.map(e=>w(e)).filter(Boolean)])),i=``;return e.searchLoading?i=`Searching ${t?.name||`model source`}…`:e.browserLoaded&&(i=`${v(e).length} model${v(e).length===1?``:`s`} found`+(v(e).length===e.results.length?``:` of ${e.results.length} shown`)),h`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Browse models</h2>
            <p>Search an enabled model source and download GGUF files.</p>
          </div>
          <div class="head-actions">
            <select aria-label="Model source" .value=${e.sourceId} @change=${this.changeSource}>
              ${e.sources.map(e=>h`<option value=${e.id}>${e.name}</option>`)}
            </select>
            <button class="btn btn-small" type="button" @click=${this.goPlugins}>Configure sources</button>
          </div>
        </div>
        ${this.renderSourceManager()}
        <div class="search-row">
          <div class="search">
            <span aria-hidden="true">🔍</span>
            <input
              type="search"
              placeholder="Search GGUF models"
              aria-label="Search models"
              .value=${e.query}
              @input=${this.browseQueryInput}
              @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),this.browseSearchNow())}}
            >
          </div>
          <select aria-label="Sort models" .value=${e.sort} @change=${this.browseSort}>
            <option value="downloads">Most downloaded</option>
            <option value="likes">Most liked</option>
            <option value="recent">Recently updated</option>
            <option value="size">Size (smallest first)</option>
            <option value="-size">Size (largest first)</option>
          </select>
          <button class="btn btn-small" type="button" ?disabled=${e.searchLoading} @click=${this.browseSearchNow}>
            ${e.searchLoading?`Searching…`:`Search`}
          </button>
        </div>
        <div class="filters">
          <select
            aria-label="Quantization filter"
            .value=${e.quantizationFilter}
            @change=${e=>u.setQuantizationFilter(e.target.value)}
          >
            <option value="">All quantizations</option>
            ${r.map(e=>h`<option value=${e}>${e}</option>`)}
          </select>
          <select
            aria-label="Fits GPU filter"
            .value=${e.fitsGpuFilter}
            @change=${e=>u.setFitsGpuFilter(e.target.value)}
          >
            <option value="">All sizes</option>
            <option value="true">Fits in GPU memory</option>
            <option value="false">Too large for GPU</option>
          </select>
          <span class="result-count">${e.browserLoaded?`${n.length} model${n.length===1?``:`s`} found`:``}</span>
        </div>
        ${e.searchError?h`
              <div class="error-box">
                <span>${e.searchError}</span>
                <button class="btn btn-small" type="button" @click=${this.browseSearchNow}>Retry</button>
              </div>
            `:h`<div class="status-line">${i}</div>`}
        ${e.detailRepo?this.renderModelDetail(e):e.searchLoading&&!e.results.length?h`<div class="spinner">Searching ${t?.name||`model source`}…</div>`:e.searchError?C:e.results.length?n.length?h`
                      <div class="result-list">
                        ${n.map(e=>{let t=w(e);return h`
                            <div
                              class="model-result"
                              role="button"
                              tabindex="0"
                              @click=${()=>this.openDetail(e.id)}
                              @keydown=${t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),this.openDetail(e.id))}}
                            >
                              <div class="model-result-main">
                                <strong title=${e.id}>${e.id}</strong>
                                <span>
                                  ${e.pipeline_tag||`GGUF`} · ${Number(e.downloads||0).toLocaleString()} downloads ·
                                  ${Number(e.likes||0).toLocaleString()} likes
                                </span>
                              </div>
                              ${t?h`<span class="badge">${t}</span>`:C}
                              ${e.gated?h`<span class="badge is-warn">Gated</span>`:C}
                              <span aria-hidden="true">›</span>
                            </div>
                          `})}
                      </div>
                      ${e.hasMore?h`
                            <div class="load-more">
                              <button
                                class="btn btn-small"
                                type="button"
                                ?disabled=${e.searchLoading}
                                @click=${()=>u.loadMoreModels()}
                              >${e.searchLoading?`Loading more…`:`Load more`}</button>
                            </div>
                          `:C}
                    `:h`
                      <div class="empty">
                        <h3>No models match the current filters</h3>
                        <button class="btn btn-small" type="button" @click=${()=>{u.setQuery(``),u.setQuantizationFilter(``),u.setFitsGpuFilter(``),this.browseSearchNow()}}>Clear filters</button>
                      </div>
                    `:h`
                    <div class="empty">
                      <h3>${e.browserLoaded?`No models found`:`Search model source`}</h3>
                      <p>${e.browserLoaded?`Try a different search query or source.`:`Search ${t?.name||`the selected source`} for GGUF repositories.`}</p>
                    </div>
                  `}
      </section>
    `}renderDownloadsView(e){if(e.downloadsLoading&&!e.downloadsLoaded)return h`<section class="card"><div class="spinner">Loading downloads…</div></section>`;if(e.downloadsError)return h`
        <section class="card">
          <div class="error-box">
            <span>${e.downloadsError}</span>
            <button class="btn btn-small" type="button" @click=${()=>u.loadDownloads()}>Retry</button>
          </div>
        </section>
      `;let t=e.downloads,r=x(e.download);return!(n(e.download)||e.downloadError)&&!t.length?h`
        <section class="card">
          <div class="empty">
            <h3>No saved downloads yet</h3>
            <p>Downloads you start appear here with progress, resume, and cleanup controls.</p>
            <button class="btn btn-small" type="button" @click=${()=>this.view=`browse`}>Browse models</button>
          </div>
        </section>
      `:h`
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Saved downloads</h2>
            <p>Persisted download records and partial files in your models folder.</p>
          </div>
          <button class="btn btn-small" type="button" @click=${()=>u.loadDownloads()}>Refresh</button>
        </div>
        ${t.length?h`
              <div class="manifest-list">
                ${t.map(t=>{let n=!!t.orphan,o=n?`orphan partial`:String(t.state||`unknown`),s=n?i(t.path):t.repo||`Download`,S=Array.isArray(t.files)?t.files:[],u=t.primary?i(t.primary):``,d=n?c(Number(t.bytes||0)):t.total?c(Number(t.total)):``,_=!n&&o!==`done`&&!!t.repo&&(S.length>0||!!u)&&!r&&!e.downloadLoading,b=o===`done`&&!!t.primary&&e.selectedModelPath===t.primary;return h`
                    <div class="manifest-row">
                      <div class="manifest-main">
                        <strong>
                          ${s}
                          <span class="badge ${o===`done`?`is-ok`:o===`error`?`is-bad`:o===`cancelled`||n?`is-warn`:`is-steps`}" style="margin-left:6px">${o}</span>
                        </strong>
                        <span>
                          ${!n&&u?`${u} · `:``}${d}
                          ${t.updated_at?` · ${a(t.updated_at)}`:``}
                          ${t.error?` · ${t.error}`:``}
                        </span>
                        ${!n&&S.length>1?h`<span>${S.length} files: ${S.join(`, `)}</span>`:C}
                      </div>
                      <div class="manifest-actions">
                        ${_?h`<button class="btn btn-small btn-primary" type="button" @click=${()=>this.resumeManifest(t)}>Resume</button>`:C}
                        ${o===`done`&&t.primary?h`<button class="btn btn-small ${b?``:`btn-primary`}" type="button" ?disabled=${b} @click=${()=>this.selectModelPath(t.primary)}>${b?`Selected`:`Use`}</button>`:C}
                        <button
                          class="btn btn-small btn-danger"
                          type="button"
                          @click=${()=>this.deleteManifest(t)}
                        >${n?`Delete`:`Delete record`}</button>
                      </div>
                    </div>
                  `})}
              </div>
            `:h`
              <div class="empty">
                <h3>No saved download records</h3>
                <p>The active download above will appear here as a saved record when it finishes or is cancelled.</p>
              </div>
            `}
      </section>
    `}render(){let e=r.get(),t=e.localModels.length,n=e.downloads.length+ +!!x(e.download);return h`
      <div class="page-head">
        <div>
          <p class="eyebrow">Models</p>
          <h1>Model library</h1>
          <p class="page-sub">Browse local GGUF files, search model sources, and manage downloads for llama.cpp.</p>
        </div>
        <div class="head-actions">
          <button class="btn btn-small" type="button" @click=${this.refresh}>Refresh</button>
        </div>
      </div>

      <nav class="models-nav" role="tablist" aria-label="Models sections">
        <button
          type="button"
          role="tab"
          aria-selected=${this.view===`local`?`true`:`false`}
          class=${this.view===`local`?`is-active`:``}
          @click=${()=>this.view=`local`}
        >Local models<span class="count">${t||``}</span></button>
        <button
          type="button"
          role="tab"
          aria-selected=${this.view===`browse`?`true`:`false`}
          class=${this.view===`browse`?`is-active`:``}
          @click=${()=>this.view=`browse`}
        >Browse models</button>
        <button
          type="button"
          role="tab"
          aria-selected=${this.view===`downloads`?`true`:`false`}
          class=${this.view===`downloads`?`is-active`:``}
          @click=${()=>this.view=`downloads`}
        >Downloads<span class="count">${n||``}</span></button>
      </nav>

      ${this.renderDownloadCard(e)}
      ${this.view===`local`?this.renderLocalView(e):this.view===`browse`?this.renderBrowseView(e):this.renderDownloadsView(e)}
    `}},O=(D.styles=p`
    :host { display:block; max-width:1140px; margin:0 auto; padding:0 28px 88px; color:var(--text); }
    *, *::before, *::after { box-sizing:border-box; }
    button, input, select, textarea { font:inherit; }
    h1, h2, h3, p { margin:0; }
    .page-head { display:flex; justify-content:space-between; align-items:flex-end; gap:24px; padding:30px 0 22px; flex-wrap:wrap; }
    .eyebrow { color:var(--accent); margin:0 0 7px; font-size:11.5px; font-weight:650; text-transform:uppercase; letter-spacing:.09em; }
    h1 { margin:0; font-size:27px; line-height:1.15; font-weight:700; letter-spacing:-.035em; }
    .page-sub { color:var(--text-secondary); margin:6px 0 0; font-size:13px; max-width:720px; }
    .btn { display:inline-flex; align-items:center; justify-content:center; gap:6px; padding:7px 12px; border:1px solid var(--border); border-radius:8px; background:var(--surface, var(--bg)); color:var(--text); cursor:pointer; font-size:13px; }
    .btn:hover:not(:disabled) { background:var(--surface-2, rgba(120,120,128,.12)); }
    .btn:disabled { opacity:.48; cursor:not-allowed; }
    .btn-primary { background:var(--accent); border-color:var(--accent); color:white; }
    .btn-small { padding:5px 9px; font-size:12px; }
    .btn-danger { color:var(--red, #c00); }
    .link-btn { border:none; background:transparent; color:var(--accent); cursor:pointer; padding:2px 0; font-size:12px; text-decoration:none; }
    .link-btn:hover { text-decoration:underline; }
    .models-nav { display:flex; gap:6px; flex-wrap:wrap; border-bottom:1px solid var(--border); margin-bottom:16px; padding-bottom:8px; }
    .models-nav button { padding:6px 12px; border-radius:999px; border:1px solid transparent; background:transparent; color:var(--text-secondary); cursor:pointer; font-size:12.5px; font-weight:550; }
    .models-nav button:hover { background:var(--surface-2, rgba(120,120,128,.1)); color:var(--text); }
    .models-nav button.is-active { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); border-color:var(--accent); }
    .models-nav .count { font-size:11px; opacity:.75; margin-left:4px; }
    .card { background:var(--surface, var(--bg)); border:1px solid var(--border); border-radius:12px; padding:16px; box-shadow:var(--shadow-sm, none); display:grid; gap:12px; }
    .card-head { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap; }
    .card-head h2 { margin:0; font-size:17px; }
    .card-head p { margin:4px 0 0; color:var(--text-secondary); font-size:12.5px; }
    .head-actions { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .search { display:flex; align-items:center; gap:6px; padding:5px 9px; border:1px solid var(--border); border-radius:8px; background:var(--bg); }
    .search input { border:none; background:transparent; outline:none; color:var(--text); min-width:170px; }
    .search-row { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
    .search-row .search { flex:1; min-width:220px; }
    select { padding:6px 8px; border-radius:7px; border:1px solid var(--border); background:var(--bg); color:var(--text); }
    .local-list { display:grid; gap:8px; }
    .source-manager { display:flex; align-items:center; gap:7px; flex-wrap:wrap; padding:9px 10px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.04)); font-size:12px; }
    .source-manager > span.label { color:var(--text-secondary); font-weight:600; }
    .source-chip { display:inline-flex; align-items:center; gap:6px; padding:3px 7px; border:1px solid var(--border); border-radius:999px; background:var(--bg); }
    .source-chip.is-disabled { opacity:.75; }
    .dot { width:7px; height:7px; border-radius:50%; background:var(--green, #16803c); flex:none; }
    .dot.is-off { background:var(--muted, #999); }
    .dot.is-error { background:var(--red, #c00); }
    .source-error { color:var(--red, #c00); font-size:11px; }
    .filters { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
    .result-count { color:var(--text-secondary); font-size:12px; margin-left:auto; }
    .status-line { min-height:18px; font-size:12.5px; color:var(--text-secondary); }
    .status-line.is-error { color:var(--red, #c00); }
    .result-list { display:grid; gap:8px; }
    .model-result { display:flex; align-items:center; gap:10px; width:100%; text-align:left; padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); color:var(--text); cursor:pointer; }
    .model-result:hover, .model-result:focus-visible { border-color:var(--accent); outline:none; }
    .model-result-main { flex:1; min-width:0; display:grid; gap:3px; }
    .model-result-main strong { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:13px; }
    .model-result-main span { color:var(--text-secondary); font-size:11.5px; }
    .badge { padding:2px 6px; border-radius:4px; background:rgba(120,120,128,.14); color:var(--text-secondary); font-size:10.5px; font-weight:600; white-space:nowrap; }
    .badge.is-warn { background:var(--amber-soft, rgba(245,158,11,.15)); color:var(--amber, #b45309); }
    .badge.is-ok { background:var(--green-soft, rgba(22,128,60,.13)); color:var(--green, #16803c); }
    .badge.is-bad { background:var(--red-soft, rgba(220,38,38,.13)); color:var(--red, #c00); }
    .badge.is-steps { background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); }
    .detail-head { display:flex; flex-direction:column; gap:5px; padding-bottom:9px; border-bottom:1px solid var(--border); }
    .detail-head h3 { margin:0; font-size:16px; overflow-wrap:anywhere; }
    .detail-meta { color:var(--text-secondary); font-size:12px; }
    .file-list { display:grid; gap:8px; }
    .file-row { display:flex; align-items:center; gap:10px; padding:10px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); }
    .file-row.is-recommended { border-color:var(--accent); }
    .file-main { flex:1; min-width:0; display:grid; gap:3px; }
    .file-main strong { font-size:12.5px; overflow-wrap:anywhere; }
    .file-main span { color:var(--text-secondary); font-size:11.5px; }
    .rec { display:inline-block; padding:1px 5px; border-radius:4px; background:var(--accent-soft, rgba(59,130,246,.15)); color:var(--accent); font-size:10px; margin-left:5px; }
    .fit { font-size:11px; white-space:nowrap; }
    .fit.is-ok { color:var(--green, #16803c); }
    .fit.is-warn { color:var(--amber, #b45309); }
    .fit.is-muted { color:var(--text-secondary); }
    .load-more { display:flex; justify-content:center; padding-top:4px; }
    .empty { text-align:center; padding:30px 18px; color:var(--text-secondary); display:grid; gap:8px; justify-items:center; }
    .empty h3 { color:var(--text); margin:0; font-size:15px; }
    .empty p { max-width:520px; line-height:1.5; font-size:12.5px; }
    .error-box { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 11px; border:1px solid rgba(220,38,38,.3); border-radius:8px; background:var(--red-soft, rgba(220,38,38,.08)); color:var(--red, #c00); font-size:12.5px; }
    .spinner { color:var(--text-secondary); font-size:12.5px; padding:12px; text-align:center; }
    .download-card { border:1px solid var(--border); border-radius:12px; padding:13px 14px; background:var(--surface, var(--bg)); display:grid; gap:9px; margin-bottom:16px; }
    .download-head { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .download-head strong { overflow-wrap:anywhere; }
    .download-line { color:var(--text-secondary); font-size:12px; line-height:1.5; }
    .progress-track { height:7px; border-radius:999px; background:rgba(120,120,128,.18); overflow:hidden; }
    .progress-fill { height:100%; border-radius:999px; background:var(--accent); transition:width .25s ease; }
    .progress-fill.is-done { background:var(--green, #16803c); }
    .progress-fill.is-error { background:var(--red, #c00); }
    .progress-fill.is-cancelled { background:var(--amber, #b45309); }
    .download-actions { display:flex; gap:8px; flex-wrap:wrap; }
    .manifest-list { display:grid; gap:9px; }
    .manifest-row { display:flex; align-items:center; gap:10px; padding:11px 12px; border:1px solid var(--border); border-radius:9px; background:var(--surface-2, rgba(120,120,128,.05)); }
    .manifest-main { flex:1; min-width:0; display:grid; gap:3px; }
    .manifest-main strong { font-size:13px; overflow-wrap:anywhere; }
    .manifest-main span { color:var(--text-secondary); font-size:11.5px; overflow-wrap:anywhere; }
    .manifest-actions { display:flex; gap:6px; align-items:center; flex-wrap:wrap; flex:none; }
    @media (max-width: 760px) {
      :host { padding:0 14px 64px; }
      .page-head { align-items:flex-start; flex-direction:column; gap:14px; padding:22px 0 18px; }
      .page-head h1 { font-size:24px; }
      .file-row, .manifest-row { flex-wrap:wrap; }
      .result-count { margin-left:0; }
    }
  `,D);f([d()],O.prototype,`view`,void 0),f([d()],O.prototype,`vramMb`,void 0),f([d()],O.prototype,`llamaCtx`,void 0),O=f([e(`models-panel`)],O);export{O as ModelsPanel};