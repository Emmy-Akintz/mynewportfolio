'use client'

import Link from 'next/link'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type TouchEvent,
} from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Project } from '@/lib/content/software'
import { ProjectPreview } from '@/components/ProjectPreview'

function wrapIndex(index: number, length: number) {
  return ((index % length) + length) % length
}

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const count = projects.length
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(0)
  const [hovering, setHovering] = useState(false)
  const [side, setSide] = useState<'prev' | 'next'>('next')
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [finePointer, setFinePointer] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setFinePointer(mq.matches)
    const onChange = () => setFinePointer(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const go = useCallback(
    (dir: 1 | -1) => {
      setDirection(dir)
      setActive((current) => wrapIndex(current + dir, count))
    },
    [count],
  )

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    setCursor({ x, y })
    setSide(x < rect.width / 2 ? 'prev' : 'next')
  }

  const onStageClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    if (target.closest('a, button')) return
    go(side === 'prev' ? -1 : 1)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
  }

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current == null) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 40) return
    go(delta < 0 ? 1 : -1)
  }

  if (count === 0) return null

  const prevIndex = wrapIndex(active - 1, count)
  const nextIndex = wrapIndex(active + 1, count)
  const current = projects[active]
  const displayNum = String(active + 1).padStart(2, '0')

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.96,
    }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.96,
    }),
  }

  return (
    <div className="mt-8">
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects carousel"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onPointerMove={onPointerMove}
        onClick={onStageClick}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={`relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 outline-none ${
          finePointer && hovering && !reduceMotion ? 'cursor-none' : ''
        }`}
      >
        <div className="relative mx-auto flex h-[min(520px,70vh)] max-w-6xl items-center justify-center px-4 sm:px-8">
          {/* Peek: previous */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 top-1/2 hidden w-[18%] -translate-y-1/2 scale-90 opacity-40 blur-[1px] lg:block"
          >
            <PeekCard project={projects[prevIndex]} index={prevIndex} />
          </div>

          {/* Peek: next */}
          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-1/2 hidden w-[18%] -translate-y-1/2 scale-90 opacity-40 blur-[1px] lg:block"
          >
            <PeekCard project={projects[nextIndex]} index={nextIndex} />
          </div>

          <div className="relative z-10 w-full max-w-4xl">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.article
                key={current.slug}
                custom={direction}
                variants={reduceMotion ? undefined : slideVariants}
                initial={reduceMotion ? false : 'enter'}
                animate="center"
                exit={reduceMotion ? undefined : 'exit'}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
                aria-roledescription="slide"
                aria-label={`${active + 1} of ${count}: ${current.title}`}
              >
                <div className="grid min-h-[420px] md:grid-cols-2">
                  <div className="flex flex-col p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[var(--accent)]">
                        NO. {displayNum}
                      </span>
                      <span className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                        {current.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                      {current.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                      {current.description}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        <span>{current.period}</span>
                      </div>
                      <span className="text-xs tabular-nums text-[var(--muted)]">
                        {active + 1} / {count}
                      </span>
                    </div>
                    <Link
                      href={`/software/projects/${current.slug}`}
                      className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--text)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:bg-[var(--accent)] hover:text-[var(--bg)]"
                      onClick={(event) => event.stopPropagation()}
                    >
                      View project
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                  <ProjectPreview
                    project={current}
                    bordered={false}
                    className="min-h-[220px] border-t border-[var(--border)] md:min-h-full md:border-l md:border-t-0"
                    priority={active === 0}
                  />
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {finePointer && hovering && !reduceMotion && (
          <div
            className="pointer-events-none absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
            style={{ left: cursor.x, top: cursor.y }}
          >
            <div className="rounded-full bg-[var(--text)] px-4 py-2 text-xs font-bold tracking-wide text-[var(--bg)] shadow-lg">
              <span className="text-[var(--accent)]">
                {side === 'prev' ? '‹ PREV' : 'NEXT ›'}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-center gap-3 sm:hidden">
        <button
          type="button"
          onClick={() => go(-1)}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)]"
          aria-label="Previous project"
        >
          ‹ Prev
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text)]"
          aria-label="Next project"
        >
          Next ›
        </button>
      </div>
    </div>
  )
}

function PeekCard({ project, index }: { project: Project; index: number }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="p-3">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[var(--accent)]">
          NO. {String(index + 1).padStart(2, '0')}
        </p>
        <p className="mt-1 truncate text-sm font-semibold text-[var(--text)]">{project.title}</p>
      </div>
      <ProjectPreview project={project} bordered={false} className="h-28" />
    </div>
  )
}
