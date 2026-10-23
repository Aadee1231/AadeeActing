import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import projects from '@/content/projects.json'

const EASE = [0.16, 1, 0.3, 1]
const p = projects.find((x) => x.featured)
const play = p?.links?.find((l) => l.href.startsWith('http') && !l.href.includes('github'))

export default function FeaturedBuild() {
  const { ref, show } = useRevealed(0.2)
  if (!p) return null

  return (
    <section ref={ref} className="hu-wrap hu-section !pt-6" data-world="build" aria-label="Featured build">
      <motion.div
        className="relative overflow-hidden border hu-line"
        initial={{ opacity: 0, y: 30 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        {/* backdrop image + scrim */}
        <img
          src={p.images?.[1] || p.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, var(--hu-ink) 25%, rgba(8,8,13,0.72) 60%, rgba(8,8,13,0.5)),' +
              'linear-gradient(to top, var(--hu-ink) 6%, transparent 50%)',
          }}
          aria-hidden="true"
        />

        <div className="relative grid gap-6 p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="hu-label text-[var(--hu-build)]">featured build — {p.status.toLowerCase()}</p>
            <h2 className="hu-display mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{p.title}</h2>
            <p className="hu-serif mt-1.5 text-xl italic text-[var(--hu-ember)] md:text-2xl">{p.tagline?.toLowerCase()}</p>
            <p className="hu-dim mt-4 max-w-[52ch] text-sm leading-relaxed md:text-base">{p.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack?.slice(0, 5).map((s) => <li key={s} className="hu-chip !border-[rgba(92,225,230,0.3)] !bg-[rgba(92,225,230,0.07)] !text-[#a8ecf0]">{s}</li>)}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              {play && (
                <a href={play.href} target="_blank" rel="noreferrer" className="hu-btn-steel !bg-[var(--hu-build)]">
                  Play now ↗
                </a>
              )}
              <Link to={`/builds/${p.slug}`} className="hu-btn-line !border-[rgba(92,225,230,0.4)] hover:!border-[var(--hu-build)] hover:!text-[var(--hu-build)]">
                View project →
              </Link>
            </div>
          </div>

          <div className="hu-frame hidden aspect-[16/9] overflow-hidden sm:block">
            <img src={p.image} alt={`${p.title} gameplay`} className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
