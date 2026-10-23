import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import professional from '@/content/professional.json'

const EASE = [0.16, 1, 0.3, 1]

function Entry({ job, open, onToggle }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative border-l-2 border-[rgba(159,182,218,0.2)] pl-6 sm:pl-8">
      {/* node */}
      <span
        className={`absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full ${
          job.current ? 'bg-[var(--hu-work)] shadow-[0_0_12px_rgba(159,182,218,0.8)]' : 'bg-[var(--hu-line)]'
        }`}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="group flex w-full items-start justify-between gap-4 py-5 text-left"
      >
        <span>
          <span className="hu-display block text-lg font-semibold tracking-tight sm:text-xl">
            {job.company}
            {job.current && (
              <span className="ml-3 align-middle text-[0.6rem] font-medium uppercase tracking-[0.22em] text-[var(--hu-work)]">
                current
              </span>
            )}
          </span>
          <span className="hu-serif mt-1 block text-lg italic text-[#c3d2e8]">{job.role}</span>
          <span className="hu-faint hu-num mt-1.5 block text-xs">{job.dates} · {job.place}</span>
        </span>
        <motion.span
          className="mt-2 shrink-0 text-[var(--hu-faint)] transition-colors group-hover:text-[var(--hu-work)]"
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          aria-hidden="true"
        >
          <Plus size={18} strokeWidth={1.5} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { height: 0, opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="overflow-hidden"
          >
            <ul className="space-y-4 pb-7 pr-2">
              {job.bullets.map((b) => (
                <li key={b.title}>
                  <p className="text-sm font-medium text-[var(--hu-paper)]">{b.title}</p>
                  <p className="hu-dim mt-1 max-w-[62ch] text-sm leading-relaxed">{b.text}</p>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-2 pb-7">
              {job.tags.map((t) => (
                <li key={t} className="hu-chip">{t}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ExperienceTimeline() {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section className="hu-wrap hu-section !pt-6" aria-label="Professional experience">
      <h2 className="hu-h2">Experience</h2>
      <p className="hu-dim mt-4 max-w-[60ch] text-sm leading-relaxed md:text-base">
        Three concurrent roles right now — tap any position to open what the work actually was.
      </p>

      <div className="mt-10">
        {professional.experience.map((job, i) => (
          <Entry
            key={job.company}
            job={job}
            open={openIdx === i}
            onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  )
}
