import { useState } from 'react'
import { motion } from 'framer-motion'
import { franchiseValues } from '../data/franchiseValues.js'
import { fadeUpVariants, staggerVariants } from '../motion.js'
import Eyebrow from './Eyebrow.jsx'
import FranchiseValueCard from './FranchiseValueCard.jsx'

export default function FranchiseSection() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <section className="franchise-section section-pad" id="franchise">
      <div className="page-width">
        <motion.div
          className="franchise-heading"
          initial="hidden"
          whileInView="visible"
          variants={staggerVariants}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={fadeUpVariants}>
            <Eyebrow>GROW TOGETHER</Eyebrow>
            <h2>
              당신의 동네에
              <br />
              온결을 열어보세요.
            </h2>
          </motion.div>
          <motion.p
            className="franchise-heading__description"
            variants={fadeUpVariants}
          >
            좋은 공간을 만드는 일,
            <br />
            온결이 처음부터 함께 고민하겠습니다.
          </motion.p>
        </motion.div>

        <motion.div
          className="franchise-values"
          variants={staggerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {franchiseValues.map((item, index) => (
            <FranchiseValueCard
              item={item}
              index={index}
              key={item.title}
            />
          ))}
        </motion.div>

        <motion.div
          className="franchise-cta"
          id="contact"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <Eyebrow light>LET’S MAKE A GOOD PLACE</Eyebrow>
            <h2>온결과 함께할 이야기를 들려주세요.</h2>
            <p>간단한 정보를 남겨주시면 가맹 안내를 이어갈게요.</p>
          </div>
          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.label variants={fadeUpVariants}>
              <span className="visually-hidden">이름</span>
              <motion.input
                type="text"
                name="name"
                placeholder="이름"
                autoComplete="name"
                required
                whileFocus={{ scale: 1.015 }}
              />
            </motion.label>
            <motion.label variants={fadeUpVariants}>
              <span className="visually-hidden">연락처</span>
              <motion.input
                type="tel"
                name="phone"
                placeholder="연락처"
                autoComplete="tel"
                required
                whileFocus={{ scale: 1.015 }}
              />
            </motion.label>
            <motion.button
              className="button button--cream"
              type="submit"
              variants={fadeUpVariants}
              whileHover={{ scale: 1.025 }}
              whileTap={{ scale: 0.98 }}
            >
              상담 안내 보기 <span aria-hidden="true">→</span>
            </motion.button>
            <motion.p
              className="contact-form__note"
              variants={fadeUpVariants}
              aria-live="polite"
            >
              {isSubmitted
                ? '이 페이지는 데모라 정보가 전송되지 않았어요.'
                : '데모 페이지입니다. 입력한 정보는 전송되지 않습니다.'}
            </motion.p>
          </motion.form>
        </motion.div>
      </div>
    </section>
  )
}
