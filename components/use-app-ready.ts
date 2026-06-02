'use client'

import { useEffect, useState } from 'react'

/**
 * Tiny cross-component signal for "the intro / loading screen has finished".
 *
 * Why this exists: the hero's entrance animation runs on mount, but the
 * full-screen `LoadingScreen` (z-9999, opaque) covers the viewport for ~2s.
 * Without gating, the hero's reveal completes UNSEEN behind that curtain.
 * `LoadingScreen` calls `signalAppReady()` as it dismisses; the hero gates
 * its reveal on `useAppReady()` so the entrance plays in full view.
 */
let appReady = false
const listeners = new Set<() => void>()

/** Fired by `LoadingScreen` when the intro curtain starts lifting. */
export function signalAppReady() {
  if (appReady) return
  appReady = true
  listeners.forEach((notify) => notify())
}

/** `true` once the intro has finished — drives on-load entrance animations. */
export function useAppReady(): boolean {
  const [isReady, setIsReady] = useState(appReady)

  useEffect(() => {
    if (appReady) {
      setIsReady(true)
      return
    }
    const notify = () => setIsReady(true)
    listeners.add(notify)
    // Pure safety net: only covers a genuinely crashed loading screen. Kept
    // long (9s) so it can NEVER race a slow-but-working intro — the normal
    // trigger is the loading screen's onExitComplete.
    const fallback = window.setTimeout(signalAppReady, 9000)
    return () => {
      listeners.delete(notify)
      window.clearTimeout(fallback)
    }
  }, [])

  return isReady
}
