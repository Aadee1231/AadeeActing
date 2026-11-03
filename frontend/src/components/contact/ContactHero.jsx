import { motion, useReducedMotion } from 'framer-motion'
import Universe from '@/components/Universe'

const EASE = [0.16, 1, 0.3, 1]

export default function ContactHero() {
  const reduce = useReducedMotion()
  const reveal = (delay) =>
    reduce ? {} : {
      initial: { y: '112%' },
      animate: { y: '0%' },
      transition: { duration: 1, delay, ease: EASE },
    }

  return (
    <section className="relative overflow-hidden" aria-label="Contact">
      <Universe horizon={false} />
      {/* warm footlight — the closing destination gets the ember */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(52rem 26rem at 50% 108%, rgba(255,107,74,0.16), transparent 62%),' +
            'radial-gradient(40rem 20rem at 82% 0%, color-mix(in srgb, var(--hu-perform) 8%, transparent), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className="hu-wrap relative z-10 pb-12 pt-14 sm:pt-20 lg:pb-16">
        <span className="hu-mask">
          <motion.span {...reveal(0.1)} className="hu-label block text-[var(--hu-ember)]">
            the last page of the universe — say hello
          </motion.span>
        </span>
        <h1 className="mt-5">
          <span className="hu-mask">
            <motion.span
              {...reveal(0.24)}
              className="hu-display block text-[11.5vw] font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.6rem]"
            >
              LET&apos;S MAKE
            </motion.span>
          </span>
          <span className="hu-mask">
            <motion.span
              {...reveal(0.38)}
              className="hu-serif block pb-[0.08em] text-[12.5vw] italic leading-[1.12] text-[#ffd9a0] sm:text-7xl lg:text-[5.8rem]"
            >
              something.
            </motion.span>
          </span>
        </h1>
        <motion.p
          className="hu-dim mt-6 max-w-[54ch] leading-relaxed"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.75 }}
        >
          Engineering roles and internships, casting and stage work, creator collabs,
          or a project that doesn&apos;t fit any of those boxes — one form, one inbox,
          one person reading it.
        </motion.p>
      </div>
    </section>
  )
}
