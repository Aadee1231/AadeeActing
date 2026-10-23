import { useEffect } from 'react'
import { useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

// Normalized pointer position (-1..1) as springs. Covers mouse, pen, and
// touch drags via pointer events; returns to center when the pointer leaves.
// Disabled entirely under prefers-reduced-motion.
export function usePointer() {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 90, damping: 18, mass: 0.6 })
  const sy = useSpring(py, { stiffness: 90, damping: 18, mass: 0.6 })

  useEffect(() => {
    if (reduce) return
    const move = (e) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1)
      py.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    const reset = (e) => {
      if (e.type === 'blur' || !e.relatedTarget) { px.set(0); py.set(0) }
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', reset)
    window.addEventListener('blur', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', reset)
      window.removeEventListener('blur', reset)
    }
  }, [reduce, px, py])

  return { sx, sy }
}
