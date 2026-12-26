/**
 * Dispatch a toast notification. The `<toast-notif>` component listens for
 * the window-level 'toast' CustomEvent; panels call this instead of each
 * hand-rolling the same dispatch.
 */
export function toast(message: string, type = 'info'): void {
  window.dispatchEvent(
    new CustomEvent('toast', { detail: { message, type }, bubbles: true, composed: true })
  );
}
