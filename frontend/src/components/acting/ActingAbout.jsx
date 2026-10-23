import { motion } from 'framer-motion'
import { useRevealed } from '@/hooks/useRevealed'
import site from '@/content/site.json'

const EASE = [0.16, 1, 0.3, 1]

export default function ActingAbout() {
  const { ref, show } = useRevealed(0.25)
  return (
    <section id="about" ref={ref} className="hu-wrap hu-section !pt-6" aria-label="About the performer">
      <motion.div
        className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16"
        initial={{ opacity: 0, y: 28 }}
        animate={show ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <div className="hu-frame mx-auto w-full max-w-[17rem] rotate-1 lg:max-w-[19rem]">
          <img
            src="/media/acting/passport.jpg"
            alt="Aadee Chheda — portrait"
            className="aspect-[3/2] w-full object-cover object-[center_20%]"
            loading="lazy"
          />
        </div>

        <div>
          <h2 className="hu-serif text-4xl italic leading-[1.1] tracking-tight md:text-5xl">
            the performer
          </h2>
          <div className="hu-dim mt-6 max-w-[60ch] space-y-4 text-sm leading-relaxed md:text-base">
            <p>{site.about.p1}</p>
            <p>{site.about.p2}</p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
