'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

interface ShowcaseProject {
  id: string
  num: string
  category: string
  title: string
  subtitle: string
  description: string
  image: string
  href: string
}

const PROJECTS: ShowcaseProject[] = [
  {
    id: 'vitrine-masculina',
    num: '01',
    category: 'E-commerce Headless',
    title: 'Vitrine Masculina',
    subtitle: 'Medusa v2 & Next.js',
    description:
      'Loja virtual headless de carregamento instantâneo com gestão de estoque, pedidos e checkout transparente.',
    image: '/projects/vitrine-masculina/hero.webp',
    href: '/work/vitrine-masculina',
  },
  {
    id: 'localiza-multas',
    num: '02',
    category: 'Sistema ERP & Web',
    title: 'Localiza Multas',
    subtitle: 'ERP Sob Medida & Portal',
    description:
      'Plataforma web de captação diária integrada a um ERP próprio para gestão e automação de processos.',
    image: '/projects/localiza.webp',
    href: '/work/localiza-multas',
  },
  {
    id: 'sistema-fiscal',
    num: '03',
    category: 'SaaS Fiscal',
    title: 'Sistema Fiscal & Gestão',
    subtitle: 'Integração SEFAZ/MG',
    description:
      'Emissão ágil de NF-e, NFC-e e NFS-e, controle de caixa e relatórios gerenciais em nuvem.',
    image: '/projects/vendas.webp',
    href: '/servicos/sistema-fiscal',
  },
  {
    id: 'via-bike',
    num: '04',
    category: 'Branding & Fachada 3D',
    title: 'Via Bike',
    subtitle: 'Rebranding & Fachada Comercial 3D',
    description:
      'Reposicionamento completo de marca, desenho técnico de fachada comercial e enxoval de comunicação física.',
    image: '/projects/via-bike/cap.webp',
    href: '/work/via-bike',
  },
  {
    id: 'moda-agency',
    num: '05',
    category: 'Plataforma Editorial',
    title: 'Moda Agency',
    subtitle: 'Web Editorial & GSAP Motion',
    description:
      'Experiência digital de alto contraste com coreografia de interface fluida e pontuação máxima no PageSpeed.',
    image: '/projects/moda-home.webp',
    href: '/work/moda-agency',
  },
  {
    id: 'aline-goncalves',
    num: '06',
    category: 'Identidade Visual',
    title: 'Dra. Aline Gonçalves',
    subtitle: 'Branding & Posicionamento Digital',
    description:
      'Sistema visual refinado para clínica de angiologia com papelaria premium e estratégia de autoridade.',
    image: '/projects/PlacaAline.webp',
    href: '/work/aline-goncalves',
  },
  {
    id: 'importar-xml',
    num: '07',
    category: 'Automação Comercial',
    title: 'Automação de Estoque & XML',
    subtitle: 'Importador DANFE & Controle Comercial',
    description:
      'Entrada automatizada de mercadorias via leitura de código de barras DANFE e importação em lote de XML.',
    image: '/projects/importar-xml.webp',
    href: '/servicos/sistema-fiscal',
  },
  {
    id: 'dashboard-dre',
    num: '08',
    category: 'Business Intelligence',
    title: 'Dashboard Comercial & DRE',
    subtitle: 'Analytics & Gestão Financeira',
    description:
      'Painéis executivos sob medida para acompanhamento de metas, margem líquida, fluxo de caixa e indicadores da operação.',
    image: '/projects/dre.webp',
    href: '/servicos/desenvolvimento',
  },
]

