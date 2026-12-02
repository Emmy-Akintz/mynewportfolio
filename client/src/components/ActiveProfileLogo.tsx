'use client'

import Image from 'next/image'
import { useProfileTheme } from '@/components/providers/ProfileThemeProvider'
import { MusicLogo } from '@/components/MusicLogo'
import { profileMeta } from '@/lib/themes'

export function ActiveProfileLogo({ size = 36 }: { size?: number }) {
  const { unlocked, activeProfile } = useProfileTheme()
  const profile = unlocked ? activeProfile : 'software'
  const meta = profileMeta[profile]

  if (profile === 'music') {
    return (
      <span
        className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)]"
        style={{ width: size, height: size }}
      >
        <MusicLogo className="h-[60%] w-[60%]" />
      </span>
    )
  }

  return (
    <Image
      src={meta.logo}
      alt={meta.shortLabel}
      width={size}
      height={size}
      className="rounded-full object-cover"
      style={{ width: size, height: size }}
      priority
    />
  )
}
