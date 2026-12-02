'use client'

import { useState, type FormEvent } from 'react'

type PublicFeedback = {
  name: string
  message: string
  createdAt: string
}

export function FeedbackFormModal({
  projectSlug,
  initialFeedback,
}: {
  projectSlug: string
  initialFeedback: PublicFeedback[]
}) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [feedback, setFeedback] = useState(initialFeedback)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectSlug, name, email, message }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Something went wrong')
        return
      }
      setFeedback((prev) => [
        {
          name: data.feedback.name,
          message: data.feedback.message,
          createdAt: data.feedback.createdAt,
        },
        ...prev,
      ])
      setName('')
      setEmail('')
      setMessage('')
      setOpen(false)
    } catch {
      setError('Unable to submit feedback')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-[var(--text)]">
            Feedbacks ({feedback.length})
          </h3>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)]"
          >
            Leave Feedback
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {feedback.length === 0 && (
            <p className="text-sm text-[var(--muted)]">No feedback yet. Be the first.</p>
          )}
          {feedback.map((item) => (
            <article
              key={`${item.name}-${item.createdAt}-${item.message.slice(0, 12)}`}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium text-[var(--text)]">{item.name}</p>
                <p className="text-xs text-[var(--muted)]">
                  {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
              <p className="mt-2 text-sm text-[var(--muted)]">{item.message}</p>
            </article>
          ))}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-title"
            className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="feedback-title" className="text-xl font-semibold text-[var(--text)]">
                  Leave your Feedback
                </h2>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Share your thoughts on this project. Your email is only for credibility and will
                  not be displayed publicly — only your name appears.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-[var(--muted)] hover:text-[var(--text)]"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              <label className="block text-sm text-[var(--text)]">
                Name
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 outline-none focus:border-[var(--accent)]"
                  placeholder="Your name"
                />
              </label>
              <label className="block text-sm text-[var(--text)]">
                Email Address
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 outline-none focus:border-[var(--accent)]"
                  placeholder="your@email.com"
                />
              </label>
              <label className="block text-sm text-[var(--text)]">
                Your Feedback
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 outline-none focus:border-[var(--accent)]"
                  placeholder="Share your thoughts here"
                />
              </label>
              {error && <p className="text-sm text-red-400">{error}</p>}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-[var(--border)] px-4 py-2 text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--bg)] disabled:opacity-60"
                >
                  {submitting ? 'Submitting…' : 'Submit Feedback'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
