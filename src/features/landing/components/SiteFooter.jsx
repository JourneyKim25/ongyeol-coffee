import { motion } from 'framer-motion'
import Brand from './Brand.jsx'

export default function SiteFooter() {
  return (
    <motion.footer
      className="site-footer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65 }}
    >
      <div className="site-footer__inner page-width">
        <Brand footer />
        <p>좋은 커피가 머무는 곳, 온결커피</p>
        <a className="site-footer__top" href="#home">
          BACK TO TOP <span aria-hidden="true">↑</span>
        </a>
        <small className="site-footer__copyright">
          © ONGYEOL COFFEE. BRAND CONCEPT DEMO.
        </small>
      </div>
    </motion.footer>
  )
}
