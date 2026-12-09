'use client'

import Image from 'next/image'
import Link from 'next/link'
import BeloHorizonteNavbar from './Navbar'
import { useDiagnosticModal } from './DiagnosticModalContext'

export default function BeloHorizonteHero() {
  const { openDiagnostic } = useDiagnosticModal()

  return (
    <div className="relative w-full overflow-hidden bg-[#090A0D] font-[var(--font-sans)] text-white selection:bg-white selection:text-[#090A0D]">
      {/* Clean Architectural Dark Monolith Background */}
      <div className="pointer-events-none absolute inset-0 z-0 select-none">
        <Image
          src="/belo-horizonte/hero-bg-monolith.webp"
          alt="Lexon Digital — Sites, IA e Sistemas Sob Medida"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black"
        />
      </div>

      {/* Top Navigation */}
      <BeloHorizonteNavbar />

      {/* Minimal, Instant-Read Hero (Clay / Ramotion / Altar.io Clarity) */}
      <div className="relative z-10 mx-auto flex min-h-[76vh] w-full max-w-[1440px] flex-col justify-center px-5 pt-[130px] pb-16 sm:px-10 sm:pt-[165px] sm:pb-20 lg:min-h-[82vh] lg:px-14 lg:pt-[190px] lg:pb-24">
        <div>
          <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-white/70 sm:text-[14px]">
            <span className="h-1.5 w-1.5 rounded-none bg-[#F7F8FA]" />
            Lexon Digital • Engenharia Web, IA &amp; Sistemas
          </span>

          <h1 className="mt-5 max-w-[980px] font-[var(--font-display)] text-[38px] font-medium leading-[1.05] tracking-[-0.038em] text-white sm:text-[54px] lg:text-[68px] xl:text-[74px]">
            Sites que vendem, IA e sistemas sob medida para sua empresa.
          </h1>

          <p className="mt-6 max-w-[580px] text-[16px] font-normal leading-[1.62] tracking-[-0.01em] text-white/75 sm:text-[18px]">
            Posicionamos sua marca no Google, automatizamos seu WhatsApp e construímos o software da
            sua operação — com clareza comercial do primeiro dia à entrega.
          </p>

          {/* Single Focused Primary CTA + Clean Case Link */}
          <div className="mt-9 flex flex-wrap items-center gap-4 sm:mt-10">
            <button
              type="button"
              onClick={() =>
                openDiagnostic({
                  pillar: 'geral',
                  subject: 'Diagnóstico na Hero',
                })
              }
              className="group inline-flex h-[48px] cursor-pointer items-center gap-3.5 rounded-[2px] bg-[#F7F8FA] pl-5 pr-1.5 text-[14.5px] font-medium tracking-[-0.01em] text-[#090A0D] shadow-[0_0_45px_rgba(255,255,255,0.12)] transition-all hover:bg-white"
            >
              <span>Iniciar Diagnóstico Rápido</span>
              <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[1px] bg-[#090A0D] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            <Link
              href="#projetos"
              className="inline-flex h-[48px] items-center gap-2 px-3 text-[14.5px] font-medium text-white/80 transition-colors hover:text-white"
            >
              <span>Ver entregas reais</span>
              <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
