import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { api } from '../services/api';
import type { HistoryEntry } from '../types/api';

@customElement('history-panel')
export class HistoryPanel extends LitElement {
  static styles = css`
    :host { display:block; padding:16px; }
    ul { list-style:none; padding:0; }
    li { padding:8px; border-bottom:1px solid var(--border); }
  `;
  @state() history: HistoryEntry[] = [];
  async firstUpdated() {
    try {
      const { history } = await api.getHistory();
      this.history = history;
    } catch {}
  }
  render() {
    return html`
      <h2>History</h2>
      <ul>
        ${this.history.map(h=>html`<li>${h.name||h.id} — ${h.status} @ ${h.createdAt}</li>`)}
      </ul>
    `;
  }
}
