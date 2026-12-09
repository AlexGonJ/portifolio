'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'
import { useV2Modal } from './V2ModalContext'

interface ProcessStage {
  num: string
  duration: string
  shortTitle: string
  headline: string
  description: string
  deliverable: string
}

const STAGES: ProcessStage[] = [
  {
    num: '01',
    duration: 'Dia 1 • 30 min',
    shortTitle: 'Diagnóstico',
    headline: 'Entendemos seu gargalo comercial antes de falar de código.',
    description:
      'Mapeamos onde sua empresa perde vendas ou tempo e definimos o escopo de maior retorno.',
    deliverable: 'Plano claro de escopo, prazo e investimento fechado.',
  },
  {
    num: '02',
    duration: 'Dias 2 a 5',
    shortTitle: 'Protótipo Vivo',
    headline: 'Você navega e aprova tudo no seu próprio iPhone.',
    description:
      'Subimos um link privado de homologação em poucos dias para validarmos juntos cada tela.',
    deliverable: 'Interface real funcionando para validação sem surpresas.',
  },
  {
    num: '03',
    duration: '1 a 3 Semanas',
    shortTitle: 'Engenharia & IA',
    headline: 'Construção rápida, SEO Google e integrações ativas.',
    description:
      'Conectamos WhatsApp, agendamento, pagamentos ou SEFAZ com nota máxima de velocidade.',
    deliverable: 'Arquitetura testada e 100% em nome da sua empresa.',
  },
  {
    num: '04',
    duration: 'Virada + Suporte',
    shortTitle: 'No Ar & Equipe',
    headline: 'Sua operação rodando com equipe treinada e suporte direto.',
    description:
      'Fazemos a publicação assistida, treinamos sua equipe e acompanhamos os resultados.',
    deliverable: 'Autonomia no dia a dia e contato direto no WhatsApp.',
  },
]

const CURVE_D =
  'M 130 115 C 280 40, 395 190, 520 110 C 655 30, 785 188, 920 110 C 1045 42, 1145 168, 1250 110'

