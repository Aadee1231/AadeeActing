import { Link, useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import Universe from '@/components/Universe'
import projects from '@/content/projects.json'

const EASE = [0.16, 1, 0.3, 1]
const isExternal = (h) => h.startsWith('http')

// Legacy slug — the game shipped under a new name.
const ALIASES = { roadster: 'roadstronaut' }

function Row({ label, children }) {
  return (
    <div className="grid gap-2 border-t hu-line py-6 sm:grid-cols-[10rem_1fr] lg:grid-cols-[12rem_1fr]">
      <p className="hu-label pt-1 text-[var(--hu-build)]">{label}</p>
      <div className="hu-dim max-w-[66ch] text-sm leading-relaxed md:text-base">{children}</div>
    </div>
  )
}

export default function BuildDetail() {
  const { slug } = useParams()
  const resolved = ALIASES[slug] || slug
  const { ref, show } = useRevealed(0.15)
  const project = projects.find((p) => p.slug === resolved)

  if (ALIASES[slug]) return <Navigate to={`/builds/${resolved}`} replace />

  if (!project) {
    return (
      <div className="hu" data-world="build">
        <section className="hu-wrap hu-section">
          <h1 className="hu-h2">No exhibit here</h1>
          <p className="hu-dim mt-4">That build doesn&apos;t exist (yet).</p>
          <Link to="/builds" className="hu-btn-line mt-8 inline-flex">Back to the gallery</Link>
        </section>
      </div>
    )
  }

  const cs = project.caseStudy
  const idx = projects.indexOf(project)
  const next = projects[(idx + 1) % projects.length]
  const external = project.links?.filter((l) => isExternal(l.href)) || []
  const internal = project.links?.filter((l) => !isExternal(l.href)) || []

  return (
    <div className="hu" data-world="build">
      {/* hero */}
      <section className="relative overflow-hidden">
        <Universe horizon={false} />
        <div className="hu-wrap relative z-10 pb-12 pt-12 sm:pt-16" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <p className="hu-label text-[var(--hu-build)]">{project.kind} — {project.status}</p>
            <h1 className="hu-display mt-4 text-3xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            {project.tagline && (
              <p className="hu-serif mt-2 text-2xl italic text-[var(--hu-ember)]">{project.tagline.toLowerCase()}</p>
            )}
            <p className="hu-dim mt-5 max-w-[62ch] leading-relaxed">{project.summary}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {(cs?.stack || project.stack || []).map((s) => (
                <li key={s} className="hu-chip !border-[rgba(92,225,230,0.3)] !bg-[rgba(92,225,230,0.07)] !text-[#a8ecf0]">{s}</li>
              ))}
            </ul>

            {(external.length > 0 || internal.length > 0) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {external.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer"
                     className="hu-btn-steel !bg-[var(--hu-build)]">
                    {l.label} ↗
                  </a>
                ))}
                {internal.map((l) => (
                  <Link key={l.href} to={l.href} className="hu-btn-line !border-[rgba(92,225,230,0.4)] hover:!border-[var(--hu-build)] hover:!text-[var(--hu-build)]">
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </motion.div>

          {/* hero visual */}
          <motion.div
            className="hu-frame mt-10 aspect-[16/9] overflow-hidden sm:aspect-[16/8]"
            initial={{ opacity: 0, y: 40 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            {project.image ? (
              <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-center" data-world="build">
                <div className="absolute inset-0" style={{ background: 'radial-gradient(40rem 20rem at 80% 10%, color-mix(in srgb, var(--world) 12%, transparent), transparent 60%)' }} aria-hidden="true" />
                <div className="relative">
                  <p className="hu-display text-3xl font-semibold tracking-tight md:text-4xl">{project.title}</p>
                  <p className="hu-faint mt-3 text-xs uppercase tracking-[0.22em]">product visuals coming — the build is real</p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* case study */}
      <section className="hu-wrap pb-10">
        {cs?.problem && <Row label="the problem">{cs.problem}</Row>}
        {cs?.built && <Row label="what I built">{cs.built}</Row>}
        {project.detail && !cs?.built && <Row label="what I built">{project.detail}</Row>}
        {cs?.decisions?.length > 0 && (
          <Row label="engineering decisions">
            <ul className="space-y-2.5">
              {cs.decisions.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-[var(--hu-build)]" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
          </Row>
        )}
        {cs?.hardest && (
          <Row label="the hardest part">
            <span className="border-l-2 border-[var(--hu-build)] pl-4 block">{cs.hardest}</span>
          </Row>
        )}
        {!cs && (
          <Row label="case study">
            The full write-up for this build is being prepared — the project is real and the
            showcase is in progress.
          </Row>
        )}
      </section>

      {/* next project */}
      <section className="border-t hu-line">
        <Link
          to={`/builds/${next.slug}`}
          className="hu-wrap group flex items-center justify-between gap-4 py-10 transition-colors hover:bg-white/[0.02]"
        >
          <span>
            <span className="hu-label text-[var(--hu-faint)]">next exhibit</span>
            <span className="hu-display mt-2 block text-xl font-semibold tracking-tight transition-colors group-hover:text-[var(--hu-build)] sm:text-2xl">
              {next.title}
            </span>
            <span className="hu-dim mt-1 block text-sm">{next.kind} — {next.status}</span>
          </span>
          <span className="hu-display text-2xl text-[var(--hu-faint)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--hu-build)]">→</span>
        </Link>
        <div className="hu-wrap pb-8">
          <Link to="/builds" className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-dim)] transition-colors hover:border-[var(--hu-build)] hover:text-[var(--hu-build)]">
            ← all exhibits
          </Link>
        </div>
      </section>
    </div>
  )
}
