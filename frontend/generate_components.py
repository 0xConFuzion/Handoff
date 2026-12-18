import os
from pathlib import Path

components = {
    'topbar': 'header',
    'segmented-nav': 'nav',
    'queue-panel': 'section',
    'queue-row': 'article',
    'runner-panel': 'section',
    'terminal-view': 'pre',
    'history-panel': 'section',
    'history-card': 'article',
    'models-panel': 'section',
    'model-card': 'article',
    'settings-panel': 'section',
    'settings-section': 'section',
    'modal-dialog': 'dialog',
    'toast': 'div',
}

out_dir = Path('src/components')
template = '''import { LitElement, html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('{tag}')
export class {ClassName} extends LitElement {{
  static styles = css`
    :host {{ display: block; }}
  `;

  {props}

  render() {{
    return html`<{base}>${{this.renderContent()}}</{base}>`;
  }}

  renderContent() {{
    return html`<!-- {tag} -->`;
  }}
}}
'''

for name, base in components.items():
    cls = ''.join(w.capitalize() for w in name.split('-'))
    props = "  @property() active = false;\n"
    out = template.format(tag=name, ClassName=cls, base=base, props=props)
    (out_dir / f'{name}.ts').write_text(out)
    print('generated', name)
