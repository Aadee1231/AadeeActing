import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const WORLDS = [
  {
    id: 'build',
    label: 'BUILD',
    to: '/builds',
    line: 'Apps, websites, games, AI, hardware.',
    detail: 'The things I engineer — a stunt-arcade game, a focus app, a live map of campus.',
    image: '/media/roadstronaut-play.jpg',
    imageAlt: 'ROADSTRONAUT neon game world',
  },
  {
    id: 'perform',
    label: 'PERFORM',
    to: '/acting',
    line: 'Acting, theater, dance, voice.',
    detail: 'Stage and screen — Shakespeare leads, musicals, combat, and seven years of dance.',
    image: '/media/perform-closeup.jpg',
    imageAlt: 'Aadee performing on stage under theatrical light',
  },
  {
    id: 'create',
    label: 'CREATE',
    to: '/create',
    line: 'Videos, content creation, filmmaking, storytelling.',
    detail: 'The things I shoot, cut, and publish — stories told from behind the camera too.',
    image: '/media/create-frame.jpg',
    imageAlt: 'Production still from a shoot',
  },
  {
    id: 'work',
    label: 'WORK',
    to: '/work',
    line: 'Software engineering, internships, professional experience.',
    detail: 'The professional record — roles, teams, and the résumé that goes with them.',
    image: null,
    imageAlt: '',
  },
]

const EASE = [0.16, 1, 0.3, 1]

export default function FourWorlds() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(WORLDS[0])

  return (
    <section className="relative" aria-label="The four worlds">
      <div className="hu-wrap hu-section">
        <h2 className="hu-h2 max-w-[16ch]">
          Four worlds.<br />
          <span className="hu-serif font-normal italic text-[var(--hu-dim)]">one universe.</span>
        </h2>

        {/* selector — big enough to hit with a thumb, no hover dependence */}
        <div
          className="mt-10 grid grid-cols-2 gap-px border hu-line bg-[var(--hu-line)] md:mt-12 md:grid-cols-4"
          role="group"
          aria-label="Choose a world"
        >
          {WORLDS.map((w) => {
            const on = w.id === active.id
            return (
              <button
                key={w.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(w)}
                className={`hu-display relative bg-[var(--hu-ink)] px-3 py-4 text-left text-[0.68rem] font-semibold tracking-[0.22em] transition-colors sm:text-xs md:py-5 ${
                  on ? 'text-[var(--hu-paper)]' : 'text-[var(--hu-faint)] hover:text-[var(--hu-paper)]'
                }`}
                data-world={w.id}
              >
                {on && (
                  <motion.span
                    layoutId="world-underline"
                    className="absolute inset-x-0 top-0 h-[3px]"
                    style={{ background: 'var(--world)' }}
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 30 }}
                  />
                )}
                <span style={{ color: on ? 'var(--world)' : undefined }}>{w.label}</span>
              </button>
            )
          })}
        </div>

        {/* the environment — crossfades with the chosen world */}
        <div
          className="relative mt-px min-h-[26rem] overflow-hidden border border-t-0 hu-line bg-[var(--hu-ink-2)] md:min-h-[30rem]"
          data-world={active.id}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              {active.image ? (
                <img
                  src={active.image}
                  alt={active.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover opacity-50"
                  loading="lazy"
                />
              ) : (
                /* WORK gets a technical plate, not a costume of tools */
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(159,182,218,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(159,182,218,0.22) 1px, transparent 1px)',
                    backgroundSize: '56px 56px',
                  }}
                  aria-hidden="true"
                />
              )}
              {/* accent wash + legibility scrim */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, var(--hu-ink) 18%, rgba(8,8,13,0.55) 55%, rgba(8,8,13,0.75)), ' +
                    'radial-gradient(50rem 20rem at 80% 0%, color-mix(in srgb, var(--world) 22%, transparent), transparent 65%)',
                }}
                aria-hidden="true"
              />

              <div className="relative flex h-full min-h-[26rem] flex-col justify-end p-6 md:min-h-[30rem] md:p-10">
                <motion.h3
                  className="hu-display text-4xl font-bold tracking-tight md:text-6xl"
                  initial={reduce ? false : { y: 28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                  style={{ color: 'var(--world)' }}
                >
                  {active.label}
                </motion.h3>
                <motion.div
                  initial={reduce ? false : { y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
                >
                  <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[var(--hu-paper)] md:text-lg">
                    {active.line}
                  </p>
                  <p className="hu-dim mt-1.5 max-w-[56ch] text-sm leading-relaxed md:text-base">
                    {active.detail}
                  </p>
                  <Link
                    to={active.to}
                    className="hu-label mt-5 inline-flex items-center gap-2 border-b pb-1 transition-colors"
                    style={{ borderColor: 'var(--world)', color: 'var(--world)' }}
                  >
                    enter {active.label.toLowerCase()} →
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
