import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

type Tab = 'queue'|'runner'|'history'|'models'|'settings';

@customElement('segmented-nav')
export class SegmentedNav extends LitElement {
  static styles = css`
    :host { display:block; }
    nav { display:flex; gap:8px; }
    button { padding:6px 12px; border:1px solid var(--border); background:var(--bg); color:var(--fg); border-radius:6px; cursor:pointer; }
    button.active { background:var(--accent); color:white; border-color:var(--accent); }
  `;
  @property({type:String}) value: Tab = 'queue';
  @state() active: Tab = 'queue';
  private tabs: Tab[] = ['queue','runner','history','models','settings'];
  private _select(tab: Tab) { this.active = tab; this.value = tab; this.dispatchEvent(new CustomEvent('select',{detail:tab,bubbles:true,composed:true})); }
  updated(changed: Map<string, unknown>) { if (changed.has('value') && this.tabs.includes(this.value as Tab)) this.active = this.value as Tab; }
  render() {
    return html`
      <nav aria-label="Main">
        ${this.tabs.map(t=>html`<button class=${this.active===t?'active':''} @click=${()=>this._select(t)}>${t}</button>`)}
      </nav>
    `;
  }
}
