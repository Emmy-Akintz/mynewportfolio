import { musicHighlights, musicLinks, musicYouTube } from '@/lib/content/music'
import { ContactCTA } from '@/components/ContactCTA'
import { MusicLogo } from '@/components/MusicLogo'
import { FadeIn, HoverLift } from '@/components/Motion'

export function MusicWorld() {
  return (
    <div className="space-y-16">
      <FadeIn>
        <section className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
            <MusicLogo className="h-8 w-8" />
          </div>
          <h2 className="text-3xl font-bold text-[var(--text)]">Music</h2>
          <p className="mt-4 text-[var(--muted)]">
            This is the sound side of Emmy — originals, covers, and the vibe behind the screen.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={musicLinks.youtube}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90"
            >
              Listen on YouTube
            </a>
            <a
              href={musicLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              Instagram
            </a>
            <a
              href={musicLinks.threads}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              Threads
            </a>
          </div>
        </section>
      </FadeIn>

      <section className="grid gap-5 md:grid-cols-3">
        {musicHighlights.map((item, index) => (
          <FadeIn key={item.title} delay={index * 0.06}>
            <HoverLift>
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)]"
              >
                <h3 className="text-lg font-semibold text-[var(--text)]">{item.title}</h3>
                <p className="mt-3 text-sm text-[var(--muted)]">{item.description}</p>
                <p className="mt-6 text-sm font-medium text-[var(--accent)]">{item.cta} →</p>
              </a>
            </HoverLift>
          </FadeIn>
        ))}
      </section>

      <FadeIn>
        <section className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
            <div>
              <h3 className="font-semibold text-[var(--text)]">Latest on YouTube</h3>
              <p className="mt-1 text-xs text-[var(--muted)]">Newest uploads first — watch right here</p>
            </div>
            <a
              href={musicLinks.youtube}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              Open channel →
            </a>
          </div>
          <div className="aspect-video w-full bg-[var(--surface-2)]">
            <iframe
              className="h-full w-full"
              src={musicYouTube.embedSrc}
              title="Emmy Akintz Music — latest uploads"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <ContactCTA />
      </FadeIn>
    </div>
  )
}
