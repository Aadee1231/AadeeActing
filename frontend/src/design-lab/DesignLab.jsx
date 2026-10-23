import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import ConceptA from './concepts/ConceptA'
import ConceptB from './concepts/ConceptB'
import { injectLabFonts } from './fonts'
import './lab.css'

const NOTES = {
  a: {
    title: 'Concept A — The Living AC',
    points: [
      'Dimensional AC monogram: 8 real translateZ layers — pointer tilt produces true parallax, no WebGL.',
      'Ivory/silver "A" face over graphite body; vermilion "C" over ember body. Stroke-draw entrance.',
      'Hover / tap splits the monogram and reveals BUILD · PERFORM · CREATE · WORK facets.',
      'Touch: drag to tilt, tap to split, dedicated chip row for one-thumb navigation.',
      'Specular light follows the pointer; everything disabled under reduced-motion.',
    ],
  },
  b: {
    title: 'Concept B — The Cinematic Identity',
    points: [
      'Opening-credits reveal: masked kinetic type, solid AADEE over outlined CHHEDA.',
      'Rotating role word (Developer → Actor → Creator → Entrepreneur) as the story beat.',
      'Sticky 175vh scroll track — name drifts up, scales, and fades into the featured build.',
      'Ghost type layer parallaxes against the pointer; mobile keeps structure, drops parallax.',
      'Featured project arrives through natural scrolling — no hijacking, one-tap CTA throughout.',
    ],
  },
}

export default function DesignLab() {
  const [params, setParams] = useSearchParams()
  const concept = params.get('c') === 'b' ? 'b' : 'a'
  const [notes, setNotes] = useState(false)

  useEffect(() => {
    injectLabFonts()
    const prev = document.title
    document.title = 'A·C — Design Lab'
    return () => { document.title = prev }
  }, [])

  const pick = (c) => setParams({ c }, { replace: true })
  const note = NOTES[concept]

  return (
    <div className="lab-root">
      {concept === 'a' ? <ConceptA /> : <ConceptB />}

      {/* switcher */}
      <div className="fixed left-1/2 top-4 z-50 -translate-x-1/2">
        <div className="lab-grotesk flex items-center gap-1 rounded-full border border-white/15 bg-black/60 p-1 text-xs backdrop-blur">
          {['a', 'b'].map((c) => (
            <button
              key={c}
              onClick={() => pick(c)}
              className={`rounded-full px-4 py-1.5 tracking-[0.2em] transition-colors ${
                concept === c ? 'bg-[#ff5147] text-white' : 'text-[#f4f1ea]/60 hover:text-[#f4f1ea]'
              }`}
            >
              {c.toUpperCase()}
            </button>
          ))}
          <button
            onClick={() => setNotes((v) => !v)}
            aria-label="Design notes"
            className="rounded-full px-3 py-1.5 text-[#f4f1ea]/60 hover:text-[#f4f1ea]"
          >
            ⓘ
          </button>
          <Link
            to="/"
            aria-label="Exit design lab"
            className="rounded-full px-3 py-1.5 text-[#f4f1ea]/60 hover:text-[#f4f1ea]"
          >
            ×
          </Link>
        </div>
      </div>

      {/* notes panel */}
      <AnimatePresence>
        {notes && (
          <motion.aside
            className="fixed bottom-0 right-0 z-50 w-full max-w-sm border-l border-t border-white/15 bg-black/85 p-6 backdrop-blur md:bottom-6 md:right-6 md:border"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between">
              <h2 className="lab-grotesk text-sm tracking-[0.15em]">{note.title}</h2>
              <button onClick={() => setNotes(false)} aria-label="Close notes" className="text-[#f4f1ea]/60 hover:text-[#f4f1ea]">×</button>
            </div>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#f4f1ea]/70">
              {note.points.map((p, i) => <li key={i}>— {p}</li>)}
            </ul>
            <p className="mt-4 text-[10px] tracking-[0.2em] text-[#f4f1ea]/40">DESIGN LAB — NOT IN PRODUCTION NAV</p>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  )
}
