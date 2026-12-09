'use client'

import Image from 'next/image'
import Link from 'next/link'
import AnimatedContent from '@/components/AnimatedContent'
import IsometricBackdrop from './IsometricBackdrop'
import { useDiagnosticModal, type DiagnosticPillar } from './DiagnosticModalContext'

interface FeaturedItem {
  id: string
  title: string
  image: string
  href?: string
  diagnostic?: {
    pillar: DiagnosticPillar
    subject: string
  }
}

const FEATURED_ITEMS: [FeaturedItem, FeaturedItem, FeaturedItem] = [
  {
    id: 'vitrine-ecom',
    title: 'Vitrine Masculina',
    image: '/belo-horizonte/iphone-ecommerce.png',
    href: '/work/vitrine-masculina',
  },
  {
    id: 'lexon-agenda-ia',
    title: 'Lexon Agendamento & IA no WhatsApp',
    image: '/belo-horizonte/duo-agendamento.png',
    diagnostic: {
      pillar: 'ia-saas',
      subject: 'Lexon Agendamento & IA no WhatsApp',
    },
  },
  {
    id: 'localiza-erp',
    title: 'Localiza Multas',
    image: '/projects/localiza.webp',
    href: '/work/localiza-multas',
  },
]

export default function PortfolioSection() {
  const { openDiagnostic } = useDiagnosticModal()

  return (
    <div id="projetos" className="relative w-full overflow-hidden bg-[#11131E] py-14 text-white lg:py-22">
      {/* Altar.io Slate + 3D Isometric Cube Backdrop */}
      <IsometricBackdrop variant="dark" motif="perspective-grid" position="bottom-full" />

      {/* Edge-to-Edge 3-Column Asymmetric Showcase (1fr : 1.77fr : 1fr) */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-3">
        <AnimatedContent
          distance={72}
          scale={0.96}
          blur={4}
          duration={1.4}
          stagger={0.16}
          ease="power3.out"
          threshold={0.12}
          className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_1.77fr_1fr] lg:gap-3"
        >
          {FEATURED_ITEMS.map((card, i) => {
            const cardInner = (
              <>
                <div className="relative h-[250px] w-full overflow-hidden rounded-[4px] bg-[#181B28] ring-1 ring-white/[0.10] sm:h-[310px] lg:h-[355px]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes={
                      i === 1
                        ? '(max-width: 1024px) 100vw, 44vw'
                        : '(max-width: 1024px) 100vw, 28vw'
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-4 px-1">
                  <h3 className="font-[var(--font-display)] text-[16px] font-medium tracking-[-0.015em] text-white lg:text-[17.5px]">
                    {card.title}
                  </h3>
                </div>
              </>
            )

            if (card.href) {
              return (
                <Link
                  key={card.id}
                  href={card.href}
                  data-cursor-label="VER CASE ↗"
                  className="group block text-left"
                >
                  {cardInner}
                </Link>
              )
            }

            return (
              <button
                key={card.id}
                type="button"
                data-cursor-label="EXPLORAR →"
                onClick={() => openDiagnostic(card.diagnostic)}
                className="group block w-full cursor-pointer text-left"
              >
                {cardInner}
              </button>
            )
          })}
        </AnimatedContent>
      </div>

      {/* Bottom Centered Action Row */}
      <div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-3 px-6 lg:mt-12">
        <Link
          href="/work"
          className="group inline-flex h-[40px] items-center gap-3 rounded-[2px] bg-[#F7F8FA] pl-4 pr-1.5 text-[12px] font-medium tracking-[-0.01em] text-[#090A0D] transition-all hover:bg-white lg:h-[42px] lg:text-[12.5px]"
        >
          <span>Ver Todos os Estudos de Caso</span>
          <span className="flex h-[28px] w-[28px] items-center justify-center rounded-[1px] bg-[#090A0D] text-white transition-transform duration-200 group-hover:translate-x-0.5">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="h-3 w-3">
              <path
                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>
      </div>
    </div>
  )
}
