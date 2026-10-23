import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
