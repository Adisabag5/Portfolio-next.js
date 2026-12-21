import { vi } from 'vitest';

/** Media queries that match, e.g. { '(prefers-color-scheme: dark)': true }. */
type Matches = Readonly<Record<string, boolean>>;

/**
 * Replaces window.matchMedia (missing in jsdom) with a stub whose answers come from
 * `matches`. Returns a function that flips one query and notifies its listeners,
 * the way the browser does when the OS setting changes.
 */
export function stubMatchMedia(matches: Matches): (query: string, value: boolean) => void {
  const state = new Map(Object.entries(matches));
  const listeners = new Map<string, Set<(event: MediaQueryListEvent) => void>>();

  const matchMedia = (query: string): MediaQueryList => {
    const set = listeners.get(query) ?? new Set();
    listeners.set(query, set);
    return {
      media: query,
      get matches() {
        return state.get(query) ?? false;
      },
      onchange: null,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) =>
        set.add(listener),
      removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) =>
        set.delete(listener),
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    } as MediaQueryList;
  };
  vi.stubGlobal('matchMedia', matchMedia);

  return (query, value) => {
    state.set(query, value);
    const event = { matches: value, media: query } as MediaQueryListEvent;
    listeners.get(query)?.forEach((listener) => listener(event));
  };
}
