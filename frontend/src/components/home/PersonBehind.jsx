import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

const QUICK = [
  { to: '/work', label: 'Professional' },
  { to: '/acting', label: 'Acting' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function PersonBehind() {
  const reduce = useReducedMotion()
  return (
    <section className="relative" aria-label="About Aadee">
      <div className="hu-wrap hu-section grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <motion.div
          className="hu-frame mx-auto w-full max-w-[19rem] -rotate-2 lg:max-w-[22rem]"
          initial={reduce ? false : { opacity: 0, y: 40, rotate: -6 }}
          whileInView={{ opacity: 1, y: 0, rotate: -2 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <img
            src="/media/portrait.jpg"
            alt="Aadee Chheda — commercial headshot"
            className="aspect-[4/5] w-full"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        >
          <h2 className="hu-serif text-4xl italic leading-[1.1] tracking-tight md:text-5xl">
            the person<br />behind it all
          </h2>

          <div className="hu-dim mt-6 max-w-[60ch] space-y-4 leading-relaxed">
            <p>
              I never managed to pick a lane. I write software — a rocket-car game, a focus
              app, an AI golf caddie, a live map of my campus — and I perform, which has meant
              Shakespeare leads, musical comedy, stage combat, and one trip around the world
              in eighty days.
            </p>
            <p>
              The common thread: I like making things people can step into — a scene, a game,
              a product, a story. Lately that means building Aadee Inc while finishing a CS
              degree and staying on stage wherever I land.
            </p>
          </div>

          <nav className="mt-8 flex flex-wrap gap-x-7 gap-y-3" aria-label="Quick links">
            {QUICK.map((q) => (
              <Link
                key={q.to}
                to={q.to}
                className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-perform)] hover:text-[var(--hu-perform)]"
              >
                {q.label} →
              </Link>
            ))}
          </nav>
        </motion.div>
      </div>
    </section>
  )
}
