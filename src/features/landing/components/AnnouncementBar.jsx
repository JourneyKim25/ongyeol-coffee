import { motion } from 'framer-motion'

export default function AnnouncementBar() {
  return (
    <motion.div
      className="announcement"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <span>좋은 커피가 머무는 곳, 온결커피</span>
      <a href="#franchise">
        새로운 파트너를 찾고 있어요 <span aria-hidden="true">↗</span>
      </a>
    </motion.div>
  )
}
