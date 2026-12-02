import { connectMongo } from '@/lib/mongodb'
import { Visit } from '@/lib/models/Visit'
import type { ProfileId } from '@/lib/themes'

export type VisitStats = {
  siteTotal: number
  byProfile: Record<ProfileId, number>
  recentByDay: { date: string; site: number; software: number; music: number; podcast: number }[]
}

export async function getVisitStats(): Promise<VisitStats> {
  const empty: VisitStats = {
    siteTotal: 0,
    byProfile: { software: 0, music: 0, podcast: 0 },
    recentByDay: [],
  }

  try {
    await connectMongo()

    const [siteTotal, software, music, podcast] = await Promise.all([
      Visit.countDocuments({ type: 'site' }),
      Visit.countDocuments({ type: 'profile', profile: 'software' }),
      Visit.countDocuments({ type: 'profile', profile: 'music' }),
      Visit.countDocuments({ type: 'profile', profile: 'podcast' }),
    ])

    const since = new Date()
    since.setDate(since.getDate() - 13)
    since.setHours(0, 0, 0, 0)

    const recent = await Visit.find({ createdAt: { $gte: since } })
      .select('type profile createdAt')
      .lean()

    const dayMap = new Map<
      string,
      { date: string; site: number; software: number; music: number; podcast: number }
    >()

    for (let i = 0; i < 14; i++) {
      const d = new Date(since)
      d.setDate(since.getDate() + i)
      const key = d.toISOString().slice(0, 10)
      dayMap.set(key, { date: key, site: 0, software: 0, music: 0, podcast: 0 })
    }

    for (const row of recent) {
      const key = new Date(row.createdAt).toISOString().slice(0, 10)
      const bucket = dayMap.get(key)
      if (!bucket) continue
      if (row.type === 'site') bucket.site += 1
      if (row.type === 'profile' && row.profile) {
        const profile = row.profile as ProfileId
        bucket[profile] += 1
      }
    }

    return {
      siteTotal,
      byProfile: { software, music, podcast },
      recentByDay: Array.from(dayMap.values()),
    }
  } catch {
    return empty
  }
}
