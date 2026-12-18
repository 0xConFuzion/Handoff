export type StoreListener<T> = (state: T) => void;

/**
 * Tiny synchronous store with immutable snapshots.
 *
 * Components subscribe in `connectedCallback` and unsubscribe in
 * `disconnectedCallback`; state modules own the state object and replace it on
 * every change so Lit sees a fresh reference.
 */
export class Store<T extends object> {
  private current: T;
  private listeners = new Set<StoreListener<T>>();

  constructor(initial: T) {
    this.current = initial;
  }

  get(): T {
    return this.current;
  }

  set(next: T | ((current: T) => T)): void {
    const value = typeof next === 'function' ? (next as (current: T) => T)(this.current) : next;
    if (Object.is(value, this.current)) return;
    this.current = value;
    this._notify();
  }

  patch(partial: Partial<T>): void {
    this.set({ ...this.current, ...partial });
  }

  reset(initial: T): void {
    this.set(initial);
  }

  subscribe(listener: StoreListener<T>): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private _notify(): void {
    for (const listener of [...this.listeners]) {
      try {
        listener(this.current);
      } catch (error) {
        console.error('Store listener failed', error);
      }
    }
  }
}

export function createStore<T extends object>(initial: T): Store<T> {
  return new Store(initial);
}
