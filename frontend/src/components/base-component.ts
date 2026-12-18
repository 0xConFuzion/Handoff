import { LitElement, css } from 'lit';

export abstract class BaseComponent extends LitElement {
  static get styles() {
    return css`
      :host { display: block; }
    `;
  }

  protected requestUpdateAsync() {
    return Promise.resolve().then(() => this.requestUpdate());
  }
}
