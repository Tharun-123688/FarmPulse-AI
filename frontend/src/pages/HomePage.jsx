import { HeroSection } from '../components/sections/HeroSection'
import { TrustSection } from '../components/sections/TrustSection'
import { FeaturesSection } from '../components/sections/FeaturesSection'
import { HowItWorksSection } from '../components/sections/HowItWorksSection'
import { AudiencesSection } from '../components/sections/AudiencesSection'
import { AboutSection } from '../components/sections/AboutSection'
import { FaqSection } from '../components/sections/FaqSection'

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustSection />
      <FeaturesSection />
      <HowItWorksSection />
      <AudiencesSection />
      <AboutSection />
      <FaqSection />
    </main>
  )
}
