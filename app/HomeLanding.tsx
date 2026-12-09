'use client'

import { useEffect } from 'react'
import { usePixelCustomEvent } from '@/hooks/usePixelCustomEvent'
import { DiagnosticModalProvider } from './belo-horizonte/DiagnosticModalContext'
import Hero from './belo-horizonte/Hero'
import ManifestoSection from './belo-horizonte/ManifestoSection'
import PortfolioSection from './belo-horizonte/PortfolioSection'
import PhilosophySection from './belo-horizonte/PhilosophySection'
import ServicesSection from './belo-horizonte/ServicesSection'
import TestimonialsSection from './belo-horizonte/TestimonialsSection'
import PricingSection from './belo-horizonte/PricingSection'
import DirectContactSection from './belo-horizonte/DirectContactSection'
import FooterSection from './belo-horizonte/FooterSection'

export default function HomeLanding() {
  usePixelCustomEvent('HomeView')

  useEffect(() => {
    const refreshScrollTrigger = async () => {
      if (typeof window === 'undefined') return
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      ScrollTrigger.refresh()
      window.dispatchEvent(new Event('layoutComplete'))
    }

    const t1 = setTimeout(refreshScrollTrigger, 100)
    const t2 = setTimeout(refreshScrollTrigger, 500)
    window.addEventListener('load', refreshScrollTrigger)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      window.removeEventListener('load', refreshScrollTrigger)
    }
  }, [])

  return (
    <DiagnosticModalProvider>
      <div className="smooth-wrapper">
        <main className="relative min-h-screen w-full overflow-x-clip bg-[#F5F5F7] font-[var(--font-sans)] text-[#0D0D0D] antialiased">
          {/* 1. Navbar + 5-Second Clarity Hero */}
          <Hero />

          {/* 2. Client Logos in Deep Slate + Editorial Manifesto & 4 Cards */}
          <ManifestoSection />

          {/* 3. Interactive Pillar Cases on Altar Dark #11131E Slate */}
          <PortfolioSection />

          {/* 4. Nossa Filosofia — Editorial Scrubbed Marquee & Ghost Blur */}
          <PhilosophySection />

          {/* 5. Clear, Uncluttered Service Rows on Silver Mist */}
          <ServicesSection />

          {/* 6. Editorial Client Impact (CardSwap) */}
          <TestimonialsSection />

          {/* 7. Concise 4-Bullet Engagement Models */}
          <PricingSection />

          {/* 8. Unified Editorial Contact Formulary + FAQ */}
          <DirectContactSection />

          {/* 9. Executive Footer on Altar Dark #11131E */}
          <FooterSection />
        </main>
      </div>
    </DiagnosticModalProvider>
  )
}
