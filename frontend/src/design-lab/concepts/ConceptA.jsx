import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion'
import { usePointer } from '../usePointer'

/* The Living AC — a dimensional monogram built from a real translateZ layer
   stack (2.5D, no WebGL), pointer tilt, a moving specular light, and a
   "split" state that reveals the four worlds. */

const DEPTH = 8

// front → back stroke tones: ivory/silver face, graphite body; vermilion face, ember body
const A_TONES = ['#f5f1e8', '#b9bcc1', '#8d9197', '#676b71', '#484c51', '#313438', '#1f2126', '#111216']
const C_TONES = ['#ff5147', '#d6473e', '#ad3831', '#842b25', '#5c1e1a', '#35110f', '#180807', '#0a0303']

const WORLDS = [
  { label: 'BUILD', to: '/builds', color: '#ff5147', pos: 'top-0 left-0', from: { x: 24, y: 24 } },
  { label: 'PERFORM', to: '/acting', color: '#d8b56a', pos: 'top-0 right-0', from: { x: -24, y: 24 } },
  { label: 'CREATE', to: '/create', color: '#63c8b8', pos: 'bottom-0 right-0', from: { x: -24, y: -24 } },
  { label: 'WORK', to: '/work', color: '#9aa6b8', pos: 'bottom-0 left-0', from: { x: 24, y: -24 } },
]

const draw = (delay, reduce) =>
  reduce
    ? {}
    : {
        initial: { pathLength: 0 },
        animate: { pathLength: 1 },
        transition: { duration: 1, delay, ease: 'easeInOut' },
      }

function MonogramPaths({ a, c, front, delay = 0, reduce, open }) {
  return (
    <g fill="none" strokeWidth="13" strokeLinecap="square" strokeLinejoin="miter">
      <motion.g animate={{ x: open ? -14 : 0 }} transition={{ type: 'spring', stiffness: 120, damping: 16 }}>
        <motion.path d="M 64 174 L 112 36" stroke={a} {...(front ? draw(0.15 + delay, reduce) : {})} />
        <motion.path d="M 112 36 L 160 174" stroke={a} {...(front ? draw(0.15 + delay, reduce) : {})} />
        <motion.path d="M 84 130 L 140 130" stroke={a} {...(front ? draw(0.4 + delay, reduce) : {})} />
      </motion.g>
      <motion.g animate={{ x: open ? 14 : 0 }} transition={{ type: 'spring', stiffness: 120, damping: 16 }}>
        <motion.path d="M 187 78 A 50 50 0 1 0 187 146" stroke={c} {...(front ? draw(0.5 + delay, reduce) : {})} />
      </motion.g>
    </g>
  )
}

function MonoLayer({ i, sx, sy, open, reduce }) {
  // deeper layers sit further back in real 3D space — tilt creates true parallax
  const x = useTransform(sx, (v) => v * i * -1.6)
  const y = useTransform(sy, (v) => v * i * -1.6)
  const front = i === 0
  return (
    <motion.svg
      viewBox="0 0 240 215"
      className="absolute inset-0 h-full w-full"
      style={{
        x,
        y,
        translateZ: -i * 7,
        zIndex: DEPTH - i,
        opacity: front ? 1 : 0.9,
      }}
      initial={front || reduce ? false : { opacity: 0 }}
      animate={front || reduce ? undefined : { opacity: 0.9 }}
      transition={front || reduce ? undefined : { delay: 0.7 + i * 0.05, duration: 0.5 }}
    >
      <MonogramPaths a={A_TONES[i]} c={C_TONES[i]} front={front} reduce={reduce} open={open} />
    </motion.svg>
  )
}

