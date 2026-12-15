import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

// three productions we have verified photography for — the rest form the list
const FEATURED = [
  {
    match: 'Around the World in 80 Days',
    image: '/media/acting/around80.jpg',
    alt: 'Aadee as Passepartout in Around the World in 80 Days',
  },
  {
    match: 'Matilda',
    image: '/media/acting/matilda.jpg',
    alt: 'Aadee as Rudolpho in Matilda: The Musical',
  },
  {
    match: 'Little Women',
    image: '/media/acting/laurie.jpg',
    alt: 'Aadee as Laurie in Little Women',
  },
]

function badge(text) {
  const t = (text || '').toLowerCase()
  if (/screen|film/.test(t)) return { label: 'Screen', cls: 'text-[#c7d2fe]' }
  if (/\blead\b/.test(t) && /comed/.test(t)) return { label: 'Lead · Comedic', cls: 'text-[#f0b8a0]' }
  if (/\bco[-\s]?lead\b/.test(t)) return { label: 'Co-Lead', cls: 'text-[#a8ecf0]' }
  if (/\blead\b/.test(t)) return { label: 'Lead', cls: 'text-[var(--hu-perform)]' }
  if (/support/.test(t)) return { label: 'Supporting', cls: 'text-[#e0c48f]' }
  if (/comed/.test(t)) return { label: 'Comedic', cls: 'text-[#f0b8a0]' }
  return null
}

const isFeatured = (c) => FEATURED.some((f) => c.title.startsWith(f.match))

export default function ActingCredits() {
  const { ref, show } = useRevealed(0.15)
  const [open, setOpen] = useState(null)
  const reduce = useReducedMotion()
  const credits = site.credits || []
  const featured = FEATURED.map((f) => ({
    ...f,
    credit: credits.find((c) => c.title.startsWith(f.match)),
  })).filter((f) => f.credit)
  const rest = credits.filter((c) => !isFeatured(c))

  return (
    <section id="credits" className="hu-wrap hu-section !pt-6" aria-label="Acting credits">
      <div ref={ref}>
        <motion.h2
          className="hu-h2"
          initial={{ opacity: 0, y: 24 }}
          animate={show ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: EASE }}
        >
          Selected credits
        </motion.h2>
        <p className="hu-dim mt-4 max-w-[56ch] text-sm leading-relaxed md:text-base">
          Stage and screen — leads, co-leads, and comedic turns. Tap a production for the role.
        </p>
      </div>

      {/* featured productions — image-forward */}
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {featured.map((f, i) => (
          <motion.figure
            key={f.match}
            className="hu-frame group overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: EASE }}
          >
            <div className="aspect-[3/4] overflow-hidden">
              <img
                src={f.image}
                alt={f.alt}
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <figcaption className="border-t hu-line bg-[var(--hu-ink-2)] px-4 py-3.5">
              <p className="text-sm font-medium leading-snug">{f.credit.title}</p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-[var(--hu-perform)]">
                {f.credit.year}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* the full filmography — expandable rows */}
      <ul className="mt-10 divide-y divide-[rgba(242,239,233,0.08)] border-t hu-line">
        {rest.map((c, i) => {
          const b = badge(c.year)
          const openRow = open === i
          return (
            <li key={c.title}>
              <button
                type="button"
                onClick={() => setOpen(openRow ? null : i)}
                aria-expanded={openRow}
                className="group flex w-full items-center justify-between gap-4 py-4 text-left"
              >
                <span className="min-w-0">
                  <span className="block truncate text-base font-medium text-[var(--hu-paper)] transition-colors group-hover:text-[var(--hu-perform)] sm:text-lg">
                    {c.title}
                  </span>
                  {b && (
                    <span className={`mt-0.5 block text-[0.68rem] uppercase tracking-[0.2em] ${b.cls}`}>
                      {b.label}
                    </span>
                  )}
                </span>
                <span className="hu-label shrink-0 text-[var(--hu-faint)] transition-transform group-hover:text-[var(--hu-perform)]">
                  {openRow ? 'less ↑' : 'role →'}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {openRow && (
                  <motion.div
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pr-4">
                      <p className="hu-dim max-w-[62ch] text-sm leading-relaxed">{c.role}</p>
                      {c.link && (
                        <Link to={c.link} className="hu-label mt-3 inline-flex border-b border-[var(--hu-perform)] pb-1 text-[var(--hu-perform)]">
                          watch the film →
                        </Link>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