export default function V2PinnedProcess() {
  const runwayRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  const [activeIdx, setActiveIdx] = useState(0)
  const [progress, setProgress] = useState(0.04)
  const [arrow, setArrow] = useState({ x: 130, y: 115, angle: -24 })

  const { openModal } = useV2Modal()

  // Locks the 100svh viewport from when runway hits top ('start start') until all 4 stages complete ('end end')
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.35,
  })

  const syncArrow = (p: number) => {
    const el = pathRef.current
    if (!el) return
    const total = el.getTotalLength()
    if (total <= 0) return

    const clamped = Math.max(0.01, Math.min(0.995, p))
    const len = clamped * total
    const pt = el.getPointAtLength(len)
    const nextPt = el.getPointAtLength(Math.min(total, len + 4))
    const prevPt = el.getPointAtLength(Math.max(0, len - 4))
    const angle = (Math.atan2(nextPt.y - prevPt.y, nextPt.x - prevPt.x) * 180) / Math.PI

    setArrow({ x: pt.x, y: pt.y, angle })
  }

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    const p = Math.max(0.03, Math.min(1, v))
    setProgress(p)
    syncArrow(p)

    if (p < 0.25) setActiveIdx(0)
    else if (p < 0.52) setActiveIdx(1)
    else if (p < 0.78) setActiveIdx(2)
    else setActiveIdx(3)
  })

  useEffect(() => {
    syncArrow(0.04)
  }, [])

  const scrollToStage = (idx: number) => {
    const el = runwayRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const runwayTop = window.scrollY + rect.top
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
    const targetRatios = [0.04, 0.36, 0.66, 0.94]
    window.scrollTo({
      top: runwayTop + targetRatios[idx] * scrollable,
      behavior: 'smooth',
    })
  }

  const stage = STAGES[activeIdx]

  return (
    <section
      ref={runwayRef}
      id="processo"
      className="relative h-[360vh] w-full border-t border-black/[0.07] bg-white font-[var(--font-sans)] text-[#0A0A0C]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden py-10">
        <div className="mx-auto flex w-full max-w-[1380px] flex-col justify-between gap-7 px-5 sm:px-8 lg:gap-10 lg:px-12">
          {/* Editorial Header */}
          <div className="max-w-[760px]">
            <span className="text-[13.5px] font-medium text-[#71717A]">
              Como trabalhamos · Etapa {stage.num} de 04
            </span>
            <h2 className="mt-2 font-[var(--font-display)] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0A0A0C] sm:text-[44px] lg:text-[50px]">
              Simples, transparente e direto com quem constrói.
            </h2>
          </div>

          {/* DESKTOP: Fluid SVG Track + Gliding Arrowhead */}
          <div className="relative hidden lg:block">
            <svg
              viewBox="0 0 1380 220"
              fill="none"
              className="h-auto w-full overflow-visible select-none"
              aria-hidden="true"
            >
              <path
                d={CURVE_D}
                stroke="rgba(10,10,12,0.14)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                fill="none"
              />
              <path
                ref={pathRef}
                d={CURVE_D}
                stroke="#0A0A0C"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={Math.max(0, 1 - progress)}
              />
              <g transform={`translate(${arrow.x}, ${arrow.y}) rotate(${arrow.angle})`}>
                <circle cx="-2" cy="0" r="11" fill="rgba(10,10,12,0.08)" />
                <path
                  d="M -8 -5.5 L 4 0 L -8 5.5"
                  stroke="#0A0A0C"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </svg>

            <div className="pointer-events-none absolute inset-0 grid grid-cols-4">
              {STAGES.map((item, idx) => {
                const isActive = idx === activeIdx
                const isDone = idx < activeIdx
                return (
                  <div
                    key={item.num}
                    className="pointer-events-auto flex flex-col items-center justify-center text-center"
                  >
                    <span
                      className={`text-[13px] font-medium transition-colors duration-300 ${
                        isActive ? 'text-[#0A0A0C]' : 'text-[#71717A]'
                      }`}
                    >
                      {item.duration}
                    </span>

                    <div className="my-3 flex h-[84px] items-center justify-center">
                      <button
                        type="button"
                        onClick={() => scrollToStage(idx)}
                        className={`flex cursor-pointer items-center justify-center rounded-full font-[var(--font-display)] font-semibold transition-all duration-300 ${
                          isActive
                            ? 'h-[74px] w-[74px] bg-[#0A0A0C] text-[25px] text-white shadow-[0_14px_34px_rgba(10,10,12,0.18)] ring-8 ring-black/[0.05]'
                            : isDone
                              ? 'h-[44px] w-[44px] border-2 border-[#0A0A0C] bg-white text-[15px] text-[#0A0A0C]'
                              : 'h-[44px] w-[44px] border border-black/15 bg-white text-[15px] text-[#71717A] hover:border-[#0A0A0C] hover:text-[#0A0A0C]'
                        }`}
                      >
                        {item.num}
                      </button>
                    </div>

                    <span
                      className={`font-[var(--font-display)] transition-all ${
                        isActive
                          ? 'text-[18px] font-semibold text-[#0A0A0C]'
                          : 'text-[15.5px] font-medium text-[#71717A]'
                      }`}
                    >
                      {item.shortTitle}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* MOBILE: Compact Progress Selector */}
          <div className="flex flex-col gap-3 lg:hidden">
            <div className="h-1 w-full overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full bg-[#0A0A0C] transition-all duration-150"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>

            <div className="grid grid-cols-4 gap-2">
              {STAGES.map((item, idx) => {
                const isActive = idx === activeIdx
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => scrollToStage(idx)}
                    className={`flex min-h-[48px] cursor-pointer flex-col items-center justify-center rounded-2xl py-2 text-center transition-all ${
                      isActive ? 'bg-[#0A0A0C] text-white' : 'bg-[#F7F7F8] text-[#52525B]'
                    }`}
                  >
                    <span className="font-[var(--font-display)] text-[16px] font-semibold">
                      {item.num}
                    </span>
                    <span className="mt-0.5 text-[11px] font-medium opacity-80">
                      {item.shortTitle}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Open Architectural Stage Surface (Zero Inner Cards or Border Clutter) */}
          <div className="rounded-[24px] bg-[#F7F7F8] p-6 sm:rounded-[28px] sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-8">
                  <div className="text-[14px] font-medium text-[#71717A]">
                    Etapa {stage.num} · {stage.duration}
                  </div>
                  <h3 className="mt-2.5 font-[var(--font-display)] text-[26px] font-semibold leading-[1.15] tracking-[-0.028em] text-[#0A0A0C] sm:text-[34px]">
                    {stage.headline}
                  </h3>
                  <p className="mt-3 max-w-[600px] text-[17px] leading-[1.58] text-[#52525B]">
                    {stage.description}
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-6 border-t border-black/[0.08] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <p className="text-[15px] font-medium leading-[1.5] text-[#0A0A0C]">
                    {stage.deliverable}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      openModal({ pillar: 'geral', subject: 'Começar pela Etapa 01 (Diagnóstico)' })
                    }
                    className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0A0A0C] px-6 text-[15px] font-medium text-white transition-transform hover:scale-[1.01] sm:w-fit"
                  >
                    <span>Começar pela Etapa 01</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
