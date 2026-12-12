import { motion } from 'framer-motion'
import { menuItems } from '../data/menuItems.js'
import { fadeUpVariants, staggerVariants } from '../motion.js'
import Eyebrow from './Eyebrow.jsx'
import MenuCard from './MenuCard.jsx'

export default function MenuSection() {
  return (
    <section className="menu-section section-pad" id="menu">
      <div className="page-width">
        <motion.div
          className="section-heading"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeUpVariants}>
            <Eyebrow>MADE FOR YOUR MOMENT</Eyebrow>
            <h2>
              오늘은 어떤
              <br className="mobile-break" /> 온기가 필요하세요?
            </h2>
          </motion.div>
          <motion.p
            className="section-heading__description"
            variants={fadeUpVariants}
          >
            한 잔의 커피부터 작은 디저트까지,
            <br />
            정성스럽게 준비한 온결의 시그니처를 만나보세요.
          </motion.p>
        </motion.div>

        <motion.div
          className="menu-grid"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {menuItems.map((item, index) => (
            <MenuCard item={item} index={index} key={item.name} />
          ))}
        </motion.div>

        <motion.p
          className="menu-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          * 메뉴와 이미지는 브랜드 소개를 위한 예시이며, 매장별로 다를 수 있습니다.
        </motion.p>
      </div>
    </section>
  )
}
