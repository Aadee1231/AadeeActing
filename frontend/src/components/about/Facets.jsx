import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import about from '@/content/about.json'

const EASE = [0.16, 1, 0.3, 1]
const { facets } = about

export default function Facets() {
  const reduce = useReducedMotion()
  return (
    <section className="relative border-t hu-line" aria-label="The four sides">
      <div className="hu-wrap hu-section">
        <motion.h2
          className="hu-h2"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {facets.heading.toUpperCase()}
        </motion.h2>
        <p className="hu-dim mt-4 max-w-[60ch] text-sm leading-relaxed md:text-base">{facets.sub}</p>

        {/* one connected grid — the sides share hairlines, not cards */}
        <div className="mt-12 grid grid-cols-1 gap-px border hu-line bg-[var(--hu-line)] sm:grid-cols-2 lg:grid-cols-4">
          {facets.items.map((f, i) => (
            <motion.div
              key={f.label}
              data-world={f.world}
              className="group flex flex-col bg-[var(--hu-ink)]"
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: EASE }}
            >
              {/* accent thread — all four lit, all connected */}
              <span className="block h-[3px] w-full" style={{ background: 'var(--world)' }} aria-hidden="true" />

              {f.image ? (
                <div className="hu-frame m-4 mb-0 border-0 shadow-none">
                  <img
                    src={f.image}
                    alt={f.imageAlt}
                    className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              ) : (
                /* the entrepreneur gets a ledger plate, not a stock photo */
                <div className="hu-frame m-4 mb-0 flex aspect-[5/4] flex-col justify-center gap-2 border-0 bg-[var(--hu-ink-2)] p-5 shadow-none">
                  <p className="hu-label" style={{ color: 'var(--world)' }}>est. charlotte</p>
                  <p className="hu-display text-sm font-semibold leading-snug tracking-[0.06em]">AADEE&nbsp;INC</p>
                  <p className="hu-faint text-xs leading-relaxed">apps · tools · 100K+ downloads</p>
                </div>
              )}

              <div className="flex flex-1 flex-col p-4 pt-4">
                <h3 className="hu-display text-sm font-semibold tracking-[0.1em]" style={{ color: 'var(--world)' }}>
                  {f.label.toUpperCase()}
                </h3>
                <p className="hu-dim mt-3 flex-1 text-sm leading-relaxed">{f.line}</p>
                <Link
                  to={f.to}
                  className="hu-label mt-5 inline-flex w-fit items-center gap-2 border-b pb-1 transition-colors"
                  style={{ borderColor: 'var(--world)', color: 'var(--world)' }}
                >
                  {f.cta} →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
