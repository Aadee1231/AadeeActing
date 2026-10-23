import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Lock, Flag, Radio, Drama, Route, Gamepad2, ScanEye, Utensils, Trophy, Nfc, Wallet } from 'lucide-react'
import projects from '@/content/projects.json'

const EASE = [0.16, 1, 0.3, 1]

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'games', label: 'Games' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'ai', label: 'AI & Software' },
  { id: 'websites', label: 'Websites' },
  { id: 'experiments', label: 'Experiments' },
]

const ICONS = {
  roadstronaut: Gamepad2, staylock: Lock, arcfore: Flag, 'aqua-static': Radio,
  actcoach: Drama, pathway: Route, sightline: ScanEye, flavur: Utensils,
  goldenxi: Trophy, lockin: Nfc, tapspend: Wallet,
}

function Plate({ p, big }) {
  const Icon = ICONS[p.slug]
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-5 md:p-6" data-world="build">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(30rem 16rem at 85% 8%, color-mix(in srgb, var(--world) 14%, transparent), transparent 60%)' }} aria-hidden="true" />
      {Icon && <Icon className="relative h-6 w-6" style={{ color: 'var(--world)' }} strokeWidth={1.25} aria-hidden="true" />}
      <span className={`hu-display relative font-semibold leading-[1.08] tracking-tight ${big ? 'text-2xl md:text-3xl' : 'text-xl'}`}>{p.title}</span>
    </div>
  )
}

function Exhibit({ p, big }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={big ? 'sm:col-span-2' : ''}
    >
      <Link to={`/builds/${p.slug}`} className="group block" data-world="build">
        <div className="hu-frame aspect-[16/10] overflow-hidden">
          {p.image ? (
            <img src={p.image} alt={`${p.title} preview`} loading="lazy"
                 className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          ) : (
            <Plate p={p} big={big} />
          )}
        </div>
        <div className="mt-3.5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-[var(--hu-paper)] sm:text-lg">{p.title}</h3>
            <p className="hu-dim mt-0.5 line-clamp-2 text-sm leading-snug">{p.summary}</p>
            <p className="mt-2 text-[0.68rem] uppercase tracking-[0.18em] text-[var(--hu-faint)]">
              {p.kind} · <span className="text-[var(--hu-build)]">{p.status}</span>
            </p>
          </div>
          <span className="hu-label mt-1 shrink-0 text-[var(--hu-faint)] transition-colors group-hover:text-[var(--hu-build)]">open →</span>
        </div>
      </Link>
    </motion.div>
  )
}

export default function ProjectGallery() {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const visible = useMemo(
    () => projects.filter((p) => filter === 'all' || p.categories?.includes(filter)),
    [filter]
  )

  return (
    <section className="hu-wrap hu-section !pt-4" aria-label="Project gallery">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="hu-h2">The collection</h2>
        <p className="hu-faint text-xs tracking-wide">{visible.length} of {projects.length} exhibits</p>
      </div>

      {/* filters — touch-friendly, scrollable on small screens */}
      <div className="hu-strip mt-7 -mx-5 px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`hu-display shrink-0 border px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
              filter === f.id
                ? 'border-[var(--hu-build)] bg-[rgba(92,225,230,0.1)] text-[var(--hu-build)]'
                : 'border-[var(--hu-line)] text-[var(--hu-dim)] hover:border-[rgba(92,225,230,0.4)] hover:text-[var(--hu-paper)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <Exhibit key={p.slug} p={p} big={i === 0 && (p.featured || filter === 'all')} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
