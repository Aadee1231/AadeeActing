import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

export default function CreateOutro() {
  const { ref, show } = useRevealed(0.3)
  const s = site.socials
  return (
    <section className="relative overflow-hidden border-t hu-line" data-world="create" aria-label="Collaborate">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(56rem 22rem at 50% 115%, color-mix(in srgb, var(--world) 14%, transparent), transparent 65%)' }}
        aria-hidden="true"
      />
      <motion.div
        ref={ref}
        className="hu-wrap relative z-10 py-18 text-center md:py-24"
        initial={{ opacity: 0, y: 24 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <h2 className="hu-display text-[9vw] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          GOT A STORY<br />
          <span className="hu-serif font-normal italic text-[var(--hu-create)]">worth filming?</span>
        </h2>
        <p className="hu-dim mx-auto mt-5 max-w-[50ch] text-sm leading-relaxed md:text-base">
          Collaborations, brand work, filmmaking projects, or just an idea that needs a camera —
          the studio door is open.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact?type=collaboration" className="hu-btn-create">Start a project</Link>
          {s.youtube && (
            <a href={s.youtube} target="_blank" rel="noreferrer" className="hu-btn-line">YouTube ↗</a>
          )}
          {s.instagram && (
            <a href={s.instagram} target="_blank" rel="noreferrer"
               className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-create)] hover:text-[var(--hu-create)]">
              Instagram ↗
            </a>
          )}
        </div>
      </motion.div>
    </section>
  )
}
