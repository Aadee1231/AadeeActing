import { Link } from 'react-router-dom'
import projects from '@/content/projects.json'

export default function Builds() {
  return (
    <section className="section">
      <h1 className="title">Builds</h1>
      <p className="subtitle mt-2">Software, games, apps, and experiments.</p>

      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <Link key={p.slug} to={`/builds/${p.slug}`} className="card p-5 text-left">
            <p className="text-xs text-neutral-400">{p.kind}</p>
            <h2 className="font-medium text-lg mt-1">{p.title}</h2>
            <p className="text-neutral-400 text-sm mt-1">{p.summary}</p>
            <p className="text-neutral-500 text-xs mt-3">{p.status}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
