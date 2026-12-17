import { LitElement, html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { api } from '../services/api';
import type { SettingsField } from '../types/api';

@customElement('settings-panel')
export class SettingsPanel extends LitElement {
  static styles = css`
    :host { display:block; padding:16px; }
    h2 { margin:0 0 12px; }
    .toggle { margin:8px 0 16px; font-size:13px; }
    .section { margin:24px 0 12px; }
    .section h3 { margin:0 0 12px; font-size:16px; text-transform:capitalize; }
    form { display:grid; gap:20px; }
    .field { display:grid; gap:6px; }
    label { display:flex; flex-direction:column; font-size:13px; gap:4px; }
    .hint { font-size:12px; opacity:0.7; }
    input, select, textarea { padding:8px; border:1px solid var(--border); background:var(--bg); color:var(--fg); border-radius:6px; font:inherit; }
    input[type="number"] { width:140px; }
    .actions { display:flex; gap:8px; margin-top:12px; }
    button { padding:8px 12px; border-radius:6px; border:1px solid var(--border); background:var(--bg); color:var(--fg); cursor:pointer; }
    button.primary { background:var(--accent); color:white; border-color:var(--accent); }
    button:disabled { opacity:0.5; cursor:not-allowed; }
  `;
  @state() schema: SettingsField[] = [];
  @state() values: Record<string, unknown> = {};
  @state() dirty = false;
  @state() showAdvanced = false;

  async firstUpdated() {
    try {
      const data = await api.getSettings();
      this.schema = data.schema;
      this.values = data.settings ?? {};
    } catch {}
  }

  _onInput(e:Event) {
    const el = e.target as HTMLInputElement;
    let val: unknown = el.value;
    if (el.type==='checkbox') val = (el as HTMLInputElement).checked;
    if (el.type==='number') val = el.valueAsNumber;
    this.values = { ...this.values, [el.name]: val };
    this.dirty = true;
  }

  async _save() {
    try {
      await api.saveSettings(this.values);
      this.dirty = false;
    } catch {}
  }

  private normType(t?: string) {
    if (!t) return 'text';
    if (t === 'string') return 'text';
    if (t === 'number') return 'number';
    return t;
  }
  private buildOptions(f: SettingsField) {
    const opts = f.options || [];
    if (opts.length === 0) return html``;
    if (typeof opts[0] === 'string') {
      return (opts as string[]).map((v:string)=> html`<option value="${v}" ?selected=${this.values[f.key]===v}>${v}</option>`);
    }
    return opts.map((o:any)=> html`<option value="${o.value}" ?selected=${this.values[f.key]===o.value}>${o.label ?? o.value}</option>`);
  }

  private get sections() {
    const map = new Map<string, SettingsField[]>();
    for (const f of this.schema) {
      const sec = f.section || 'general';
      if (!map.has(sec)) map.set(sec, []);
      map.get(sec)!.push(f);
    }
    return Array.from(map.entries()).sort(([a],[b])=> a.localeCompare(b));
  }

  renderField(f: SettingsField) {
    const t = this.normType(f.type);
    const val = this.values[f.key] ?? '';
    const common = `name="${f.key}"`;
    let input;
    if (t==='textarea') {
      input = html`<textarea ${common}>${val}</textarea>`;
    } else if (t==='select') {
      input = html`<select ${common}>${this.buildOptions(f)}</select>`;
    } else if (t==='boolean') {
      input = html`<input ${common} type="checkbox" ?checked=${!!val}>`;
    } else {
      const attrs = [
        common,
        `type="${t}"`,
        `value="${val}"`,
        f.placeholder ? `placeholder="${f.placeholder}"` : '',
        f.min !== undefined ? `min="${f.min}"` : '',
        f.max !== undefined ? `max="${f.max}"` : '',
        f.step !== undefined ? `step="${f.step}"` : ''
      ].filter(Boolean).join(' ');
      input = html`<input ${attrs as any}>`;
    }
    return html`
      <div class="field">
        <label>
          <span>${f.label}${f.unit ? ` <small>(${f.unit})</small>` : ''}</span>
          ${input}
        </label>
        ${f.hint ? html`<div class="hint">${f.hint}</div>` : ''}
      </div>
    `;
  }

  render() {
    return html`
      <h2>Settings</h2>
      <div class="toggle">
        <label><input type="checkbox" ?checked=${this.showAdvanced} @change=${(e:Event)=> this.showAdvanced = (e.target as HTMLInputElement).checked}> Show advanced options</label>
      </div>
      <form @submit=${(e:Event)=>e.preventDefault()} @input=${this._onInput}>
        ${this.sections.map(([sec, fields]) => {
          const visible = fields.filter(f => !f.advanced || this.showAdvanced);
          if (visible.length===0) return html``;
          return html`
            <section class="section">
              <h3>${sec}</h3>
              ${visible.map(f => this.renderField(f))}
            </section>
          `;
        })}
        <div class="actions">
          <button type="button" class="primary" ?disabled=${!this.dirty} @click=${this._save}>Save</button>
        </div>
      </form>
    `;
  }
}
