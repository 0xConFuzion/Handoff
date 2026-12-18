import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';

type Tab = 'queue'|'runner'|'history'|'models'|'performance'|'settings';

const TABS: {id: Tab; label: string; icon: string}[] = [
  {id: 'queue', label: 'Queue', icon: 'queue'},
  {id: 'runner', label: 'Runner', icon: 'runner'},
  {id: 'history', label: 'History', icon: 'history'},
  {id: 'models', label: 'Models', icon: 'models'},
  {id: 'performance', label: 'Performance', icon: 'performance'},
  {id: 'settings', label: 'Settings', icon: 'settings'},
];

function iconSvg(name: string) {
  switch(name){
    case 'queue': return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>`;
    case 'runner': return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;
    case 'history': return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/></svg>`;
    case 'models': return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`;
    case 'performance': return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>`;
    case 'settings': return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    default: return '';
  }
}

@customElement('side-nav')
export class SideNav extends LitElement {
  static styles = css`
    :host { display:block; }
    nav { display:flex; flex-direction:column; gap:4px; padding:8px 0; }
    button {
      display:flex; align-items:center; gap:12px;
      width:100%; padding:10px 16px;
      background:transparent; border:none; color:var(--text);
      border-radius:8px; cursor:pointer; text-align:left;
      font:inherit;
    }
    button { transition:background .16s var(--ease, ease), color .16s var(--ease, ease); }
    button:hover { background:var(--surface-2); }
    button:focus-visible { outline:2px solid var(--accent); outline-offset:-2px; }
    button.active { background:var(--accent-soft); color:var(--accent); }
    .icon { width:20px; height:20px; display:inline-block; flex:none; }
    .icon svg { width:100%; height:100%; }
    :host([collapsed]) button { justify-content:center; padding:10px; }
    :host([collapsed]) .label { display:none; }
  `;

  @property({type:String}) value: Tab = 'queue';
  @property({type:Boolean}) perfEnabled = false;
  @state() active: Tab = 'queue';

  updated(changed: Map<string, unknown>) {
    if (changed.has('value') && TABS.some(t=>t.id===this.value)) this.active = this.value;
  }

  private _select(tab: Tab) {
    // The parent owns the active tab (and may cancel navigation, e.g. when
    // the Settings form has unsaved changes), so do not update locally.
    this.dispatchEvent(new CustomEvent('select', {detail: tab, bubbles:true, composed:true}));
  }

  render() {
    return html`
      <nav aria-label="Main navigation">
        ${TABS.filter(t => t.id !== 'performance' || this.perfEnabled).map(t=>html`
          <button
            class=${this.active===t.id ? 'active' : ''}
            @click=${()=>this._select(t.id)}
            title=${t.label}
            aria-label=${t.label}
            aria-current=${this.active===t.id ? 'page' : 'false'}
          >
            <span class="icon">${unsafeSVG(iconSvg(t.icon))}</span>
            <span class="label">${t.label}</span>
          </button>
        `)}
      </nav>
    `;
  }
}
