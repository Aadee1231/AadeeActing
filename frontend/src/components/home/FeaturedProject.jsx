import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import projects from '@/content/projects.json'

const project = projects.find((p) => p.featured)
const play = project?.links?.find((l) => l.href.startsWith('http'))

const EASE = [0.16, 1, 0.3, 1]

const CHIPS = ['deterministic 120 hz physics', 'seeded endless courses', 'global leaderboard', 'keyboard · touch · pointer']

export default function FeaturedProject() {
  const reduce = useReducedMotion()
  const { ref: titleRef, show: titleIn } = useRevealed(0.4)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const frameY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [56, -56])
  const insetY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-30, 30])

  if (!project) return null

  return (
    <section id="featured" ref={ref} className="relative overflow-hidden" data-world="build">
      {/* faint neon floor — a nod to the game's grid without copying it */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(92,225,230,0.07), transparent 45%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[38%] opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(92,225,230,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(232,121,249,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to top, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to top, black, transparent)',
        }}
      />

      <div className="hu-wrap hu-section relative grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        {/* copy */}
        <div>
          <motion.p
            className="hu-label text-[var(--hu-build)]"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            featured — the latest thing I made
          </motion.p>

          <h2 ref={titleRef} className="hu-display mt-5 text-[9.4vw] font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-[4.1rem]">
            <span className="hu-mask">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: titleIn ? '0%' : '110%' }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                ROAD-
              </motion.span>
            </span>
            <span className="hu-mask">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: titleIn ? '0%' : '110%' }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              >
                STRONAUT
              </motion.span>
            </span>
          </h2>

          <p className="hu-serif mt-3 text-2xl italic text-[var(--hu-ember)] lg:text-3xl">
            flip. fly. survive.
          </p>

          <p className="hu-dim mt-5 max-w-[52ch] leading-relaxed">
            {project.summary} {project.detail}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {CHIPS.map((c) => (
              <li key={c} className="rounded-full border border-[rgba(92,225,230,0.25)] bg-[rgba(92,225,230,0.06)] px-3 py-1 text-[0.7rem] tracking-wide text-[#a8ecf0]">
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {play && (
              <a
                href={play.href}
                target="_blank"
                rel="noreferrer"
                className="hu-display inline-flex items-center gap-2 bg-[var(--hu-ember)] px-6 py-3.5 text-[0.78rem] font-semibold tracking-[0.14em] text-[#160b06] transition-transform hover:-translate-y-0.5"
              >
                PLAY NOW ↗
              </a>
            )}
            <Link
              to={`/builds/${project.slug}`}
              className="hu-label inline-flex items-center gap-2 border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-build)] hover:text-[var(--hu-build)]"
            >
              explore project →
            </Link>
          </div>
        </div>

        {/* visual */}
        <div className="relative">
          <motion.div className="hu-frame" style={{ y: frameY }}>
            <img
              src={project.image}
              alt="ROADSTRONAUT gameplay — rocket car mid-run on a neon night course"
              className="aspect-[16/9] w-full"
              loading="lazy"
            />
          </motion.div>
          <motion.div
            className="hu-frame absolute -bottom-8 -left-3 w-[42%] sm:-left-6 lg:-bottom-10 lg:-left-10"
            style={{ y: insetY }}
          >
            <img
              src="/media/roadstronaut-menu.jpg"
              alt="ROADSTRONAUT title screen"
              className="aspect-[16/9] w-full"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
