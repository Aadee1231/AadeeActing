import { motion, useReducedMotion } from 'framer-motion'
import about from '@/content/about.json'

const EASE = [0.16, 1, 0.3, 1]
const { story } = about

function ChapterVisual({ ch, side }) {
  const reduce = useReducedMotion()
  const enter = {
    initial: reduce ? false : { opacity: 0, y: 40, rotate: side === 'right' ? 4 : -4 },
    whileInView: { opacity: 1, y: 0, rotate: side === 'right' ? 1.5 : -1.5 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.9, ease: EASE },
  }

  return (
    <motion.figure {...enter} className="w-full">
      {ch.image ? (
        <div className="hu-frame">
          <img src={ch.image.src} alt={ch.image.alt} className="aspect-[4/3] w-full object-cover" loading="lazy" />
        </div>
      ) : (
        /* honest typographic plate — there is no childhood photo yet */
        <div className="hu-frame flex aspect-[4/3] w-full flex-col justify-center gap-3 bg-[var(--hu-ink-2)] p-6 sm:p-8">
          <p className="hu-label text-[var(--hu-ember)]">{ch.plate.label}</p>
          {ch.plate.lines.map((l) => (
            <p key={l} className="hu-display text-base font-semibold tracking-[0.08em] text-[var(--hu-paper)] sm:text-lg">
              {l.toUpperCase()}
            </p>
          ))}
        </div>
      )}
      <figcaption className="hu-label mt-2.5 text-center text-[0.58rem] text-[var(--hu-faint)]">
        {ch.image?.caption || 'a plate, not a photo — real ones coming'}
      </figcaption>

      {ch.statusList && (
        <ul className="mt-4 border-t hu-line pt-3">
          {ch.statusList.map((s) => (
            <li key={s} className="hu-label flex items-baseline gap-2.5 py-1.5 text-[0.62rem] text-[var(--hu-dim)]">
              <span className="text-[var(--hu-ember)]" aria-hidden="true">—</span>
              {s}
            </li>
          ))}
        </ul>
      )}
    </motion.figure>
  )
}

export default function StoryChapters() {
  const reduce = useReducedMotion()
  return (
    <section className="relative border-t hu-line" aria-label="The story so far">
      <div className="hu-wrap hu-section">
        <motion.h2
          className="hu-display text-[10vw] font-bold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl"
          initial={reduce ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          {story.heading.toUpperCase()}
        </motion.h2>
        <p className="hu-serif mt-3 text-xl italic text-[var(--hu-dim)] md:text-2xl">{story.sub}</p>

        <ol className="relative mt-14 space-y-16 md:mt-20 md:space-y-24">
          {/* the spine */}
          <span
            aria-hidden="true"
            className="absolute left-[1.15rem] top-2 hidden h-[calc(100%-1rem)] w-px bg-[var(--hu-line)] md:block"
          />
          {story.chapters.map((ch, i) => {
            const side = i % 2 ? 'left' : 'right'
            return (
              <li key={ch.slug} className="relative">
                <div className={`grid gap-8 md:grid-cols-[auto_1fr_0.9fr] md:gap-12 lg:gap-16 ${side === 'left' ? 'md:[&>*:last-child]:order-2 md:[&>*:nth-child(2)]:order-3' : ''}`}>
                  {/* chapter numeral on the spine */}
                  <div className="flex items-start gap-4 md:w-[5.5rem] md:flex-col md:items-center md:gap-3 md:pt-1">
                    <motion.span
                      aria-hidden="true"
                      className="hu-display hu-num text-4xl font-bold text-[var(--hu-ember)] md:text-5xl"
                      initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 0.6, ease: EASE }}
                    >
                      {ch.num}
                    </motion.span>
                    <span aria-hidden="true" className="mt-2 hidden h-10 w-px bg-[var(--hu-line)] md:block" />
                  </div>

                  <motion.div
                    className="min-w-0"
                    initial={reduce ? false : { opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: EASE }}
                  >
                    <p className="hu-label text-[var(--hu-faint)]">
                      chapter {ch.num} · {ch.kicker}
                    </p>
                    <h3 className="hu-display mt-3 text-[7.5vw] font-bold leading-[1.05] tracking-tight sm:text-3xl lg:text-4xl">
                      {ch.title}
                    </h3>
                    <div className="hu-dim mt-5 max-w-[56ch] space-y-4 text-sm leading-relaxed md:text-base">
                      {ch.body.map((p, j) => (
                        <p key={j} className={j === 0 ? 'hu-serif text-lg italic text-[var(--hu-paper)] md:text-xl' : ''}>
                          {p}
                        </p>
                      ))}
                    </div>
                  </motion.div>

                  <ChapterVisual ch={ch} side={side} />
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
