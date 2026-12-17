import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('model-card')
export class ModelCard extends LitElement {
  static styles = css`
    :host { display:block; }
  `;
  render() {
    return html`<div>ModelCard – TODO</div>`;
  }
}
