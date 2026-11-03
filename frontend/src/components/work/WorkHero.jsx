import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Universe from '@/components/Universe'
import professional from '@/content/professional.json'

const EASE = [0.16, 1, 0.3, 1]

function Line({ delay = 0, className = '', children }) {
  const reduce = useReducedMotion()
  return (
    <span className="hu-mask">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? false : { y: '112%' }}
        animate={reduce ? undefined : { y: '0%' }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const FACTS = [
  { k: 'Education', v: 'NC State — CS + Business’28' },
  { k: 'Scholarship', v: 'Park Scholar' },
  { k: 'Now', v: 'Lenovo · Flavur AI · NCSU OIT' },
  { k: 'Shipped', v: '100K+ cumulative app downloads' },
]

export default function WorkHero() {
  const r = professional.resume
  return (
    <section className="relative overflow-hidden" data-world="work">
      <Universe horizon={false} />
      <div className="hu-blueprint" aria-hidden="true" />

      <div className="hu-wrap relative z-10 grid gap-10 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:pb-24">
        <div>
          <Line delay={0.1} className="hu-label text-[var(--hu-work)]">
            professional — the work world
          </Line>

          <h1 className="mt-6">
            <Line delay={0.22} className="hu-display text-[9.4vw] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.6rem]">
              ENGINEERING
            </Line>
            <Line delay={0.36} className="hu-serif mt-1 pb-[0.06em] text-[13vw] italic leading-[1.15] text-[#c3d2e8] sm:text-6xl lg:text-[4.8rem]">
              ideas into reality.
            </Line>
          </h1>

          <motion.p
            className="hu-dim mt-6 max-w-[56ch] leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7 }}
          >
            {professional.intro}
          </motion.p>

          <motion.div
            className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
          >
            <a href={r.viewUrl} target="_blank" rel="noreferrer" className="hu-btn-steel">
              View résumé
            </a>
            <a href={r.viewUrl} download={r.downloadName} className="hu-btn-line">
              Download ↓
            </a>
            <a href="#case-studies" className="hu-btn-line">
              Technical projects
            </a>
            <Link to="/contact?type=engineering" className="hu-btn-line">
              Contact me
            </Link>
          </motion.div>
        </div>

        {/* quick-facts dossier plate — the recruiter's ten-second read */}
        <motion.aside
          className="border hu-line bg-[var(--hu-ink-2)]/80 backdrop-blur-sm"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
          aria-label="Quick facts"
        >
          <p className="hu-label border-b hu-line px-5 py-3 text-[var(--hu-faint)]">at a glance</p>
          <dl className="divide-y divide-[rgba(242,239,233,0.08)]">
            {FACTS.map((f) => (
              <div key={f.k} className="grid grid-cols-[6.5rem_1fr] gap-3 px-5 py-3.5">
                <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-[var(--hu-work)]">{f.k}</dt>
                <dd className="text-sm leading-snug text-[var(--hu-paper)]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </div>
    </section>
  )
}
