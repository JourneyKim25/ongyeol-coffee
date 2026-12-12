import { useState } from 'react'
import { motion } from 'framer-motion'
import { navigation } from '../data/navigation.js'
import Brand from './Brand.jsx'

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1 }}
    >
      <div className="site-header__inner">
        <Brand />
        <motion.button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          whileTap={{ scale: 0.92 }}
        >
          <span />
          <span />
        </motion.button>
        <nav
          id="primary-navigation"
          className={`site-nav${isMenuOpen ? ' site-nav--open' : ''}`}
          aria-label="주 메뉴"
        >
          {navigation.map((item) => (
            <motion.a
              href={item.href}
              key={item.href}
              onClick={closeMenu}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.18 }}
            >
              {item.label}
            </motion.a>
          ))}
          <a
            className="button button--nav"
            href="#contact"
            onClick={closeMenu}
          >
            가맹 상담하기 <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </motion.header>
  )
}
