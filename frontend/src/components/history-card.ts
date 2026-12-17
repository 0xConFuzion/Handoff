import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('history-card')
export class HistoryCard extends LitElement {
  static styles = css`
    :host { display:block; }
  `;
  render() {
    return html`<div>HistoryCard – TODO</div>`;
  }
}
