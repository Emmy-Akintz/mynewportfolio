'use client'

import { useEffect, useState } from 'react'

export function ProjectLikeButton({ projectSlug }: { projectSlug: string }) {
  const key = `emmy-like:${projectSlug}`
  const [liked, setLiked] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setLiked(localStorage.getItem(key) === '1')
    setHydrated(true)
  }, [key])

  const toggle = () => {
    const next = !liked
    setLiked(next)
    localStorage.setItem(key, next ? '1' : '0')
    // Clear legacy accumulating counter if present
    localStorage.removeItem(`${key}:count`)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text)]"
      aria-pressed={liked}
      disabled={!hydrated}
    >
      <span className={liked ? 'text-[var(--accent)]' : ''}>{liked ? '♥' : '♡'}</span>
      <span>{liked ? 1 : 0}</span>
    </button>
  )
}
