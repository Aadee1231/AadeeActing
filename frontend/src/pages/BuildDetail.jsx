import { Link, useParams } from 'react-router-dom'
import projects from '@/content/projects.json'

const isExternal = (href) => href.startsWith('http')

export default function BuildDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <section className="section">
        <h1 className="title">Build not found</h1>
        <p className="subtitle mt-2">No project exists at this address yet.</p>
        <Link to="/builds" className="btn-ghost mt-6 inline-flex">Back to Builds</Link>
      </section>
    )
  }

  return (
    <section className="section">
      <p className="text-xs text-neutral-400">{project.kind}</p>
      <h1 className="title mt-1">{project.title}</h1>
      {project.tagline && (
        <p className="mt-2 text-brand-300">{project.tagline}</p>
      )}
      <p className="subtitle mt-3">{project.summary}</p>
      {project.detail && (
        <p className="mt-4 max-w-2xl text-neutral-400">{project.detail}</p>
      )}

      {project.image && (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="mt-8 w-full max-w-3xl rounded-2xl border border-white/10"
          loading="lazy"
        />
      )}

      <p className="mt-6 text-neutral-400">{project.status}</p>

      {project.links?.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={isExternal(l.href) ? 'btn-primary' : 'btn-ghost'}
              {...(isExternal(l.href) ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {l.label}{isExternal(l.href) ? ' ↗' : ''}
            </a>
          ))}
        </div>
      )}

      <Link to="/builds" className="mt-10 inline-block text-sm text-neutral-400 hover:text-white">
        ← All builds
      </Link>
    </section>
  )
}
