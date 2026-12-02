import Image from 'next/image'
import type { Project } from '@/lib/content/software'

export function ProjectPreview({
  project,
  className = 'h-40',
  priority = false,
  bordered = true,
}: {
  project: Project
  className?: string
  priority?: boolean
  bordered?: boolean
}) {
  const frame = bordered ? 'border-b border-[var(--border)]' : ''

  if (project.previewImage) {
    return (
      <div className={`relative overflow-hidden ${frame} ${className}`}>
        <Image
          src={project.previewImage}
          alt={`${project.title} homepage preview`}
          fill
          className="object-cover object-top transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority={priority}
        />
      </div>
    )
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${frame} ${className}`}
      style={{
        background:
          'linear-gradient(135deg, color-mix(in oklab, var(--accent) 28%, var(--surface-2)), var(--surface-2) 55%, color-mix(in oklab, var(--accent-soft) 18%, var(--bg)))',
      }}
    >
      <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,white_0,transparent_40%),radial-gradient(circle_at_80%_0%,var(--accent)_0,transparent_35%)]" />
      <span className="relative text-sm font-semibold tracking-wide text-[var(--text)]">
        {project.title}
      </span>
    </div>
  )
}
