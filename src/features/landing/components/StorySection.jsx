import { motion } from 'framer-motion'
import {
  slideFromLeftVariants,
  slideFromRightVariants,
} from '../motion.js'
import Eyebrow from './Eyebrow.jsx'

export default function StorySection() {
  return (
    <section className="story-section" id="story">
      <motion.div
        className="story-section__image"
        variants={slideFromLeftVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85"
          alt="나무와 초록 식물로 꾸민 편안한 카페"
          loading="lazy"
        />
        <span className="story-section__image-label">A PLACE TO BREATHE</span>
      </motion.div>
      <motion.div
        className="story-section__content"
        variants={slideFromRightVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <Eyebrow light>OUR LITTLE PHILOSOPHY</Eyebrow>
        <h2>
          바쁜 하루에도
          <br />
          마음이 쉬어가는
          <br />
          <span>한 잔의 여백.</span>
        </h2>
        <p className="story-section__description">
          온결은 ‘온전한 결’을 담은 이름입니다.
          <br />
          서두르지 않고 좋은 재료를 고르고,
          <br />
          머무는 사람의 마음까지 살피는 공간을 만듭니다.
        </p>
        <motion.a
          className="story-link"
          href="#franchise"
          whileHover={{ x: 5 }}
          transition={{ duration: 0.2 }}
        >
          온결의 이야기를 함께 만들어요 <span aria-hidden="true">→</span>
        </motion.a>
        <span className="story-section__seal" aria-hidden="true">
          O
          <small>EST. WITH CARE</small>
        </span>
      </motion.div>
    </section>
  )
}
