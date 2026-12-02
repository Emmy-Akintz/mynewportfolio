'use client'

import { useEffect, useRef, useState } from 'react'
import { skills } from '@/lib/content/software'

type Body = {
  id: string
  x: number
  y: number
  vx: number
  vy: number
  w: number
  h: number
}

const SPEED = 24

function diagonalVelocity(seed: number) {
  const angles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4]
  const a = angles[seed % angles.length]
  const jitter = ((seed * 17) % 13) * 0.02
  return {
    vx: Math.cos(a + jitter) * SPEED,
    vy: Math.sin(a + jitter) * SPEED,
  }
}

export function FloatingSkillsCloud() {
  const containerRef = useRef<HTMLDivElement>(null)
  const pillRefs = useRef<(HTMLDivElement | null)[]>([])
  const bodiesRef = useRef<Body[]>([])
  const rafRef = useRef<number | null>(null)
  const lastRef = useRef<number>(0)
  const [ready, setReady] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const onChange = () => setReduceMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const init = () => {
      const rect = container.getBoundingClientRect()
      const cw = rect.width
      const ch = rect.height
      const cols = Math.ceil(Math.sqrt(skills.length))
      const gapX = cw / (cols + 1)
      const gapY = ch / (Math.ceil(skills.length / cols) + 1)

      bodiesRef.current = skills.map((skill, i) => {
        const el = pillRefs.current[i]
        const w = el?.offsetWidth || 100
        const h = el?.offsetHeight || 36
        const col = i % cols
        const row = Math.floor(i / cols)
        const vel = diagonalVelocity(i + 1)
        return {
          id: skill,
          x: Math.min(cw - w - 4, Math.max(4, gapX * (col + 1) - w / 2)),
          y: Math.min(ch - h - 4, Math.max(4, gapY * (row + 1) - h / 2)),
          vx: vel.vx,
          vy: vel.vy,
          w,
          h,
        }
      })

      bodiesRef.current.forEach((b, i) => {
        const el = pillRefs.current[i]
        if (el) {
          el.style.transform = `translate(${b.x}px, ${b.y}px)`
        }
      })
      setReady(true)
    }

    requestAnimationFrame(init)
  }, [])

  useEffect(() => {
    if (!ready || reduceMotion) return
    const container = containerRef.current
    if (!container) return

    lastRef.current = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - lastRef.current) / 1000)
      lastRef.current = now
      const cw = container.clientWidth
      const ch = container.clientHeight
      const bodies = bodiesRef.current

      for (const b of bodies) {
        b.x += b.vx * dt
        b.y += b.vy * dt

        if (b.x <= 0) {
          b.x = 0
          b.vx = Math.abs(b.vx)
        } else if (b.x + b.w >= cw) {
          b.x = cw - b.w
          b.vx = -Math.abs(b.vx)
        }
        if (b.y <= 0) {
          b.y = 0
          b.vy = Math.abs(b.vy)
        } else if (b.y + b.h >= ch) {
          b.y = ch - b.h
          b.vy = -Math.abs(b.vy)
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i]
          const b = bodies[j]
          if (
            a.x < b.x + b.w &&
            a.x + a.w > b.x &&
            a.y < b.y + b.h &&
            a.y + a.h > b.y
          ) {
            const overlapX = Math.min(a.x + a.w - b.x, b.x + b.w - a.x)
            const overlapY = Math.min(a.y + a.h - b.y, b.y + b.h - a.y)

            if (overlapX < overlapY) {
              const push = overlapX / 2 + 0.5
              if (a.x < b.x) {
                a.x -= push
                b.x += push
              } else {
                a.x += push
                b.x -= push
              }
              const avx = a.vx
              a.vx = b.vx
              b.vx = avx
              if (Math.sign(a.vx) === Math.sign(b.vx)) {
                a.vx = -a.vx
              }
            } else {
              const push = overlapY / 2 + 0.5
              if (a.y < b.y) {
                a.y -= push
                b.y += push
              } else {
                a.y += push
                b.y -= push
              }
              const avy = a.vy
              a.vy = b.vy
              b.vy = avy
              if (Math.sign(a.vy) === Math.sign(b.vy)) {
                a.vy = -a.vy
              }
            }

            a.x = Math.min(cw - a.w, Math.max(0, a.x))
            a.y = Math.min(ch - a.h, Math.max(0, a.y))
            b.x = Math.min(cw - b.w, Math.max(0, b.x))
            b.y = Math.min(ch - b.h, Math.max(0, b.y))
          }
        }
      }

      bodies.forEach((b, i) => {
        const el = pillRefs.current[i]
        if (el) el.style.transform = `translate(${b.x}px, ${b.y}px)`
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [ready, reduceMotion])

  return (
    <div className="skills-cloud relative left-1/2 mt-10 h-[340px] w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden sm:h-[420px]">
      <div className="skills-cloud-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="skills-cloud-fade pointer-events-none absolute inset-0 z-[1]" aria-hidden="true" />
      <div ref={containerRef} className="relative z-0 h-full w-full">
        {skills.map((skill, index) => (
          <div
            key={skill}
            ref={(el) => {
              pillRefs.current[index] = el
            }}
            className="absolute left-0 top-0 will-change-transform"
            style={
              reduceMotion
                ? {
                    left: `${8 + (index % 5) * 18}%`,
                    top: `${12 + Math.floor(index / 5) * 22}%`,
                  }
                : undefined
            }
          >
            <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[color-mix(in_oklab,var(--surface)_88%,transparent)] px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-sm sm:px-4 sm:py-2">
              <span className="text-[var(--accent)]">{'</>'}</span>
              <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-[var(--text)] sm:text-xs">
                {skill}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
