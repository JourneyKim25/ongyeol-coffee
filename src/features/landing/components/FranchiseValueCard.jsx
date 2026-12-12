import { motion } from 'framer-motion'
import { fadeUpVariants } from '../motion.js'

export default function FranchiseValueCard({ item, index }) {
  return (
    <motion.article
      className="value-card"
      variants={fadeUpVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <span className="value-card__number">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="value-card__icon" aria-hidden="true">
        {item.icon}
      </span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <span className="value-card__rule" />
    </motion.article>
  )
}
