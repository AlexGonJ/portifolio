'use client'

import Image from 'next/image'
import AnimatedContent from '@/components/AnimatedContent'
import { useV2Modal } from './V2ModalContext'

/**
 * Optically calibrated heights (`imgClass`) matching each white PNG's stroke weight (`meanA`),
 * displayed in an uninterrupted Obsidian band echoing Clay's dark architectural transition strip.
 */
const CLIENTS = [
  {
    name: 'USA Construtora',
    src: '/belo-horizonte/logos/logo-usa-construtora.png',
    w: 220,
    h: 50,
    imgClass: 'h-[28px] sm:h-[32px]',
  },
  {
    name: 'Localiza Multas',
    src: '/belo-horizonte/logos/logo-localiza.png',
    w: 160,
    h: 56,
    imgClass: 'h-[24px] sm:h-[26px]',
  },
  {
    name: 'Dra. Aline Gonçalves',
    src: '/belo-horizonte/logos/logo-dra-aline.png',
    w: 200,
    h: 55,
    imgClass: 'h-[31px] sm:h-[34px]',
  },
  {
    name: 'Via Bike Shop',
    src: '/belo-horizonte/logos/logo-viabike.png',
    w: 210,
    h: 48,
    imgClass: 'h-[22px] sm:h-[24px]',
  },
  {
    name: 'Vitrine Masculina',
    src: '/belo-horizonte/logos/logo-vitrine-masculina.png',
    w: 190,
    h: 55,
    imgClass: 'h-[27px] sm:h-[30px]',
  },
  {
    name: 'Flinkia',
    src: '/belo-horizonte/logos/logo-flinkia.png',
    w: 195,
    h: 50,
    imgClass: 'h-[22px] sm:h-[24px]',
  },
]

export default function V2TrustedGrid() {
  const { openModal } = useV2Modal()

  return (
    <section className="w-full bg-[#0A0A0C] py-12 font-[var(--font-sans)] text-white lg:py-14">
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <p className="text-[14px] text-white/60">Empresas que confiam na Lexon Digital</p>

          <button
            type="button"
            onClick={() => openModal({ pillar: 'geral', subject: 'Apresentação Institucional' })}
            className="inline-flex min-h-[44px] cursor-pointer items-center text-[14px] font-medium text-white/85 underline decoration-white/25 underline-offset-6 transition-colors hover:text-white hover:decoration-white"
          >
            Solicitar apresentação →
          </button>
        </div>

        <AnimatedContent
          distance={24}
          duration={0.7}
          stagger={0.06}
          threshold={0.15}
          className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-8 pt-8 sm:grid-cols-3 lg:grid-cols-6"
        >
          {CLIENTS.map((client) => (
            <div key={client.name} className="flex items-center justify-center py-1">
              <Image
                src={client.src}
                alt={client.name}
                width={client.w}
                height={client.h}
                className={`${client.imgClass} w-auto object-contain opacity-85 transition-opacity duration-200 hover:opacity-100`}
              />
            </div>
          ))}
        </AnimatedContent>
      </div>
    </section>
  )
}
