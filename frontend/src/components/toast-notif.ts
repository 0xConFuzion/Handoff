import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';

type ToastMessage = { id: number; message: string; type: string };

@customElement('toast-notif')
export class Toast extends LitElement {
  static styles = css`
    :host { position:fixed; top:16px; left:50%; transform:translateX(-50%); z-index:1000; display:flex; flex-direction:column; align-items:center; gap:8px; pointer-events:none; width:min(440px, calc(100vw - 32px)); }
    .toast { pointer-events:auto; max-width:100%; display:flex; align-items:flex-start; gap:8px; background:var(--surface, var(--bg)); color:var(--text); border:1px solid var(--border); border-radius:10px; padding:9px 12px; box-shadow:var(--shadow-md, 0 4px 12px rgba(0,0,0,.15)); font-size:13px; line-height:1.4; opacity:0; transform:translateY(-8px); animation: in .2s var(--ease, ease) forwards; }
    .toast.is-success { border-color:rgba(52,199,89,.35); }
    .toast.is-error { border-color:rgba(255,59,48,.4); color:var(--red, #d70015); }
    .toast.is-info { border-color:var(--border-strong, var(--border)); }
    .dot { width:7px; height:7px; border-radius:50%; margin-top:5px; flex:none; background:var(--accent); }
    .toast.is-success .dot { background:var(--green, #248a3d); }
    .toast.is-error .dot { background:var(--red, #d70015); }
    .toast.is-info .dot { background:var(--live, #0e7490); }
    .message { overflow-wrap:anywhere; }
    @keyframes in { to { opacity:1; transform:translateY(0); } }
  `;
  @state() messages: ToastMessage[] = [];
  private nextId = 1;

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('toast', this._onToast as EventListener);
    window.addEventListener('session-expired', this._onSessionExpired as EventListener);
  }
  disconnectedCallback() {
    window.removeEventListener('toast', this._onToast as EventListener);
    window.removeEventListener('session-expired', this._onSessionExpired as EventListener);
    super.disconnectedCallback();
  }
  private _onSessionExpired = () => {
    this.messages = [];
  };
  private _onToast = (e: CustomEvent) => {
    if (document.documentElement.dataset.sessionExpired === '1') return;
    const message = e.detail?.message;
    if (!message) return;
    const type = ['success', 'error', 'info'].includes(String(e.detail?.type)) ? String(e.detail.type) : 'info';
    const id = this.nextId++;
    const entry: ToastMessage = { id, message: String(message), type };
    this.messages = [...this.messages.slice(-3), entry];
    window.setTimeout(() => {
      this.messages = this.messages.filter((item) => item.id !== id);
    }, type === 'error' ? 4500 : 3200);
  };

  render() {
    return html`
      ${this.messages.map((m) => html`
        <div class="toast is-${m.type}" role=${m.type === 'error' ? 'alert' : 'status'}>
          <span class="dot" aria-hidden="true"></span>
          <span class="message">${m.message}</span>
        </div>
      `)}
    `;
  }
}
