import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ContactCTA } from '@/components/ContactCTA'
import { FeedbackFormModal } from '@/components/FeedbackFormModal'
import { ProjectLikeButton } from '@/components/ProjectLikeButton'
import { ProjectPreview } from '@/components/ProjectPreview'
import { getProject, projects } from '@/lib/content/software'
import { connectMongo } from '@/lib/mongodb'
import { Feedback } from '@/lib/models/Feedback'
import { connection } from 'next/server'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: 'Project' }

  const images = project.previewImage
    ? [{ url: project.previewImage, alt: `${project.title} preview` }]
    : undefined

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/software/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Emmy_Akintz`,
      description: project.description,
      type: 'article',
      url: `/software/projects/${project.slug}`,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Emmy_Akintz`,
      description: project.description,
      images: project.previewImage ? [project.previewImage] : undefined,
    },
  }
}

async function getFeedback(slug: string) {
  try {
    await connectMongo()
    const items = await Feedback.find({ projectSlug: slug })
      .sort({ createdAt: -1 })
      .limit(50)
      .select('name message createdAt')
      .lean()
    return items.map((item) => ({
      name: item.name,
      message: item.message,
      createdAt: new Date(item.createdAt).toISOString(),
    }))
  } catch {
    return []
  }
}

export default async function ProjectPage({ params }: PageProps) {
  await connection()
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const feedback = await getFeedback(slug)

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link href="/" className="text-sm text-[var(--muted)] hover:text-[var(--accent)]">
            ← Back
          </Link>
          <p className="text-sm font-semibold text-[var(--text)]">Ayomide Akintan</p>
          <a
            href="#contact"
            className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold"
          >
            Get In Touch
          </a>
        </div>

        <div className="group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
          <ProjectPreview project={project} className="h-56" priority />
          <div className="p-6 sm:p-8">
            <h1 className="text-3xl font-bold text-[var(--text)]">{project.title}</h1>
            <p className="mt-2 text-[var(--muted)]">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border)] px-3 py-1 text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
              <ProjectLikeButton projectSlug={project.slug} />
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  Live site →
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  GitHub →
                </a>
              )}
            </div>
          </div>
        </div>

        {project.socialLinks && project.socialLinks.length > 0 && (
          <section className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6" aria-label={`${project.title} social media`}>
            <h2 className="text-lg font-semibold text-[var(--text)]">Follow {project.title}</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">Official project accounts and app listing.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.socialLinks.map((social) => (
                <a key={social.href} href={social.href} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]">
                  {social.label} · {social.handle} ↗
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold text-[var(--text)]">About This Project</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{project.about}</p>
        </section>

        <div className="mt-6">
          <FeedbackFormModal projectSlug={project.slug} initialFeedback={feedback} />
        </div>

        <div className="mt-16">
          <ContactCTA />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
