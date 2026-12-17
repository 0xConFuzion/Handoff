import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';

@customElement('toast-notif')
export class Toast extends LitElement {
  static styles = css`
    :host { position:fixed; top:16px; left:50%; transform:translateX(-50%); z-index:1000; display:flex; flex-direction:column; gap:8px; pointer-events:none; }
    .toast { pointer-events:auto; background:var(--bg); border:1px solid var(--border); border-radius:8px; padding:8px 12px; box-shadow:0 4px 12px rgba(0,0,0,.15); font-size:13px; opacity:0; transform:translateY(-8px); animation: in .2s ease forwards; }
    @keyframes in { to { opacity:1; transform:translateY(0); } }
  `;
  @state() messages:string[] = [];

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('toast', this._onToast as EventListener);
  }
  disconnectedCallback() {
    window.removeEventListener('toast', this._onToast as EventListener);
    super.disconnectedCallback();
  }
  private _onToast = (e: CustomEvent) => {
    const msg = e.detail?.message;
    if (!msg) return;
    this.messages = [...this.messages, msg];
    setTimeout(() => {
      this.messages = this.messages.slice(1);
    }, 3000);
  };

  render() {
    return html`
      ${this.messages.map(m => html`<div class="toast">${m}</div>`)}
    `;
  }
}
