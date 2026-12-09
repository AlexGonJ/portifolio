'use client'

import AnimatedContent from '@/components/AnimatedContent'
import SmokeText from '@/components/SmokeText'
import IsometricBackdrop from './IsometricBackdrop'
import { useDiagnosticModal, type DiagnosticPillar } from './DiagnosticModalContext'

interface PricingTier {
  num: string
  title: string
  subtitle: string
  features: string[]
  timeframe: string
  ctaLabel: string
  pillar: DiagnosticPillar
  subject: string
  featured?: boolean
}

const TIERS: PricingTier[] = [
  {
    num: '01',
    title: 'Sites & Presença',
    subtitle:
      'Para empresas que precisam passar autoridade no Google e gerar orçamentos todos os dias.',
    features: [
      'Sites rápidos e Landing Pages',
      'SEO técnico para o Google',
      'Conversão direta no WhatsApp',
    ],
    timeframe: 'Prazo médio: 2 a 4 semanas',
    ctaLabel: 'Solicitar Proposta',
    pillar: 'sites',
    subject: 'Sites & Presença Comercial',
  },
  {
    num: '02',
    title: 'IA & Automação',
    subtitle:
      'Para negócios que querem responder em segundos no WhatsApp, organizar agenda ou emitir notas.',
    features: [
      'IA no WhatsApp 24h',
      'Lexon Agendamento online',
      'Emissor Fiscal (NF-e e NFS-e)',
    ],
    timeframe: 'Implantação em 3 a 10 dias',
    ctaLabel: 'Automatizar Atendimento',
    pillar: 'ia-saas',
    subject: 'IA no WhatsApp / Agendamento / Fiscal',
    featured: true,
  },
  {
    num: '03',
    title: 'Lojas & Sistemas',
    subtitle:
      'Para operações que precisam vender 24h online ou substituir planilhas por sistema próprio.',
    features: [
      'E-commerce integrado a frete e PIX',
      'CRM e ERP sob medida',
      'Código próprio sem taxa por usuário',
    ],
    timeframe: 'Escopo sob diagnóstico técnico',
    ctaLabel: 'Agendar Diagnóstico',
    pillar: 'sistemas',
    subject: 'E-commerce ou Sistema Sob Medida',
  },
  {
    num: '04',
    title: 'Marketing & Branding',
    subtitle:
      'Para marcas que querem ser vistas e lembradas na cidade, do logo à placa e ao anúncio.',
    features: [
      'Logo e identidade visual',
      'Placas, fachadas e banners',
      'Tráfego pago no Google e Meta',
    ],
    timeframe: 'Entrega em 1 a 3 semanas',
    ctaLabel: 'Solicitar Orçamento',
    pillar: 'marketing',
    subject: 'Marketing, Branding e Tráfego Pago',
  },
]

export default function PricingSection() {
  const { openDiagnostic } = useDiagnosticModal()

  return (
    <div
      id="planos"
      className="relative w-full overflow-hidden border-t border-black/[0.06] bg-[#F7F8FA] pt-16 pb-20 font-[var(--font-sans)] text-[#0F1117] lg:pt-24 lg:pb-28"
    >
      <IsometricBackdrop variant="light" motif="contour-ribbons" position="top-right" />
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Clean Left-Aligned Smoke-Fade Editorial Heading */}
        <SmokeText
          primaryText="Escolha a Frente Ideal para o"
          secondaryText="Próximo Passo da Sua Empresa."
          secondaryClassName="font-normal text-[#9F7625]"
          className="max-w-[820px] font-[var(--font-display)] text-[30px] font-medium leading-[1.12] tracking-[-0.035em] text-[#0F1117] sm:text-[40px] lg:text-[48px]"
        />

        {/* 3-Column Clean Typographic Value Ladder Grid */}
        <AnimatedContent
          distance={64}
          scale={0.96}
          duration={1.35}
          stagger={0.15}
          ease="power3.out"
          threshold={0.12}
          className="mt-12 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4 xl:gap-4"
        >
          {TIERS.map((tier) => {
            const dark = Boolean(tier.featured)
            return (
              <div
                key={tier.num}
                className={`flex flex-col justify-between rounded-[4px] p-7 sm:p-9 lg:p-10 ${
                  dark
                    ? 'bg-[#11131E] text-white shadow-[0_24px_60px_rgba(17,19,30,0.22)] ring-1 ring-white/[0.08]'
                    : 'bg-white text-[#0D0D0D] ring-1 ring-black/[0.06]'
                }`}
              >
                <div>
                  <span
                    className={`font-[var(--font-display)] tabular-nums text-[13px] font-medium ${
                      dark ? 'text-[#D4A243]' : 'text-[#8A641B]'
                    }`}
                  >
                    {tier.num}
                  </span>

                  <h3
                    className={`mt-3 font-[var(--font-display)] text-[25px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[27px] ${
                      dark ? 'text-white' : 'text-[#0D0D0D]'
                    }`}
                  >
                    {tier.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-[15px] leading-[1.55] ${
                      dark ? 'text-white/60' : 'text-[#0D0D0D]/62'
                    }`}
                  >
                    {tier.subtitle}
                  </p>

                  <ul
                    className={`mt-8 divide-y border-y ${
                      dark
                        ? 'divide-white/[0.08] border-white/[0.08]'
                        : 'divide-black/[0.07] border-black/[0.07]'
                    }`}
                  >
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`py-3.5 text-[15px] font-normal ${
                          dark ? 'text-white/85' : 'text-[#0D0D0D]/80'
                        }`}
                      >
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <div className={`text-[13px] ${dark ? 'text-white/50' : 'text-[#0D0D0D]/50'}`}>
                    {tier.timeframe}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openDiagnostic({
                        pillar: tier.pillar,
                        subject: tier.subject,
                      })
                    }
                    className={`group mt-3.5 flex h-[48px] w-full cursor-pointer items-center justify-between rounded-[2px] pl-4 pr-1.5 text-[14.5px] font-medium transition-colors ${
                      dark
                        ? 'bg-[#F7F8FA] text-[#090A0D] hover:bg-white'
                        : 'bg-[#0F1117] text-white hover:bg-[#1B202C]'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <span
                      className={`flex h-[36px] w-[36px] items-center justify-center rounded-[1px] transition-transform duration-200 group-hover:translate-x-0.5 ${
                        dark ? 'bg-[#090A0D] text-white' : 'bg-white text-[#0F1117]'
                      }`}
                    >
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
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
          })}
        </AnimatedContent>
      </div>
    </div>
  )
}
