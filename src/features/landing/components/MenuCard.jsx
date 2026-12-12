import { motion } from 'framer-motion'
import { fadeUpVariants } from '../motion.js'

export default function MenuCard({ item, index }) {
  return (
    <motion.article
      className="menu-card"
      variants={fadeUpVariants}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.28 }}
    >
      <div className={`menu-card__image ${item.className}`}>
        <img src={item.image} alt={item.imageAlt} loading="lazy" />
        <span className="menu-card__number">
          {String(index + 1).padStart(2, '0')} / SIGNATURE
        </span>
      </div>
      <div className="menu-card__info">
        <div>
          <p className="menu-card__english">{item.englishName}</p>
          <h3>{item.name}</h3>
          <p className="menu-card__description">{item.description}</p>
        </div>
        <span className="menu-card__arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </motion.article>
  )
}
