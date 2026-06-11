import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/hero-section'
import { ProfileWidgetsSection } from '@/components/profile-widgets-section'
import { MusicPlayerSection } from '@/components/music-player-section'
import { CustomisationSection } from '@/components/customisation-section'
import { PricingSection } from '@/components/pricing-section'
import { FaqSection } from '@/components/faq-section'
import { Footer } from '@/components/footer-nav'

export default function Page() {
  return (
    <div className="min-h-screen bg-[#0d0d0f] text-white">
      <Navbar />
      <HeroSection />
      <ProfileWidgetsSection />
      <MusicPlayerSection />
      <CustomisationSection />
      <PricingSection />
      <FaqSection />
      <Footer />
    </div>
  )
}
