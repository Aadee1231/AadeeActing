import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import professional from '@/content/professional.json'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]
const l = professional.links

export default function WorkContact() {
  const { ref, show } = useRevealed(0.35)
  return (
    <section className="relative overflow-hidden border-t hu-line" data-world="work" aria-label="Professional contact">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60rem 24rem at 50% 115%, color-mix(in srgb, var(--world) 14%, transparent), transparent 65%)',
        }}
        aria-hidden="true"
      />
      <motion.div
        ref={ref}
        className="hu-wrap relative z-10 py-20 text-center md:py-28"
        initial={{ opacity: 0, y: 24 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <h2 className="hu-display text-[9vw] font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
          BUILD SOMETHING<br />
          <span className="hu-serif font-normal italic text-[#c3d2e8]">worth shipping.</span>
        </h2>

        <p className="hu-dim mx-auto mt-5 max-w-[52ch] text-sm leading-relaxed md:text-base">
          Internships, collaborations, interesting problems — if you're hiring for 2027 or
          building something worth engineering, I'd like to hear about it.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact?type=engineering" className="hu-btn-steel">
            Get in touch
          </Link>
          <a href={`mailto:${l.email}`} className="hu-btn-line">
            {site.email}
          </a>
        </div>

        <nav className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3" aria-label="Professional links">
          {[
            ['LinkedIn', l.linkedin],
            ['GitHub', l.github],
            ['Flavur AI', l.flavur],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-dim)] transition-colors hover:border-[var(--hu-work)] hover:text-[var(--hu-work)]"
            >
              {label} ↗
            </a>
          ))}
        </nav>
      </motion.div>
    </section>
  )
}
