'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import IsometricBackdrop from './IsometricBackdrop'
import { useDiagnosticModal, type DiagnosticPillar } from './DiagnosticModalContext'

interface ServiceItem {
  id: number
  num: string
  pillarBadge: string
  title: string
  summary: string
  highlights: string[]
  pillar: DiagnosticPillar
  detailHref?: string
  detailLabel?: string
  leftImg: string
  rightImg: string
}

const SERVICES: ServiceItem[] = [
  {
    id: 0,
    num: '01',
    pillarBadge: 'Pilar 01 • Presença & Aquisição de Clientes',
    title: 'Sites Profissionais & Landing Pages',
    summary:
      'Para empresas que precisam aparecer no topo do Google, passar credibilidade imediata e transformar visitas de anúncios ou buscas em clientes.',
    highlights: ['Rápido no celular (PageSpeed 95+)', 'Estrutura de SEO para o Google', 'Focado em gerar leads no WhatsApp'],
    pillar: 'sites',
    detailHref: '/servicos/desenvolvimento',
    detailLabel: 'Ver detalhes técnicos',
    leftImg: '/belo-horizonte/service-03-left.webp',
    rightImg: '/belo-horizonte/service-03-right.webp',
  },
  {
    id: 1,
    num: '02',
    pillarBadge: 'Pilar 01 • Vendas Online 24h',
    title: 'E-commerce & Catálogos de Venda',
    summary:
      'Para lojas e distribuidoras que querem vender 24h por dia com controle automático de estoque, cálculo de frete, PIX/cartão e experiência de compra fluida.',
    highlights: ['Checkout rápido no celular', 'Integração de frete e pagamentos', 'Painel simples para sua equipe'],
    pillar: 'sites',
    detailHref: '/work/vitrine-masculina',
    detailLabel: 'Ver loja em funcionamento',
    leftImg: '/belo-horizonte/service-05-left.webp',
    rightImg: '/belo-horizonte/service-05-right.webp',
  },
  {
    id: 2,
    num: '03',
    pillarBadge: 'Pilar 02 • Automação de Atendimento & Agenda',
    title: 'IA no WhatsApp & Lexon Agendamento',
    summary:
      'Atendimento imediato 24h para qualificar leads no WhatsApp somado ao nosso sistema próprio de agendamento online com lembretes automáticos que reduzem faltas.',
    highlights: ['Responde clientes em segundos', 'Autoagendamento 24h pelo celular', 'Lembretes automáticos anti-falta'],
    pillar: 'ia-saas',
    detailHref: '/servicos/chatbots',
    detailLabel: 'Como funciona a automação',
    leftImg: '/belo-horizonte/service-01-left.webp',
    rightImg: '/belo-horizonte/service-01-right.webp',
  },
  {
    id: 3,
    num: '04',
    pillarBadge: 'Pilar 02 • Solução Pronta Fiscal (SEFAZ)',
    title: 'Lexon Emissor Fiscal (NF-e & NFS-e)',
    summary:
      'Sistema direto ao ponto para emitir notas fiscais de produto ou serviço em segundos, importar XML de fornecedores e manter tudo salvo em nuvem sem complicação.',
    highlights: ['NF-e, NFS-e e NFC-e descomplicadas', 'Importação automática de XML', 'Implantação guiada com suporte'],
    pillar: 'ia-saas',
    detailHref: '/servicos/sistema-fiscal',
    detailLabel: 'Conhecer o Emissor Fiscal',
    leftImg: '/belo-horizonte/service-04-left.webp',
    rightImg: '/belo-horizonte/service-04-right.webp',
  },
  {
    id: 4,
    num: '05',
    pillarBadge: 'Pilar 03 • Engenharia & Operação Própria',
    title: 'Sistemas Sob Medida (CRM, ERP & APIs)',
    summary:
      'Quando planilhas e softwares engessados travam sua empresa, construímos o sistema web exato da sua operação. De ERP a Aplicativos Web. Conte com a Lexon!',
    highlights: ['Desenhado para sua regra de negócio', 'Integração entre setores e APIs', 'Código escalável e seguro em nuvem'],
    pillar: 'sistemas',
    detailHref: '/work/localiza-multas',
    detailLabel: 'Ver case de ERP próprio',
    leftImg: '/belo-horizonte/service-02-left.webp',
    rightImg: '/belo-horizonte/service-02-right.webp',
  },
  {
    id: 5,
    num: '06',
    pillarBadge: 'Pilar 04 • Marketing & Branding',
    title: 'Marketing, Branding & Tráfego Pago',
    summary:
      'Logo e identidade visual, placas, fachadas, banners e anúncios no Google e Meta — tudo no mesmo lugar para sua marca ser vista e lembrada na cidade.',
    highlights: ['Logo e identidade visual', 'Placas, fachadas e banners', 'Tráfego pago no Google e Meta'],
    pillar: 'marketing',
    detailHref: '/servicos/marketing-imagem',
    detailLabel: 'Ver trabalhos de marca',
    leftImg: '/projects/PlacaAline.webp',
    rightImg: '/projects/cartao_real_frente.webp',
  },
]

