import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ProfileExperience } from '@/components/ProfileExperience'
import { connection } from 'next/server'
import { loadBooks } from '@/lib/content/books'

export default async function HomePage() {
  await connection()
  const books = loadBooks()

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <ProfileExperience books={books} />
      </main>
      <SiteFooter />
    </>
  )
}
