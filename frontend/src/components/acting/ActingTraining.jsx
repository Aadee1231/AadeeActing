import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

// Group the raw training list into scannable disciplines — data unchanged.
function group(t) {
  const a = t.area.toLowerCase()
  if (a.includes('shakespeare') || a.includes('monologue') || a.includes('intimacy')) return 'Acting & text'
  if (a.includes('voice') || a.includes('singing') || a.includes('broadway')) return 'Voice & music'
  if (a.includes('dance') || a.includes('tap')) return 'Dance & movement'
  if (a.includes('combat')) return 'Stage combat'
  return 'Acting & text'
}

const ORDER = ['Acting & text', 'Voice & music', 'Dance & movement', 'Stage combat']

export default function ActingTraining() {
  const { ref, show } = useRevealed(0.2)
  const groups = ORDER.map((name) => ({
    name,
    items: (site.training || []).filter((t) => group(t) === name),
  })).filter((g) => g.items.length)

  return (
    <section id="training" ref={ref} className="hu-wrap hu-section !pt-6" aria-label="Training">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <h2 className="hu-h2">Training</h2>
        <p className="hu-dim mt-4 max-w-[56ch] text-sm leading-relaxed md:text-base">
          The work behind the work — studios, programs, and years on the boards.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.name}>
            <h3 className="hu-label border-b hu-line pb-3 text-[var(--hu-perform)]">{g.name}</h3>
            <ul className="divide-y divide-[rgba(242,239,233,0.07)]">
              {g.items.map((t, i) => (
                <li key={i} className="flex items-start justify-between gap-4 py-3.5">
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-[var(--hu-paper)] sm:text-base">{t.area}</span>
                    <span className="hu-faint mt-0.5 block text-xs leading-relaxed">{t.place}</span>
                  </span>
                  {t.years && (
                    <span className="hu-num shrink-0 pt-0.5 text-xs text-[var(--hu-dim)]">{t.years}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* special skills strip */}
      <div className="mt-12">
        <h3 className="hu-label border-b hu-line pb-3 text-[var(--hu-perform)]">Special skills</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {site.skills?.map((s) => (
            <li key={s} className="hu-chip !border-[rgba(232,180,95,0.3)] !bg-[rgba(232,180,95,0.07)] !text-[#ecd9b0]">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
