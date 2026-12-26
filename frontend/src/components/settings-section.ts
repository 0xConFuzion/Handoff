import { html } from 'lit';
import { customElement } from 'lit/decorators.js';
import { BaseComponent } from './base-component';

/**
 * One settings card section. Slot-only by design: the host element carries
 * the panel's `card settings-card` classes and `id` anchor, and the panel's
 * stylesheet styles the slotted light-DOM contents (fields, heads, hints),
 * which keeps every descendant selector working exactly as it did with
 * native `<section>` wrappers. Do not add wrapper elements inside the
 * shadow root — they would sit between `.settings-card` and its fields in
 * the style-matching tree and break those selectors.
 */
@customElement('settings-section')
export class SettingsSection extends BaseComponent {
  render() {
    return html`<slot></slot>`;
  }
}
