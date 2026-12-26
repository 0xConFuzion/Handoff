/**
 * Shadow-aware DOM queries. Panels live in shadow roots, so a bare
 * `document.querySelector` misses their internals — pass `this.renderRoot`
 * (or any element/document) as the root.
 */
export function $<T extends Element = Element>(root: ParentNode, selector: string): T | null {
  return root.querySelector(selector) as T | null;
}

export function $$<T extends Element = Element>(root: ParentNode, selector: string): T[] {
  return [...root.querySelectorAll(selector)] as T[];
}
