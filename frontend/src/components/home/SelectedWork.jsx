import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Lock, Flag, Radio, Drama, Route } from 'lucide-react'
import projects from '@/content/projects.json'

const EASE = [0.16, 1, 0.3, 1]

// authored plates for projects without real screenshots yet — typography
// and a glyph, honestly labeled "showcase in progress", never fake UI.
const ICONS = {
  staylock: Lock,
  arcfore: Flag,
  'aqua-static': Radio,
  actcoach: Drama,
  pathway: Route,
}

const selected = projects.filter((p) => p.selected)

function Exhibit({ project, index }) {
  const reduce = useReducedMotion()
  const Icon = ICONS[project.slug]
  return (
    <motion.figure
      className="w-[78vw] max-w-[22rem] sm:w-[24rem] lg:w-[30rem]"
      initial={reduce ? false : { opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: EASE }}
    >
      <Link to={`/builds/${project.slug}`} className="group block" data-world="build">
        <div className="hu-frame aspect-[4/3] overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} — gameplay frame`}
              className="transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-6 md:p-8">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(34rem 18rem at 85% 8%, color-mix(in srgb, var(--world) 16%, transparent), transparent 60%)',
                }}
                aria-hidden="true"
              />
              {Icon && (
                <Icon
                  className="relative h-7 w-7 md:h-8 md:w-8"
                  style={{ color: 'var(--world)' }}
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              )}
              <span
                className="hu-display relative text-[1.65rem] font-semibold leading-[1.08] tracking-tight md:text-[2rem]"
              >
                {project.title}
              </span>
            </div>
          )}
        </div>
        <figcaption className="mt-4 flex items-start justify-between gap-3">
          <span>
            <span className="block text-base font-medium">{project.title}</span>
            <span className="hu-faint mt-0.5 block text-sm">{project.kind} — {project.status}</span>
          </span>
          <span className="hu-label mt-1 whitespace-nowrap text-[var(--hu-faint)] transition-colors group-hover:text-[var(--hu-build)]">
            view →
          </span>
        </figcaption>
      </Link>
    </motion.figure>
  )
}

export default function SelectedWork() {
  return (
    <section className="relative" aria-label="Selected work">
      <div className="hu-wrap hu-section !pb-0">
        <h2 className="hu-h2">Selected work</h2>
        <p className="hu-dim mt-4 max-w-[56ch] text-sm leading-relaxed md:text-base">
          Case studies are being written — everything shown here is real, shipped, or staged.
          Swipe through the wall.
        </p>
      </div>
      <div className="hu-strip hu-strip-pad pb-16 pt-8">
        {selected.map((p, i) => (
          <Exhibit key={p.slug} project={p} index={i} />
        ))}
        {/* end card — the rest lives in the builds world */}
        <Link
          to="/builds"
          className="flex w-[60vw] max-w-[16rem] items-center justify-center border hu-line text-center sm:w-[16rem]"
        >
          <span className="hu-label text-[var(--hu-dim)]">everything in<br />the builds world →</span>
        </Link>
      </div>
    </section>
  )
}
