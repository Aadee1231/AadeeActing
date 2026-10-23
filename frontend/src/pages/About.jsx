import { Link } from 'react-router-dom'
import site from '@/content/site.json'

export default function About() {
  return (
    <section className="section">
      <h1 className="title">About</h1>
      <p className="subtitle mt-3">{site.name} — engineer, actor, and creator.</p>
      <p className="mt-6 max-w-2xl text-neutral-300 leading-relaxed">
        A unified profile is in progress. Until then, explore{' '}
        <Link to="/builds" className="underline">Builds</Link> or the{' '}
        <Link to="/acting" className="underline">acting portfolio</Link>.
      </p>
    </section>
  )
}
