import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('modal-dialog')
export class ModalDialog extends LitElement {
  static styles = css`
    :host { display:block; }
  `;
  render() {
    return html`<div>ModalDialog – TODO</div>`;
  }
}
