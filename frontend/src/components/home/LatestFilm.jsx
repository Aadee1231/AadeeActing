import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Play } from 'lucide-react'
import films from '@/content/films.json'

const EASE = [0.16, 1, 0.3, 1]
const film = films.find((f) => f.featured)

export default function LatestFilm() {
  const reduce = useReducedMotion()
  if (!film) return null

  return (
    <section className="relative border-y hu-line bg-[#0b0a10]" data-world="perform" aria-label="Latest film release">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(46rem 16rem at 88% 50%, rgba(232,180,95,0.12), transparent 62%)',
        }}
        aria-hidden="true"
      />
      <div className="hu-wrap relative grid gap-5 py-7 sm:py-9 lg:grid-cols-[0.42fr_0.58fr] lg:items-center lg:gap-9">
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -26 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <Link to="/trace" className="group block" aria-label="Watch Trace on the premiere page">
            <div className="hu-frame aspect-video overflow-hidden border-[rgba(232,180,95,0.3)]">
              <img
                src={film.thumbnail}
                alt="Trace film frame"
                className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                loading="lazy"
              />
            </div>
          </Link>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
        >
          <p className="hu-label text-[var(--hu-perform)]">latest screen release</p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h2 className="hu-serif text-5xl italic leading-none text-[var(--hu-paper)] sm:text-6xl">
              Trace
            </h2>
            <p className="hu-label text-[var(--hu-faint)]">{film.type} · {film.runtime}</p>
          </div>
          <p className="hu-dim mt-3 max-w-[54ch] text-sm leading-relaxed md:text-base">
            Aadee’s standout new screen release is streaming now — watch it on the
            premiere page without leaving the site.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link to="/trace" className="hu-btn-gold">
              <Play size={15} aria-hidden="true" /> Watch Trace
            </Link>
            <a
              href={film.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="hu-label inline-flex items-center gap-1.5 border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-perform)] hover:text-[var(--hu-perform)]"
            >
              YouTube <ExternalLink size={12} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
