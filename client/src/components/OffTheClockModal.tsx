'use client'

import { useEffect } from 'react'
import { hobbies } from '@/lib/content/hobbies'
import type { Book } from '@/lib/content/books'
import { HobbyIcon } from '@/components/HobbyIcon'

export function OffTheClockModal({
  open,
  onClose,
  books,
}: {
  open: boolean
  onClose: () => void
  books: Book[]
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="off-clock-title"
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Off the clock</p>
            <h2 id="off-clock-title" className="mt-1 text-2xl font-bold text-[var(--text)]">
              Away from the keyboard
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              A fuller look at what Emmy does when the IDE is closed — and yes, there&apos;s room for
              more later.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[var(--muted)] hover:text-[var(--text)]"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {hobbies.map((hobby) => (
            <article
              key={hobby.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--accent)]">
                  <HobbyIcon id={hobby.id} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text)]">{hobby.label}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{hobby.details}</p>

              {hobby.id === 'reading' && books.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-[var(--border)] pt-3">
                  <li className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Books I&apos;ve read
                  </li>
                  {books.map((book) => (
                    <li key={`${book.title}-${book.author}`} className="text-sm text-[var(--text)]">
                      <span className="font-medium">{book.title}</span>
                      <span className="text-[var(--muted)]"> — {book.author}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-3 flex flex-wrap gap-2">
                {hobby.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--text)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
