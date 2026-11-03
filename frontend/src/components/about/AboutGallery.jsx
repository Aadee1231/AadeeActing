import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Lightbox from '@/components/Lightbox'
import about from '@/content/about.json'

const EASE = [0.16, 1, 0.3, 1]
const { gallery } = about

export default function AboutGallery() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)
  const items = gallery.items

  return (
    <section className="relative border-t hu-line" aria-label="Photographs">
      <div className="hu-wrap hu-section !pb-8">
        <motion.h2
          className="hu-h2"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {gallery.heading.toUpperCase()}
        </motion.h2>
        <p className="hu-dim mt-4 max-w-[56ch] text-sm leading-relaxed md:text-base">{gallery.sub}</p>
      </div>

      {/* film strip — bleeds to the edge, starts aligned with the wrap */}
      <div className="hu-strip hu-strip-pad" role="list">
        {items.map((ph, i) => (
          <motion.figure
            key={ph.src}
            role="listitem"
            className="w-[16rem] shrink-0 sm:w-[19rem]"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: Math.min(i, 4) * 0.06, ease: EASE }}
          >
            <button
              type="button"
              onClick={() => { setIdx(i); setOpen(true) }}
              className="hu-frame group block w-full overflow-hidden"
              aria-label={`Open photo: ${ph.caption}`}
            >
              <img
                src={ph.src}
                alt={ph.alt}
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
              />
            </button>
            <figcaption className="hu-label mt-2.5 text-[0.58rem] text-[var(--hu-faint)]">
              {String(i + 1).padStart(2, '0')} — {ph.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* honest gap list — the personal shots still needed */}
      <div className="hu-wrap mt-10 pb-16">
        <p className="hu-label text-[var(--hu-faint)]">still to shoot / supply</p>
        <ul className="hu-faint mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-xs">
          {gallery.wanted.map((w) => (
            <li key={w} className="flex items-baseline gap-2">
              <span className="text-[var(--hu-ember)]" aria-hidden="true">·</span>
              {w}
            </li>
          ))}
        </ul>
      </div>

      <Lightbox
        open={open}
        items={items}
        index={idx}
        onClose={() => setOpen(false)}
        onPrev={() => setIdx((i) => (i - 1 + items.length) % items.length)}
        onNext={() => setIdx((i) => (i + 1) % items.length)}
      />
    </section>
  )
}
