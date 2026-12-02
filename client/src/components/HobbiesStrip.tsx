'use client'

import { useState } from 'react'
import { hobbies } from '@/lib/content/hobbies'
import type { Book } from '@/lib/content/books'
import { HobbyIcon } from '@/components/HobbyIcon'
import { OffTheClockModal } from '@/components/OffTheClockModal'

export function HobbiesStrip({ books }: { books: Book[] }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Off the clock
        </p>
        <h2 className="mt-2 text-center text-2xl font-bold text-[var(--text)]">Hobbies</h2>
        <p className="mx-auto mt-2 max-w-md text-center text-sm text-[var(--muted)]">
          A peek at life beyond shipping code — tap through for the full story.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {hobbies.map((hobby) => (
            <button
              key={hobby.id}
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-5 text-center transition hover:border-[var(--accent)]"
            >
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] text-[var(--accent)]">
                <HobbyIcon id={hobby.id} />
              </div>
              <h3 className="font-semibold text-[var(--text)]">{hobby.label}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">{hobby.description}</p>
            </button>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            View full details
          </button>
        </div>
      </section>
      <OffTheClockModal open={open} onClose={() => setOpen(false)} books={books} />
    </>
  )
}
