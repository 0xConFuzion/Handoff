let expired = false;

export class SessionExpiredError extends Error {
  readonly status = 401;
  constructor(message = 'Your operator session has expired.') {
    super(message);
    this.name = 'SessionExpiredError';
  }
}

export function isSessionExpired(): boolean {
  return expired;
}

export function isSessionExpiredError(error: unknown): boolean {
  return Boolean(
    error &&
      typeof error === 'object' &&
      ((error as any).status === 401 || (error as Error).name === 'SessionExpiredError')
  );
}

/** Mark the operator session expired and show the global recovery UI once. */
export function notifySessionExpired(message?: string): void {
  if (expired) return;
  expired = true;
  try {
    document.documentElement.dataset.sessionExpired = '1';
  } catch {
    /* ignore */
  }
  const detail = {
    message:
      message ||
      'The operator session is no longer valid. Open the fresh first-run URL printed in the terminal.',
  };
  window.dispatchEvent(new CustomEvent('session-expired', { detail, bubbles: false }));
}
