'use client'

import { useState } from 'react'
import { podcastLinks } from '@/lib/content/podcast'

type Platform = 'youtube' | 'spotify'

const YOUTUBE_EMBED =
  'https://www.youtube.com/embed/videoseries?list=PLvsy2iopDlkcXeyTVKZP4r3l5_tfOZgxi'
const SPOTIFY_EMBED =
  'https://open.spotify.com/embed/show/5tDrzpzOHib3iVfVgXpyzF?utm_source=generator'

export function PodcastMediaSwitcher() {
  const [platform, setPlatform] = useState<Platform>('spotify')

  return (
    <div className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <PlatformCard
          active={platform === 'youtube'}
          label="YouTube"
          title="The Emmy Akintz Show — Episode playlist"
          description="Browse the full YouTube playlist for conversations and stories."
          openHref={podcastLinks.youtubePlaylist}
          onSelect={() => setPlatform('youtube')}
        />
        <PlatformCard
          active={platform === 'spotify'}
          label="Spotify"
          title="Listen on Spotify"
          description="Catch The Emmy Akintz Show wherever you stream podcasts."
          openHref={podcastLinks.spotify}
          onSelect={() => setPlatform('spotify')}
        />
      </div>

      <section className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4">
          <h3 className="font-semibold text-[var(--text)]">
            {platform === 'youtube' ? 'YouTube player' : 'Spotify player'}
          </h3>
          <a
            href={platform === 'youtube' ? podcastLinks.youtubePlaylist : podcastLinks.spotify}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-medium text-[var(--accent)] hover:underline"
          >
            Open →
          </a>
        </div>
        {platform === 'youtube' ? (
          <div className="aspect-video w-full bg-[var(--surface-2)]">
            <iframe
              className="h-full w-full"
              src={YOUTUBE_EMBED}
              title="The Emmy Akintz Show on YouTube"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <iframe
            className="h-[232px] w-full"
            src={SPOTIFY_EMBED}
            title="The Emmy Akintz Show on Spotify"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        )}
      </section>
    </div>
  )
}

function PlatformCard({
  active,
  label,
  title,
  description,
  openHref,
  onSelect,
}: {
  active: boolean
  label: string
  title: string
  description: string
  openHref: string
  onSelect: () => void
}) {
  return (
    <div
      className={`rounded-2xl border p-6 transition ${
        active
          ? 'border-[var(--accent)] bg-[color-mix(in_oklab,var(--accent)_12%,var(--surface))]'
          : 'border-[var(--border)] bg-[var(--surface)]'
      }`}
    >
      <button type="button" onClick={onSelect} className="w-full text-left">
        <p className="text-xs uppercase tracking-wide text-[var(--accent)]">{label}</p>
        <h3 className="mt-2 text-lg font-semibold text-[var(--text)]">{title}</h3>
        <p className="mt-3 text-sm text-[var(--muted)]">{description}</p>
      </button>
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onSelect}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            active
              ? 'bg-[var(--accent)] text-[var(--bg)]'
              : 'border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]'
          }`}
        >
          {active ? 'Playing here' : 'Show here'}
        </button>
        <a
          href={openHref}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Open →
        </a>
      </div>
    </div>
  )
}
