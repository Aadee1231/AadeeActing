import { motion, useReducedMotion } from 'framer-motion'
import Universe from '@/components/Universe'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

// filmstrip frames — real imagery, honest about what they are
const FRAMES = [
  { src: '/media/roadstronaut-play.jpg', label: 'roadstronaut' },
  { src: '/media/stills/13-sm.jpg', label: 'on stage' },
  { src: '/media/roadstronaut-menu.jpg', label: 'the build' },
  { src: '/media/stills/7-sm.jpg', label: 'production' },
]

export default function CreateHero() {
  const reduce = useReducedMotion()
  const yt = site.socials?.youtube
  const ig = site.socials?.instagram

  return (
    <section className="relative overflow-hidden" data-world="create">
      <Universe horizon={false} />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(48rem 26rem at 88% 4%, color-mix(in srgb, var(--world) 12%, transparent), transparent 60%),' +
            'radial-gradient(40rem 22rem at 6% 96%, rgba(255,107,74,0.10), transparent 60%)',
        }}
        aria-hidden="true"
      />
      <div className="hu-wrap relative z-10 pb-14 pt-14 sm:pt-20 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <span className="hu-mask">
              <motion.span
                className="hu-label block text-[var(--hu-create)]"
                initial={reduce ? false : { y: '112%' }}
                animate={reduce ? undefined : { y: '0%' }}
                transition={{ duration: 1, delay: 0.1, ease: EASE }}
              >
                the create world — the studio
              </motion.span>
            </span>

            <h1 className="mt-5">
              <span className="hu-mask">
                <motion.span
                  className="hu-serif block pb-[0.06em] text-[11.5vw] italic leading-[1.12] text-[var(--hu-paper)] sm:text-6xl lg:text-[4.6rem]"
                  initial={reduce ? false : { y: '112%' }}
                  animate={reduce ? undefined : { y: '0%' }}
                  transition={{ duration: 1, delay: 0.25, ease: EASE }}
                >
                  I don&apos;t just build things.
                </motion.span>
              </span>
              <span className="hu-mask">
                <motion.span
                  className="hu-display block text-[9.5vw] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.8rem]"
                  initial={reduce ? false : { y: '112%' }}
                  animate={reduce ? undefined : { y: '0%' }}
                  transition={{ duration: 1, delay: 0.4, ease: EASE }}
                >
                  I TELL STORIES ABOUT THEM.
                </motion.span>
              </span>
            </h1>

            <motion.p
              className="hu-dim mt-6 max-w-[52ch] leading-relaxed"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Documenting the whole ride — shipping apps and games, AI builds,
              internship days, hackathon nights, and the stage in between.
              This is the studio where the footage lives.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-4"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.95, ease: EASE }}
            >
              <a href="#films" className="hu-btn-create">
                Watch the studio
              </a>
              {yt && (
                <a href={yt} target="_blank" rel="noreferrer" className="hu-btn-line">
                  YouTube ↗
                </a>
              )}
              {ig && (
                <a href={ig} target="_blank" rel="noreferrer"
                   className="hu-label inline-flex items-center border-b border-[var(--hu-line)] pb-1 text-[var(--hu-paper)] transition-colors hover:border-[var(--hu-create)] hover:text-[var(--hu-create)]">
                  Instagram ↗
                </a>
              )}
            </motion.div>
          </div>

          {/* filmstrip — real frames, sprocket holes, staggered rise */}
          <div className="grid grid-cols-4 gap-2.5 lg:gap-3" aria-hidden="true">
            {FRAMES.map((f, i) => (
              <motion.div
                key={f.src}
                className="hu-frame relative overflow-hidden"
                initial={reduce ? false : { y: 44, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.55 + i * 0.12, ease: EASE }}
              >
                {/* sprocket strip */}
                <div className="flex justify-between gap-1 bg-black/60 px-1.5 py-1">
                  {[0, 1, 2].map((h) => <span key={h} className="h-1.5 w-1.5 rounded-[1px] bg-white/25" />)}
                </div>
                <img
                  src={f.src}
                  alt=""
                  className={`w-full object-cover ${i % 2 ? 'aspect-[9/16]' : 'aspect-[9/14]'}`}
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
                <div className="flex justify-between gap-1 bg-black/60 px-1.5 py-1">
                  {[0, 1, 2].map((h) => <span key={h} className="h-1.5 w-1.5 rounded-[1px] bg-white/25" />)}
                </div>
                <span className="hu-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-black/55 px-2 py-1 text-[0.55rem] text-white/80 backdrop-blur-sm">
                  {f.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
