import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { api } from '../services/api';
import { queueState } from '../state/queue-state';
import type { RunnerRun } from '../types/api';

@customElement('runner-panel')
export class RunnerPanel extends LitElement {
  static styles = css`
    :host { display:block; padding:16px; }
    ul { list-style:none; padding:0; margin:0; }
    li { padding:10px 12px; border:1px solid var(--border); border-radius:8px; background:var(--bg); margin-bottom:10px; }
    .steps { margin:8px 0 0 20px; border-left:1px solid var(--border); padding-left:12px; }
    .step { padding:4px 0; font-size:13px; }
    .step-title { font-weight:500; }
    .step-meta { color:var(--muted); font-size:11px; }
    .step.indent { margin-left:16px; color:var(--muted); }
    terminal-view { margin-top:16px; }
  `;
  @state() runs: RunnerRun[] = [];
  async firstUpdated() {
    try {
      const { runs } = await api.getRunner();
      this.runs = runs;
    } catch {}
  }
  render() {
    const files = queueState.getFiles();
    const stepFile = files.find(f => f.stepsMode && f.steps && f.steps.length);
    return html`
      <h2>Runner</h2>
      <ul>
        ${this.runs.map(r=>html`<li>
          ${r.name||r.id} — ${r.status}
          ${stepFile ? html`
            <div class="steps">
              ${stepFile.steps!.map(s=>html`
                <div class="step ${s.kind === 'substep' ? 'indent' : ''}">
                  <span class="step-title">${s.title}</span>
                  <span class="step-meta">lines ${s.start_line}-${s.end_line} · ${s.kind}</span>
                </div>
              `)}
            </div>
          ` : ''}
        </li>`)} 
      </ul>
      <terminal-view></terminal-view>
    `;
  }
}
