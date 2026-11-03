import { motion, useReducedMotion } from 'framer-motion'
import Universe from '@/components/Universe'
import about from '@/content/about.json'

const EASE = [0.16, 1, 0.3, 1]
const h = about.hero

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

export default function AboutHero() {
  const reduce = useReducedMotion()
  return (
    <section className="relative overflow-hidden" aria-label="About Aadee">
      <Universe />
      <div className="hu-wrap relative z-10 pb-10 pt-12 sm:pt-16 lg:pb-14">
        <Line delay={0.1} className="hu-label text-[var(--hu-ember)]">
          {h.kicker}
        </Line>

        <h1 className="mt-5">
          <Line
            delay={0.22}
            className="hu-serif pb-[0.06em] text-[10vw] italic leading-[1.14] text-[var(--hu-paper)] sm:text-6xl lg:text-[4.4rem]"
          >
            {h.line1}
          </Line>
          <Line
            delay={0.36}
            className="hu-display text-[9vw] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.9rem]"
          >
            {h.line2.toUpperCase()}
          </Line>
        </h1>

        <motion.p
          className="hu-dim mt-6 max-w-[54ch] leading-relaxed"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          {h.intro}
        </motion.p>

        {/* index-card facts */}
        <motion.dl
          className="mt-8 grid max-w-3xl grid-cols-2 gap-px border hu-line bg-[var(--hu-line)] sm:grid-cols-4"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
          aria-label="Quick facts"
        >
          {h.facts.map((f) => (
            <div key={f.k} className="bg-[var(--hu-ink)] px-4 py-3">
              <dt className="hu-label text-[var(--hu-faint)]">{f.k}</dt>
              <dd className="mt-1.5 text-sm font-medium text-[var(--hu-paper)]">{f.v}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* editorial triptych — grounded figures with captions, not a collage */}
      <div className="hu-wrap relative z-10 pb-14 lg:pb-20">
        <div className="grid grid-cols-[1fr_1.25fr_1fr] items-end gap-3 sm:gap-5">
          <motion.figure
            className="self-center"
            initial={reduce ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
          >
            <div className="hu-frame -rotate-2">
              <img src={h.frames[1].src} alt={h.frames[1].alt} className="aspect-[4/5] w-full object-cover" />
            </div>
            <figcaption className="hu-label mt-2.5 text-center text-[0.58rem] text-[var(--hu-faint)]">
              {h.frames[1].caption}
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={reduce ? false : { opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease: EASE }}
          >
            <div className="hu-frame">
              <img
                src={h.frames[0].src}
                alt={h.frames[0].alt}
                className="aspect-[3/4] w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <figcaption className="hu-label mt-2.5 text-center text-[0.58rem] text-[var(--hu-faint)]">
              {h.frames[0].caption}
            </figcaption>
          </motion.figure>

          <motion.figure
            className="self-center"
            initial={reduce ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          >
            <div className="hu-frame rotate-2">
              <img src={h.frames[2].src} alt={h.frames[2].alt} className="aspect-[4/5] w-full object-cover" />
            </div>
            <figcaption className="hu-label mt-2.5 text-center text-[0.58rem] text-[var(--hu-faint)]">
              {h.frames[2].caption}
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