export default function ProjectsShowcaseSection() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  })
  const resetMovedTimerRef = useRef<number | null>(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0
    setScrollProgress(progress)

    const nextIndex = Math.min(
      PROJECTS.length - 1,
      Math.max(0, Math.round(progress * (PROJECTS.length - 1)))
    )
    setActiveIndex(nextIndex)
  }, [])

  useEffect(() => {
    window.addEventListener('resize', updateScrollState)
    return () => {
      window.removeEventListener('resize', updateScrollState)
      if (resetMovedTimerRef.current !== null) {
        window.clearTimeout(resetMovedTimerRef.current)
      }
    }
  }, [updateScrollState])

  const getStepWidth = () => {
    const el = scrollRef.current
    if (!el) return 420
    const cards = el.querySelectorAll<HTMLElement>('[data-project-card]')
    if (cards.length >= 2) {
      return cards[1].offsetLeft - cards[0].offsetLeft
    }
    return cards[0]?.offsetWidth ?? 420
  }

  const scrollPrev = () => {
    const el = scrollRef.current
    if (!el) return
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    if (el.scrollLeft <= 8) {
      el.scrollTo({ left: maxScroll, behavior: 'smooth' })
      return
    }
    el.scrollBy({ left: -getStepWidth(), behavior: 'smooth' })
  }

  const scrollNext = () => {
    const el = scrollRef.current
    if (!el) return
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    if (el.scrollLeft >= maxScroll - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
      return
    }
    el.scrollBy({ left: getStepWidth(), behavior: 'smooth' })
  }

  const scrollToIndex = (idx: number) => {
    const el = scrollRef.current
    if (!el) return
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    const targetLeft = PROJECTS.length > 1 ? (idx / (PROJECTS.length - 1)) * maxScroll : 0
    el.scrollTo({ left: targetLeft, behavior: 'smooth' })
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !scrollRef.current) return
    if (resetMovedTimerRef.current !== null) {
      window.clearTimeout(resetMovedTimerRef.current)
      resetMovedTimerRef.current = null
    }
    dragRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: scrollRef.current.scrollLeft,
      moved: false,
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !scrollRef.current) return
    const dx = e.pageX - dragRef.current.startX
    if (!dragRef.current.moved && Math.abs(dx) > 6) {
      dragRef.current.moved = true
      setIsDragging(true)
    }
    if (dragRef.current.moved) {
      e.preventDefault()
      scrollRef.current.scrollLeft = dragRef.current.startScrollLeft - dx
    }
  }

  const stopDragging = () => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setIsDragging(false)
    if (dragRef.current.moved) {
      resetMovedTimerRef.current = window.setTimeout(() => {
        dragRef.current.moved = false
      }, 60)
    }
  }

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragRef.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      dragRef.current.moved = false
    }
  }

  const formattedCurrent = String(activeIndex + 1).padStart(2, '0')
  const formattedTotal = String(PROJECTS.length).padStart(2, '0')

  return (
    <section
      id="galeria-projetos"
      aria-label="Projetos Realizados"
      className="relative w-full overflow-hidden bg-black pt-14 text-white lg:pt-20"
    >
      {/* Subtle diagonal studio sheen matching ServicesSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.06) 0%, transparent 45%, rgba(180,150,115,0.07) 100%)',
        }}
      />

      {/* Top Header: Eyebrow + Section Title + Lateral Navigation Controls */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium tracking-[-0.01em] text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
              Projetos Realizados
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-[var(--font-display)] text-[25px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[32px] lg:text-[38px]">
              Projetos que Já Construímos
              <br />
              Resultados Reais em Produção.
            </h2>
          </div>
        </div>

        {/* Counter & Lateral Scroll Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 lg:mt-10">
          <div className="flex items-center gap-4">
            <div className="text-[13px] font-medium tracking-[-0.01em] lg:text-[13.5px]">
              <span className="text-white">{formattedCurrent}</span>
              <span className="text-white/45"> / {formattedTotal}</span>
            </div>
            <span className="hidden text-[13px] text-white/50 sm:inline">
              Role lateralmente ou avance os próximos projetos
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Projeto anterior"
              className="flex h-[32px] w-[32px] items-center justify-center rounded-[2px] border border-white/15 bg-white/5 text-white transition-all hover:border-white/30 hover:bg-white/10 lg:h-[34px] lg:w-[34px]"
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                <path
                  d="M12.5 8H3.5M3.5 8L7.5 4M3.5 8L7.5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={scrollNext}
              aria-label="Próximos projetos"
              className="group inline-flex h-[32px] items-center gap-2.5 rounded-[2px] bg-white pl-3.5 pr-1 text-[11px] font-medium tracking-[-0.01em] text-[#09090B] transition-all hover:bg-zinc-100 lg:h-[34px] lg:text-[12px]"
            >
              <span>Próximos</span>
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
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel Track */}
      <div className="relative z-10 mt-8 lg:mt-10">
        {/* Desktop Floating Right Arrow Button & Subtle Edge Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-24 bg-gradient-to-l from-black/80 via-black/35 to-transparent md:block"
        />
        <button
          type="button"
          onClick={scrollNext}
          aria-label="Passar próximos projetos para a direita"
          className="group absolute right-5 top-[34%] z-30 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white shadow-2xl backdrop-blur-md transition-all hover:scale-105 hover:border-white/40 hover:bg-white hover:text-[#09090B] md:flex lg:right-8"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          >
            <path
              d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Scrollable Track */}
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onClickCapture={handleClickCapture}
          className={`flex select-none gap-4 overflow-x-auto pb-4 pl-6 pr-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:gap-5 sm:pl-10 sm:pr-10 lg:pl-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] lg:pr-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] scroll-pl-6 sm:scroll-pl-10 lg:scroll-pl-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] ${
            isDragging
              ? 'cursor-grabbing'
              : 'cursor-grab scroll-smooth snap-x snap-mandatory'
          }`}
        >
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={project.href}
              data-project-card
              data-cursor-label="VER PROJETO ↗"
              draggable={false}
              className="group block w-[290px] shrink-0 snap-start sm:w-[360px] lg:w-[420px]"
            >
              {/* Image Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#141417] ring-1 ring-white/10">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 290px, (max-width: 1024px) 360px, 420px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                {/* Top gradient for legible badges */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/65 via-black/25 to-transparent"
                />

                {/* Top Number + Category Badge */}
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-[2px] bg-black/80 px-2.5 py-1 text-[11.5px] font-medium tracking-wider text-white/95 backdrop-blur-sm ring-1 ring-white/15">
                    {project.num}
                  </span>
                  <span className="rounded-[2px] bg-black/75 px-2.5 py-1 text-[11.5px] font-medium tracking-[-0.01em] text-white/90 backdrop-blur-sm ring-1 ring-white/10">
                    {project.category}
                  </span>
                </div>

                {/* Hover Action Arrow */}
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-[2px] bg-white text-[#09090B] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                >
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              {/* Project Meta */}
              <div className="mt-4 pr-2">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-[var(--font-display)] text-[16px] font-medium tracking-[-0.015em] text-white transition-colors group-hover:text-white/90 lg:text-[17.5px]">
                    {project.title}
                  </h3>
                  <span className="shrink-0 text-[12.5px] text-white/60">
                    {project.subtitle}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-[14px] font-normal leading-[1.6] text-white/65">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Scroll Progress Bar + Pagination Dots + Archive Link */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-[1440px] px-6 pb-10 sm:px-10 lg:mt-8 lg:px-14 lg:pb-14">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          {/* Progress Bar + Interactive Slide Indicators */}
          <div className="flex flex-1 items-center gap-4">
            <div className="relative h-[2px] w-full max-w-[320px] overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-white transition-all duration-150 ease-out"
                style={{
                  width: `${Math.max(12, Math.round((1 / PROJECTS.length) * 100 + scrollProgress * (100 - 100 / PROJECTS.length)))}%`,
                }}
              />
            </div>

            <div className="hidden items-center gap-1.5 md:flex" role="tablist" aria-label="Selecionar projeto">
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Ir para ${project.title}`}
                    onClick={() => scrollToIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      isActive ? 'w-5 bg-white' : 'w-1.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                )
              })}
            </div>
          </div>

          {/* Link to Full Portfolio */}
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 self-start text-[11.5px] font-medium tracking-[-0.01em] text-white/75 transition-colors hover:text-white sm:self-auto"
          >
            <span>Ver portfólio completo</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>

      {/* Smooth Transition Fog (Dark -> Light) */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[130px] w-full sm:h-[160px] lg:h-[190px]"
        style={{
          background:
            'linear-gradient(180deg, #000000 0%, #0a0a0c 20%, #2a2a2e 46%, #88888e 72%, #dcdce0 90%, #f8f9fa 100%)',
        }}
      />
    </section>
  )
}
