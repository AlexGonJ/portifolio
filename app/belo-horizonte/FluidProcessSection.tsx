'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  AnimatePresence,
  motion,
} from 'framer-motion'
import { useDiagnosticModal } from './DiagnosticModalContext'

interface ProcessStep {
  num: string
  shortLabel: string
  durationTag: string
  durationDetail: string
  title: string
  nodeDesc: string
  expandedTitle: string
  expandedDescription: string
  deliverables: string[]
  x: number
  y: number
}

const STEPS: ProcessStep[] = [
  {
    num: '01',
    shortLabel: 'Raio-X Comercial',
    durationTag: 'Dia 1 • 30 a 45 min',
    durationDetail: 'Duração média: 1 conversa objetiva (30 a 45 min)',
    title: 'Raio-X Comercial',
    nodeDesc: 'Mapeamos gargalos de vendas e operação.',
    expandedTitle: 'Diagnóstico do Negócio Antes de Qualquer Código',
    expandedDescription:
      'Analisamos como seus clientes encontram sua empresa hoje, onde o atendimento trava no WhatsApp e quais controles manuais tomam tempo da sua equipe — definindo o escopo exato que traz retorno.',
    deliverables: [
      'Mapeamento claro de prioridades comerciais e operacionais',
      'Definição objetiva de escopo, cronograma e investimento',
      'Alinhamento direto com quem vai projetar e construir',
    ],
    x: 150,
    y: 168,
  },
  {
    num: '02',
    shortLabel: 'Homologação Viva',
    durationTag: 'Dias 2 a 5',
    durationDetail: 'Duração média: 3 a 5 dias úteis',
    title: 'Direção & Link de Teste',
    nodeDesc: 'Você valida a solução real no celular antes da virada.',
    expandedTitle: 'Direção Visual & Ambiente de Homologação Vivo',
    expandedDescription:
      'Sem esperar semanas no escuro: colocamos no ar um link privado e navegável no seu iPhone e computador para você aprovar textos, fluxo comercial e visual diretamente com quem desenvolve.',
    deliverables: [
      'Estrutura navegável real das páginas, fluxos e telas',
      'Link exclusivo otimizado para iPhone e telas 1080p',
      'Ajustes finos em tempo real sem burocracia de chamados',
    ],
    x: 520,
    y: 150,
  },
  {
    num: '03',
    shortLabel: 'Engenharia & IA',
    durationTag: '1 a 3 Semanas',
    durationDetail: 'Duração média: 3 a 10 dias (SaaS/IA) ou 2 a 4 sem. (Sites/Sistemas)',
    title: 'Engenharia & IA',
    nodeDesc: 'Código próprio, SEO Google, WhatsApp e SEFAZ integrados.',
    expandedTitle: 'Construção Sólida, Performance & Integrações',
    expandedDescription:
      'Desenvolvemos toda a arquitetura com carregamento instantâneo, estrutura técnica de SEO para ranquear no Google e conexão direta com WhatsApp, meios de pagamento, banco de dados ou SEFAZ.',
    deliverables: [
      'Performance máxima no celular e Core Web Vitals (95+)',
      'Automações, pixels de anúncios e APIs conectadas',
      'Bateria completa de testes de segurança e estabilidade',
    ],
    x: 920,
    y: 150,
  },
  {
    num: '04',
    shortLabel: 'Virada & Equipe',
    durationTag: 'Virada + Contínuo',
    durationDetail: 'Publicação assistida + Garantia e suporte contínuo',
    title: 'Entrega & Equipe',
    nodeDesc: 'Treinamento gravado e suporte direto no WhatsApp.',
    expandedTitle: 'Publicação Oficial, Domínio Próprio & Equipe Treinada',
    expandedDescription:
      'Realizamos a virada oficial sem tirar sua operação do ar, entregamos vídeos curtos gravados sob medida para sua equipe operar com autonomia e acompanhamos de perto os primeiros resultados.',
    deliverables: [
      'Domínio, contas e código 100% em nome da sua empresa',
      'Treinamento prático para sua recepção ou time comercial',
      'Canal direto no WhatsApp para suporte e evolução contínua',
    ],
    x: 1290,
    y: 150,
  },
]

