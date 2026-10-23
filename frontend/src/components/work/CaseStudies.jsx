import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, Radio, Route, Gamepad2 } from 'lucide-react'
import { useRevealed } from '@/hooks/useRevealed'
import projects from '@/content/projects.json'
import professional from '@/content/professional.json'

const EASE = [0.16, 1, 0.3, 1]

const ICONS = {
  roadstronaut: Gamepad2,
  staylock: Lock,
  'aqua-static': Radio,
  pathway: Route,
}

function Dossier({ project, flip }) {
  const { ref, show } = useRevealed(0.2)
  const cs = project.caseStudy
  const Icon = ICONS[project.slug]
  const external = project.links?.find((l) => l.href.startsWith('http'))

  return (
    <article
      ref={ref}
      id={`case-${project.slug}`}
      className="grid gap-8 border-t hu-line py-12 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-16"
    >
      {/* visual */}
      <motion.div
        className={flip ? 'lg:order-2' : ''}
        initial={{ opacity: 0, y: 36 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="hu-frame aspect-[4/3] overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} — preview`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-6 md:p-8" data-world="work">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(34rem 18rem at 85% 8%, color-mix(in srgb, var(--world) 16%, transparent), transparent 60%)',
                }}
                aria-hidden="true"
              />
              {Icon && <Icon className="relative h-7 w-7 md:h-8 md:w-8" style={{ color: 'var(--world)' }} strokeWidth={1.25} aria-hidden="true" />}
              <span className="hu-display relative text-[1.65rem] font-semibold leading-[1.08] tracking-tight md:text-[2rem]">
                {project.title}
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
      >
        <p className="hu-label text-[var(--hu-work)]">{project.kind} — {project.status}</p>
        <h3 className="hu-display mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
        {project.tagline && (
          <p className="hu-serif mt-1 text-lg italic text-[var(--hu-ember)]">{project.tagline.toLowerCase()}</p>
        )}

        <dl className="mt-6 space-y-5">
          <div>
            <dt className="hu-label text-[var(--hu-faint)]">problem</dt>
            <dd className="hu-serif mt-1.5 text-lg italic leading-snug text-[var(--hu-paper)]">{cs.problem}</dd>
          </div>
          <div>
            <dt className="hu-label text-[var(--hu-faint)]">what I built</dt>
            <dd className="hu-dim mt-1.5 text-sm leading-relaxed md:text-base">{cs.built}</dd>
          </div>
          <div>
            <dt className="hu-label text-[var(--hu-faint)]">technical decisions</dt>
            <dd className="mt-2">
              <ul className="space-y-2">
                {cs.decisions.map((d) => (
                  <li key={d} className="hu-dim flex gap-3 text-sm leading-relaxed">
                    <span className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-[var(--hu-work)]" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="hu-label text-[var(--hu-faint)]">the hardest part</dt>
            <dd className="hu-dim mt-1.5 border-l-2 border-[var(--hu-work)] pl-4 text-sm leading-relaxed">{cs.hardest}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-2">
          {cs.stack.map((s) => (
            <li key={s} className="hu-chip">{s}</li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <Link
            to={`/builds/${project.slug}`}
            className="hu-label border-b border-[var(--hu-work)] pb-1 text-[var(--hu-work)] transition-colors hover:text-[var(--hu-paper)] hover:border-[var(--hu-paper)]"
          >
            open the build →
          </Link>
          {external && (
            <a
              href={external.href}
              target="_blank"
              rel="noreferrer"
              className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-work)] hover:text-[var(--hu-work)]"
            >
              {external.label} ↗
            </a>
          )}
        </div>
      </motion.div>
    </article>
  )
}

export default function CaseStudies() {
  const featured = professional.featuredProjects
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p) => p?.caseStudy)

  return (
    <section id="case-studies" className="hu-wrap hu-section !pt-4" aria-label="Featured engineering case studies">
      <h2 className="hu-h2">Featured engineering</h2>
      <p className="hu-dim mt-4 max-w-[60ch] text-sm leading-relaxed md:text-base">
        Selected builds — what each one is for, how it's engineered, and the tradeoffs that
        shaped it. Case studies live in the build dossiers.
      </p>

      {/* index */}
      <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Case study index">
        {featured.map((p) => (
          <a
            key={p.slug}
            href={`#case-${p.slug}`}
            className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-dim)] transition-colors hover:border-[var(--hu-work)] hover:text-[var(--hu-work)]"
          >
            {p.title.toLowerCase()}
          </a>
        ))}
      </nav>

      <div className="mt-6">
        {featured.map((p, i) => (
          <Dossier key={p.slug} project={p} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}
