import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import professional from '@/content/professional.json'

const EASE = [0.16, 1, 0.3, 1]
const r = professional.resume
const available = r.status === 'available'

export default function ResumeSection() {
  const { ref, show } = useRevealed(0.25)
  return (
    <section className="hu-wrap hu-section !pt-4" aria-label="Résumé">
      <motion.div
        ref={ref}
        className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-16"
        initial={{ opacity: 0, y: 30 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div>
          <h2 className="hu-h2">The résumé</h2>
          <p className="hu-dim mt-4 max-w-[52ch] text-sm leading-relaxed md:text-base">
            {r.note}
          </p>
          <p className="hu-faint mt-3 text-xs tracking-wide">
            PDF · one page · updated {r.updated}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {available ? (
              <>
                <a href={r.viewUrl} target="_blank" rel="noreferrer" className="hu-btn-steel">
                  Open PDF ↗
                </a>
                <a href={r.viewUrl} download={r.downloadName} className="hu-btn-line">
                  Download ↓
                </a>
              </>
            ) : (
              <p className="hu-chip">PDF available on request</p>
            )}
          </div>
        </div>

        {/* embedded preview on desktop; mobile uses the buttons above */}
        {available && (
          <div className="hu-frame hidden aspect-[8.5/11] overflow-hidden lg:block">
            <object
              data={r.viewUrl}
              type="application/pdf"
              className="h-full w-full"
              aria-label="Résumé PDF preview"
            >
              <div className="flex h-full items-center justify-center p-8 text-center">
                <a href={r.viewUrl} target="_blank" rel="noreferrer" className="hu-btn-line">
                  Open the résumé PDF ↗
                </a>
              </div>
            </object>
          </div>
        )}
      </motion.div>
    </section>
  )
}
