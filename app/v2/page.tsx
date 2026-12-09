'use client'

import { usePixelCustomEvent } from '@/hooks/usePixelCustomEvent'
import SmoothScroll from '@/app/Providers/SmoothScroll'
import { V2ModalProvider } from './V2ModalContext'
import V2Navbar from './V2Navbar'
import V2Hero from './V2Hero'
import V2TrustedGrid from './V2TrustedGrid'
import V2BentoSolutions from './V2BentoSolutions'
import V2SelectedWork from './V2SelectedWork'
import V2StudioBand from './V2StudioBand'
import V2PinnedProcess from './V2PinnedProcess'
import V2ClosingSection from './V2ClosingSection'

export default function V2Page() {
  usePixelCustomEvent('ViewV2Editorial')

  return (
    <V2ModalProvider>
      <SmoothScroll />
      {/* overflow-x-clip preserves 100svh sticky pinning in V2PinnedProcess */}
      <main className="relative min-h-screen w-full overflow-x-clip bg-white font-[var(--font-sans)] text-[#0A0A0C] antialiased selection:bg-[#0A0A0C] selection:text-white">
        <V2Navbar />
        <V2Hero />
        <V2TrustedGrid />
        <V2BentoSolutions />
        <V2SelectedWork />
        <V2StudioBand />
        <V2PinnedProcess />
        <V2ClosingSection />
      </main>
    </V2ModalProvider>
  )
}
