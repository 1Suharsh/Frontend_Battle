'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * Tracks the current scroll Y position. Returns 0 during SSR / initial hydration.
 * Uses useSyncExternalStore to avoid setState-in-effect lint errors.
 */
function subscribe(callback: () => void) {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
}

function getSnapshot() {
  return window.scrollY;
}

function getServerSnapshot() {
  return 0;
}

export function useScrollPosition(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}