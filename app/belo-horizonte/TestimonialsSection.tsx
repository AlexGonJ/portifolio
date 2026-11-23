'use client'

import { useState } from 'react'
import Image from 'next/image'

const TESTIMONIALS = [
  {
    id: '01',
    name: 'Roberto Mendes, Diretor de Operações',
    company: 'Grupo Industrial & Logística • Belo Horizonte',
    quote:
      '“A Lexon Digital transformou uma operação complexa em uma plataforma clara e escalável. O novo posicionamento e a nova presença digital elevaram nossa autoridade e como o mercado enxerga nosso valor em BH.”',
    image: '/belo-horizonte/testimonial-1.webp',
  },
  {
    id: '02',
    name: 'Camila Siqueira, Head de Produto',
    company: 'Plataforma SaaS & Fintech • Minas Gerais',
    quote:
      '“A migração do nosso sistema legado foi impecável. A engenharia da Lexon compreendeu nossas regras fiscais em MG e entregou uma arquitetura veloz, segura e 100% proprietária.”',
    image: '/belo-horizonte/testimonial-2.webp',
  },
  {
    id: '03',
    name: 'Marcos Vinícius, Sócio Diretor',
    company: 'Aline Imóveis & Incorporação • BH',
    quote:
      '“Nosso novo portal atingiu nota máxima no Google Core Web Vitals e conquistou as primeiras posições orgânicas em Belo Horizonte em poucas semanas.”',
    image: '/belo-horizonte/testimonial-3.webp',
  },
]

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const current = TESTIMONIALS[index]

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length)

  return (
    <div className="relative w-full bg-[#f8f9fa] py-12 text-[#09090B] lg:py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Row: Left Eyebrow + Right Section Title */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-normal tracking-[-0.01em] text-[#71717A] lg:text-[12px]">
              <span className="h-1 w-1 rounded-full bg-[#71717A]" />
              Depoimentos de Clientes
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-[22px] font-medium leading-[1.16] tracking-[-0.03em] text-[#09090B] sm:text-[28px] lg:text-[34px]">
              Reconhecidos pela Estratégia
              <br />
              Por Trás de Cada Entrega.
            </h2>
          </div>
        </div>

        {/* Main Content Row: Left Quote Column & Right Portrait */}
        <div className="mt-12 grid grid-cols-1 items-end gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (Quote + Controls) */}
          <div className="lg:col-span-8">
            <div className="max-w-[740px]">
              {/* Top Quote Header: Quote Mark & Rating */}
              <div className="flex items-center justify-between">
                <span className="font-serif text-[38px] font-bold leading-none text-[#09090B] lg:text-[44px]">
                  “
                </span>
                <span className="text-[11px] font-medium tracking-[-0.01em] text-[#09090B] lg:text-[12px]">
                  ★ 5.0 / 5.0
                </span>
              </div>

              {/* Avatar Pill + Author Info */}
              <div className="mt-4 flex items-center gap-3 lg:mt-5">
                <div className="relative h-[22px] w-[52px] shrink-0 overflow-hidden rounded-full">
                  <Image
                    src="/belo-horizonte/hero-avatars.webp"
                    alt={current.name}
                    fill
                    quality={95}
                    sizes="110px"
                    className="object-contain"
                  />
                </div>
                <div className="text-[10.5px] leading-[1.35] tracking-[-0.01em] lg:text-[11.5px]">
                  <div className="font-medium text-[#09090B]">{current.name}</div>
                  <div className="text-[#71717A]">{current.company}</div>
                </div>
              </div>

              {/* Quote Body */}
              <blockquote className="mt-5 text-[20px] font-medium leading-[1.24] tracking-[-0.028em] text-[#09090B] sm:text-[26px] lg:mt-6 lg:text-[30px]">
                {current.quote}
              </blockquote>

              {/* Bottom Pagination & Arrows */}
              <div className="mt-10 flex items-center justify-between pt-2 lg:mt-14">
                <div className="text-[11px] font-medium tracking-[-0.01em] lg:text-[12px]">
                  <span className="text-[#09090B]">{current.id}</span>
                  <span className="text-[#8E8E93]"> / 0{TESTIMONIALS.length}</span>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Depoimento anterior"
                    className="flex h-7 w-7 items-center justify-center text-[#09090B] transition-opacity hover:opacity-60"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M10 12L6 8L10 4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Próximo depoimento"
                    className="flex h-7 w-7 items-center justify-center text-[#09090B] transition-opacity hover:opacity-60"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M6 12L10 8L6 4"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Studio Portrait */}
          <div className="flex justify-start lg:col-span-4 lg:justify-end">
            <div className="relative aspect-[368/456] w-[230px] overflow-hidden rounded-[2px] bg-[#D4D4D8] sm:w-[265px] lg:w-[295px]">
              <Image
                key={current.image}
                src={current.image}
                alt={current.name}
                fill
                sizes="300px"
                priority
                className="object-cover transition-opacity duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
