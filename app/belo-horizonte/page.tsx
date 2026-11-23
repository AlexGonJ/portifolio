'use client'

import { useState } from 'react'
import { usePixelCustomEvent } from '@/hooks/usePixelCustomEvent'
import Loader from '@/components/Loader'
import Hero from './Hero'
import ManifestoSection from './ManifestoSection'
import PortfolioSection from './PortfolioSection'
import ServicesSection from './ServicesSection'
import ProjectsShowcaseSection from './ProjectsShowcaseSection'
import TestimonialsSection from './TestimonialsSection'
import PricingSection from './PricingSection'
import FooterSection from './FooterSection'

export default function BeloHorizontePage() {
  const [isLoading, setIsLoading] = useState(true)

  usePixelCustomEvent('ViewBeloHorizonte')

  return (
    <>
      {isLoading && <Loader onComplete={() => setIsLoading(false)} />}

      <div className="smooth-wrapper" style={{ opacity: isLoading ? 0 : 1 }}>
        <main className="relative min-h-screen w-full overflow-x-hidden bg-black text-white antialiased">
          {/* 1. Navbar + Hero + Trusted By (Ref: 01-hero.jpg) */}
          <Hero />

          {/* 2. Manifesto + 4 Alternating Metric Cards (Ref: 02-manifesto-metrics.jpg) */}
          <ManifestoSection />

          {/* 3. Featured Case Studies 1:1.77:1 Grid (Ref: 03-portfolio-cases.jpg) */}
          <PortfolioSection />

          {/* 4. Interactive Services with Full-Width White Bar & Floating Cards (Ref: 04-interactive-services.jpg) */}
          <ServicesSection />

          {/* 4.5 Horizontal Showcase of Completed Projects */}
          <ProjectsShowcaseSection />

          {/* 5. Client Testimonials + Executive Portrait (Ref: 05-testimonials.jpg) */}
          <TestimonialsSection />

          {/* 6. Flexible Engagements / Pricing Tiers (Ref: 06-pricing.jpg) */}
          <PricingSection />

          {/* 7. Footer with Giant Email & Display Brand (Ref: 07-footer.jpg) */}
          <FooterSection />
        </main>
      </div>
    </>
  )
}
