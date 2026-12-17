import { LitElement, html, css } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('terminal-view')
export class TerminalView extends LitElement {
  static styles = css`
    :host { display:block; }
    #log { font-family: ui-monospace, monospace; white-space:pre-wrap; max-height:400px; overflow:auto; background:var(--bg); padding:8px; border:1px solid var(--border); border-radius:6px; }
  `;
  private container?: HTMLElement;
  private es?: EventSource;
  private lines = 0;
  private buffer:string[] = [];
  private raf?: number;

  firstUpdated() {
    this.container = this.shadowRoot!.querySelector('#log')!;
    this.es = new EventSource('/api/run/stream');
    this.es.onmessage = (e) => {
      this.buffer.push(e.data);
      if (!this.raf) this.raf = requestAnimationFrame(()=>this.flush());
    };
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.es?.close();
    if (this.raf) cancelAnimationFrame(this.raf);
  }

  private flush() {
    if (!this.container) return;
    for (const line of this.buffer) {
      const div = document.createElement('div');
      div.textContent = line;
      this.container.appendChild(div);
    }
    this.lines += this.buffer.length;
    if (this.lines > 4000) {
      while (this.container.firstChild && this.lines > 4000) {
        this.container.removeChild(this.container.firstChild);
        this.lines--;
      }
    }
    this.buffer = [];
    this.raf = undefined;
  }

  render() {
    return html`<div id="log"></div>`;
  }
}
