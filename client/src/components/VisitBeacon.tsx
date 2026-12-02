'use client'

import { useEffect } from 'react'
import type { ProfileId } from '@/lib/themes'

const SESSION_KEY = 'emmy-visit-session'

function getSessionId() {
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem(SESSION_KEY, id)
  }
  return id
}

async function postVisit(payload: {
  type: 'site' | 'profile'
  profile?: ProfileId
  sessionId: string
}): Promise<{ ok: boolean; deduped?: boolean }> {
  try {
    const res = await fetch('/api/visits', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) return { ok: false }
    return (await res.json()) as { ok: boolean; deduped?: boolean }
  } catch {
    return { ok: false }
  }
}

export function VisitBeacon() {
  useEffect(() => {
    const sessionId = getSessionId()
    const siteKey = `emmy-site-logged:${sessionId}`
    if (sessionStorage.getItem(siteKey)) return

    void (async () => {
      const result = await postVisit({ type: 'site', sessionId })
      if (result.ok) sessionStorage.setItem(siteKey, '1')
    })()
  }, [])

  return null
}

/** Returns true when this profile was newly counted for the session (not deduped / failed). */
export async function logProfileVisit(profile: ProfileId): Promise<boolean> {
  const sessionId = getSessionId()
  const key = `emmy-profile-logged:${profile}:${sessionId}`
  if (sessionStorage.getItem(key)) return false

  const result = await postVisit({ type: 'profile', profile, sessionId })
  if (!result.ok) return false

  sessionStorage.setItem(key, '1')
  return result.deduped !== true
}
