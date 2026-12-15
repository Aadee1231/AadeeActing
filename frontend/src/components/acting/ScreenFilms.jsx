import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ExternalLink, Film, Play, Ticket } from 'lucide-react'
import YouTubeEmbed from '@/components/YouTubeEmbed'
import { useRevealed } from '@/hooks/useRevealed'
import films from '@/content/films.json'

const EASE = [0.16, 1, 0.3, 1]
const featured = films.find((film) => film.featured)
const secondary = films.filter((film) => !film.featured)

function Meta({ film }) {
  return (
    <div className="mt-3">
      <p className="hu-label text-[var(--hu-faint)]">
        {film.type} · {film.runtime} · {film.year}
      </p>
      {film.creditLine && (
        <p className="hu-faint mt-1.5 text-[0.72rem] tracking-wide">{film.creditLine}</p>
      )}
    </div>
  )
}

function OutboundLinks({ film, compact = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${compact ? 'mt-4' : 'mt-6'}`}>
      <a
        href={film.youtubeUrl}
        target="_blank"
        rel="noreferrer"
        className="hu-label inline-flex items-center gap-1.5 border-b border-[var(--hu-perform)] pb-1 text-[var(--hu-perform)]"
      >
        YouTube <ExternalLink size={12} />
      </a>
      {film.imdbUrl && (
        <a
          href={film.imdbUrl}
          target="_blank"
          rel="noreferrer"
          className="hu-label inline-flex items-center gap-1.5 border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-perform)] hover:text-[var(--hu-perform)]"
        >
          IMDb <ExternalLink size={12} />
        </a>
      )}
    </div>
  )
}

export default function ScreenFilms() {
  const { ref, show } = useRevealed(0.16)

  if (!featured) return null

  return (
    <section id="films" className="hu-wrap hu-section scroll-mt-24 !pt-6" aria-label="Screen films">
      <div ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <p className="hu-label flex items-center gap-2 text-[var(--hu-perform)]">
            <Film size={14} aria-hidden="true" /> new screen work
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h2 className="hu-h2">Films now streaming</h2>
              <p className="hu-dim mt-4 max-w-[56ch] text-sm leading-relaxed md:text-base">
                Two new screen credits are live — watch them here without leaving the site,
                or jump straight to YouTube.
              </p>
            </div>
            <Link to="/trace" className="hu-btn-gold">
              <Ticket size={15} aria-hidden="true" /> Trace premiere page
            </Link>
          </div>
        </motion.div>

        {/* TRACE — the marquee film */}
        <motion.article
          className="relative mt-10 overflow-hidden border border-[rgba(232,180,95,0.32)] bg-[var(--hu-ink-2)] shadow-[0_36px_90px_-36px_rgba(232,180,95,0.25)]"
          initial={{ opacity: 0, y: 34 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage: `url(${featured.thumbnail})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(34px)',
              transform: 'scale(1.08)',
            }}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(8,8,13,0.94),rgba(8,8,13,0.74)_48%,rgba(8,8,13,0.92))]" aria-hidden="true" />

          <div className="relative grid gap-0 lg:grid-cols-[1.35fr_0.65fr]">
            <div className="hu-frame border-0 lg:border-r lg:border-[rgba(232,180,95,0.22)]">
              <YouTubeEmbed
                videoId={featured.youtubeId}
                title={`Watch ${featured.title}`}
                thumbnail={featured.thumbnail}
                eager
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="hu-label text-[var(--hu-perform)]">{featured.eyebrow}</p>
              <h3 className="hu-serif mt-4 text-6xl italic leading-none text-[var(--hu-paper)] sm:text-7xl">
                {featured.title}
              </h3>
              <Meta film={featured} />
              <p className="hu-dim mt-5 text-sm leading-relaxed md:text-base">
                {featured.synopsis}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/trace" className="hu-btn-gold">
                  <Play size={15} aria-hidden="true" /> Open premiere
                </Link>
                <a href={featured.youtubeUrl} target="_blank" rel="noreferrer" className="hu-btn-line !border-[rgba(232,180,95,0.35)] hover:!border-[var(--hu-perform)] hover:!text-[var(--hu-perform)]">
                  YouTube <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
              <p className="hu-faint mt-6 text-xs leading-relaxed">
                Streaming now — best experienced full screen, sound on.
              </p>
            </div>
          </div>
        </motion.article>

        {/* additional release */}
        <div className="mt-8 grid gap-5">
          {secondary.map((film, index) => (
            <motion.article
              key={film.id}
              className="hu-frame grid overflow-hidden md:grid-cols-[0.95fr_1.05fr]"
              initial={{ opacity: 0, y: 28 }}
              animate={show ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.75, delay: 0.14 + index * 0.06, ease: EASE }}
            >
              <YouTubeEmbed
                videoId={film.youtubeId}
                title={`Watch ${film.title}`}
                thumbnail={film.thumbnail}
                eager
                className="h-full"
              />
              <div className="flex flex-col justify-center border-t hu-line p-5 sm:p-7 md:border-l md:border-t-0">
                <p className="hu-label text-[var(--hu-perform)]">{film.eyebrow}</p>
                <h3 className="hu-display mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                  {film.title}
                </h3>
                <Meta film={film} />
                <p className="hu-dim mt-4 text-sm leading-relaxed">
                  {film.synopsis}
                </p>
                <OutboundLinks film={film} compact />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
