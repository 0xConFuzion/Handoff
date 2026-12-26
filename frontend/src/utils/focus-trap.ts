const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), ' +
  'input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Keep Tab focus inside `container` while active. Focuses the first
 * focusable descendant (or the container itself) immediately, wraps Tab at
 * both ends, and returns a release function that removes the listener and
 * restores focus to whatever was focused before. Native `<dialog>`
 * showModal() already traps focus, so this is a belt-and-braces helper for
 * dialog-like surfaces and non-modal overlays.
 */
export function trapFocus(container: HTMLElement): () => void {
  const previouslyFocused =
    document.activeElement instanceof HTMLElement ? document.activeElement : null;

  const focusables = (): HTMLElement[] =>
    [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)].filter(
      (el) => !el.hasAttribute('disabled') && el.getClientRects().length > 0
    );

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const els = focusables();
    if (!els.length) return;
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  container.addEventListener('keydown', onKeyDown);
  (focusables()[0] ?? container).focus?.();

  return () => {
    container.removeEventListener('keydown', onKeyDown);
    previouslyFocused?.focus?.();
  };
}

/** Backwards-compatible alias for the original stub name. */
export const trap = trapFocus;
