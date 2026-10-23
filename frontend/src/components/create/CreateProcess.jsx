import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'

const EASE = [0.16, 1, 0.3, 1]

const STEPS = [
  {
    n: 'i.',
    title: 'the thing gets built',
    text: 'Every video starts as a real artifact — a game, an app, a performance. If there\'s nothing real to show, there\'s nothing to film.',
  },
  {
    n: 'ii.',
    title: 'the story gets found',
    text: 'The angle is usually the hardest part: what did this cost, what broke, what surprised me. The honest version beats the polished one.',
  },
  {
    n: 'iii.',
    title: 'the cut gets made',
    text: 'Shooting on whatever\'s in reach and editing for pace — vertical for the feed, widescreen when the story earns it.',
  },
]

export default function CreateProcess() {
  const { ref, show } = useRevealed(0.2)
  return (
    <section className="hu-wrap hu-section !pt-4" aria-label="Creative process">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 26 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <h2 className="hu-h2">How a video gets made</h2>
        <p className="hu-dim mt-4 max-w-[56ch] text-sm leading-relaxed md:text-base">
          No studio, no crew — just a build, a camera, and a story worth telling.
        </p>
      </motion.div>

      <ol className="mt-10 grid gap-px border hu-line bg-[var(--hu-line)] md:grid-cols-3">
        {STEPS.map((s) => (
          <li key={s.n} className="bg-[var(--hu-ink)] p-6 md:p-8">
            <span className="hu-serif text-3xl italic text-[var(--hu-create)]">{s.n}</span>
            <h3 className="hu-display mt-4 text-base font-semibold tracking-tight">{s.title}</h3>
            <p className="hu-dim mt-2.5 text-sm leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
