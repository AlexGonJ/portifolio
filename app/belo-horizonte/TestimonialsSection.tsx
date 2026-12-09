'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import AnimatedContent from '@/components/AnimatedContent'
import CardSwap, { Card, type CardSwapHandle } from '@/components/CardSwap'
import IsometricBackdrop from './IsometricBackdrop'

interface VerifiedCase {
  id: string
  clientName: string
  segment: string
  impactSummary: string
  caseHref: string
  caseLabel: string
  image: string
  imgClass?: string
}

const VERIFIED_CASES: VerifiedCase[] = [
  {
    id: '01',
    clientName: 'Localiza Multas',
    segment: 'Plataforma Comercial & Sistema ERP Sob Medida · Minas Gerais',
    impactSummary:
      '“Unificamos a captação diária de clientes pelo Google diretamente a um ERP próprio em nuvem — eliminando planilhas soltas, centralizando contratos e dando previsibilidade comercial para a equipe.”',
    caseHref: '/work/localiza-multas',
    caseLabel: 'Abrir estudo de caso completo',
    image: '/projects/localiza-erp-mockup.webp',
  },
  {
    id: '02',
    clientName: 'Via Bike Shop',
    segment: 'Reposicionamento de Marca, Fachada 3D & Presença Digital · MG',
    impactSummary:
      '“Reestruturação completa da identidade visual, projeto de fachada comercial e comunicação estratégica nas redes para alinhar a percepção da marca à qualidade real da loja.”',
    caseHref: '/work/via-bike',
    caseLabel: 'Abrir estudo de caso completo',
    image: '/projects/via-bike/cap.webp',
  },
  {
    id: '03',
    clientName: 'Dra. Aline Gonçalves',
    segment: 'Identidade Visual, Posicionamento & Estrutura CRM · Área Médica',
    impactSummary:
      '“Construção de uma apresentação visual de alto padrão para a área médica, transmitindo confiança imediata aos pacientes particulares e preparando a base de relacionamento via CRM.”',
    caseHref: '/work/aline-goncalves',
    caseLabel: 'Abrir estudo de caso completo',
    image: '/projects/PlacaAline.webp',
    imgClass: 'scale-[1.07]',
  },
  {
    id: '04',
    clientName: 'Vitrine Masculina',
    segment: 'E-commerce Headless, Estoque Integrado & Checkout Rápido · MG',
    impactSummary:
      '“Loja virtual desenvolvida para carregamento instantâneo no celular, facilitando o catálogo por categorias, cálculo de frete e fechamento de pedidos 24h por dia.”',
    caseHref: '/work/vitrine-masculina',
    caseLabel: 'Abrir estudo de caso completo',
    image: '/projects/vitrine-masculina/product.webp',
    imgClass: 'scale-[1.06]',
  },
]

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const swapRef = useRef<CardSwapHandle>(null)

  const current = VERIFIED_CASES[index] ?? VERIFIED_CASES[0]

  const prev = () => swapRef.current?.prev()
  const next = () => swapRef.current?.next()

  return (
    <div
      className="relative w-full overflow-hidden py-16 font-[var(--font-sans)] text-[#0D0D0D] lg:py-24"
      style={{
        background: 'linear-gradient(180deg, #EFEFF2 0%, #F5F5F7 56%, #FAFAFA 100%)',
      }}
    >
      <IsometricBackdrop variant="light" motif="radial-lens" position="bottom-left" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Top Row: Left Eyebrow + Right Section Title */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-[#0D0D0D]/55">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9F7625]" />
              Impacto em Clientes Reais
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-[var(--font-display)] text-[26px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0D0D0D] sm:text-[32px] lg:text-[38px]">
              Resultados Verificáveis em
              <br />
              <span className="font-normal text-[#0D0D0D]/52">
                Empresas que Atendemos.
              </span>
            </h2>
          </div>
        </div>

        {/* Main Content Row: Bi-directionally Synced Info Column + 3D Interactive CardSwap Stack */}
        <AnimatedContent
          distance={56}
          scale={0.97}
          duration={1.35}
          ease="power3.out"
          threshold={0.15}
          className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="max-w-[740px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                >
                  {/* Top Architectural Hairline */}
                  <div className="border-b border-black/10 pb-4">
                    <span className="font-serif text-[44px] font-bold leading-none text-[#9F7625]">
                      “
                    </span>
                  </div>

                  {/* Editorial Quote / Impact Statement */}
                  <blockquote className="mt-7 font-[var(--font-display)] text-[21px] font-medium leading-[1.32] tracking-[-0.025em] text-[#0D0D0D] sm:text-[26px] lg:text-[30px]">
                    {current.impactSummary}
                  </blockquote>

                  {/* Segment Line (Without Redundant Project Name) */}
                  <p className="mt-6 text-[15px] text-[#0D0D0D]/58">{current.segment}</p>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Minimalist Hairline Navigation */}
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-black/10 pt-5">
                <Link
                  href={current.caseHref}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[14.5px] font-medium text-[#0D0D0D] underline decoration-[#9F7625]/55 underline-offset-4 transition-colors hover:decoration-[#9F7625]"
                >
                  <span>{current.caseLabel}</span>
                  <span aria-hidden="true">↗</span>
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Projeto anterior"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#0D0D0D] transition-opacity hover:opacity-55"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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
                    aria-label="Próximo projeto"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#0D0D0D] transition-opacity hover:opacity-55"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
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

          {/* Right Column: Interactive 3D CardSwap Deck */}
          <div className="w-full lg:col-span-5">
            <div className="h-[340px] w-full sm:h-[410px] lg:h-[450px]">
              <CardSwap
                ref={swapRef}
                width={410}
                height={300}
                cardDistance={42}
                verticalDistance={44}
                depth={75}
                skewAmount={5}
                visibleCards={4}
                delay={10000}
                autoplay
                pauseOnHover
                draggable
                theme="dark"
                cardRadius={16}
                onChange={(nextIdx) => setIndex(nextIdx)}
              >
                {VERIFIED_CASES.map((item) => (
                  <Card key={item.id}>
                    <div className="box-border flex h-full flex-col gap-1.5 p-2">
                      <div className="flex h-[32px] min-w-0 flex-none items-center justify-between gap-2 px-2">
                        <span className="truncate text-[13.5px] font-medium tracking-[-0.01em] text-white/95">
                          {item.id} · {item.clientName}
                        </span>
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A243]" />
                      </div>

                      <div
                        className="relative min-h-0 flex-1 overflow-hidden bg-black/40"
                        style={{
                          borderRadius: 'max(0px, calc(var(--swap-radius) - 6px))',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={`${item.clientName} — Entrega real Lexon Digital`}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className={`pointer-events-none absolute inset-0 block h-full w-full object-cover select-none [-webkit-user-drag:none] ${item.imgClass ?? ''}`}
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-[inherit]"
                          style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)' }}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </div>
  )
}
