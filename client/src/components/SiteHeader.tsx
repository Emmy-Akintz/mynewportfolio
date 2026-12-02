import Link from 'next/link'
import { ThemeModeToggle } from '@/components/ThemeModeToggle'
import { ActiveProfileLogo } from '@/components/ActiveProfileLogo'
import { HeaderSocials } from '@/components/HeaderSocials'

export function SiteHeader({ siteVisits }: { siteVisits: number }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
      <Link href="/" className="flex items-center gap-2">
        <ActiveProfileLogo size={36} />
        <span className="hidden text-sm font-medium text-[var(--muted)] sm:inline">
          {siteVisits.toLocaleString()} visits
        </span>
      </Link>

      <p className="text-sm font-semibold tracking-wide text-[var(--text)] sm:text-base">
        Ayomide Akintan
      </p>

      <div className="flex items-center gap-2 sm:gap-3">
        <HeaderSocials />
        <ThemeModeToggle />
        <a
          href="#contact"
          className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg)] sm:px-4 sm:text-sm"
        >
          Get In Touch
        </a>
      </div>
    </header>
  )
}
