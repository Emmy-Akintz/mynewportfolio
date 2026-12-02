import type { VisitStats } from '@/lib/analytics'

export function SiteFooter({ stats }: { stats: VisitStats }) {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} Ayomide Akintan · Emmy_Akintz</p>
        <p>
          Site visits: <span className="text-[var(--text)]">{stats.siteTotal.toLocaleString()}</span>
          {' · '}
          Profiles:{' '}
          <span className="text-[var(--text)]">
            S {stats.byProfile.software} · M {stats.byProfile.music} · P {stats.byProfile.podcast}
          </span>
        </p>
      </div>
    </footer>
  )
}
