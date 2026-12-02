import { experiences, personalInfo, projects } from '@/lib/content/software'
import { educationItems } from '@/lib/content/education'
import { ContactCTA } from '@/components/ContactCTA'
import { FloatingSkillsCloud } from '@/components/FloatingSkillsCloud'
import { ProjectsCarousel } from '@/components/ProjectsCarousel'
import { FadeIn } from '@/components/Motion'

export function SoftwareWorld() {
  const degree = educationItems.find((item) => item.kind === 'degree')
  const certs = educationItems.filter((item) => item.kind === 'certification')
  const schools = educationItems.filter((item) => item.kind === 'school')

  return (
    <div className="space-y-20">
      <FadeIn>
        <section className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-2xl text-[var(--accent)]">
            {'</>'}
          </div>
          <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {personalInfo.about}
          </p>
        </section>
      </FadeIn>

      <section>
        <FadeIn>
          <h2 className="text-center text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Skills & Experience
          </h2>
        </FadeIn>
        <FloatingSkillsCloud />

        <div className="mt-14 space-y-6">
          {experiences.map((exp, index) => (
            <FadeIn key={`${exp.company}-${exp.period}`} delay={index * 0.05}>
              <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)] sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[var(--text)]">{exp.company}</h3>
                  <p className="text-sm text-[var(--muted)]">{exp.period}</p>
                </div>
                <p className="mt-1 text-sm italic text-[var(--accent)]">{exp.role}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[var(--muted)]">
                  {exp.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section>
        <FadeIn>
          <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">
            Education & Certifications
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
            Formal study, professional training, and the credentials behind the craft.
          </p>
        </FadeIn>

        {degree && (
          <FadeIn>
            <article className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold text-[var(--text)]">{degree.title}</h3>
                <p className="text-sm text-[var(--muted)]">{degree.period}</p>
              </div>
              <p className="mt-1 text-sm italic text-[var(--accent)]">{degree.org}</p>
              <p className="mt-3 text-sm text-[var(--muted)]">{degree.details}</p>
            </article>
          </FadeIn>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {certs.map((cert, index) => (
            <FadeIn key={cert.title} delay={index * 0.04}>
              <article className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-[var(--text)]">{cert.title}</h3>
                  <p className="text-xs text-[var(--muted)]">{cert.period}</p>
                </div>
                <p className="mt-1 text-sm italic text-[var(--accent)]">{cert.org}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{cert.details}</p>
                {cert.link && (
                  <a
                    href={cert.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    {cert.link.label} →
                  </a>
                )}
              </article>
            </FadeIn>
          ))}
        </div>

        {schools.map((school) => (
          <FadeIn key={school.title}>
            <article className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--text)]">{school.title}</h3>
                <p className="text-xs text-[var(--muted)]">{school.period}</p>
              </div>
              <p className="mt-1 text-sm text-[var(--muted)]">
                {school.org}
                {school.link && (
                  <>
                    {' · '}
                    <a
                      href={school.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--accent)] hover:underline"
                    >
                      {school.link.label}
                    </a>
                  </>
                )}
              </p>
            </article>
          </FadeIn>
        ))}
      </section>

      <section>
        <FadeIn>
          <h2 className="text-2xl font-bold text-[var(--text)] sm:text-3xl">Projects Worked On</h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--muted)] sm:text-base">
            Building scalable applications with modern technologies. Specializing in full-stack
            development, mobile apps, and user-centric design.
          </p>
        </FadeIn>
        <ProjectsCarousel projects={projects} />
      </section>

      <FadeIn>
        <ContactCTA />
      </FadeIn>
    </div>
  )
}
