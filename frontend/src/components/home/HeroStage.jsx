import { motion, useTransform, useReducedMotion } from 'framer-motion'
import Universe from '@/components/Universe'
import { usePointer } from '@/hooks/usePointer'
import projects from '@/content/projects.json'

const featured = projects.find((p) => p.featured)
const PLAY_URL = featured?.links?.[0]?.href

const EASE = [0.16, 1, 0.3, 1]

// masked line reveal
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

// a collage frame that drifts with the pointer at its own depth
function Layer({ sx, sy, depth, className = '', delay = 0, rotate = 0, children }) {
  const reduce = useReducedMotion()
  const x = useTransform(sx, (v) => v * depth)
  const y = useTransform(sy, (v) => v * depth)
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ x, y }}
      initial={reduce ? false : { y: 64, opacity: 0, rotate: rotate * 2, filter: 'blur(14px)' }}
      animate={reduce ? undefined : { y: 0, opacity: 1, rotate, filter: 'blur(0px)' }}
      transition={{ duration: 1.15, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export default function HeroStage() {
  const { sx, sy } = usePointer()

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
      <Universe />

      <div className="hu-wrap relative z-10 grid flex-1 lg:grid-cols-[1.02fr_1fr] lg:gap-8">
        {/* ---- masthead ---- */}
        <div className="pt-6 sm:pt-10 lg:flex lg:flex-col lg:justify-center lg:pt-0">
          <h1 className="select-none">
            <Line delay={0.15} className="hu-display text-[15vw] font-bold leading-[0.95] tracking-tight sm:text-[11vw] lg:text-[6.2rem]">
              AADEE
            </Line>
            <Line delay={0.3} className="hu-serif -mt-[0.32em] pb-[0.04em] text-[19vw] italic leading-[1.28] text-[#ffd9a0] sm:text-[13.5vw] lg:text-[7.4rem]">
              chheda
            </Line>
          </h1>

          <Line delay={0.55} className="hu-label mt-4 text-[var(--hu-dim)] lg:mt-8">
            developer&ensp;·&ensp;actor&ensp;·&ensp;creator&ensp;·&ensp;entrepreneur
          </Line>

          <motion.p
            className="hu-dim mt-3 max-w-[38ch] text-[0.95rem] leading-relaxed lg:mt-7 lg:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.85 }}
          >
            One person, four worlds. Software you can play, stages you can sit in front of,
            and stories built out of both.
          </motion.p>
        </div>

        {/* ---- the stage collage ---- */}
        <div className="relative mt-4 h-[34svh] min-h-[13.5rem] sm:mt-6 sm:h-[38svh] lg:mt-0 lg:h-auto lg:min-h-[34rem]">
          <Layer sx={sx} sy={sy} depth={-14} rotate={-5} delay={0.55}
                 className="left-[2%] top-[2%] w-[50%] lg:left-[0%] lg:top-[6%] lg:w-[52%]">
            <div className="hu-frame">
              <img src="/media/hero-face.jpg" alt="Aadee Chheda headshot"
                   className="aspect-[7/5]" fetchPriority="high" />
            </div>
          </Layer>

          <Layer sx={sx} sy={sy} depth={10} rotate={3} delay={0.75}
                 className="right-[1%] top-[36%] w-[64%] lg:right-[0%] lg:top-[30%] lg:w-[66%]">
            <div className="hu-frame">
              <img src="/media/roadstronaut-menu.jpg" alt="ROADSTRONAUT — neon rocket-car game title screen"
                   className="aspect-[16/9]" fetchPriority="high" />
            </div>
          </Layer>

          <Layer sx={sx} sy={sy} depth={-22} rotate={-2} delay={0.95}
                 className="bottom-[2%] left-[9%] w-[56%] lg:bottom-[6%] lg:left-[7%] lg:w-[54%]">
            <div className="hu-frame">
              <img src="/media/perform-stage.jpg" alt="Aadee performing on stage in costume"
                   className="aspect-[16/10]" />
            </div>
          </Layer>

          {/* a fourth depth — only where there's room to breathe */}
          <Layer sx={sx} sy={sy} depth={20} rotate={6} delay={1.1}
                 className="hidden lg:block lg:right-[26%] lg:top-[-2%] lg:w-[26%]">
            <div className="hu-frame">
              <img src="/media/create-frame.jpg" alt="Production still" className="aspect-[16/10]" />
            </div>
          </Layer>
        </div>
      </div>

      {/* ---- featured project: one tap from the first screen ---- */}
      <motion.a
        href={PLAY_URL}
        target="_blank"
        rel="noreferrer"
        className="group relative z-10 mt-6 flex items-center justify-between gap-3 border-t hu-line bg-[#0a0b12]/70 py-4 backdrop-blur-sm hu-safe-x transition-colors hover:bg-[#101222]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.25 }}
      >
        <span className="hu-label hidden text-[var(--hu-faint)] min-[420px]:block">latest build</span>
        <span className="hu-display min-w-0 flex-1 truncate px-2 text-center text-[0.66rem] font-semibold tracking-[0.12em] sm:text-sm sm:tracking-[0.18em]">
          {featured?.title}
          <span className="hidden font-normal text-[var(--hu-dim)] sm:inline">
            {' '}— endless rocket-car stunt arcade
          </span>
        </span>
        <span className="hu-label whitespace-nowrap text-[var(--hu-ember)] transition-transform group-hover:translate-x-1">
          play&nbsp;↗
        </span>
      </motion.a>
    </section>
  )
}
