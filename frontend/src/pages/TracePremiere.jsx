import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ExternalLink, Play, Share2 } from 'lucide-react'
import toast from 'react-hot-toast'
import films from '@/content/films.json'

const EASE = [0.16, 1, 0.3, 1]
const trace = films.find((film) => film.id === 'trace')
const nextFilm = films.find((film) => film.id === 'how-to-rule-the-world')

export default function TracePremiere() {
  useEffect(() => {
    document.title = 'Trace — Watch the Short Film | Aadee Chheda'
    const description = document.querySelector('meta[name="description"]')
    const previous = description?.getAttribute('content')
    description?.setAttribute('content', 'Watch Trace, the new short film featuring Aadee Chheda — streaming here and on YouTube.')
    return () => {
      if (description && previous) description.setAttribute('content', previous)
    }
  }, [])

  if (!trace) return null

  const shareUrl = 'https://aadeec.com/trace'
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      toast.success('Trace link copied')
    } catch {
      toast.error('Could not copy the link')
    }
  }

  return (
    <div className="hu relative min-h-[calc(100svh-4rem)] overflow-hidden" data-world="perform">
      <div
        className="absolute inset-0 scale-110 opacity-30 blur-3xl"
        style={{
          backgroundImage: `url(${trace.thumbnail})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[radial-gradient(55rem_30rem_at_76%_4%,rgba(232,180,95,0.18),transparent_62%),linear-gradient(to_bottom,rgba(8,8,13,0.68),var(--hu-ink)_92%)]" aria-hidden="true" />

      <main className="hu-wrap relative z-10 pb-20 pt-8 sm:pt-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <Link to="/acting" className="hu-label inline-flex items-center gap-2 text-[var(--hu-dim)] transition-colors hover:text-[var(--hu-perform)]">
            <ArrowLeft size={13} aria-hidden="true" /> acting portfolio
          </Link>
          <button type="button" onClick={copyLink} className="hu-label inline-flex items-center gap-2 text-[var(--hu-dim)] transition-colors hover:text-[var(--hu-perform)]">
            <Share2 size={13} aria-hidden="true" /> copy aadeec.com/trace
          </button>
        </motion.div>

        <div className="mt-12 grid items-end gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
          >
            <p className="hu-label text-[var(--hu-perform)]">the new short film</p>
            <h1 className="hu-serif mt-4 text-[24vw] italic leading-[0.9] text-[var(--hu-paper)] sm:text-8xl lg:text-[8.5rem]">
              Trace
            </h1>
            <p className="hu-label mt-5 text-[var(--hu-faint)]">
              {trace.type} · {trace.runtime} · {trace.year}
            </p>
            {trace.creditLine && (
              <p className="hu-faint mt-2 text-sm">{trace.creditLine}</p>
            )}
            <p className="hu-dim mt-6 max-w-[52ch] text-base leading-relaxed md:text-lg">
              Watch the full release here — or open it directly on YouTube.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#watch" className="hu-btn-gold">
                <Play size={15} aria-hidden="true" /> Watch now
              </a>
              <a href={trace.youtubeUrl} target="_blank" rel="noreferrer" className="hu-btn-line !border-[rgba(232,180,95,0.35)] hover:!border-[var(--hu-perform)] hover:!text-[var(--hu-perform)]">
                Open YouTube <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            id="watch"
            className="hu-frame scroll-mt-24 overflow-hidden border-[rgba(232,180,95,0.38)] shadow-[0_42px_110px_-38px_rgba(232,180,95,0.34)]"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: EASE }}
          >
            <div className="relative aspect-video bg-black">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${trace.youtubeId}?rel=0`}
                title="Watch Trace"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>

        {nextFilm && (
          <motion.section
            className="mt-16 border-t hu-line pt-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EASE }}
            aria-label="Also streaming"
          >
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <p className="hu-label text-[var(--hu-perform)]">also streaming</p>
                <h2 className="hu-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {nextFilm.title}
                </h2>
                <p className="hu-dim mt-2 max-w-[58ch] text-sm leading-relaxed">
                  {nextFilm.synopsis}
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/acting#films" className="hu-label border-b border-[var(--hu-perform)] pb-1 text-[var(--hu-perform)]">
                  watch in films →
                </Link>
                <a href={nextFilm.youtubeUrl} target="_blank" rel="noreferrer" className="hu-label inline-flex items-center gap-1.5 border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-perform)] hover:text-[var(--hu-perform)]">
                  YouTube <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </motion.section>
        )}
      </main>
    </div>
  )
}
