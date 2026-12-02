import Image from 'next/image'
import { MusicLogo } from '@/components/MusicLogo'
import { profileMeta, type ProfileId } from '@/lib/themes'

export function ProfileLogoMark({
  profile,
  size = 36,
  className = '',
}: {
  profile: ProfileId
  size?: number
  className?: string
}) {
  const meta = profileMeta[profile]

  if (profile === 'music') {
    return (
      <span
        className={`inline-flex items-center justify-center ${className}`}
        style={{ width: size, height: size, color: profileMeta.music.accent }}
      >
        <MusicLogo className="h-full w-full" />
      </span>
    )
  }

  return (
    <Image
      src={meta.logo}
      alt=""
      width={size}
      height={size}
      className={`object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
