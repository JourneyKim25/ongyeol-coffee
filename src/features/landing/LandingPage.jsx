import { MotionConfig } from 'framer-motion'
import AnnouncementBar from './components/AnnouncementBar.jsx'
import FranchiseSection from './components/FranchiseSection.jsx'
import HeroSection from './components/HeroSection.jsx'
import MenuSection from './components/MenuSection.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import StorySection from './components/StorySection.jsx'
import './landing.css'

export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <>
        <AnnouncementBar />
        <SiteHeader />
        <main>
          <HeroSection />
          <MenuSection />
          <StorySection />
          <FranchiseSection />
        </main>
        <SiteFooter />
      </>
    </MotionConfig>
  )
}