const CURVE_PATH =
  'M 150 168 C 290 78, 395 248, 520 150 C 655 52, 785 245, 920 150 C 1055 62, 1175 215, 1290 150'

const TARGET_PROGRESS_BY_STEP = [0.04, 0.34, 0.67, 1.0]

export default function FluidProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinStageRef = useRef<HTMLDivElement>(null)
  const svgPathRef = useRef<SVGPathElement>(null)

  const [activeIdx, setActiveIdx] = useState(0)
  const [manualOverride, setManualOverride] = useState<number | null>(null)
  const [lineProgress, setLineProgress] = useState(0.08)
  const [arrowPose, setArrowPose] = useState({ x: 150, y: 168, angle: -24 })

  const { openDiagnostic } = useDiagnosticModal()


  const updateArrowFromProgress = (p: number) => {
    const pathEl = svgPathRef.current
    if (!pathEl) return
    const total = pathEl.getTotalLength()
    if (total <= 0) return

    const clamped = Math.max(0.01, Math.min(0.995, p))
    const len = clamped * total
    const pt = pathEl.getPointAtLength(len)
    const ahead = pathEl.getPointAtLength(Math.min(total, len + 4))
    const behind = pathEl.getPointAtLength(Math.max(0, len - 4))
    const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI

    setArrowPose({ x: pt.x, y: pt.y, angle })
  }

  useEffect(() => {
    const section = sectionRef.current
    const stage = pinStageRef.current
    if (!section || !stage) return

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      ScrollTrigger.matchMedia({
        '(min-width: 1024px)': () => {
          ScrollTrigger.create({
            trigger: section,
            pin: stage,
            start: 'top top',
            end: '+=1800',
            pinSpacing: true,
            scrub: 0.35,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (manualOverride !== null) return
              const p = Math.max(0.04, Math.min(1, self.progress))
              setLineProgress(p)
              updateArrowFromProgress(p)
              setActiveIdx(p < 0.22 ? 0 : p < 0.52 ? 1 : p < 0.84 ? 2 : 3)
            },
          })
        },
      })
    }, section)

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => {
      window.clearTimeout(refreshTimer)
      context.revert()
    }
  }, [manualOverride])

  // Release manual click lock gently if user scrolls away, and initialize arrow position
  useEffect(() => {
    updateArrowFromProgress(TARGET_PROGRESS_BY_STEP[activeIdx])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSelectStep = (idx: number) => {
    setManualOverride(idx)
    setActiveIdx(idx)
    const targetP = TARGET_PROGRESS_BY_STEP[idx]
    setLineProgress(targetP)
    updateArrowFromProgress(targetP)

    // After 4.5s allow scroll to resume driving smoothly if user continues scrolling
    window.setTimeout(() => {
      setManualOverride((curr) => (curr === idx ? null : curr))
    }, 4500)
  }

  const current = STEPS[activeIdx]

  return (
    <section
      ref={sectionRef}
      id="processo"
      className="relative w-full bg-black pt-16 pb-16 font-[var(--font-sans)] text-white lg:pt-24 lg:pb-24"
    >
      <div ref={pinStageRef} className="relative z-10 mx-auto w-full max-w-[1440px] px-5 py-8 sm:px-10 lg:px-14 lg:py-10">
          {/* Subtle Radial Halo Following Active Step */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-24 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full opacity-20 blur-3xl transition-transform duration-700"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.28) 0%, transparent 70%)',
              transform: `translateX(${(activeIdx - 1.5) * 18}%)`,
            }}
          />
        {/* Top Section Header */}
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Como Conduzimos Seu Projeto
            </span>

            <h2 className="mt-3 font-[var(--font-display)] text-[28px] font-medium leading-[1.12] tracking-[-0.03em] text-white sm:text-[36px] lg:text-[42px]">
              Do primeiro papo ao sistema no ar, no seu ritmo.
            </h2>
          </div>

          <p className="text-[14px] text-white/55">
            Role para acompanhar o fluxo ou clique em qualquer etapa para abrir detalhes
          </p>
        </div>

        {/* DESKTOP (1080p): Sleek White Bezier Curve + Moving Arrowhead + Scaling Active Node */}
        <div className="relative mt-10 hidden lg:block">
          <div className="relative mx-auto w-full max-w-[1440px]">
            <svg
              viewBox="0 0 1440 310"
              fill="none"
              className="h-auto w-full overflow-visible select-none"
              aria-hidden="true"
            >
              {/* Inactive Sleek Dashed Hairline */}
              <path
                d={CURVE_PATH}
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.25"
                strokeDasharray="5 6"
                fill="none"
              />

              {/* Active Sleek Pure White Line */}
              <motion.path
                ref={svgPathRef}
                d={CURVE_PATH}
                stroke="#FFFFFF"
                strokeWidth="1.85"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0.08 }}
                animate={{ pathLength: lineProgress }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Sleek White Arrowhead Gliding Along the Curve */}
              <g
                transform={`translate(${arrowPose.x}, ${arrowPose.y}) rotate(${arrowPose.angle})`}
                className="transition-transform duration-150 ease-out"
              >
                <circle cx="-2" cy="0" r="11" fill="rgba(255,255,255,0.10)" />
                <path
                  d="M -8 -5 L 3 0 L -8 5"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
            </svg>

            {/* Interactive Step Nodes Positioned Along the Curve */}
            <div className="pointer-events-none absolute inset-0 grid grid-cols-4">
              {STEPS.map((step, idx) => {
                const isActive = idx === activeIdx
                const isPast = idx < activeIdx
                return (
                  <div
                    key={step.num}
                    className="pointer-events-auto flex flex-col items-center pt-5 text-center"
                  >
                    {/* Duration Badge Above Node */}
                    <span
                      className={`rounded-[2px] px-3 py-1 text-[12.5px] font-medium transition-all duration-300 ${
                        isActive
                          ? 'bg-white text-[#09090B] shadow-[0_0_25px_rgba(255,255,255,0.2)]'
                          : 'border border-white/10 bg-black/70 text-white/55'
                      }`}
                    >
                      {step.durationTag}
                    </span>

                    {/* Circle Node: Inactive = 42px (14px text) | Active = 76px (26px bold text!) */}
                    <div className="mt-5 flex h-[86px] items-center justify-center">
                      <button
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        aria-label={`Selecionar etapa ${step.num}: ${step.title}`}
                        className={`relative flex cursor-pointer items-center justify-center rounded-full font-[var(--font-display)] font-semibold transition-all duration-300 ${
                          isActive
                            ? 'h-[76px] w-[76px] bg-white text-[26px] text-[#09090B] shadow-[0_0_40px_rgba(255,255,255,0.28)] ring-8 ring-white/10'
                            : isPast
                              ? 'h-[42px] w-[42px] border border-white/65 bg-[#0B0B0F] text-[14px] text-white hover:border-white'
                              : 'h-[42px] w-[42px] border border-white/20 bg-[#0B0B0F] text-[14px] text-white/55 hover:border-white/50 hover:text-white'
                        }`}
                      >
                        {step.num}
                      </button>
                    </div>

                    {/* Node Title & Short Subtitle */}
                    <button
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      className="mt-3 cursor-pointer px-3 text-center"
                    >
                      <h3
                        className={`font-[var(--font-display)] transition-all duration-300 ${
                          isActive
                            ? 'text-[21px] font-semibold text-white'
                            : 'text-[17px] font-medium text-white/60 hover:text-white/90'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`mx-auto mt-1.5 max-w-[230px] text-[14px] leading-[1.5] transition-colors ${
                          isActive ? 'text-white/85' : 'text-white/45'
                        }`}
                      >
                        {step.nodeDesc}
                      </p>
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* MOBILE / iPHONE (390px & 430px Pro Max): Sleek Vertical White Track + Larger Active Circle */}
        <div className="relative mt-10 flex flex-col gap-5 pl-2 lg:hidden">
          {/* Vertical Hairline Track */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-[31px] w-[1.5px] bg-white/15"
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 left-[31px] w-[2px] origin-top bg-white"
            style={{ height: `${Math.max(15, ((activeIdx + 1) / STEPS.length) * 88)}%` }}
          />

          {STEPS.map((step, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => handleSelectStep(idx)}
                className="relative z-10 flex w-full cursor-pointer items-center gap-4 text-left"
              >
                <div className="flex w-[48px] shrink-0 items-center justify-center">
                  <span
                    className={`flex items-center justify-center rounded-full font-[var(--font-display)] font-semibold transition-all duration-300 ${
                      isActive
                        ? 'h-[52px] w-[52px] bg-white text-[20px] text-[#09090B] ring-4 ring-white/15'
                        : 'h-[34px] w-[34px] border border-white/25 bg-[#0B0B0F] text-[13px] text-white/70'
                    }`}
                  >
                    {step.num}
                  </span>
                </div>

                <div className="min-w-0 flex-1 py-1">
                  <span
                    className={`inline-block text-[12px] font-medium ${
                      isActive ? 'text-white' : 'text-white/45'
                    }`}
                  >
                    {step.durationTag}
                  </span>
                  <div
                    className={`font-[var(--font-display)] leading-tight transition-colors ${
                      isActive ? 'text-[19px] font-semibold text-white' : 'text-[16px] text-white/60'
                    }`}
                  >
                    {step.title}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* SECOND PART: Bright High-Contrast Detail Panel (#F8F9FA) Matching Approved V2 Wireframe */}
        <div className="mt-12 overflow-hidden rounded-[3px] bg-[#F8F9FA] text-[#09090B] shadow-[0_24px_80px_rgba(255,255,255,0.07)] lg:mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="grid grid-cols-1 gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-12 lg:p-11"
            >
              {/* Left Column: Detailed Explanation + Step Switcher */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <span className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#52525B]">
                    Etapa {current.num} em Foco • {current.durationDetail}
                  </span>

                  <h3 className="mt-2.5 font-[var(--font-display)] text-[24px] font-semibold leading-[1.18] tracking-[-0.025em] text-[#09090B] sm:text-[29px]">
                    {current.expandedTitle}
                  </h3>

                  <p className="mt-3.5 text-[15.5px] leading-[1.68] text-[#3F3F46] sm:text-[16px]">
                    {current.expandedDescription}
                  </p>
                </div>

                {/* Minimalist Step Tabs */}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/10 pt-4 text-[13.5px]">
                  {STEPS.map((st, idx) => {
                    const active = idx === activeIdx
                    return (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        className={`cursor-pointer py-1 transition-colors ${
                          active
                            ? 'font-semibold text-[#09090B] underline decoration-[#09090B] decoration-2 underline-offset-8'
                            : 'text-[#71717A] hover:text-[#09090B]'
                        }`}
                      >
                        {st.num} {st.shortLabel}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Right Column: Tangible Deliverables + High-Contrast CTA */}
              <div className="flex flex-col justify-between border-t border-black/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div>
                  <span className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#52525B]">
                    O Que Você Recebe Nesta Fase
                  </span>

                  <ul className="mt-4 flex flex-col gap-3">
                    {current.deliverables.map((deliv) => (
                      <li
                        key={deliv}
                        className="flex items-start gap-2.5 text-[14.5px] leading-[1.52] text-[#18181B]"
                      >
                        <span className="mt-0.5 font-bold text-[#09090B]">•</span>
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openDiagnostic({
                      pillar: 'geral',
                      subject: 'Iniciar pela Etapa 01 (Diagnóstico)',
                    })
                  }
                  className="group mt-7 inline-flex h-[48px] w-full cursor-pointer items-center justify-between rounded-[2px] bg-[#09090B] pl-5 pr-1.5 text-[14px] font-medium text-white transition-all hover:bg-zinc-800 sm:w-fit sm:gap-4"
                >
                  <span>Iniciar pela Etapa 01 (Diagnóstico)</span>
                  <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[1px] bg-white text-[#09090B] transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
      </div>
      </div>
    </section>
  )
}
