import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Clapperboard, ExternalLink } from 'lucide-react'
import videos from '@/content/videos.json'
import projects from '@/content/projects.json'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'building', label: 'Building in Public' },
  { id: 'cinematic', label: 'Cinematic' },
  { id: 'vlogs', label: 'Vlogs & BTS' },
  { id: 'ideas', label: 'Ideas' },
]

const isExternal = (h) => h && h.startsWith('http')
const live = (v) => v.status === 'published' && v.source

function Card({ v, big }) {
  const project = v.project ? projects.find((p) => p.slug === v.project) : null
  const inner = (
    <div className="hu-frame group relative h-full overflow-hidden" data-world="create">
      {v.thumbnail ? (
        <img src={v.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-[1.04]" loading="lazy" />
      ) : (
        <div className="absolute inset-0" style={{ background: 'radial-gradient(24rem 30rem at 70% 15%, color-mix(in srgb, var(--world) 14%, transparent), transparent 65%)' }} aria-hidden="true" />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,13,0.92)_0%,rgba(8,8,13,0.35)_55%,rgba(8,8,13,0.4)_100%)]" aria-hidden="true" />
      <div className="relative flex h-full flex-col justify-end p-5">
        <span className="hu-label text-[var(--hu-create)]">{v.platform} · {v.status}</span>
        <h3 className={`hu-display mt-2 font-semibold leading-[1.1] tracking-tight ${big ? 'text-xl sm:text-2xl' : 'text-lg'}`}>{v.title}</h3>
        <p className="hu-dim mt-1.5 text-sm leading-snug">{v.description}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="hu-label text-[var(--hu-paper)]">{live(v) ? 'watch →' : 'in the edit bay'}</span>
          {project && (
            <span className="hu-label text-[var(--hu-build)]">→ {project.title.toLowerCase()}</span>
          )}
        </div>
      </div>
    </div>
  )

  const aspect = v.format === 'vertical' ? 'aspect-[9/14]' : v.format === 'square' ? 'aspect-square' : 'aspect-video'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`${aspect} ${big ? 'sm:col-span-2 sm:aspect-[16/11]' : ''}`}
    >
      {live(v) ? (
        <a href={v.source} target="_blank" rel="noreferrer" className="block h-full" aria-label={`Watch ${v.title}`}>
          {inner}
        </a>
      ) : project ? (
        <Link to={`/builds/${project.slug}`} className="block h-full" aria-label={`${v.title} — see the project`}>
          {inner}
        </Link>
      ) : (
        <div className="h-full">{inner}</div>
      )}
    </motion.div>
  )
}

export default function FilmGallery() {
  const [filter, setFilter] = useState('all')
  const yt = site.socials?.youtube
  const visible = useMemo(
    () => videos.filter((v) => filter === 'all' || v.categories.includes(filter)),
    [filter]
  )
  const featured = videos.find((v) => v.featured)

  return (
    <section id="films" className="hu-wrap hu-section !pt-6" data-world="create" aria-label="Films">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="hu-h2">The films</h2>
          <p className="hu-dim mt-3 max-w-[54ch] text-sm leading-relaxed">
            The studio slate — cuts currently in the edit bay land here as they ship.
          </p>
        </div>
        {yt && (
          <a href={yt} target="_blank" rel="noreferrer" className="hu-label inline-flex items-center gap-1.5 border-b border-[var(--hu-create)] pb-1 text-[var(--hu-create)]">
            full channel <ExternalLink size={12} />
          </a>
        )}
      </div>

      {/* featured — the marquee slot */}
      {featured && (
        <div className="mt-8">
          <Card v={{ ...featured, format: 'horizontal' }} big />
        </div>
      )}

      {/* filters */}
      <div className="hu-strip mt-8 -mx-5 px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter videos">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`hu-display shrink-0 border px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
              filter === f.id
                ? 'border-[var(--hu-create)] bg-[rgba(232,121,249,0.1)] text-[var(--hu-create)]'
                : 'border-[var(--hu-line)] text-[var(--hu-dim)] hover:border-[rgba(232,121,249,0.4)] hover:text-[var(--hu-paper)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((v) => <Card key={v.id} v={v} />)}
        </AnimatePresence>
      </motion.div>

      <p className="hu-faint mt-8 flex items-center gap-2 text-xs">
        <Clapperboard size={13} aria-hidden="true" /> Vertical cuts are first-class here — made for the feed, framed for the big screen.
      </p>
    </section>
  )
}
