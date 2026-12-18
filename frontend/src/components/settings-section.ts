import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('settings-section')
export class SettingsSection extends LitElement {
  static styles = css`
    :host { display:block; }
  `;
  render() {
    return html`<div>SettingsSection – TODO</div>`;
  }
}
