import { NextResponse } from 'next/server'
import { connectMongo } from '@/lib/mongodb'
import { Visit } from '@/lib/models/Visit'
import { PROFILES, type ProfileId } from '@/lib/themes'

function isProfile(value: unknown): value is ProfileId {
  return typeof value === 'string' && (PROFILES as string[]).includes(value)
}

let indexesSynced = false

async function ensureVisitIndexes() {
  if (indexesSynced) return
  try {
    await Visit.syncIndexes()
    indexesSynced = true
  } catch (indexError) {
    console.warn('[visits] syncIndexes:', indexError)
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const type = body.type === 'profile' ? 'profile' : body.type === 'site' ? 'site' : null
    const sessionId = typeof body.sessionId === 'string' ? body.sessionId.slice(0, 64) : undefined
    const profile = isProfile(body.profile) ? body.profile : undefined

    if (!type) {
      return NextResponse.json({ error: 'Invalid visit type' }, { status: 400 })
    }
    if (type === 'profile' && !profile) {
      return NextResponse.json({ error: 'Profile is required' }, { status: 400 })
    }

    await connectMongo()
    await ensureVisitIndexes()

    if (type === 'site') {
      if (!sessionId) {
        await Visit.create({ type: 'site' })
        return NextResponse.json({ ok: true, deduped: false })
      }

      const result = await Visit.updateOne(
        { type: 'site', sessionId },
        { $setOnInsert: { type: 'site', sessionId } },
        { upsert: true }
      )

      return NextResponse.json({
        ok: true,
        deduped: result.upsertedCount === 0,
      })
    }

    // profile visit — keyed by profile + session so each world can count once
    if (!sessionId) {
      await Visit.create({ type: 'profile', profile })
      return NextResponse.json({ ok: true, deduped: false })
    }

    const result = await Visit.updateOne(
      { type: 'profile', profile, sessionId },
      { $setOnInsert: { type: 'profile', profile, sessionId } },
      { upsert: true }
    )

    return NextResponse.json({
      ok: true,
      deduped: result.upsertedCount === 0,
    })
  } catch (error) {
    console.error('[visits] POST failed:', error)
    return NextResponse.json({ error: 'Unable to log visit' }, { status: 500 })
  }
}
