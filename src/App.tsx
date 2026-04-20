import { memo } from "react"
import { useFadeInOnScroll } from "@/hooks/useFadeInOnScroll"
import {
  Navbar,
  HeroSection,
  FeatureSection,
  AllPurposeSection,
  MoreFeaturesSection,
  TestimonialsSection,
  IntegrationsSection,
  ReviewsSection,
  FinalCTASection,
  Footer,
} from "@/components/landing"

function AppContent() {
  const containerRef = useFadeInOnScroll()

  return (
    <div className="bg-background">
      <Navbar />
      <div
        ref={containerRef}
        className="min-h-screen overflow-x-hidden"
      >
        <HeroSection />
        <FeatureSection />
        <AllPurposeSection />
        <MoreFeaturesSection />
        <TestimonialsSection />
        <IntegrationsSection />
        <ReviewsSection />
        <FinalCTASection />
        <Footer />
      </div>
    </div>
  )
}

export const App = memo(AppContent)
