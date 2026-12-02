export type ProfileId = 'software' | 'music' | 'podcast'
export type ColorMode = 'dark' | 'light'

export const PROFILES: ProfileId[] = ['software', 'music', 'podcast']

export const profileMeta: Record<
  ProfileId,
  {
    id: ProfileId
    label: string
    shortLabel: string
    tagline: string
    cta: string
    logo: string
    accent: string
    accentSoft: string
  }
> = {
  software: {
    id: 'software',
    label: 'Software Engineering',
    shortLabel: 'Software',
    tagline: 'Web & mobile apps — from offline-first React Native to full-stack Next.js.',
    cta: 'View Projects',
    logo: '/logos/software.png',
    accent: '#2DD4BF',
    accentSoft: '#14B8A6',
  },
  music: {
    id: 'music',
    label: 'Music',
    shortLabel: 'Music',
    tagline: 'Original music, covers, and the Emmy Akintz sound.',
    cta: 'Listen Now',
    logo: '/logos/music.svg', // rendered via MusicLogo with accent color
    accent: '#F5B942',
    accentSoft: '#E8A017',
  },
  podcast: {
    id: 'podcast',
    label: 'emmy-akintz Podcast',
    shortLabel: 'Podcast',
    tagline: 'The Emmy Akintz Show — conversations that stick.',
    cta: 'Watch Episodes',
    logo: '/logos/podcast.png',
    accent: '#1FA35A',
    accentSoft: '#0B7A3E',
  },
}

export function getThemeVars(profile: ProfileId, mode: ColorMode) {
  const accent = profileMeta[profile].accent
  const accentSoft = profileMeta[profile].accentSoft

  if (mode === 'light') {
    return {
      '--accent': accent,
      '--accent-soft': accentSoft,
      '--bg': '#F7F7F5',
      '--surface': '#FFFFFF',
      '--surface-2': '#EEEEEA',
      '--text': '#121212',
      '--muted': '#5C5C5C',
      '--border': 'rgba(0,0,0,0.12)',
    } as const
  }

  return {
    '--accent': accent,
    '--accent-soft': accentSoft,
    '--bg': '#0B0B0C',
    '--surface': '#151517',
    '--surface-2': '#1E1E22',
    '--text': '#F3F3F3',
    '--muted': '#A0A0A8',
    '--border': 'rgba(255,255,255,0.12)',
  } as const
}
