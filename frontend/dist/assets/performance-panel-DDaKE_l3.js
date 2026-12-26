import{$ as e,F as t,H as n,J as r,R as i,V as a,Z as o,et as s,n as c,nt as l,r as u,rt as d,tt as f,z as p}from"./index-BLanxqHC.js";import{t as m}from"./toast-YjA_9LuT.js";import{t as h}from"./icons-SZaGOY18.js";import{n as g,t as _}from"./prefs-DcheTJYc.js";function v(e){return e==null||Number.isNaN(Number(e))?`—`:Math.round(Number(e))+`%`}function y(e){return e==null||Number.isNaN(Number(e))?`—`:Number(e).toFixed(0)+` °C`}function b(e){return e==null||Number.isNaN(Number(e))?`—`:i(e)+`/s`}function x(e){if(e==null||Number.isNaN(Number(e)))return`—`;let t=Number(e);return t>0&&t<1?Math.round(t*1e3)+` ms`:p(t*1e3)}function S(e){return e==null||!Number.isFinite(Number(e))?`—`:a(e)+` tok`}function C(e){if(e==null||!Number.isFinite(Number(e)))return`—`;let t=Number(e);return(t>=100?Math.round(t).toLocaleString():t.toFixed(1))+` tok/s`}function w(e){return e==null||!Number.isFinite(Number(e))?`—`:Math.round(Number(e)).toLocaleString()}var T=[10,25,50,100],E=[{key:`cpu`,label:`System CPU`,format:v},{key:`rss`,label:`App RAM`,format:i},{key:`gpu`,label:`GPU`,format:v},{key:`power`,label:`GPU power`,format:function(e){return e==null||Number.isNaN(Number(e))?`—`:Number(e).toFixed(1)+` W`}},{key:`cpu_temp`,label:`CPU temp`,format:y},{key:`gpu_temp`,label:`GPU temp`,format:y},{key:`disk_read`,label:`Disk read`,format:b},{key:`disk_write`,label:`Disk write`,format:b},{key:`kv_cache`,label:`KV cache`,format:v},{key:`prompt_tps`,label:`Prompt tok/s`,format:C},{key:`decode_tps`,label:`Decode tok/s`,format:C},{key:`requests`,label:`Active requests`,format:w},{key:`context_tokens`,label:`Context`,format:S},{key:`gpu_mem_used`,label:`VRAM Used`,format:i}],D,O={refresh:`<path d="M20 11.5a8 8 0 1 1-2.4-5.7"/><path d="M20 4v5.2h-5.2"/>`,trash:`<path d="M4 7h16M9.5 7V5h5v2M18 7l-1 13H7L6 7"/><path d="M10 11v5M14 11v5"/>`,x:`<path d="M18 6 6 18M6 6l12 12"/>`},k=e=>h(e,O),A=(D=class extends s{constructor(...e){super(...e),this.summary=null,this.series={},this.runs=[],this.models=[],this.seriesError=``,this.historyError=``,this.modelsError=``,this.seriesRange=900,this.historyDays=14,this.historyLimit=function(){let e=Number(_(`hr-perf-history-limit`,`10`));return T.includes(e)?e:10}(),this.historyPage=1,this.historyTotal=0,this.modelDays=30,this.settings={},this.llama={},this.error=``,this.loaded=!1,this.busy={},this.resetOpen=!1,this.resetPending=!1,this.pollTick=0,this.requestId=0,this.seriesRequestId=0,this.historyRequestId=0,this.modelsRequestId=0,this._onVisibilityChange=()=>{document.hidden||this._poll(!0)},this._onSeriesRangeChange=e=>{this.seriesRange=Number(e.target.value)||900,this._loadSeries()},this._onHistoryRangeChange=e=>{this.historyDays=Number(e.target.value)||14,this.historyPage=1,this._loadHistory()},this._onHistoryLimitChange=e=>{let t=Number(e.target.value)||10;this.historyLimit=T.includes(t)?t:10,g(`hr-perf-history-limit`,String(this.historyLimit)),this.historyPage=1,this._loadHistory()},this._onModelsRangeChange=e=>{this.modelDays=Number(e.target.value)||30,this._loadModels()},this._refresh=async()=>{if(!this._busy(`refresh`)){this._setBusy(`refresh`,!0);try{await Promise.allSettled([this._loadSettings(),this._loadLlamaStatus(),this._loadSummary(),this._loadSeries(),this._loadHistory(),this._loadModels()])}finally{this._setBusy(`refresh`,!1)}}},this._exportPerformance=async()=>{if(!this._busy(`export`)){this._setBusy(`export`,!0);try{let e=await r.exportPerformance(),t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),i=document.createElement(`a`);i.href=n,i.download=`handoff-performance.json`,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3),m(`Performance history exported.`,`success`)}catch(e){m(e?.message||`Could not export performance history.`,`error`)}finally{this._setBusy(`export`,!1)}}},this._openReset=()=>{this.resetOpen=!0,this.resetPending=!1,this.updateComplete.then(()=>{this.renderRoot.querySelector(`[data-focus-cancel]`)?.focus()})},this._closeReset=()=>{this.resetPending||=(this.resetOpen=!1,!1)},this._confirmReset=async()=>{if(!this.resetPending){this.resetPending=!0;try{let e=await r.resetPerformance();this.summary=e.summary||null,this.error=``,this.historyPage=1,this.historyTotal=0,await Promise.allSettled([this._loadSeries(),this._loadHistory(),this._loadModels()]),this.resetOpen=!1,this.resetPending=!1,m(`Performance history reset.`,`success`)}catch(e){this.resetPending=!1,m(e?.message||`Could not reset performance history.`,`error`)}}},this._onWindowKey=e=>{this.resetOpen&&e.key===`Escape`&&(e.preventDefault(),this._closeReset())}}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,this._onWindowKey),document.addEventListener(`visibilitychange`,this._onVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`keydown`,this._onWindowKey),document.removeEventListener(`visibilitychange`,this._onVisibilityChange),this.pollTimer&&=(window.clearInterval(this.pollTimer),void 0)}async firstUpdated(){await Promise.allSettled([this._loadSettings(),this._loadLlamaStatus(),this._loadSummary(),this._loadSeries(),this._loadHistory(),this._loadModels()]),this._startPolling()}_busy(e){return!!this.busy[e]}_setBusy(e,t){!!this.busy[e]!==t&&(this.busy={...this.busy,[e]:t})}_startPolling(){this.pollTimer||=window.setInterval(()=>this._poll(),4e3)}async _poll(e=!1){if(document.hidden)return;this.pollTick+=1;let t=[this._loadSummary(),this._loadSeries(),this._loadLlamaStatus()];(e||this.pollTick%3==0)&&t.push(this._loadHistory(),this._loadModels()),await Promise.allSettled(t)}async _loadSettings(){try{this.settings=await r.getSettingsValues()}catch{}}async _loadLlamaStatus(){try{this.llama=await r.getLlamaStatus()}catch{}}async _loadSummary(){let e=++this.requestId;try{let t=await r.getPerformanceSummary({light:!0});if(e!==this.requestId)return;if(!t||!t.enabled){this.summary=null,this.error=``,this.loaded=!0,this.dispatchEvent(new CustomEvent(`perf-enabled-changed`,{detail:!1,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:`queue`,bubbles:!0,composed:!0}));return}this.summary=t,this.error=``,this.loaded=!0}catch(t){if(e!==this.requestId)return;this.error=t?.message||`Could not load performance data.`,this.loaded=!0}}async _loadSeries(){let e=++this.seriesRequestId,t=this.seriesRange;try{let n=await r.getPerformanceSeries(t,60);if(e!==this.seriesRequestId)return;this.series=n&&n.enabled!==!1&&n.series&&typeof n.series==`object`?n.series:{},this.seriesError=``}catch(t){if(e!==this.seriesRequestId)return;this.seriesError=t?.message||`Could not load performance trends.`}}async _loadHistory(){let e=++this.historyRequestId,t=this.historyDays,n=this.historyLimit,i=Math.max(0,(this.historyPage-1)*n);try{let a=await r.getPerformanceHistory(t,n,i);if(e!==this.historyRequestId)return;let o=a&&a.enabled!==!1&&Array.isArray(a.runs)?a.runs:[],s=Number(a?.total),c=Number.isFinite(s)?Math.max(0,s):o.length,l=Math.max(1,Math.ceil(c/n));if(this.historyPage>l){this.historyTotal=c,this.historyPage=l,this._loadHistory();return}this.runs=o,this.historyTotal=c,this.historyError=``}catch(t){if(e!==this.historyRequestId)return;this.historyError=t?.message||`Could not load run history.`}}async _loadModels(){let e=++this.modelsRequestId,t=this.modelDays;try{let n=await r.getPerformanceModels(t);if(e!==this.modelsRequestId)return;this.models=n&&n.enabled!==!1&&Array.isArray(n.models)?n.models:[],this.modelsError=``}catch(t){if(e!==this.modelsRequestId)return;this.modelsError=t?.message||`Could not load model aggregates.`}}_goHistoryPage(e){let t=Math.max(1,Math.ceil(this.historyTotal/this.historyLimit)),n=Math.max(1,Math.min(t,e));n!==this.historyPage&&(this.historyPage=n,this._loadHistory())}_seriesRangeLabel(){return{900:`Last 15 minutes`,3600:`Last hour`,21600:`Last 6 hours`,86400:`Last 24 hours`}[this.seriesRange]||`Last ${Math.round(this.seriesRange/60)} minutes`}_goToHistory(e){e.preventDefault();let t=e.currentTarget,n=Number(t?.dataset?.perfRun);this.dispatchEvent(new CustomEvent(`navigate-tab`,{detail:Number.isFinite(n)&&n>0?{tab:`history`,runId:n}:`history`,bubbles:!0,composed:!0}))}_statusText(){return this.error?`Unavailable`:this.summary?this.summary.enabled===!1?`Off`:this.summary.status?.running?`Collecting`:`Paused`:this.loaded?`Paused`:`Starting…`}_subText(){if(this.error)return this.error;if(this.summary?.error)return String(this.summary.error);let e=this.summary?.status?.last_error;return e?`Sampler warning: `+e:`Live app, AI, and host metrics from the background sampler.`}_renderStats(){let e=this.summary?.live||{},t=this.summary?.averages||{},n=!!this.summary,r=v(e.cpu_pct),a=n?t.cpu_pct==null?`System-wide busy time`:`15m avg `+v(t.cpu_pct)+` · load `+(e.load1==null?`—`:Number(e.load1).toFixed(2)):`Waiting for the first sample`,o=e.rss_bytes==null?`—`:i(e.rss_bytes),s=n?t.peak_rss_bytes==null?`App process tree`:`15m peak `+i(t.peak_rss_bytes)+` · `+(e.threads==null?`—`:e.threads)+` threads`:`—`,c=Number(e.ai_processes)>0||Number(e.ai_rss_bytes)>0,u=c?i(e.ai_rss_bytes||0):`—`,d=n?c?(e.ai_processes==null?0:e.ai_processes)+` processes · `+v(e.ai_cpu_pct)+` CPU`:`No AI processes running`:`—`,f=e.gpu_mem_used!=null&&e.gpu_mem_total?i(e.gpu_mem_used)+` / `+i(e.gpu_mem_total):`GPU memory unavailable`,p=e.gpu_util==null?`—`:v(e.gpu_util),m=n?f+` · `+(e.gpu_temp_c==null?`—`:y(e.gpu_temp_c)):`—`;return l`
      <div class="perf-stats" id="perfStats">
        <div class="perf-stat">
          <span class="perf-stat-label">System CPU</span>
          <strong id="perfCpu">${r}</strong>
          <span class="perf-stat-sub" id="perfCpuSub">${a}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">App memory</span>
          <strong id="perfRss">${o}</strong>
          <span class="perf-stat-sub" id="perfRssSub">${s}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">AI memory</span>
          <strong id="perfAiRss">${u}</strong>
          <span class="perf-stat-sub" id="perfAiRssSub">${d}</span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">GPU</span>
          <strong id="perfGpu">${p}</strong>
          <span class="perf-stat-sub" id="perfGpuSub">${m}</span>
        </div>
      </div>
    `}_renderActivity(){let e=this.summary?.live||{},t=this.summary?.totals?.today||{},n=C(e.llama_prompt_tps),r=C(e.llama_decode_tps),i=S(t.completion_tokens),o=S(t.prompt_tokens),s=e.llama_prompt_tps!=null||e.llama_decode_tps!=null||e.llama_prompt_tokens!=null||e.llama_predicted_tokens!=null,c=w(e.llama_requests_processing),u=w(e.llama_requests_deferred),d=w(t.requests),f=e.llama_requests_processing!=null||e.llama_requests_deferred!=null||t.requests!=null,p=S(e.context_tokens),m=S(e.context_window),h=e.context_tokens!=null,g=e.llama_decode_tps==null?e.llama_prompt_tps==null?e.llama_predicted_tokens==null?`—`:S(e.llama_predicted_tokens):n:r,_=h&&Number(e.context_window)>0?`${a(e.context_tokens)} / ${a(e.context_window)}`:p,y=h&&Number(e.context_window)>0?Math.round(Math.min(100,Number(e.context_tokens)/Number(e.context_window)*100))+`% · `:``,b=h?`${y}KV ${v(e.kv_cache_pct)} · window ${m}`:`KV ${v(e.kv_cache_pct)} · waiting for llama-server slots`,x=e.llama_requests_processing==null?e.llama_requests_deferred==null?`—`:u+` queued`:c+` active`;return l`
      <div class="perf-stats activity-stats" id="perfActivity">
        <div class="perf-stat">
          <span class="perf-stat-label">Token activity</span>
          <strong id="perfTokenActivity">${g}</strong>
          <span class="perf-stat-sub" id="perfTokenSub">
            ${s?`Decode ${r} · prompt ${n} · today ${i} out / ${o} in`:`No token telemetry yet (llama.cpp /metrics)`}
          </span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">Request activity</span>
          <strong id="perfRequestActivity">${x}</strong>
          <span class="perf-stat-sub" id="perfRequestSub">
            ${f?`${u===`—`?`queued —`:u+` queued`} · ${d} calls today`:`No request telemetry yet (llama.cpp /metrics)`}
          </span>
        </div>
        <div class="perf-stat">
          <span class="perf-stat-label">Context activity</span>
          <strong id="perfContextActivity">${_}</strong>
          <span class="perf-stat-sub" id="perfContextSub">${b}</span>
        </div>
      </div>
    `}_renderSparks(){if(this.error)return l`<p class="muted">${this.error}</p>`;if(this.seriesError)return l`<p class="muted">${this.seriesError}</p>`;if(!this.summary)return l`<p class="muted">Waiting for samples…</p>`;let e=this.series||{};return E.map(t=>{let n=Array.isArray(e[t.key])?e[t.key]:[],r=n.filter(e=>e!=null&&Number.isFinite(Number(e))),i=r.length?r[r.length-1]:null,a=r.map(e=>Number(e)),o=a.length?Math.min(...a):null,s=a.length?Math.max(...a):null,u=function(e){let t=(e||[]).map((e,t)=>[t,Number(e)]).filter(([,e])=>e!=null&&Number.isFinite(e));if(t.length<2)return null;let n=Math.min(...t.map(e=>e[1])),r=Math.max(...t.map(e=>e[1]));r-n<1e-9&&(r=n+1,n=Math.max(0,n-1));let i=Math.max(1,(e||[]).length-1);return t.map(([e,t])=>{let a=e/i*100,o=30-(t-n)/(r-n)*28;return a.toFixed(2)+`,`+o.toFixed(2)}).join(` `)}(n);return l`
        <div class="perf-spark-row" data-perf-trend=${t.key}>
          <span class="perf-spark-label">${t.label}</span>
          <span class="perf-spark-value" title="Latest value">${t.format(i)}</span>
          <span class="perf-spark-plot">
            ${u?function(e){return c(`<svg class="perf-spark-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="`+e+`" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline></svg>`)}(u):l`<span class="perf-spark-empty">not enough samples</span>`}
          </span>
          <span class="perf-spark-bounds">
            <span><small>Max</small><b id=${`perfMax-${t.key}`}>${t.format(s)}</b></span>
            <span><small>Min</small><b id=${`perfMin-${t.key}`}>${t.format(o)}</b></span>
          </span>
        </div>
      `})}_renderVramChart(){if(this.seriesError)return l`<p class="muted">${this.seriesError}</p>`;if(!this.summary)return l`<p class="muted">Waiting for samples…</p>`;let e=this.series||{},t=Array.isArray(e.gpu_mem_used)?e.gpu_mem_used:[];if(!t.length)return l`<p class="muted">Waiting for samples…</p>`;let n=function(e){let t=(e||[]).map((e,t)=>[t,Number(e)]).filter(([,e])=>e!=null&&Number.isFinite(e));if(t.length<2)return null;let n=Math.min(...t.map(e=>e[1])),r=Math.max(...t.map(e=>e[1])),i=n,a=r;if(a-i<1e-9){let e=Math.max(1,Math.abs(i)*.05);i=Math.max(0,i-e),(a+=e)-i<1e-9&&(a=i+1)}else{let e=(a-i)*.08;i=Math.max(0,i-e),a+=e}let o=Math.max(1,t.length-1);return{points:t.map(([e,t])=>{let n=e/o*100,r=32-(t-i)/(a-i)*28;return n.toFixed(2)+`,`+r.toFixed(2)}).join(` `),min:n,max:r}}(t);return n?l`
      <span class="perf-chart-label perf-chart-max">${i(n.max)}</span>
      <span class="perf-chart-label perf-chart-min">${i(n.min)}</span>
      <div class="perf-chart-plot">${function(e){return c(`<svg class="perf-chart-svg" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="`+e+`" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></polyline></svg>`)}(n.points)}</div>
    `:l`<span class="perf-spark-empty">not enough samples</span>`}_renderHistoryPagination(){if(this.historyError||!this.historyTotal||!this.runs.length)return f;let e=Math.max(1,Math.ceil(this.historyTotal/this.historyLimit)),t=Math.min(Math.max(1,this.historyPage),e),n=(t-1)*this.historyLimit+1,r=Math.min(this.historyTotal,(t-1)*this.historyLimit+this.runs.length);return l`
      <div class="perf-pagination" id="perfHistoryPagination">
        <span class="perf-pagination-info" id="perfHistoryPageInfo">
          Showing ${n}–${r} of ${this.historyTotal} run${this.historyTotal===1?``:`s`} · Page ${t} of ${e}
        </span>
        <div class="perf-pagination-actions">
          <button
            class="btn btn-small btn-secondary"
            id="perfHistoryPrev"
            type="button"
            ?disabled=${t<=1}
            @click=${()=>this._goHistoryPage(t-1)}
          >Previous</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfHistoryNext"
            type="button"
            ?disabled=${t>=e}
            @click=${()=>this._goHistoryPage(t+1)}
          >Next</button>
        </div>
      </div>
    `}_renderModels(){if(this.modelsError)return l`<p class="muted">${this.modelsError}</p>`;let e=this.models||[];return e.length?l`
      <div class="table-wrap">
        <table class="perf-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Runs</th>
              <th>Reqs</th>
              <th>Tokens</th>
              <th>OK</th>
              <th>Avg time</th>
              <th>Speed</th>
              <th>Peak ctx</th>
              <th>TTFT</th>
              <th>Last used</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(e=>{let t=Number(e.runs)||0,r=Number(e.success)||0,i=Number(e.failed)||0,o=r+i?Math.round(r/(r+i)*100)+`%`:`—`,s=Number(e.prompt_tokens||0)+Number(e.completion_tokens||0);return l`
                <tr>
                  <td><span class="perf-model-name">${e.model}</span></td>
                  <td>${t}</td>
                  <td>${w(e.requests)}</td>
                  <td>${s?a(s):`—`}</td>
                  <td>${o}</td>
                  <td>${x(e.avg_wall_s)}</td>
                  <td>
                    ${e.avg_tokens_per_second==null?`—`:Math.round(Number(e.avg_tokens_per_second))+` tok/s`}
                  </td>
                  <td>${S(e.peak_context_tokens)}</td>
                  <td>${e.avg_ttft_ms==null?`—`:function(e){if(e==null||Number.isNaN(Number(e)))return`—`;let t=Number(e);return t<1e3?Math.round(t)+` ms`:p(t)}(e.avg_ttft_ms)}</td>
                  <td>${n(e.last_used)}</td>
                </tr>
              `})}
          </tbody>
        </table>
      </div>
    `:l`<p class="muted">No model timings yet. Run a handoff with the local AI or OpenCode.</p>`}_renderHealth(){if(!this.summary)return l`<p class="muted">Loading…</p>`;let e=this.summary.status||{},r=e.db||{},a=this.llama||{},o=a.state?a.state+(a.model?` · `+t(String(a.model)):``):`—`,s=[[`Sampler`,e.running?`Running`:`Paused`],[`Last sample`,e.last_sample_at?n(e.last_sample_at):`—`],[`Samples stored`,r.samples==null?`—`:Number(r.samples).toLocaleString()],[`Runs stored`,r.runs==null?`—`:Number(r.runs).toLocaleString()],[`Database`,r.bytes==null?`—`:i(r.bytes)+` · perf.db`],[`llama.cpp`,o]];return e.last_error&&s.push([`Last warning`,String(e.last_error)]),s.map(([e,t])=>l`<div class="perf-health-row"><span>${e}</span><strong>${t}</strong></div>`)}_renderRuns(){if(this.historyError)return l`<p class="muted">${this.historyError}</p>`;let e=this.runs||[];return e.length?l`
      <div class="table-wrap">
        <table class="perf-table">
          <thead>
            <tr>
              <th>Run</th>
              <th>Finished</th>
              <th>Engine</th>
              <th>Result</th>
              <th>Time</th>
              <th>Reqs</th>
              <th>Tokens</th>
              <th>Peak RAM</th>
              <th>GPU mem</th>
              <th>Speed</th>
              <th>Peak ctx</th>
              <th>Models</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(e=>{let t=(e.models||[]).map(e=>e.model).filter(Boolean),n=e.failed?l`<span class="perf-result is-failed">${e.failed} failed</span>`:e.cancelled?l`<span class="perf-result is-cancelled">${e.cancelled} cancelled</span>`:l`<span class="perf-result is-ok">${e.success||0} ok</span>`,r=Number(e.prompt_tokens||0)+Number(e.completion_tokens||0);return l`
                <tr>
                  <td>
                    <a
                      class="link-btn"
                      href=${`#history/`+Number(e.run_id)}
                      data-perf-run=${Number(e.run_id)}
                      @click=${this._goToHistory}
                    >#${Number(e.run_id)}</a>
                  </td>
                  <td>${function(e){if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleString([],{month:`short`,day:`numeric`,hour:`2-digit`,minute:`2-digit`})}(e.finished_at||e.started_at)}</td>
                  <td>${e.engine||`—`}</td>
                  <td>${n}</td>
                  <td>${x(e.wall_s)}</td>
                  <td>${w(e.requests)}</td>
                  <td>${r?a(r):`—`}</td>
                  <td>${e.peak_rss_bytes==null?`—`:i(e.peak_rss_bytes)}</td>
                  <td>${e.peak_gpu_mem==null?`—`:i(e.peak_gpu_mem)}</td>
                  <td>
                    ${e.tokens_per_second==null?`—`:Math.round(Number(e.tokens_per_second))+` tok/s`}
                  </td>
                  <td>${S(e.peak_context_tokens)}</td>
                  <td>
                    <span class="perf-run-models">${t.join(`, `)||`—`}</span>
                  </td>
                </tr>
              `})}
          </tbody>
        </table>
      </div>
    `:l`<p class="muted">No tracked runs yet. Enable tracking, then run the queue.</p>`}_renderResetModal(){return this.resetOpen?l`
      <div
        class="modal-backdrop"
        @mousedown=${e=>{e.target===e.currentTarget&&this._closeReset()}}
      >
        <div
          class="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="perfModalTitle"
          tabindex="-1"
        >
          <div class="modal-head">
            <div>
              <h2 id="perfModalTitle">Reset performance history?</h2>
            </div>
            <button class="modal-close" type="button" aria-label="Close dialog" @click=${this._closeReset}>
              ${k(`x`)}
            </button>
          </div>
          <div class="modal-body">
            <p class="modal-text">
              Every sample, run summary, and model timing is deleted. This cannot be undone.
            </p>
          </div>
          <div class="modal-foot">
            <button
              class="btn btn-secondary"
              type="button"
              data-focus-cancel
              @click=${this._closeReset}
            >Cancel</button>
            <button
              class="btn btn-danger"
              type="button"
              ?disabled=${this.resetPending}
              @click=${this._confirmReset}
            >${this.resetPending?`Working…`:`Reset history`}</button>
          </div>
        </div>
      </div>
    `:f}render(){let e=this.summary,t=e?.status||{},r=t.db||{},a=!!t.running&&!this.error,o=this._statusText(),s=this._subText(),c=[],u=Number(this.settings?.perf_sample_seconds)||0;u&&c.push(`every `+u+`s`),t.last_sample_at&&c.push(`last sample `+n(t.last_sample_at)),r.samples&&c.push(Number(r.samples).toLocaleString()+` samples`),r.bytes&&c.push(i(r.bytes));let d=e?c.join(` · `)||`Waiting for samples…`:`—`,f=this.historyTotal||this.runs.length,p=`${f.toLocaleString()} run${f===1?``:`s`} in the last ${this.historyDays} day${this.historyDays===1?``:`s`}`,m=`Last ${this.modelDays} day${this.modelDays===1?``:`s`}`,h=this._seriesRangeLabel();return l`
      <div class="page-head">
        <div>
          <p class="eyebrow">Performance</p>
          <h1>Performance</h1>
          <p class="page-sub" id="perfSub">${s}</p>
        </div>
        <div class="page-head-actions">
          <span class="perf-status ${a?`is-live`:`is-paused`}" id="perfStatusPill">
            <span class="perf-status-dot" aria-hidden="true"></span>
            <span id="perfStatusText">${o}</span>
          </span>
          <button
            class="btn btn-small btn-secondary"
            id="perfRefreshBtn"
            type="button"
            ?disabled=${this._busy(`refresh`)}
            @click=${this._refresh}
          >${k(`refresh`)}Refresh</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfExportBtn"
            type="button"
            ?disabled=${this._busy(`export`)}
            @click=${this._exportPerformance}
          >${this._busy(`export`)?`Exporting…`:`Export`}</button>
          <button
            class="btn btn-small btn-secondary"
            id="perfResetBtn"
            type="button"
            @click=${this._openReset}
          >${k(`trash`)}Reset</button>
        </div>
      </div>

      ${this._renderStats()}
      ${this._renderActivity()}

      <section class="card perf-trends-card">
        <div class="card-head">
          <div>
            <h2 id="perfSeriesTitle">${h}</h2>
            <p class="muted">Averaged per sample. Values refresh as the collector writes new rows.</p>
          </div>
          <div class="perf-card-controls">
            <span class="perf-window" id="perfSampleMeta">${d}</span>
            <select
              class="perf-select"
              id="perfSeriesRange"
              aria-label="Trend time range"
              .value=${String(this.seriesRange)}
              @change=${this._onSeriesRangeChange}
            >
              <option value="900">15 minutes</option>
              <option value="3600">1 hour</option>
              <option value="21600">6 hours</option>
              <option value="86400">24 hours</option>
            </select>
          </div>
        </div>
        <div class="perf-sparks" id="perfSparks">${this._renderSparks()}</div>
      </section>

      <section class="card perf-chart-card">
        <div class="card-head">
          <div>
            <h2>VRAM Usage</h2>
            <p class="muted">GPU memory usage over time</p>
          </div>
          <span class="perf-window" id="perfVramMeta">${h}</span>
        </div>
        <div class="perf-chart-container" id="perfVramChart">${this._renderVramChart()}</div>
      </section>

      <div class="perf-columns">
        <section class="card">
          <div class="card-head">
            <div>
              <h2>Models in use</h2>
              <p class="muted">Grouped from run records and per-step timings.</p>
            </div>
            <div class="perf-card-controls">
              <span class="perf-window" id="perfModelsMeta">${m}</span>
              <select
                class="perf-select"
                id="perfModelsRange"
                aria-label="Model aggregate range"
                .value=${String(this.modelDays)}
                @change=${this._onModelsRangeChange}
              >
                <option value="7">7 days</option>
                <option value="30">30 days</option>
                <option value="90">90 days</option>
                <option value="365">1 year</option>
              </select>
            </div>
          </div>
          <div id="perfModels">${this._renderModels()}</div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <h2>Health</h2>
              <p class="muted">Sampler, storage, and the local model server.</p>
            </div>
          </div>
          <div class="perf-health" id="perfHealth">${this._renderHealth()}</div>
        </section>
      </div>

      <section class="card">
        <div class="card-head">
          <div>
            <h2>Run history</h2>
            <p class="muted">Per-run peaks and totals captured while the sampler was enabled.</p>
          </div>
          <div class="perf-card-controls">
            <span class="perf-window" id="perfHistoryMeta">${p}</span>
            <label class="perf-page-size">
              <span class="perf-window">Max</span>
              <select
                class="perf-select"
                id="perfHistoryLimit"
                aria-label="Maximum runs per page"
                .value=${String(this.historyLimit)}
                @change=${this._onHistoryLimitChange}
              >
                ${T.map(e=>l`<option value=${String(e)} .selected=${e===this.historyLimit}>${e}</option>`)}
              </select>
            </label>
            <select
              class="perf-select"
              id="perfHistoryRange"
              aria-label="Run history range"
              .value=${String(this.historyDays)}
              @change=${this._onHistoryRangeChange}
            >
              <option value="1">1 day</option>
              <option value="7">7 days</option>
              <option value="14">14 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
            </select>
          </div>
        </div>
        <div id="perfRuns">${this._renderRuns()}</div>
        ${this._renderHistoryPagination()}
      </section>

      ${this._renderResetModal()}
    `}},D.styles=d`
    :host {
      display: block;
      max-width: 1140px;
      margin: 0 auto;
      padding: 0 28px 88px;
    }
    *, *::before, *::after { box-sizing: border-box; }
    button { font: inherit; cursor: pointer; }
    h1, h2, p { margin: 0; }
    .muted { color: var(--text-secondary); }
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
    .btn-secondary { background: rgba(120, 120, 128, 0.13); color: var(--text); }
    .btn-secondary:hover { background: rgba(120, 120, 128, 0.2); }
    .btn-danger { background: var(--red-soft); color: var(--red); }
    .btn-danger:hover { background: rgba(255, 59, 48, 0.2); }
    .btn-small { height: 32px; padding: 0 13px; font-size: 12.5px; }
    .link-btn {
      border: 0;
      background: none;
      padding: 0;
      color: var(--accent);
      font-size: 11.5px;
      font-weight: 600;
      border-radius: 4px;
      text-decoration: none;
    }
    .link-btn:hover { opacity: 0.72; }

    .card {
      position: relative;
      min-width: 0;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
      padding: 24px;
    }
    .card-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 18px;
      margin-bottom: 18px;
    }
    .card-head h2 { font-size: 19px; font-weight: 650; letter-spacing: -0.025em; }
    .card-head p { margin-top: 4px; font-size: 12.5px; }

    .perf-status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 11px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface-2);
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: -0.005em;
      color: var(--text-secondary);
      white-space: nowrap;
    }
    .perf-status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--text-tertiary);
    }
    .perf-status.is-live { color: var(--green); }
    .perf-status.is-live .perf-status-dot {
      background: var(--green-bright);
      box-shadow: 0 0 0 3px var(--green-soft);
      animation: perf-pulse 2.4s ease-in-out infinite;
    }
    @keyframes perf-pulse {
      50% { box-shadow: 0 0 0 5px rgba(52, 199, 89, 0.04); }
    }

    .perf-stats {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 14px;
      margin-bottom: 18px;
    }
    .perf-stat {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
      min-height: 104px;
      padding: 16px 18px;
      background: var(--surface-raised);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      backdrop-filter: saturate(160%) blur(24px);
      -webkit-backdrop-filter: saturate(160%) blur(24px);
    }
    .perf-stat-label {
      font-size: 10.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }
    .perf-stat strong {
      font-size: 26px;
      font-weight: 650;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
    }
    .perf-stat-sub {
      margin-top: auto;
      font-size: 11.5px;
      line-height: 1.45;
      color: var(--text-secondary);
      overflow-wrap: anywhere;
    }

    .activity-stats {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      margin-top: -4px;
    }
    .perf-trends-card { margin-bottom: 18px; }
    .perf-window {
      flex: none;
      font-size: 11.5px;
      color: var(--text-tertiary);
      white-space: nowrap;
    }
    .perf-card-controls {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      flex-wrap: wrap;
    }
    .perf-select {
      height: 30px;
      padding: 0 8px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--bg);
      color: var(--text);
      font: inherit;
      font-size: 11.5px;
    }
    .perf-sparks {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0 26px;
    }
    .perf-spark-row {
      display: grid;
      grid-template-columns: 92px 72px minmax(0, 1fr) 96px;
      align-items: center;
      gap: 8px;
      padding: 7px 0;
      border-top: 1px solid var(--border);
      min-width: 0;
    }
    .perf-spark-row:first-child,
    .perf-spark-row:nth-child(2) { border-top: 0; }
    .perf-spark-label {
      font-size: 11.5px;
      color: var(--text-secondary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .perf-spark-value {
      font-size: 12px;
      font-weight: 600;
      text-align: right;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .perf-spark-plot { height: 32px; min-width: 0; color: var(--accent); opacity: 0.9; }
    .perf-spark-svg { display: block; width: 100%; height: 32px; }
    .perf-spark-empty { font-size: 10.5px; color: var(--text-tertiary); }
    .perf-spark-bounds {
      display: grid;
      gap: 2px;
      min-width: 0;
      font-variant-numeric: tabular-nums;
    }
    .perf-spark-bounds span {
      display: flex;
      align-items: baseline;
      justify-content: flex-end;
      gap: 4px;
      font-size: 10px;
      line-height: 1.25;
      color: var(--text-secondary);
      white-space: nowrap;
    }
    .perf-spark-bounds small {
      font-size: 8.5px;
      font-weight: 650;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--text-tertiary);
    }
    .perf-spark-bounds b { font-weight: 600; }

    .perf-columns {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
      gap: 18px;
      margin-bottom: 18px;
    }
    .perf-columns > * { min-width: 0; }
    .perf-health { display: flex; flex-direction: column; }
    .perf-health-row {
      display: flex;
      justify-content: space-between;
      gap: 14px;
      padding: 8px 0;
      border-top: 1px solid var(--border);
      font-size: 12px;
    }
    .perf-health-row:first-child { border-top: 0; }
    .perf-health-row span { color: var(--text-secondary); flex: none; }
    .perf-health-row strong {
      font-weight: 600;
      text-align: right;
      word-break: break-word;
      min-width: 0;
    }

    .perf-pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid var(--border);
    }
    .perf-pagination-info {
      font-size: 11.5px;
      color: var(--text-secondary);
      font-variant-numeric: tabular-nums;
    }
    .perf-pagination-actions { display: flex; align-items: center; gap: 6px; }
    .perf-page-size { display: inline-flex; align-items: center; gap: 6px; }

    .table-wrap { overflow-x: auto; margin: 0 -4px; }
    .perf-table {
      width: 100%;
      min-width: 640px;
      border-collapse: collapse;
      font-size: 11.5px;
    }
    .perf-table th {
      padding: 0 10px 8px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-align: left;
      text-transform: uppercase;
      color: var(--text-tertiary);
      white-space: nowrap;
    }
    .perf-table td {
      padding: 9px 10px;
      border-top: 1px solid var(--border);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .perf-table th:first-child,
    .perf-table td:first-child { padding-left: 0; }
    .perf-table th:last-child,
    .perf-table td:last-child { padding-right: 0; }
    .perf-model-name { font-weight: 600; }
    .perf-run-models {
      display: inline-block;
      max-width: 260px;
      overflow: hidden;
      text-overflow: ellipsis;
      vertical-align: bottom;
    }
    .perf-result {
      display: inline-flex;
      align-items: center;
      padding: 2px 8px;
      border-radius: 999px;
      font-size: 10.5px;
      font-weight: 600;
    }
    .perf-result.is-ok { background: var(--green-soft); color: var(--green); }
    .perf-result.is-failed { background: var(--red-soft); color: var(--red); }
    .perf-result.is-cancelled { background: var(--surface-2); color: var(--text-secondary); }

    .perf-chart-card { margin: 16px 0 18px; }
    .perf-chart-container {
      position: relative;
      height: 140px;
      display: grid;
      grid-template-columns: 72px minmax(0, 1fr);
      gap: 10px;
      align-items: stretch;
    }
    .perf-chart-container > .muted,
    .perf-chart-container > .perf-spark-empty {
      grid-column: 1 / -1;
      align-self: center;
    }
    .perf-chart-plot {
      grid-column: 2;
      grid-row: 1;
      position: relative;
      min-width: 0;
      min-height: 0;
      border-left: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      background-image:
        linear-gradient(to bottom, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px),
        linear-gradient(to bottom, var(--border) 1px, transparent 1px);
      background-size: 100% 1px, 100% 1px, 100% 1px;
      background-position: 0 25%, 0 50%, 0 75%;
      background-repeat: no-repeat;
    }
    .perf-chart-svg {
      display: block;
      width: 100%;
      height: 100%;
      color: var(--accent);
    }
    .perf-chart-label {
      grid-column: 1;
      grid-row: 1;
      font-size: 10px;
      line-height: 1.2;
      color: var(--text-tertiary);
      text-align: right;
      padding-right: 2px;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .perf-chart-max { align-self: start; }
    .perf-chart-min { align-self: end; }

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
    .modal-body p.modal-text { font-size: 13.5px; line-height: 1.6; color: var(--text-secondary); }
    .modal-foot {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 9px;
      padding: 16px 24px 20px;
      flex: none;
    }

    @media (max-width: 1080px) {
      .perf-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .perf-columns { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 760px) {
      :host { padding: 0 14px 64px; }
      .page-head { flex-direction: column; align-items: flex-start; gap: 14px; padding: 22px 0 18px; }
      .page-head h1 { font-size: 24px; }
      .page-head-actions { width: 100%; flex-wrap: wrap; }
      .card { padding: 18px; }
      .card-head { flex-wrap: wrap; gap: 10px; }
      .card-head > * { min-width: 0; }
      .perf-card-controls { justify-content: flex-start; max-width: 100%; width: 100%; }
      .perf-window { flex: 0 1 auto; min-width: 0; white-space: normal; }
      .perf-sparks { grid-template-columns: minmax(0, 1fr); gap: 0; }
      .perf-spark-row { grid-template-columns: 84px 62px minmax(0, 1fr) 86px; gap: 6px; }
      .perf-spark-row:nth-child(2) { border-top: 1px solid var(--border); }
      .perf-spark-bounds span { font-size: 9px; gap: 3px; }
      .perf-spark-bounds small { font-size: 8px; }
      .perf-chart-container { height: 120px; grid-template-columns: 62px minmax(0, 1fr); gap: 8px; }
      .perf-table { min-width: 560px; }
    }
    @media (max-width: 480px) {
      .perf-stats { grid-template-columns: minmax(0, 1fr); }
      .perf-stat strong { font-size: 22px; }
    }
  `,D);u([o()],A.prototype,`summary`,void 0),u([o()],A.prototype,`series`,void 0),u([o()],A.prototype,`runs`,void 0),u([o()],A.prototype,`models`,void 0),u([o()],A.prototype,`seriesError`,void 0),u([o()],A.prototype,`historyError`,void 0),u([o()],A.prototype,`modelsError`,void 0),u([o()],A.prototype,`seriesRange`,void 0),u([o()],A.prototype,`historyDays`,void 0),u([o()],A.prototype,`historyLimit`,void 0),u([o()],A.prototype,`historyPage`,void 0),u([o()],A.prototype,`historyTotal`,void 0),u([o()],A.prototype,`modelDays`,void 0),u([o()],A.prototype,`settings`,void 0),u([o()],A.prototype,`llama`,void 0),u([o()],A.prototype,`error`,void 0),u([o()],A.prototype,`loaded`,void 0),u([o()],A.prototype,`busy`,void 0),u([o()],A.prototype,`resetOpen`,void 0),u([o()],A.prototype,`resetPending`,void 0),A=u([e(`performance-panel`)],A);export{A as PerformancePanel};