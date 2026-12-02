'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react'

const SHOW_AT = 300
const RING_R = 18
const RING_C = 2 * Math.PI * RING_R
const TRACK_PAD = 8

export function ScrollChrome() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)
  const [thumb, setThumb] = useState({ top: TRACK_PAD, height: 48 })
  const [scrollable, setScrollable] = useState(false)
  const dragging = useRef(false)
  const dragOffset = useRef(0)

  const measure = useCallback(() => {
    const doc = document.documentElement
    const scrollHeight = doc.scrollHeight
    const clientHeight = doc.clientHeight
    const max = Math.max(1, scrollHeight - clientHeight)
    const next = Math.min(1, Math.max(0, window.scrollY / max))
    const trackHeight = Math.max(0, clientHeight - TRACK_PAD * 2)
    const ratio = clientHeight / Math.max(scrollHeight, 1)
    const height = Math.max(40, Math.min(trackHeight, trackHeight * ratio))
    const top = TRACK_PAD + (trackHeight - height) * next

    setProgress(next)
    setVisible(window.scrollY > SHOW_AT)
    setScrollable(scrollHeight > clientHeight + 2)
    setThumb({ top, height })
  }, [])

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (dragging.current) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(measure)
    }

    raf = requestAnimationFrame(measure)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [measure])

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (!dragging.current) return
      const clientHeight = document.documentElement.clientHeight
      const scrollHeight = document.documentElement.scrollHeight
      const max = Math.max(1, scrollHeight - clientHeight)
      const trackHeight = Math.max(0, clientHeight - TRACK_PAD * 2)
      const usable = Math.max(1, trackHeight - thumb.height)
      const y = event.clientY - dragOffset.current - TRACK_PAD
      const next = Math.min(1, Math.max(0, y / usable))
      window.scrollTo({ top: next * max })
      setProgress(next)
      setThumb((t) => ({ ...t, top: TRACK_PAD + usable * next }))
      setVisible(next * max > SHOW_AT)
    }

    const onUp = () => {
      dragging.current = false
      document.body.style.userSelect = ''
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
  }, [thumb.height])

  const onThumbPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.stopPropagation()
    dragging.current = true
    dragOffset.current = event.clientY - thumb.top
    document.body.style.userSelect = 'none'
  }

  const dashOffset = RING_C * (1 - progress)

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[var(--accent)] transition-[width] duration-75 ease-out"
        style={{ width: `${progress * 100}%` }}
        aria-hidden
      />

      {scrollable && (
        <div
          data-thumb="true"
          onPointerDown={onThumbPointerDown}
          className="fixed z-[55] w-2 cursor-pointer rounded-full bg-[var(--accent)] hover:bg-[var(--accent-soft)]"
          style={{ top: thumb.top, right: 3, height: thumb.height }}
          aria-hidden
        />
      )}

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition-all duration-300 sm:bottom-8 sm:right-8 ${
          visible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
        aria-label="Back to top"
        tabIndex={visible ? 0 : -1}
      >
        <svg
          className="absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 48 48"
          aria-hidden
        >
          <circle
            cx="24"
            cy="24"
            r={RING_R}
            fill="none"
            stroke="color-mix(in oklab, var(--border) 80%, transparent)"
            strokeWidth="2.5"
          />
          <circle
            cx="24"
            cy="24"
            r={RING_R}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={RING_C}
            strokeDashoffset={dashOffset}
            className="transition-[stroke-dashoffset] duration-75 ease-out"
          />
        </svg>
        <span className="relative text-sm font-bold text-[var(--accent)]" aria-hidden>
          ↑
        </span>
      </button>
    </>
  )
}
