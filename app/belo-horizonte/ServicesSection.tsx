'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const SERVICES = [
  {
    id: 0,
    num: '01',
    title: 'Fábrica de Software Sob Medida',
    href: '/work',
    leftImg: '/belo-horizonte/service-01-left.webp',
    rightImg: '/belo-horizonte/service-01-right.webp',
  },
  {
    id: 1,
    num: '02',
    title: 'Desenvolvimento de Sistemas & ERP',
    href: '/work/localiza-multas',
    leftImg: '/belo-horizonte/service-02-left.webp',
    rightImg: '/belo-horizonte/service-02-right.webp',
  },
  {
    id: 2,
    num: '03',
    title: 'Criação de Sites de Alta Conversão',
    href: '/work',
    leftImg: '/belo-horizonte/service-03-left.webp',
    rightImg: '/belo-horizonte/service-03-right.webp',
  },
  {
    id: 3,
    num: '04',
    title: 'Integração de APIs & SEFAZ/MG',
    href: '/servicos/sistema-fiscal',
    leftImg: '/belo-horizonte/service-04-left.webp',
    rightImg: '/belo-horizonte/service-04-right.webp',
  },
  {
    id: 4,
    num: '05',
    title: 'Implantação de E-commerce & Plataformas',
    href: '/work/vitrine-masculina',
    leftImg: '/belo-horizonte/service-05-left.webp',
    rightImg: '/belo-horizonte/service-05-right.webp',
  },
]

export default function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState(0) // Default: 01 Fábrica de Software Sob Medida

  return (
    <div id="servicos" className="relative w-full overflow-hidden bg-black pt-14 text-white lg:pt-24">
      {/* Subtle diagonal studio sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.08) 0%, transparent 42%, rgba(180,150,115,0.08) 100%)',
        }}
      />

      {/* Top Row: Left Eyebrow + Right Section Title */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-normal tracking-[-0.01em] text-white/60 lg:text-[12px]">
              <span className="h-1 w-1 rounded-full bg-white/60" />O Que Fazemos
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-[22px] font-medium leading-[1.16] tracking-[-0.03em] text-white sm:text-[28px] lg:text-[34px]">
              Serviços Integrados
              <br />
              Projetados para Impulsionar
              <br />
              Sua Empresa em BH.
            </h2>
          </div>
        </div>
      </div>

      {/* Interactive Centered Services Stack with Full-Width Active White Bar & Floating Cards */}
      <div className="relative z-10 mt-14 flex flex-col items-center lg:mt-20">
        {SERVICES.map((item, idx) => {
          const isActive = activeIdx === idx
          return (
            <Link
              key={item.id}
              href={item.href}
              onMouseEnter={() => setActiveIdx(idx)}
              className={`relative flex w-full cursor-pointer items-center justify-center transition-all duration-300 ${
                isActive
                  ? 'my-2 bg-white py-3.5 text-[#09090B] shadow-[0_0_50px_rgba(255,255,255,0.12)] lg:my-3 lg:py-4'
                  : 'py-2 text-white/40 hover:text-white/75 lg:py-2.5'
              }`}
            >
              {/* Left Floating Preview Card (visible on active row) */}
              {isActive && (
                <div className="pointer-events-none absolute left-4 top-1/2 z-20 hidden h-[115px] w-[175px] -translate-y-1/2 overflow-hidden rounded-[2px] bg-white shadow-2xl ring-1 ring-black/10 md:block lg:left-14 lg:h-[148px] lg:w-[228px] xl:h-[164px] xl:w-[256px]">
                  <Image
                    key={item.leftImg}
                    src={item.leftImg}
                    alt={`${item.title} — Mockup Esquerdo`}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 228px, 256px"
                    priority
                    className="object-cover transition-opacity duration-200"
                  />
                </div>
              )}

              {/* Centered Service Title */}
              <div className="relative z-10 flex items-start justify-center px-4 text-center">
                {!isActive && (
                  <span className="mr-2 mt-1 text-[10px] font-normal tracking-tight text-white/35 lg:text-[11px]">
                    {item.num}
                  </span>
                )}
                <span
                  className={`text-[22px] leading-[1.15] tracking-[-0.03em] sm:text-[32px] lg:text-[40px] ${
                    isActive ? 'font-medium text-[#09090B]' : 'font-normal'
                  }`}
                >
                  {item.title}
                </span>
              </div>

              {/* Right Floating Preview Card (visible on active row) */}
              {isActive && (
                <div className="pointer-events-none absolute right-4 top-1/2 z-20 hidden h-[115px] w-[175px] -translate-y-1/2 overflow-hidden rounded-[2px] bg-zinc-900 shadow-2xl ring-1 ring-white/10 md:block lg:right-14 lg:h-[148px] lg:w-[228px] xl:h-[164px] xl:w-[256px]">
                  <Image
                    key={item.rightImg}
                    src={item.rightImg}
                    alt={`${item.title} — Mockup Direito`}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 228px, 256px"
                    priority
                    className="object-cover transition-opacity duration-200"
                  />
                </div>
              )}
            </Link>
          )
        })}
      </div>

      {/* Bottom Rectangular CTA Button */}
      <div className="relative z-10 mt-12 flex justify-center pb-10 lg:mt-16 lg:pb-14">
        <a
          href="/#contato"
          className="group inline-flex h-[32px] items-center gap-3 rounded-[2px] bg-white pl-3.5 pr-1 text-[11px] font-medium tracking-[-0.01em] text-[#09090B] transition-all hover:bg-zinc-100 lg:h-[34px] lg:text-[12px]"
        >
          <span>Explorar Serviços</span>
          <span className="flex h-[24px] w-[24px] items-center justify-center rounded-[1px] bg-[#09090B] text-white transition-transform duration-200 group-hover:translate-x-0.5 lg:h-[26px] lg:w-[26px]">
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
        </a>
      </div>
    </div>
  )
}
