import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import Universe from '@/components/Universe'

const EASE = [0.16, 1, 0.3, 1]

export default function FinalMoment() {
  const reduce = useReducedMotion()
  return (
    <section className="relative overflow-hidden border-t hu-line" aria-label="Closing">
      <Universe />
      <div className="hu-wrap relative z-10 flex min-h-[70svh] flex-col items-center justify-center py-24 text-center">
        <motion.h2
          className="hu-display text-[11vw] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          initial={reduce ? false : { opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: EASE }}
        >
          STILL<br />EXPANDING
        </motion.h2>

        <motion.p
          className="hu-serif mt-5 text-xl italic text-[var(--hu-dim)] md:text-2xl"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          the universe, that is. come see what&apos;s next — or say hello.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-5"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
        >
          <Link
            to="/contact"
            className="hu-display inline-flex items-center bg-[var(--hu-paper)] px-7 py-3.5 text-[0.78rem] font-semibold tracking-[0.14em] text-[var(--hu-ink)] transition-transform hover:-translate-y-0.5"
          >
            GET IN TOUCH
          </Link>
          <Link
            to="/builds"
            className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-ember)] hover:text-[var(--hu-ember)]"
          >
            keep exploring →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
