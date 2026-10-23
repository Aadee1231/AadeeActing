import { motion, useReducedMotion } from 'framer-motion'
import Universe from '@/components/Universe'

const EASE = [0.16, 1, 0.3, 1]

export default function BuildsHero() {
  const reduce = useReducedMotion()
  const reveal = (delay) =>
    reduce ? {} : {
      initial: { y: '112%' },
      animate: { y: '0%' },
      transition: { duration: 1, delay, ease: EASE },
    }

  return (
    <section className="relative overflow-hidden" data-world="build">
      <Universe horizon={false} />
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          background:
            'radial-gradient(50rem 26rem at 85% 0%, color-mix(in srgb, var(--world) 10%, transparent), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className="hu-wrap relative z-10 grid gap-8 pb-14 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pb-20">
        <div>
          <span className="hu-mask">
            <motion.span {...reveal(0.1)} className="hu-label block text-[var(--hu-build)]">
              the builds world — an exhibition
            </motion.span>
          </span>
          <h1 className="mt-5">
            <span className="hu-mask">
              <motion.span {...reveal(0.24)} className="hu-display block text-[11vw] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[5rem]">
                THINGS
              </motion.span>
            </span>
            <span className="hu-mask">
              <motion.span {...reveal(0.36)} className="hu-serif block pb-[0.08em] text-[12.5vw] italic leading-[1.12] text-[#a8ecf0] sm:text-6xl lg:text-[5.2rem]">
                i&apos;ve built.
              </motion.span>
            </span>
          </h1>
          <motion.p
            className="hu-dim mt-6 max-w-[52ch] leading-relaxed"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.75 }}
          >
            Games, mobile apps, AI systems, and experiments — a walk through the
            workshop. Some are live products, some are hackathon machines, all are real.
          </motion.p>
        </div>

        {/* layered product imagery — real assets only */}
        <div className="relative h-[34svh] min-h-[15rem] lg:h-[26rem]">
          <motion.div
            className="hu-frame absolute left-0 top-0 w-[62%]"
            initial={reduce ? false : { opacity: 0, y: 50, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 1, delay: 0.55, ease: EASE }}
          >
            <img src="/media/roadstronaut-menu.jpg" alt="ROADSTRONAUT title screen" className="aspect-[16/10] w-full" />
          </motion.div>
          <motion.div
            className="hu-frame absolute bottom-0 right-0 w-[58%]"
            initial={reduce ? false : { opacity: 0, y: 50, rotate: 6 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ duration: 1, delay: 0.75, ease: EASE }}
          >
            <img src="/media/roadstronaut-play.jpg" alt="ROADSTRONAUT gameplay" className="aspect-[16/10] w-full" />
          </motion.div>
          {/* typographic plate in the stack — honestly a plate, not a fake UI */}
          <motion.div
            className="hu-frame absolute bottom-[6%] left-[22%] w-[36%] rotate-[-4deg] bg-[var(--hu-ink-2)] p-4"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95, ease: EASE }}
            data-world="build"
          >
            <p className="hu-label text-[var(--hu-build)]">11 exhibits</p>
            <p className="hu-display mt-2 text-sm font-semibold leading-snug">apps · games · AI · experiments</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
