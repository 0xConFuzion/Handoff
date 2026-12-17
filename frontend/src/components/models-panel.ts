import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { api } from '../services/api';
import type { ModelInfo } from '../types/api';

@customElement('models-panel')
export class ModelsPanel extends LitElement {
  static styles = css`
    :host { display:block; padding:16px; }
    ul { list-style:none; padding:0; }
    li { padding:8px; border-bottom:1px solid var(--border); }
  `;
  @state() models: ModelInfo[] = [];
  async firstUpdated() {
    try {
      const { models } = await api.getModels();
      this.models = models;
    } catch {}
  }
  render() {
    return html`
      <h2>Models</h2>
      <ul>
        ${this.models.map(m=>html`<li>${m.name} (${m.provider}) — ${m.enabled?'enabled':'disabled'}</li>`)}
      </ul>
    `;
  }
}
