import { motion, useReducedMotion } from 'framer-motion'
import { Play } from 'lucide-react'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

// Cinematic hero — a theatrical backdrop rises like a curtain, the name
// enters masked, then a portrait plate lands. Mobile composes vertically.
export default function ActHero() {
  const reduce = useReducedMotion()

  return (
    <section id="home" className="relative overflow-hidden" data-world="perform">
      {/* backdrop — the stage itself */}
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <img
          src="/media/perform-wide.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-[center_30%] opacity-45"
          fetchPriority="high"
        />
        {/* theatrical light: warm stage wash + scrims for legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(52rem 30rem at 78% 12%, color-mix(in srgb, var(--world) 18%, transparent), transparent 62%),' +
              'linear-gradient(to top, var(--hu-ink) 8%, rgba(8,8,13,0.55) 45%, rgba(8,8,13,0.62)),' +
              'linear-gradient(100deg, rgba(8,8,13,0.85) 0%, rgba(8,8,13,0.25) 55%, rgba(8,8,13,0.4) 100%)',
          }}
          aria-hidden="true"
        />
      </motion.div>

      <div className="hu-wrap relative z-10 flex min-h-[calc(100svh-4rem)] flex-col justify-end pb-14 pt-16 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10 lg:pb-20">
        <div>
          <motion.p
            className="hu-label text-[var(--hu-perform)]"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            act i — the perform world
          </motion.p>

          <h1 className="mt-5 select-none">
            <span className="hu-mask">
              <motion.span
                className="hu-display block text-[13.5vw] font-semibold leading-[1.0] tracking-tight sm:text-7xl lg:text-[5.2rem]"
                initial={reduce ? false : { y: '112%' }}
                animate={reduce ? undefined : { y: '0%' }}
                transition={{ duration: 1, delay: 0.45, ease: EASE }}
              >
                AADEE
              </motion.span>
            </span>
            <span className="hu-mask">
              <motion.span
                className="hu-serif block pb-[0.08em] text-[15.5vw] italic leading-[1.2] text-[#ffd9a0] sm:text-7xl lg:text-[5.4rem]"
                initial={reduce ? false : { y: '112%' }}
                animate={reduce ? undefined : { y: '0%' }}
                transition={{ duration: 1, delay: 0.6, ease: EASE }}
              >
                chheda
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hu-label mt-5 text-[var(--hu-dim)]"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.95 }}
          >
            actor&ensp;·&ensp;voice&ensp;·&ensp;dance&ensp;—&ensp;{site.location}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
          >
            <a href="#reel" className="hu-btn-gold">
              <Play size={15} aria-hidden="true" /> Watch reel
            </a>
            <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="hu-btn-line">
              Acting résumé
            </a>
            <a href="#credits" className="hu-label inline-flex items-center border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-perform)] hover:text-[var(--hu-perform)]">
              credits &amp; photos →
            </a>
          </motion.div>
        </div>

        {/* portrait plate — the headshot as a framed artifact, desktop only */}
        <motion.div
          className="hu-frame hidden w-[78%] max-w-[21rem] rotate-2 lg:justify-self-end lg:block"
          initial={reduce ? false : { opacity: 0, y: 50, rotate: 6 }}
          animate={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ duration: 1.1, delay: 0.9, ease: EASE }}
        >
          <img
            src="/media/acting/laurie.jpg"
            alt="Aadee Chheda — dramatic theatrical portrait"
            className="aspect-[3/4] w-full object-cover object-top"
          />
          <figcaption className="hu-label border-t hu-line bg-[var(--hu-ink-2)] px-4 py-2.5 text-[var(--hu-faint)]">
            little women — laurie
          </figcaption>
        </motion.div>
      </div>
    </section>
  )
}