export default function ConceptA() {
  const reduce = useReducedMotion()
  const { sx, sy } = usePointer()
  const [open, setOpen] = useState(false)

  const rx = useTransform(sy, (v) => v * -9)
  const ry = useTransform(sx, (v) => v * 11)
  const mx = useTransform(sx, (v) => 50 + v * 45)
  const my = useTransform(sy, (v) => 45 + v * 40)
  const specular = useMotionTemplate`radial-gradient(38rem circle at ${mx}% ${my}%, rgba(255,255,255,.10), transparent 55%)`

  const reveal = (delay) =>
    reduce
      ? {}
      : {
          initial: { y: '110%' },
          animate: { y: '0%' },
          transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] },
        }

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      {/* pointer-tracked light */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: specular }} />

      {/* top bar */}
      <header className="relative z-10 flex items-center justify-between px-6 pt-20 sm:pt-6 md:px-10">
        <p className="lab-eyebrow">aadeec — portfolio ’26</p>
        <p className="lab-eyebrow hidden sm:block">raleigh · nc</p>
      </header>

      {/* stage */}
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        {/* ghost name behind the monogram */}
        <h1
          aria-hidden="true"
          className="lab-display pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[24vw] font-light leading-none md:text-[16vw]"
          style={{ opacity: 0.05 }}
        >
          Aadee
        </h1>

        {/* the monogram */}
        <div
          className="lab-mono-stage relative h-[46vmin] w-[46vmin] max-h-[24rem] max-w-[24rem] cursor-pointer"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
          onClick={() => setOpen((v) => !v)}
          role="button"
          tabIndex={0}
          aria-label="Reveal worlds: build, perform, create, work"
          aria-expanded={open}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setOpen((v) => !v)}
        >
          <motion.div className="lab-mono-stack absolute inset-0" style={{ rotateX: rx, rotateY: ry }}>
            {Array.from({ length: DEPTH }, (_, k) => DEPTH - 1 - k).map((i) => (
              <MonoLayer key={i} i={i} sx={sx} sy={sy} open={open} reduce={reduce} />
            ))}
          </motion.div>

          {/* world facets — desktop orbit */}
          {WORLDS.map((w, idx) => (
            <motion.div
              key={w.label}
              className={`lab-fine-only absolute ${w.pos} z-20`}
              initial={false}
              animate={open ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: w.from.x, y: w.from.y }}
              transition={{ type: 'spring', stiffness: 170, damping: 18, delay: open ? idx * 0.05 : 0 }}
              style={{ pointerEvents: open ? 'auto' : 'none' }}
            >
              <Link
                to={w.to}
                onClick={(e) => e.stopPropagation()}
                tabIndex={open ? 0 : -1}
                className="lab-grotesk flex items-center gap-2 text-xs tracking-[0.25em] text-[#f4f1ea]/80 hover:text-[#f4f1ea]"
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: w.color }} />
                {w.label}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* name + identity */}
        <div className="relative z-10 mt-6 w-full text-center md:mt-8">
          <span className="lab-mask">
            <motion.h1 {...reveal(0.9)} className="lab-display text-4xl font-light tracking-tight md:text-6xl">
              Aadee Chheda
            </motion.h1>
          </span>
          <span className="lab-mask mt-3">
            <motion.p {...reveal(1.05)} className="lab-eyebrow flex flex-col items-center gap-y-1 sm:flex-row sm:justify-center sm:gap-x-3">
              <span>developer — actor</span>
              <span>creator — entrepreneur</span>
            </motion.p>
          </span>
        </div>

        {/* world chips — mobile */}
        <nav className="lab-coarse-only relative z-10 mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3" aria-label="Worlds">
          {WORLDS.map((w) => (
            <Link key={w.label} to={w.to} className="lab-grotesk flex items-center gap-2 py-2 text-xs tracking-[0.25em] text-[#f4f1ea]/80">
              <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: w.color }} />
              {w.label}
            </Link>
          ))}
        </nav>
      </main>

      {/* featured project — one tap */}
      <footer className="relative z-10 border-t lab-hairline">
        <Link
          to="/builds/roadstronaut"
          className="flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-white/[0.03] md:px-10"
        >
          <span className="lab-eyebrow">latest build</span>
          <span className="lab-grotesk flex-1 text-sm md:text-base">
            <span className="sm:hidden">Roadstronaut — stunt arcade game</span>
            <span className="hidden sm:inline">Roadstronaut — endless rocket-car stunt arcade</span>
          </span>
          <span className="lab-grotesk text-sm lab-verm">view →</span>
        </Link>
      </footer>
    </div>
  )
}
