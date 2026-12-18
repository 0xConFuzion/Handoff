import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { LocalModel } from '../types/api';
import { formatBytes } from '../utils/format';

function quantOf(name: string): string {
  const match = String(name || '').match(/(IQ\d+_[A-Z0-9]+|Q\d+_K_[SML]|Q\d+_K|Q\d+_\d|Q\d+_[A-Z0-9]+)/i);
  return match ? match[0].toUpperCase() : 'GGUF';
}

function toast(message: string, type = 'info') {
  window.dispatchEvent(new CustomEvent('toast', { detail: { message, type }, bubbles: true, composed: true }));
}

/** One local GGUF model row with use and copy-path actions. */
@customElement('model-card')
export class ModelCard extends LitElement {
  static styles = css`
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
  `;

  @property({ type: Object }) model!: LocalModel;
  @property({ type: Boolean }) selected = false;

  private use() {
    this.dispatchEvent(
      new CustomEvent('model-use', {
        detail: { path: this.model.path },
        bubbles: true,
        composed: true,
      })
    );
  }

  private async copyPath() {
    try {
      await navigator.clipboard.writeText(this.model.path);
      toast('Model path copied.', 'success');
    } catch {
      toast('Could not copy the model path.', 'error');
    }
  }

  render() {
    const model = this.model;
    const quant = quantOf(model.name);
    return html`
      <div class="row ${this.selected ? 'is-selected' : ''}">
        <div class="main">
          <div class="name">
            <strong title=${model.name}>${model.name}</strong>
            ${this.selected ? html`<span class="badge">Selected</span>` : ''}
          </div>
          <span class="meta" title=${model.path}>
            ${quant} · ${formatBytes(model.size)}${model.directory ? ` · ${model.directory}` : ''}
          </span>
        </div>
        <div class="actions">
          <button type="button" @click=${this.copyPath} title="Copy full path">Copy path</button>
          <button
            type="button"
            class=${this.selected ? '' : 'primary'}
            ?disabled=${this.selected}
            @click=${this.use}
          >${this.selected ? 'Selected' : 'Use'}</button>
        </div>
      </div>
    `;
  }
}
