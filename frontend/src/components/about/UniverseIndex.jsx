import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Universe from '@/components/Universe'
import about from '@/content/about.json'

const EASE = [0.16, 1, 0.3, 1]
const { worlds, outro } = about

export default function UniverseIndex() {
  const reduce = useReducedMotion()
  return (
    <section className="relative overflow-hidden border-t hu-line" aria-label="Explore the universe">
      <Universe horizon={false} />
      <div className="hu-wrap relative z-10 hu-section">
        <motion.h2
          className="hu-h2"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {worlds.heading.toUpperCase()}
        </motion.h2>
        <p className="hu-dim mt-4 max-w-[52ch] text-sm leading-relaxed md:text-base">{worlds.sub}</p>

        {/* the index — a table of contents you can walk through */}
        <nav className="mt-10 border-t hu-line" aria-label="Site worlds">
          {worlds.items.map((w, i) => (
            <motion.div
              key={w.to}
              initial={reduce ? false : { opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
            >
              <Link
                to={w.to}
                data-world={w.world}
                className="group flex items-baseline gap-4 border-b hu-line py-5 transition-colors sm:gap-7 sm:py-6"
              >
                <span className="hu-num hu-label text-[var(--hu-faint)] transition-colors group-hover:text-[var(--world)]">
                  {w.num}
                </span>
                <span className="hu-display min-w-0 flex-1 truncate text-lg font-semibold tracking-[0.06em] text-[var(--hu-paper)] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl md:text-3xl">
                  {w.label.toUpperCase()}
                </span>
                <span className="hu-faint hidden text-xs sm:block">{w.line}</span>
                <span
                  className="hu-label text-[var(--hu-faint)] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--world)]"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* the invitation */}
        <motion.div
          className="mx-auto mt-16 max-w-2xl text-center md:mt-24"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <p className="hu-serif text-xl italic leading-relaxed text-[var(--hu-dim)] md:text-2xl">
            {outro.line}
          </p>
          <Link
            to="/contact"
            className="hu-display mt-8 inline-flex items-center bg-[var(--hu-paper)] px-7 py-3.5 text-[0.78rem] font-semibold tracking-[0.14em] text-[var(--hu-ink)] transition-transform hover:-translate-y-0.5"
          >
            SAY HELLO
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
