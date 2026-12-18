import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('top-bar')
export class Topbar extends LitElement {
  static styles = css`
    :host { display:block; }
    header { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:8px 16px; border-bottom:1px solid var(--border); }
    .title { font-weight:600; }
    button { background:transparent; border:1px solid var(--border); padding:4px 8px; border-radius:6px; cursor:pointer; }
  `;
  private toggleTheme() {
    const root = document.documentElement;
    const current = root.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch {}
  }
  render() {
    return html`<header><div class="title">Handoff Runner</div><button @click=${this.toggleTheme}>Toggle Theme</button></header>`;
  }
}
