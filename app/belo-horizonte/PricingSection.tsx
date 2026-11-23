'use client'

import Image from 'next/image'

const TIER_1_FEATURES = [
  'Arquitetura de informação e design de interface exclusivo',
  'Desenvolvimento sob medida ou em plataforma gerenciável',
  'Estrutura técnica de SEO para ranqueamento no Google',
  'Páginas estruturadas para conversão e captação de leads',
  'Integração com WhatsApp, CRM e ferramentas de métricas',
  'Entrega completa com treinamento e suporte pós-lançamento',
]

const TIER_2_FEATURES = [
  'Implantação em plataformas líderes ou arquitetura Headless',
  'Experiência de compra e checkout focados em conversão mobile',
  'Configuração completa de gateways de pagamento e logística',
  'Integração com ERP, controle de estoque e emissão fiscal',
  'Estruturação de catálogo, vitrines e recuperação de vendas',
  'Homologação técnica e treinamento para sua equipe operar',
]

const TIER_3_FEATURES = [
  'Levantamento de requisitos e desenho da arquitetura técnica',
  'Desenvolvimento de sistemas web, portais, painéis e apps',
  'Automação de processos internos e fluxos com Inteligência Artificial',
  'Integração entre plataformas, bancos de dados e APIs externas',
  'Controle de permissões, segurança da informação e LGPD',
  'Implantação assistida em nuvem e evolução sob demanda',
]

export default function PricingSection() {
  return (
    <div id="planos" className="relative w-full bg-[#f8f9fa] pt-10 text-[#09090B] lg:pt-16">
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-12 sm:px-10 lg:px-14 lg:pb-16">
        {/* Top Row: Left Eyebrow + Right Section Title */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-normal tracking-[-0.01em] text-[#71717A] lg:text-[12px]">
              <span className="h-1 w-1 rounded-full bg-[#71717A]" />
              Soluções &amp; Modelos de Projeto
            </span>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-[22px] font-medium leading-[1.16] tracking-[-0.03em] text-[#09090B] sm:text-[28px] lg:text-[34px]">
              Projetos Estruturados
              <br />
              Para Empresas que Buscam
              <br />
              Solidez e Resultado.
            </h2>
          </div>
        </div>

        {/* 3-Column Solutions Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {/* CARD 1: Implantação de Website (Light #EFEFF1) */}
          <div className="flex flex-col justify-between rounded-[2px] bg-[#EFEFF1] p-7 lg:p-9">
            <div>
              <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#71717A]">
                Presença &amp; Autoridade
              </span>
              <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.02em] text-[#09090B] lg:text-[19px]">
                Implantação de Website
              </h3>
              <p className="mt-2 text-[11.5px] font-normal leading-[1.5] text-[#71717A]">
                Para médias e grandes empresas que precisam de posicionamento sólido, velocidade e
                geração contínua de oportunidades comerciais.
              </p>

              <ul className="mt-7 flex flex-col gap-3.5">
                {TIER_1_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-[11.5px] leading-[1.4] text-[#27272A]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#09090B] text-white">
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2.5 6L5 8.5L9.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 pt-4 border-t border-black/5">
              <span className="block text-[10.5px] font-normal text-[#71717A]">
                Investimento estimado
              </span>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="text-[12px] font-normal text-[#52525B]">A partir de</span>
                <span className="text-[22px] font-medium tracking-[-0.03em] text-[#09090B] lg:text-[26px]">
                  R$ 1.099,90
                </span>
              </div>

              <a
                href="/#contato"
                className="group mt-5 flex h-[38px] w-full items-center justify-between rounded-[2px] bg-white pl-3.5 pr-1 text-[11.5px] font-medium text-[#09090B] transition-all hover:bg-zinc-50"
              >
                <span>Solicitar Proposta de Website</span>
                <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[1px] bg-[#09090B] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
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

          {/* CARD 2: Implantação de E-commerce (Featured Dark with Diagonal Iridescent Ribbons) */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2px] bg-[#070709] p-7 text-white shadow-xl lg:p-9">
            {/* Diagonal Iridescent Ribbons Background */}
            <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
              <Image
                src="/belo-horizonte/hero-ribbons.webp"
                alt=""
                fill
                sizes="440px"
                className="scale-150 object-cover object-right-top"
              />
            </div>

            <div className="relative z-10">
              <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-white/60">
                Vendas &amp; Operação Online
              </span>
              <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.02em] text-white lg:text-[19px]">
                Implantação de E-commerce
              </h3>
              <p className="mt-2 text-[11.5px] font-normal leading-[1.5] text-white/65">
                Para marcas, distribuidoras e varejistas que buscam uma operação de vendas online
                estruturada, seja em plataforma ou arquitetura Headless.
              </p>

              <ul className="mt-7 flex flex-col gap-3.5">
                {TIER_2_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-[11.5px] leading-[1.4] text-white/90">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[#09090B]">
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2.5 6L5 8.5L9.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-9 pt-4 border-t border-white/10">
              <span className="block text-[10.5px] font-normal text-white/55">
                Investimento estimado
              </span>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="text-[12px] font-normal text-white/70">A partir de</span>
                <span className="text-[22px] font-medium tracking-[-0.03em] text-white lg:text-[26px]">
                  R$ 2.500
                </span>
              </div>

              <a
                href="/#contato"
                className="group mt-5 flex h-[38px] w-full items-center justify-between rounded-[2px] bg-white pl-3.5 pr-1 text-[11.5px] font-medium text-[#09090B] transition-all hover:bg-zinc-100"
              >
                <span>Estruturar Meu E-commerce</span>
                <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[1px] bg-[#09090B] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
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

          {/* CARD 3: Desenvolvimento de Sistemas (Light #EFEFF1) */}
          <div className="flex flex-col justify-between rounded-[2px] bg-[#EFEFF1] p-7 lg:p-9">
            <div>
              <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#71717A]">
                Eficiência &amp; Escala
              </span>
              <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.02em] text-[#09090B] lg:text-[19px]">
                Desenvolvimento de Sistemas
              </h3>
              <p className="mt-2 text-[11.5px] font-normal leading-[1.5] text-[#71717A]">
                Para empresas que desejam automatizar processos internos, integrar áreas ou lançar
                aplicações e plataformas próprias sob medida.
              </p>

              <ul className="mt-7 flex flex-col gap-3.5">
                {TIER_3_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-[11.5px] leading-[1.4] text-[#27272A]">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#09090B] text-white">
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M2.5 6L5 8.5L9.5 3.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 pt-4 border-t border-black/5">
              <span className="block text-[10.5px] font-normal text-[#71717A]">
                Orçamento personalizado
              </span>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="text-[20px] font-medium tracking-[-0.03em] text-[#09090B] lg:text-[23px]">
                  Sob Diagnóstico
                </span>
              </div>

              <a
                href="/#contato"
                className="group mt-5 flex h-[38px] w-full items-center justify-between rounded-[2px] bg-white pl-3.5 pr-1 text-[11.5px] font-medium text-[#09090B] transition-all hover:bg-zinc-50"
              >
                <span>Agendar Diagnóstico Técnico</span>
                <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[1px] bg-[#09090B] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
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
        </div>
      </div>

      {/* Smooth Transition Fog (Light -> Deep Black Footer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[130px] w-full sm:h-[160px] lg:h-[190px]"
        style={{
          background:
            'linear-gradient(180deg, #f8f9fa 0%, #d8d8dc 22%, #7c7c82 50%, #1e1e22 76%, #000000 100%)',
        }}
      />
    </div>
  )
}
