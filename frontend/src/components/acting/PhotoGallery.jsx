import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Lightbox from '@/components/Lightbox'
import { useRevealed } from '@/hooks/useRevealed'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

// Art-directed grid: a few frames get double size, the rest tile around them.
// Grid thumbs are the ~1MP -sm derivatives; the lightbox loads -lg (~2.2MP).
const FEATURE_INDICES = new Set([0, 5, 11])

export default function PhotoGallery() {
  const reduce = useReducedMotion()
  const { ref, show } = useRevealed(0.1)
  const photos = useMemo(() => {
    const seen = new Set()
    return (site.gallery || [])
      .filter((h) => {
        const k = (h.src || '').toLowerCase()
        if (seen.has(k)) return false
        seen.add(k)
        return true
      })
      .map((h) => {
        const n = (h.src.match(/(\d+)\.jpg$/) || [])[1]
        return {
          thumb: `/media/stills/${n}-sm.jpg`,
          src: `/media/stills/${n}-lg.jpg`,
          alt: h.alt || 'Production still',
        }
      })
      .filter((h) => h.src.includes('null') === false)
  }, [])

  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)
  const openAt = (i) => { setIdx(i); setOpen(true) }

  return (
    <section id="photos" ref={ref} className="hu-wrap hu-section !pt-6" aria-label="Photography">
      <h2 className="hu-h2">On stage &amp; on set</h2>
      <p className="hu-dim mt-4 max-w-[56ch] text-sm leading-relaxed md:text-base">
        Production photography and headshots — tap any frame to walk through it fullscreen.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {photos.map((h, i) => (
          <motion.button
            type="button"
            key={h.src}
            onClick={() => openAt(i)}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, delay: (i % 6) * 0.05, ease: EASE }}
            className={`hu-frame group overflow-hidden ${
              FEATURE_INDICES.has(i) ? 'col-span-2 row-span-2' : ''
            }`}
            aria-label={`Open ${h.alt}`}
          >
            <img
              src={h.thumb}
              alt={h.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </motion.button>
        ))}
      </div>

      <Lightbox
        open={open}
        items={photos}
        index={idx}
        onClose={() => setOpen(false)}
        onPrev={() => setIdx((i) => (i - 1 + photos.length) % photos.length)}
        onNext={() => setIdx((i) => (i + 1) % photos.length)}
      />
    </section>
  )
}
