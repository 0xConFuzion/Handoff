import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { sharedStyles } from './styles/shared';

@customElement('app-shell')
export class AppShell extends LitElement {
  static styles = [sharedStyles, css`
    :host { display:block; height:100vh; }
    .shell { display:flex; flex-direction:column; height:100%; }
    .content { flex:1; overflow:auto; }
    header, nav { padding:12px 16px; }
  `];
  @state() tab = 'queue';
  
  _select(tab:string) { this.tab = tab; }

  render() {
    return html`
      <div class="shell">
        <top-bar></top-bar>
        <segmented-nav .value=${this.tab} @select=${(e:any)=>this._select(e.detail)}></segmented-nav>
        <main class="content">
          ${this.tab === 'queue' ? html`<queue-panel></queue-panel>` : ''}
          ${this.tab === 'runner' ? html`<runner-panel></runner-panel>` : ''}
          ${this.tab === 'history' ? html`<history-panel></history-panel>` : ''}
          ${this.tab === 'models' ? html`<models-panel></models-panel>` : ''}
          ${this.tab === 'settings' ? html`<settings-panel></settings-panel>` : ''}
        </main>
        <modal-dialog></modal-dialog>
        <toast-notif></toast-notif>
      </div>
    `;
  }
}
