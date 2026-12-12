import { motion } from 'framer-motion'

export default function Brand({ footer = false }) {
  return (
    <motion.a
      className={`brand${footer ? ' brand--footer' : ''}`}
      href="#home"
      aria-label="온결커피 홈"
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.2 }}
    >
      <span className="brand__mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="brand__wordmark">
        ONGYEOL
        <small>COFFEE</small>
      </span>
    </motion.a>
  )
}
