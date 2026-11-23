'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('Criação de Sites')
  return (
    <div id="projetos" className="relative w-full overflow-hidden bg-black py-12 text-white lg:py-20">
      {/* Subtle ambient glow behind center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 50% 80%, rgba(160, 130, 95, 0.28) 0%, transparent 65%)',
        }}
      />

      {/* Top Row: Left Eyebrow + Right Slash-Separated Capabilities */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-normal tracking-[-0.01em] text-white/60 lg:text-[12px]">
              <span className="h-1 w-1 rounded-full bg-white/60" />
              Casos de Estudo em Destaque
            </span>
          </div>

          <div className="lg:col-span-7 select-none cursor-default">
            <h2 className="text-[20px] font-normal leading-[1.4] tracking-[-0.025em] text-white/40 sm:text-[26px] lg:text-[31px] cursor-default select-none">
              <span
                onClick={() => setActiveCategory('Branding')}
                onMouseEnter={() => setActiveCategory('Branding')}
                className={`transition-all duration-300 cursor-default select-none ${
                  activeCategory === 'Branding'
                    ? 'inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-white/[0.14] to-white/[0.05] px-3.5 py-0.5 text-white font-medium shadow-[0_0_25px_rgba(255,255,255,0.12),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-md my-0.5'
                    : 'hover:text-white/80'
                }`}
              >
                {activeCategory === 'Branding' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-pulse" />
                )}
                Branding
              </span>
              {' / '}
              <span
                onClick={() => setActiveCategory('Desenvolvimento SEO')}
                onMouseEnter={() => setActiveCategory('Desenvolvimento SEO')}
                className={`transition-all duration-300 cursor-default select-none ${
                  activeCategory === 'Desenvolvimento SEO'
                    ? 'inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-white/[0.14] to-white/[0.05] px-3.5 py-0.5 text-white font-medium shadow-[0_0_25px_rgba(255,255,255,0.12),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-md my-0.5'
                    : 'hover:text-white/80'
                }`}
              >
                {activeCategory === 'Desenvolvimento SEO' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-pulse" />
                )}
                Desenvolvimento SEO
              </span>
              {' / '}
              <br />
              <span
                onClick={() => setActiveCategory('Criação de Sites')}
                onMouseEnter={() => setActiveCategory('Criação de Sites')}
                className={`transition-all duration-300 cursor-default select-none ${
                  activeCategory === 'Criação de Sites'
                    ? 'inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-white/[0.14] to-white/[0.05] px-3.5 py-0.5 text-white font-medium shadow-[0_0_25px_rgba(255,255,255,0.12),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-md my-0.5'
                    : 'hover:text-white/80'
                }`}
              >
                {activeCategory === 'Criação de Sites' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-pulse" />
                )}
                Criação de Sites
              </span>
              {' / '}
              <span
                onClick={() => setActiveCategory('Engenharia de Software')}
                onMouseEnter={() => setActiveCategory('Engenharia de Software')}
                className={`transition-all duration-300 cursor-default select-none ${
                  activeCategory === 'Engenharia de Software'
                    ? 'inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-white/[0.14] to-white/[0.05] px-3.5 py-0.5 text-white font-medium shadow-[0_0_25px_rgba(255,255,255,0.12),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-md my-0.5'
                    : 'hover:text-white/80'
                }`}
              >
                {activeCategory === 'Engenharia de Software' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-pulse" />
                )}
                Engenharia de Software
              </span>
              {' / '}
              <br />
              <span
                onClick={() => setActiveCategory('Automação B2B & Analytics')}
                onMouseEnter={() => setActiveCategory('Automação B2B & Analytics')}
                className={`transition-all duration-300 cursor-default select-none ${
                  activeCategory === 'Automação B2B & Analytics'
                    ? 'inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-white/[0.14] to-white/[0.05] px-3.5 py-0.5 text-white font-medium shadow-[0_0_25px_rgba(255,255,255,0.12),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-md my-0.5'
                    : 'hover:text-white/80'
                }`}
              >
                {activeCategory === 'Automação B2B & Analytics' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-pulse" />
                )}
                Automação B2B &amp; Analytics
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Edge-to-Edge 3-Column Asymmetric Showcase (1fr : 1.77fr : 1fr) */}
      <div className="relative z-10 mt-10 w-full px-2 sm:px-3 lg:mt-14">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.77fr_1fr] lg:gap-2.5">
          {/* Card 1 (Left) */}
          <Link href="/work" className="group block">
            <div className="relative h-[260px] w-full overflow-hidden bg-[#18181B] sm:h-[320px] lg:h-[360px]">
              <Image
                src="/belo-horizonte/finai-v2.jpg"
                alt="FinAi — Assistente Financeiro & IA — Lexon Digital"
                fill
                sizes="(max-width: 1024px) 100vw, 28vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3.5 px-2 lg:px-1">
              <h3 className="text-[13px] font-medium tracking-[-0.01em] text-white lg:text-[14px]">
                FinAi — Assistente Financeiro &amp; IA
              </h3>
              <p className="mt-1.5 max-w-[340px] text-[11px] font-normal leading-[1.5] text-white/50">
                Aplicação com inteligência artificial para controle financeiro inteligente, dashboards em tempo real e automação de tomada de decisão.
              </p>
            </div>
          </Link>

          {/* Card 2 (Center Wide) */}
          <Link href="/work" className="group block">
            <div className="relative h-[260px] w-full overflow-hidden bg-[#18181B] sm:h-[320px] lg:h-[360px]">
              <Image
                src="/belo-horizonte/duo-agendamento.png"
                alt="Lexon Agendamento — Gestão Inteligente de Horários e Reservas"
                fill
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3.5 px-2 lg:px-0">
              <h3 className="text-[13px] font-medium tracking-[-0.01em] text-white lg:text-[14px]">
                Lexon Agendamento — Gestão Inteligente de Horários &amp; Reservas
              </h3>
              <p className="mt-1.5 max-w-[520px] text-[11px] font-normal leading-[1.5] text-white/50">
                Aplicativo e sistema web para agendamento online inteligente, confirmações automáticas, integração de pagamentos e otimização total do fluxo de atendimento para empresas e profissionais.
              </p>
            </div>
          </Link>

          {/* Card 3 (Right) */}
          <Link href="/work" className="group block">
            <div className="relative h-[260px] w-full overflow-hidden bg-[#18181B] sm:h-[320px] lg:h-[360px]">
              <Image
                src="/belo-horizonte/iphone-ecommerce.png"
                alt="E-commerce de Alta Performance — Headless ou em Plataformas"
                fill
                sizes="(max-width: 1024px) 100vw, 28vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3.5 px-2 lg:px-1">
              <h3 className="text-[13px] font-medium tracking-[-0.01em] text-white lg:text-[14px]">
                E-commerce de Alta Performance — Headless &amp; Plataformas
              </h3>
              <p className="mt-1.5 max-w-[360px] text-[11px] font-normal leading-[1.5] text-white/50">
                Desenvolvemos e-commerces completos, seja em arquitetura headless ultra-rápida e sob medida ou em plataformas consolidadas, com foco em conversão e escala.
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Bottom Centered Rectangular CTA Button */}
      <div className="relative z-10 mt-10 flex justify-center lg:mt-12">
        <Link
          href="/work"
          className="group inline-flex h-[32px] items-center gap-3 rounded-[2px] bg-white pl-3.5 pr-1 text-[11px] font-medium tracking-[-0.01em] text-[#09090B] transition-all hover:bg-zinc-100 lg:h-[34px] lg:text-[12px]"
        >
          <span>Ver Todos os Cases</span>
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
        </Link>
      </div>
    </div>
  )
}