export default function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState(0)
  const { openDiagnostic } = useDiagnosticModal()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let ctx: gsap.Context | undefined

      ; (async () => {
        const { ScrollTrigger } = await import('gsap/ScrollTrigger')
        gsap.registerPlugin(ScrollTrigger)

        ctx = gsap.context(() => {
          if (line1Ref.current && line2Ref.current) {
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: line1Ref.current,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            })

            tl.fromTo(
              line1Ref.current,
              {
                opacity: 0,
                x: -80,
                y: -8,
                scale: 0.94,
                filter: 'blur(20px)',
              },
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                filter: 'blur(0px)',
                duration: 1.4,
                ease: 'power3.out',
              }
            ).fromTo(
              line2Ref.current,
              {
                opacity: 0,
                x: 80,
                y: 8,
                scale: 0.94,
                filter: 'blur(20px)',
              },
              {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                filter: 'blur(0px)',
                duration: 1.4,
                ease: 'power3.out',
              },
              '-=0.95'
            )
          }
        }, headingRef)
      })()

    return () => ctx?.revert()
  }, [])

  return (
    <div
      id="servicos"
      className="relative w-full overflow-hidden border-b border-black/[0.06] bg-[#F7F8FA] pt-16 pb-16 text-[#0F1117] lg:pt-24 lg:pb-24"
    >
      {/* 3D Isometric Cube Wireframe Backdrop */}
      <IsometricBackdrop variant="light" motif="monolith-beams" position="top-right" />

      {/* Section Heading */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="max-w-[780px] overflow-clip">
          <h2
            ref={headingRef}
            className="font-[var(--font-display)] text-[25px] font-medium leading-[1.15] tracking-[-0.03em] text-[#0F1117] sm:text-[32px] lg:text-[38px]"
          >
            <span
              ref={line1Ref}
              className="block will-change-[transform,opacity,filter]"
            >
              Soluções Claras para{' '}
              <span className="font-medium text-[#9F7625]">Vender Mais,</span>
            </span>
            <span
              ref={line2Ref}
              className="block will-change-[transform,opacity,filter]"
            >
              Atender Rápido e Organizar a Casa.
            </span>
          </h2>
        </div>
      </div>

      {/* Interactive Services Stack with Full-Width Inverted Dark Slate Row & Floating Previews */}
      <div className="relative z-10 mt-12 flex flex-col items-center lg:mt-18">
        {SERVICES.map((item, idx) => {
          const isActive = activeIdx === idx
          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              className={`relative flex w-full flex-col items-center justify-center transition-all duration-300 ${isActive
                ? 'my-2.5 bg-[#11131E] px-6 py-6 text-white shadow-[0_24px_60px_rgba(17,19,30,0.22)] lg:my-3 lg:py-8'
                : 'cursor-pointer border-b border-black/[0.08] px-6 py-3.5 text-[#0D0D0D]/45 hover:text-[#0D0D0D] lg:py-4'
                }`}
            >
              {/* Left Floating Preview Card (Desktop) */}
              {isActive && (
                <div className="pointer-events-none absolute left-6 top-1/2 z-20 hidden h-[136px] w-[200px] -translate-y-1/2 overflow-hidden rounded-[4px] bg-[#181B28] shadow-2xl ring-1 ring-white/15 xl:left-12 xl:block 2xl:h-[156px] 2xl:w-[238px]">
                  <Image
                    key={item.leftImg}
                    src={item.leftImg}
                    alt={`${item.title} — Visual`}
                    fill
                    sizes="240px"
                    priority
                    className="object-cover"
                  />
                </div>
              )}

              {/* Center Content */}
              <div className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
                {isActive ? (
                  <>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.07em] text-[#D4A243]">
                      {item.pillarBadge}
                    </span>

                    <h3 className="mt-1.5 font-[var(--font-display)] text-[24px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[32px] lg:text-[38px]">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-[600px] text-[15px] font-normal leading-[1.6] text-white/75 sm:text-[15.5px]">
                      {item.summary}
                    </p>

                    {/* Clean Action Routing Buttons */}
                    <div
                      className="mt-5 flex flex-wrap items-center justify-center gap-3"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          openDiagnostic({
                            pillar: item.pillar,
                            subject: item.title,
                          })
                        }
                        className="group inline-flex min-h-[44px] h-[44px] cursor-pointer items-center gap-2.5 rounded-[2px] bg-[#F7F8FA] pl-4 pr-1.5 text-[13px] font-medium text-[#090A0D] transition-all hover:bg-white"
                      >
                        <span>Quero Essa Solução</span>
                        <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[1px] bg-[#090A0D] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                          →
                        </span>
                      </button>

                      {item.detailHref && (
                        <Link
                          href={item.detailHref}
                          className="inline-flex min-h-[44px] h-[44px] items-center gap-1.5 rounded-[2px] border border-white/20 px-4 text-[13px] font-medium text-white transition-colors hover:bg-white/10"
                        >
                          <span>{item.detailLabel || 'Saber mais'}</span>
                          <span aria-hidden="true">↗</span>
                        </Link>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center gap-2.5">
                    <span className="text-[12.5px] font-medium tracking-tight text-[#8A641B]">
                      {item.num}
                    </span>
                    <span className="font-[var(--font-display)] text-[21px] font-normal leading-[1.15] tracking-[-0.025em] sm:text-[29px] lg:text-[35px]">
                      {item.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Right Floating Preview Card (Desktop) */}
              {isActive && (
                <div className="pointer-events-none absolute right-6 top-1/2 z-20 hidden h-[136px] w-[200px] -translate-y-1/2 overflow-hidden rounded-[4px] bg-[#181B28] shadow-2xl ring-1 ring-white/15 xl:right-12 xl:block 2xl:h-[156px] 2xl:w-[238px]">
                  <Image
                    key={item.rightImg}
                    src={item.rightImg}
                    alt={`${item.title} — Detalhe`}
                    fill
                    sizes="240px"
                    priority
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom Consultation Helper CTA */}
      <div className="relative z-10 mt-12 flex flex-col items-center justify-center px-6 text-center lg:mt-16">
        <button
          type="button"
          onClick={() =>
            openDiagnostic({
              pillar: 'geral',
              subject: 'Ajuda para escolher a solução ideal',
            })
          }
          className="group inline-flex min-h-[44px] h-[44px] cursor-pointer items-center gap-3 rounded-[2px] bg-[#0F1117] pl-5 pr-1.5 text-[13px] font-medium tracking-[-0.01em] text-white transition-all hover:bg-[#1B202C]"
        >
          <span>Fazer Diagnóstico Gratuito em 1 Minuto</span>
          <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[1px] bg-white text-[#0F1117] transition-transform duration-200 group-hover:translate-x-0.5">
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
  )
}
