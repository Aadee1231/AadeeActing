import { Link } from 'react-router-dom'
import site from '@/content/site.json'

const sections = [
  { to: '/builds', label: 'Builds', desc: 'Software, games, apps & experiments' },
  { to: '/acting', label: 'Acting', desc: 'Headshots, reel, credits & training' },
  { to: '/work', label: 'Work', desc: 'Professional experience' },
  { to: '/create', label: 'Create', desc: 'Content & personal projects' },
  { to: '/about', label: 'About', desc: 'The whole story' },
  { to: '/contact', label: 'Contact', desc: 'Get in touch' },
]

export default function Home() {
  return (
    <section className="section">
      <h1 className="title-home">{site.name}</h1>
      <p className="subtitle mt-3">Engineer • Actor • Creator</p>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map((s) => (
          <Link key={s.to} to={s.to} className="card p-5 text-left">
            <h2 className="font-medium text-lg">{s.label}</h2>
            <p className="text-neutral-400 text-sm mt-1">{s.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
