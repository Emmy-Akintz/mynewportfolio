import Image from 'next/image'
import { podcastLinks } from '@/lib/content/podcast'
import { ContactCTA } from '@/components/ContactCTA'
import { PodcastMediaSwitcher } from '@/components/PodcastMediaSwitcher'
import { FadeIn } from '@/components/Motion'

export function PodcastWorld() {
  return (
    <div className="space-y-16">
      <FadeIn>
        <section className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)]">
            <Image
              src="/logos/podcast.png"
              alt="The Emmy Akintz Show"
              width={72}
              height={72}
              className="h-16 w-16 object-contain"
            />
          </div>
          <h2 className="text-3xl font-bold text-[var(--text)]">The Emmy Akintz Show</h2>
          <p className="mt-4 text-[var(--muted)]">
            Conversations, stories, and ideas — available on YouTube and Spotify.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={podcastLinks.youtubePlaylist}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              Open YouTube
            </a>
            <a
              href={podcastLinks.spotify}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              Open Spotify
            </a>
            <a
              href={podcastLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              Instagram
            </a>
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={0.08}>
        <PodcastMediaSwitcher />
      </FadeIn>

      <FadeIn>
        <ContactCTA />
      </FadeIn>
    </div>
  )
}
