import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ProfileExperience } from '@/components/ProfileExperience'
import { connection } from 'next/server'
import { getVisitStats } from '@/lib/analytics'
import { loadBooks } from '@/lib/content/books'

export default async function HomePage() {
  await connection()
  const stats = await getVisitStats()
  const books = loadBooks()

  return (
    <>
      <SiteHeader siteVisits={stats.siteTotal} />
      <main className="flex-1">
        <ProfileExperience stats={stats} books={books} />
      </main>
      <SiteFooter stats={stats} />
    </>
  )
}
