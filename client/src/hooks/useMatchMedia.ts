'use client'

import { useSyncExternalStore } from 'react'

function subscribeMatchMedia(query: string, onChange: () => void) {
  const mq = window.matchMedia(query)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

/** SSR-safe media query subscription (no setState-in-effect). */
export function useMatchMedia(query: string, serverFallback = false) {
  return useSyncExternalStore(
    (onChange) => subscribeMatchMedia(query, onChange),
    () => window.matchMedia(query).matches,
    () => serverFallback,
  )
}
