'use client'

import { useCallback, useSyncExternalStore } from 'react'

function readLiked(key: string) {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(key) === '1'
}

export function ProjectLikeButton({ projectSlug }: { projectSlug: string }) {
  const key = `emmy-like:${projectSlug}`

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const onStorage = (event: StorageEvent) => {
        if (event.key === key || event.key === null) onStoreChange()
      }
      window.addEventListener('storage', onStorage)
      window.addEventListener(`emmy-like-change:${key}`, onStoreChange)
      return () => {
        window.removeEventListener('storage', onStorage)
        window.removeEventListener(`emmy-like-change:${key}`, onStoreChange)
      }
    },
    [key],
  )

  const liked = useSyncExternalStore(subscribe, () => readLiked(key), () => false)
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  const toggle = () => {
    const next = !liked
    localStorage.setItem(key, next ? '1' : '0')
    localStorage.removeItem(`${key}:count`)
    window.dispatchEvent(new Event(`emmy-like-change:${key}`))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)]"
      aria-pressed={liked}
      aria-label={liked ? 'Unlike this project' : 'Like this project'}
      disabled={!hydrated}
    >
      <span className={liked ? 'text-[var(--accent)]' : ''}>{liked ? '♥' : '♡'}</span>
    </button>
  )
}
