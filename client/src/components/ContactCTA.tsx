import { personalInfo } from '@/lib/content/software'
import { socialLinks } from '@/lib/content/socials'
import { SocialIcon } from '@/components/SocialIcon'

export function ContactCTA() {
  return (
    <section
      id="contact"
      className="contact-glow rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-14 text-center transition"
    >
      <h2 className="text-3xl font-bold text-[var(--text)] sm:text-4xl">
        Let&apos;s Build Something Together
      </h2>
      <p className="mt-3 text-[var(--muted)]">Have a project in mind? I&apos;d love to hear about it.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${personalInfo.email}`}
          className="rounded-full border border-[var(--border)] bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90"
        >
          Get in Touch
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
        >
          LinkedIn
        </a>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
        >
          GitHub
        </a>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        {socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <SocialIcon id={social.id} />
          </a>
        ))}
      </div>
    </section>
  )
}
