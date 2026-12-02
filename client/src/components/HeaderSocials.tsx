import { socialLinks } from '@/lib/content/socials'
import { SocialIcon } from '@/components/SocialIcon'

const headerIds = ['linkedin', 'x', 'github'] as const

export function HeaderSocials() {
  const items = socialLinks.filter((s) =>
    (headerIds as readonly string[]).includes(s.id)
  )

  return (
    <div className="hidden items-center gap-1 md:flex">
      {items.map((social) => (
        <a
          key={social.id}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--muted)] transition hover:text-[var(--accent)]"
        >
          <SocialIcon id={social.id} />
        </a>
      ))}
    </div>
  )
}
