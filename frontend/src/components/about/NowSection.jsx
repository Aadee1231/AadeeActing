import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import about from '@/content/about.json'
import projects from '@/content/projects.json'
import videos from '@/content/videos.json'

const EASE = [0.16, 1, 0.3, 1]
const { now } = about

const featured = projects.find((p) => p.featured)
// everything else that isn't shelf-stable — the actual workbench
const workshop = projects
  .filter((p) => !p.featured && ['in development', 'showcase in progress'].includes((p.status || '').toLowerCase()))
  .slice(0, 4)
const editBay = videos.filter((v) => (v.status || '').toLowerCase() !== 'released').slice(0, 3)

export default function NowSection() {
  const reduce = useReducedMotion()
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.75, delay, ease: EASE },
  })

  return (
    <section className="relative border-t hu-line" aria-label="Current work">
      <div className="hu-wrap hu-section">
        <motion.h2 className="hu-h2" {...rise()}>
          {now.heading.toUpperCase()}
        </motion.h2>
        <p className="hu-faint mt-4 max-w-[60ch] text-xs uppercase tracking-[0.2em]">{now.sub}</p>

        <div className="mt-12 grid gap-px border hu-line bg-[var(--hu-line)] lg:grid-cols-[1.15fr_1fr_0.85fr]">
          {/* the featured build — follows the `featured` flag automatically */}
          {featured && (
            <motion.div {...rise(0.05)} className="flex flex-col bg-[var(--hu-ink)] p-5 sm:p-6">
              <p className="hu-label text-[var(--hu-build)]">on the bench — featured</p>
              <div className="hu-frame mt-4 border-0 shadow-none">
                <img
                  src={featured.image || featured.images?.[0]}
                  alt={`${featured.title} — ${featured.kind}`}
                  className="aspect-[16/9] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="hu-display mt-4 text-xl font-bold tracking-tight">{featured.title}</h3>
              <p className="hu-dim mt-2 flex-1 text-sm leading-relaxed">{featured.summary}</p>
              <Link
                to={`/builds/${featured.slug}`}
                className="hu-label mt-4 inline-flex w-fit items-center gap-2 border-b border-[var(--hu-build)] pb-1 text-[var(--hu-build)]"
              >
                open the case file →
              </Link>
            </motion.div>
          )}

          {/* workshop queue */}
          <motion.div {...rise(0.15)} className="bg-[var(--hu-ink)] p-5 sm:p-6">
            <p className="hu-label text-[var(--hu-faint)]">also in the workshop</p>
            <ul className="mt-4 divide-y divide-[var(--hu-line)]">
              {workshop.map((p) => (
                <li key={p.slug} className="py-3 first:pt-0">
                  <Link to={`/builds/${p.slug}`} className="group flex items-baseline justify-between gap-3">
                    <span className="min-w-0">
                      <span className="hu-display block truncate text-[0.8rem] font-semibold tracking-[0.08em] text-[var(--hu-paper)] transition-colors group-hover:text-[var(--hu-build)]">
                        {p.title.toUpperCase()}
                      </span>
                      <span className="hu-faint mt-0.5 block text-xs">{p.kind}</span>
                    </span>
                    <span className="hu-label shrink-0 text-[0.55rem] text-[var(--hu-faint)]">{p.status}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* edit bay */}
          <motion.div {...rise(0.25)} className="bg-[var(--hu-ink)] p-5 sm:p-6">
            <p className="hu-label text-[var(--hu-create)]">in the edit bay</p>
            <ul className="mt-4 space-y-4">
              {editBay.map((v) => (
                <li key={v.id}>
                  <p className="hu-display text-[0.72rem] font-semibold leading-snug tracking-[0.06em] text-[var(--hu-paper)]">
                    {v.title}
                  </p>
                  <p className="hu-faint mt-1 text-[0.65rem] uppercase tracking-[0.18em]">{v.status}</p>
                </li>
              ))}
            </ul>
            <Link
              to="/create"
              className="hu-label mt-6 inline-flex items-center gap-2 border-b border-[var(--hu-line)] pb-1 text-[var(--hu-dim)] transition-colors hover:border-[var(--hu-create)] hover:text-[var(--hu-create)]"
            >
              the studio →
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
