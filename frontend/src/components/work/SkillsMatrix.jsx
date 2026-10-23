import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import professional from '@/content/professional.json'

const EASE = [0.16, 1, 0.3, 1]

function Row({ category, items, index }) {
  const { ref, show } = useRevealed(0.35)
  return (
    <motion.div
      ref={ref}
      className="grid gap-3 border-t hu-line py-6 sm:grid-cols-[11rem_1fr] lg:grid-cols-[14rem_1fr]"
      initial={{ opacity: 0, y: 20 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.6, delay: index * 0.04, ease: EASE }}
    >
      <h3 className="hu-label pt-1 text-[var(--hu-work)]">{category}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((s) => (
          <li key={s} className="hu-chip">{s}</li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function SkillsMatrix() {
  return (
    <section className="hu-wrap hu-section !pt-4" aria-label="Technical skills">
      <h2 className="hu-h2">Technical range</h2>
      <p className="hu-dim mt-4 max-w-[60ch] text-sm leading-relaxed md:text-base">
        {professional.foundations}
      </p>

      <div className="mt-8">
        {professional.skills.map((s, i) => (
          <Row key={s.category} category={s.category} items={s.items} index={i} />
        ))}
        <div className="border-t hu-line" />
      </div>
    </section>
  )
}
