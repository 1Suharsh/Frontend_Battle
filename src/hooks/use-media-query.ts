'use client';

import { useSyncExternalStore, useMemo, useRef, useEffect } from 'react';

/**
 * Returns `true` when the viewport matches the given media query string.
 * Hydration-safe: defaults to `false` on the server.
 * Uses useSyncExternalStore to avoid setState-in-effect lint errors.
 */
export function useMediaQuery(query: string): boolean {
  const mqlRef = useRef<MediaQueryList | null>(null);

  const store = useMemo(() => {
    function subscribe(callback: () => void) {
      const mql = window.matchMedia(query);
      mqlRef.current = mql;
      mql.addEventListener('change', callback);
      return () => mql.removeEventListener('change', callback);
    }

    function getSnapshot() {
      return mqlRef.current ? mqlRef.current.matches : false;
    }

    function getServerSnapshot() {
      return false;
    }

    return { subscribe, getSnapshot, getServerSnapshot };
  }, [query]);

  const matches = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot);

  // Initial hydration fix: subscribe triggers once, then snapshot is accurate
  return matches;
}