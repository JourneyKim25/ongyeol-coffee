import { Fragment, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Autoplay, EffectFade, Keyboard, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { heroSlides } from '../data/heroSlides.js'
import Eyebrow from './Eyebrow.jsx'
import { fadeUpVariants } from '../motion.js'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="hero" id="home" aria-label="온결커피 소개">
      <Swiper
        className="hero__swiper"
        modules={[Autoplay, EffectFade, Keyboard, Pagination]}
        slidesPerView={1}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={shouldReduceMotion ? 0 : 800}
        autoplay={
          shouldReduceMotion
            ? false
            : {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
        }
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ clickable: true }}
        a11y={{
          slideLabelMessage: '{{index}} / {{slidesLength}}',
          paginationBulletMessage: '{{index}}번 슬라이드로 이동',
        }}
      >
        {heroSlides.map((slide, index) => {
          const TitleTag = index === 0 ? 'h1' : 'h2'
          const isActive = index === activeIndex
          const animationDuration = shouldReduceMotion ? 0 : 0.75

          return (
            <SwiperSlide key={slide.eyebrow}>
              <article className="hero__slide">
                <div className="hero__inner page-width">
                  <motion.div
                    className="hero__copy"
                    variants={fadeUpVariants}
                    initial="hidden"
                    animate={isActive ? 'visible' : 'hidden'}
                    transition={{ duration: animationDuration, delay: 0.1 }}
                  >
                    <Eyebrow>{slide.eyebrow}</Eyebrow>
                    <TitleTag className="hero__title">
                      {slide.title.map((line, lineIndex) => (
                        <Fragment key={line}>
                          {lineIndex > 0 && <br />}
                          {lineIndex === slide.title.length - 1 ? (
                            <span>{line}</span>
                          ) : (
                            line
                          )}
                        </Fragment>
                      ))}
                    </TitleTag>
                    <p className="hero__description">
                      {slide.description.map((line, lineIndex) => (
                        <Fragment key={line}>
                          {lineIndex > 0 && <br />}
                          {line}
                        </Fragment>
                      ))}
                    </p>
                    <div className="hero__actions">
                      <a
                        className="button button--dark"
                        href={slide.primaryHref}
                      >
                        {slide.primaryLabel} <span aria-hidden="true">→</span>
                      </a>
                      <a className="text-link" href={slide.secondaryHref}>
                        {slide.secondaryLabel} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                    <div className="hero__note">
                      <span className="hero__note-icon" aria-hidden="true">
                        ✳
                      </span>
                      {slide.note}
                    </div>
                  </motion.div>
                </div>
                <motion.div
                  className="hero__visual"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 1.04,
                  }}
                  transition={{
                    duration: animationDuration,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                  />
                  <div className="hero__image-caption">
                    <span className="hero__caption-dot" />
                    YOUR DAILY PAUSE
                  </div>
                  <div
                    className="hero-stamp"
                    aria-label="좋은 하루, 좋은 커피"
                  >
                    <span>GOOD DAY</span>
                    <span className="hero-stamp__flower" aria-hidden="true">
                      ✳
                    </span>
                    <span>GOOD COFFEE</span>
                  </div>
                </motion.div>
              </article>
            </SwiperSlide>
          )
        })}
      </Swiper>

      <div className="hero__bottom page-width">
        <span>COFFEE, MADE WITH CARE</span>
        <a href="#story" aria-label="브랜드 이야기로 이동">
          <span>아래로 스크롤</span>
          <span aria-hidden="true">↓</span>
        </a>
        <span>SEOUL · KOREA</span>
      </div>
    </section>
  )
}
