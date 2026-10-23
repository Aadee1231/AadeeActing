import { useRef } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

// One-shot "entered view" flag that also short-circuits to shown under
// reduced motion — drive `animate` props with `show`.
export function useRevealed(amount = 0.25) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, amount })
  return { ref, show: reduce || inView }
}
