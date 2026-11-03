import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import ContactForm from '@/components/ContactForm'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

export default function ActingContact() {
  const { ref, show } = useRevealed(0.2)
  const s = site.socials

  return (
    <section id="contact" ref={ref} className="relative border-t hu-line" data-world="perform" aria-label="Acting résumé and contact">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60rem 24rem at 50% 115%, color-mix(in srgb, var(--world) 13%, transparent), transparent 65%)',
        }}
        aria-hidden="true"
      />
      <motion.div
        className="hu-wrap relative z-10 py-16 md:py-24"
        initial={{ opacity: 0, y: 24 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <h2 className="hu-display text-[9vw] font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
          CAST THE<br />
          <span className="hu-serif font-normal italic text-[#ffd9a0]">next one well.</span>
        </h2>
        <p className="hu-dim mt-5 max-w-[52ch] text-sm leading-relaxed md:text-base">
          For casting, representation, and performance opportunities — based in {site.location}.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href={site.resumeUrl} target="_blank" rel="noreferrer" className="hu-btn-gold">
            View acting résumé
          </a>
          <a href={site.resumeUrl} download className="hu-btn-line">
            Download ↓
          </a>
        </div>
        <p className="hu-faint mt-3 text-xs">Acting résumé — separate from the engineering résumé on the Professional page.</p>

        <nav className="mt-8 flex flex-wrap gap-x-7 gap-y-3" aria-label="Acting profiles">
          {s.instagram && (
            <a href={s.instagram} target="_blank" rel="noreferrer"
               className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-dim)] transition-colors hover:border-[var(--hu-perform)] hover:text-[var(--hu-perform)]">
              Instagram ↗
            </a>
          )}
          {s.youtube && (
            <a href={s.youtube} target="_blank" rel="noreferrer"
               className="hu-label border-b border-[var(--hu-line)] pb-1 text-[var(--hu-dim)] transition-colors hover:border-[var(--hu-perform)] hover:text-[var(--hu-perform)]">
              YouTube ↗
            </a>
          )}
        </nav>

        <div className="mt-12">
          <ContactForm defaultCategory="acting" />
        </div>
      </motion.div>
    </section>
  )
}
