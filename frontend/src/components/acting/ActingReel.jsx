import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { useRevealed } from '@/hooks/useRevealed'
import site from '@/content/site.json'

const ReactPlayer = lazy(() => import('react-player'))
const EASE = [0.16, 1, 0.3, 1]

// The current reel URL is a placeholder — verify it's real before embedding.
const reelUrl = site.reel?.youtube || ''
const reelReady = /^https:\/\/(www\.)?(youtube\.com|youtu\.be|vimeo\.com)\//.test(reelUrl)
  && !reelUrl.includes('XXXX')

export default function ActingReel() {
  const { ref, show } = useRevealed(0.25)

  return (
    <section id="reel" className="hu-wrap hu-section !pt-6" aria-label="Showreel">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <h2 className="hu-h2">The reel</h2>
        <p className="hu-dim mt-4 max-w-[56ch] text-sm leading-relaxed md:text-base">
          Range, presence, and camera work — compressed into a few minutes.
        </p>

        {/* widescreen presentation */}
        <div className="hu-frame mt-8 aspect-video w-full overflow-hidden">
          {reelReady ? (
            <Suspense
              fallback={
                <div className="flex h-full items-center justify-center bg-[var(--hu-ink-2)]">
                  <span className="hu-label text-[var(--hu-faint)]">loading reel…</span>
                </div>
              }
            >
              <ReactPlayer url={reelUrl} width="100%" height="100%" controls playing={false} />
            </Suspense>
          ) : (
            /* truthful fallback — the reel link is being finalized */
            <div className="relative h-full w-full">
              <img
                src="/media/stills/12-lg.jpg"
                alt="Production still"
                className="h-full w-full object-cover opacity-40"
                loading="lazy"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[rgba(8,8,13,0.45)] p-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--hu-perform)]/50 text-[var(--hu-perform)]" aria-hidden="true">
                  <Play size={20} />
                </span>
                <p className="hu-serif max-w-[38ch] text-xl italic text-[var(--hu-paper)] md:text-2xl">
                  the reel is being cut
                </p>
                <p className="hu-dim max-w-[46ch] text-sm leading-relaxed">
                  The showreel link is being finalized. Casting directors — email for a
                  private link and it&apos;ll reach you the same day.
                </p>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent('Reel request — Aadee Chheda')}`}
                  className="hu-label mt-1 border-b border-[var(--hu-perform)] pb-1 text-[var(--hu-perform)]"
                >
                  request the reel →
                </a>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  )
}
