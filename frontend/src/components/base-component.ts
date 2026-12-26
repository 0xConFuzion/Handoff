import { LitElement, css } from 'lit';
import { $ } from '../utils/dom';

/**
 * Shared base for panel components: block host display plus small helpers
 * (shadow-root query, deferred update). Subclasses that define their own
 * `static styles` keep them — Lit inherits ancestor styles.
 */
export abstract class BaseComponent extends LitElement {
  static styles = css`
    :host { display: block; }
  `;

  protected requestUpdateAsync() {
    return Promise.resolve().then(() => this.requestUpdate());
  }

  /** Query inside this component's shadow root. */
  protected qs<T extends Element = Element>(selector: string): T | null {
    return $(this.renderRoot, selector);
  }
}
