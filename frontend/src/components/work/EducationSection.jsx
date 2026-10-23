import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import professional from '@/content/professional.json'

const EASE = [0.16, 1, 0.3, 1]
const edu = professional.education

export default function EducationSection() {
  const { ref, show } = useRevealed(0.25)
  return (
    <section className="hu-wrap hu-section !pt-4" aria-label="Education and achievements">
      <motion.div
        ref={ref}
        className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16"
        initial={{ opacity: 0, y: 30 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        {/* education */}
        <div>
          <h2 className="hu-h2">Education</h2>
          <div className="mt-7 border-l-2 border-[var(--hu-work)] pl-6">
            <p className="hu-display text-lg font-semibold tracking-tight sm:text-xl">{edu.school}</p>
            <p className="hu-serif mt-1 text-lg italic text-[#c3d2e8]">{edu.degree}</p>
            <p className="hu-faint hu-num mt-1.5 text-xs">{edu.graduation} · {edu.place}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {edu.honors.map((h) => (
                <li key={h} className="hu-chip">{h}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* achievements */}
        <div>
          <h2 className="hu-h2">Markers</h2>
          <ul className="mt-7 divide-y divide-[rgba(242,239,233,0.08)]">
            {professional.achievements.map((a) => (
              <li key={a.title} className="py-4">
                <p className="text-sm font-medium text-[var(--hu-paper)] sm:text-base">{a.title}</p>
                <p className="hu-dim mt-0.5 text-sm leading-relaxed">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
