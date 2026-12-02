'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useProfileTheme } from '@/components/providers/ProfileThemeProvider'
import { logProfileVisit } from '@/components/VisitBeacon'
import { profileMeta, type ProfileId } from '@/lib/themes'
import type { VisitStats } from '@/lib/analytics'
import type { Book } from '@/lib/content/books'
import { SoftwareWorld } from '@/components/worlds/SoftwareWorld'
import { MusicWorld } from '@/components/worlds/MusicWorld'
import { PodcastWorld } from '@/components/worlds/PodcastWorld'
import { ProfileLogoMark } from '@/components/ProfileLogoMark'
import { HobbiesStrip } from '@/components/HobbiesStrip'
import { FadeIn } from '@/components/Motion'

const order: ProfileId[] = ['software', 'music', 'podcast']

export function ProfileExperience({
  stats,
  books,
}: {
  stats: VisitStats
  books: Book[]
}) {
  const { unlocked, activeProfile, unlock, setProfile } = useProfileTheme()
  const [compact, setCompact] = useState(false)
  const [pulseKey, setPulseKey] = useState(0)
  const [visitBonus, setVisitBonus] = useState<Record<ProfileId, number>>({
    software: 0,
    music: 0,
    podcast: 0,
  })
  const gateRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const byProfile = {
    software: stats.byProfile.software + visitBonus.software,
    music: stats.byProfile.music + visitBonus.music,
    podcast: stats.byProfile.podcast + visitBonus.podcast,
  }

  useEffect(() => {
    const onScroll = () => {
      if (!unlocked) {
        setCompact(false)
        return
      }
      setCompact(window.scrollY > 220)
    }
    const raf = requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [unlocked])

  const handleSelect = async (profile: ProfileId) => {
    if (!unlocked) unlock(profile)
    else setProfile(profile)
    setPulseKey((k) => k + 1)
    const counted = await logProfileVisit(profile)
    if (counted) {
      setVisitBonus((prev) => ({ ...prev, [profile]: prev[profile] + 1 }))
    }
    requestAnimationFrame(() => {
      document.getElementById('world')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <>
      <AnimatePresence>
        {unlocked && compact && (
          <motion.div
            initial={reduceMotion ? false : { y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { y: -40, opacity: 0 }}
            className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--bg)_88%,transparent)] backdrop-blur-md"
          >
            <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4 py-2">
              {order.map((id) => {
                const meta = profileMeta[id]
                const active = activeProfile === id
                return (
                  <motion.button
                    key={`${id}-${active ? pulseKey : 0}`}
                    type="button"
                    onClick={() => handleSelect(id)}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
                      active
                        ? 'border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_20%,transparent)]'
                        : 'border-[var(--border)] hover:border-[var(--accent)]'
                    }`}
                    aria-label={`Switch to ${meta.shortLabel}`}
                    title={`${meta.shortLabel} · ${byProfile[id].toLocaleString()} visits`}
                    animate={
                      active && !reduceMotion
                        ? { boxShadow: ['0 0 0 0 rgba(0,0,0,0)', '0 0 0 8px color-mix(in oklab, var(--accent) 25%, transparent)', '0 0 0 0 rgba(0,0,0,0)'] }
                        : undefined
                    }
                    transition={{ duration: 0.7 }}
                  >
                    <ProfileLogoMark
                      profile={id}
                      size={28}
                      className={id === 'music' ? 'text-[var(--accent)]' : ''}
                    />
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section ref={gateRef} className="mx-auto w-full max-w-6xl px-4 pb-10 pt-6 sm:px-6">
        <div className="text-center">
          <motion.h1
            className="text-4xl font-bold tracking-tight text-[var(--text)] sm:text-6xl md:text-7xl"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Ayomide Akintan
          </motion.h1>
          <p className="mt-4 text-sm text-[var(--muted)] sm:text-base">
            Software Engineer • Musician • Podcast Host
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {order.map((id) => {
            const meta = profileMeta[id]
            const selected = unlocked && activeProfile === id
            return (
              <motion.button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                whileHover={reduceMotion ? undefined : { y: -6, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className={`group flex min-h-[280px] flex-col rounded-3xl border p-6 text-left transition ${
                  selected
                    ? 'border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_12%,var(--surface))]'
                    : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]'
                }`}
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] ${
                    id === 'music' ? 'text-[var(--accent)]' : ''
                  }`}
                >
                  <ProfileLogoMark profile={id} size={36} />
                </div>
                <h2 className="text-xl font-semibold text-[var(--text)]">{meta.label}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                  {meta.tagline}
                </p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[var(--accent)]">
                    {meta.cta} →
                  </span>
                  <span className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs text-[var(--muted)]">
                    {byProfile[id].toLocaleString()} visits
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>

        {!unlocked && (
          <div className="mt-10 flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)]">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <p className="max-w-md text-sm text-[var(--muted)]">
              Kindly pick an interest to unlock the hidden pages
            </p>
          </div>
        )}
      </section>

      <AnimatePresence mode="wait">
        {unlocked && (
          <motion.section
            id="world"
            key={activeProfile}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6"
          >
            {activeProfile === 'software' && <SoftwareWorld />}
            {activeProfile === 'music' && <MusicWorld />}
            {activeProfile === 'podcast' && <PodcastWorld />}
            <div className="mt-16">
              <FadeIn>
                <HobbiesStrip books={books} />
              </FadeIn>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {!unlocked && (
        <div className="mx-auto max-w-6xl px-4 pb-16 text-center sm:px-6">
          <p className="text-sm text-[var(--muted)]">
            Looking for a quick hello?{' '}
            <Link href="#contact" className="text-[var(--accent)] underline-offset-2 hover:underline">
              Get in touch
            </Link>
          </p>
        </div>
      )}
    </>
  )
}
