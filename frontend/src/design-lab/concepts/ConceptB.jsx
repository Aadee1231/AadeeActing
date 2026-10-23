import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion'
import { usePointer } from '../usePointer'

/* The Cinematic Identity — an opening-credits hero: masked kinetic type,
   a rotating role word, ghost-layer pointer parallax, then a sticky
   scroll-driven handoff into the featured project. No scroll hijacking —
   the track is just 175vh of normal document flow. */

const ROLES = ['DEVELOPER', 'ACTOR', 'CREATOR', 'ENTREPRENEUR']

const lineReveal = (i, reduce) =>
  reduce
    ? {}
    : {
        initial: { y: '112%', rotate: 2 },
        animate: { y: '0%', rotate: 0 },
        transition: { delay: 0.2 + i * 0.14, duration: 1.05, ease: [0.16, 1, 0.3, 1] },
      }

function RoleTicker({ reduce }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((v) => (v + 1) % ROLES.length), 2200)
    return () => clearInterval(t)
  }, [reduce])

  if (reduce) {
    return <p className="lab-eyebrow">{ROLES.join(' · ')}</p>
  }
  return (
    <span className="lab-mask inline-block align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          className="lab-display inline-block text-xl italic lab-verm md:text-3xl"
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          exit={{ y: '-110%' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function ConceptB() {
  const reduce = useReducedMotion()
  const { sx, sy } = usePointer()
  const trackRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -180])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.84])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0])

  // ghost type layer drifts opposite the pointer
  const gx = useTransform(sx, (v) => v * -16)
  const gy = useTransform(sy, (v) => v * -12)

  return (
    <div>
      {/* ---- sticky cinematic hero ---- */}
      <div ref={trackRef} style={{ height: reduce ? 'auto' : '175vh' }}>
        <div className={reduce ? 'relative min-h-dvh' : 'sticky top-0 h-dvh overflow-hidden'}>
          <motion.div
            className="flex h-full flex-col justify-between px-6 pb-6 pt-20 sm:pt-6 md:px-10 md:pb-8"
            style={{ y: heroY, scale: heroScale, opacity: heroOpacity }}
          >
            <header className="flex items-center justify-between">
              <p className="lab-eyebrow">aadeec — portfolio ’26</p>
              <p className="lab-eyebrow hidden sm:block">the hybrid universe</p>
            </header>

            <div className="relative">
              {/* ghost layer */}
              <motion.h1
                aria-hidden="true"
                className="lab-display pointer-events-none absolute -top-14 left-0 select-none whitespace-nowrap text-[26vw] font-light leading-none md:-top-20 md:text-[15vw]"
                style={{ opacity: 0.05, x: gx, y: gy }}
              >
                Chheda
              </motion.h1>

              <h1 className="relative">
                <span className="lab-mask">
                  <motion.span {...lineReveal(0, reduce)} className="lab-display block text-[17vw] font-light leading-[0.92] tracking-tight md:text-[9.5rem]">
                    AADEE
                  </motion.span>
                </span>
                <span className="lab-mask">
                  <motion.span {...lineReveal(1, reduce)} className="lab-display lab-outline block text-[17vw] font-light leading-[0.92] tracking-tight md:text-[9.5rem]">
                    CHHEDA
                  </motion.span>
                </span>
              </h1>

              <div className="lab-mask mt-5 md:mt-7">
                <motion.div {...lineReveal(2, reduce)} className="flex flex-wrap items-baseline gap-x-3">
                  <span className="lab-eyebrow">is a</span>
                  <RoleTicker reduce={reduce} />
                  <span className="lab-eyebrow">building worlds</span>
                </motion.div>
              </div>
            </div>

            <footer className="flex items-end justify-between">
              <Link to="/builds/roadstronaut" className="group block">
                <p className="lab-eyebrow">latest build</p>
                <p className="lab-grotesk mt-1 text-sm md:text-base">
                  Roadstronaut — endless rocket-car stunt arcade{' '}
                  <span className="lab-verm transition-transform group-hover:translate-x-1 inline-block">→</span>
                </p>
              </Link>
              <div className="lab-fine-only flex flex-col items-center gap-2">
                <span className="lab-eyebrow">scroll</span>
                <motion.span
                  className="block h-8 w-px bg-[#f4f1ea]/40"
                  animate={reduce ? {} : { scaleY: [1, 0.3, 1], opacity: [0.4, 1, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  style={{ transformOrigin: 'top' }}
                />
              </div>
            </footer>
          </motion.div>
        </div>
      </div>

      {/* ---- featured project: act ii ---- */}
      <section className="relative border-t lab-hairline px-6 py-20 md:px-10 md:py-28">
        <p className="lab-eyebrow">featured — 01</p>

        <h2 className="lab-display mt-6 leading-[0.95] tracking-tight">
          <span className="lab-mask">
            <motion.span
              initial={reduce ? false : { y: '108%' }}
              whileInView={reduce ? undefined : { y: '0%' }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[13vw] font-light md:text-8xl"
            >
              ROAD-
            </motion.span>
          </span>
          <span className="lab-mask">
            <motion.span
              initial={reduce ? false : { y: '108%' }}
              whileInView={reduce ? undefined : { y: '0%' }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lab-display block text-[13vw] font-light italic lab-verm md:text-8xl"
            >
              STRONAUT
            </motion.span>
          </span>
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-md lab-dim leading-relaxed">
            An endless rocket-car stunt arcade game — pilot the VX-1 through a neon night drive.
            The full case study — gameplay, tech, and decisions — is in progress.
          </p>
          <Link
            to="/builds/roadstronaut"
            className="lab-grotesk inline-flex items-center justify-center gap-2 border lab-hairline px-7 py-4 text-sm tracking-[0.15em] transition-colors hover:border-[#ff5147]/60 hover:text-[#ff5147]"
          >
            OPEN THE BUILD →
          </Link>
        </div>

        <nav className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t lab-hairline pt-6" aria-label="Site">
          {[
            ['Builds', '/builds'],
            ['Acting', '/acting'],
            ['Work', '/work'],
            ['Create', '/create'],
            ['About', '/about'],
            ['Contact', '/contact'],
          ].map(([label, to]) => (
            <Link key={to} to={to} className="lab-eyebrow hover:text-[#f4f1ea]">
              {label}
            </Link>
          ))}
        </nav>
      </section>
    </div>
  )
}
