'use client'

import Image from 'next/image'
import Link from 'next/link'
import AnimatedContent from '@/components/AnimatedContent'
import { useV2Modal } from './V2ModalContext'

export default function V2BentoSolutions() {
  const { openModal } = useV2Modal()

  return (
    <section
      id="solucoes"
      className="w-full bg-white py-24 font-[var(--font-sans)] text-[#0A0A0C] lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Clean Editorial Header */}
        <AnimatedContent
          distance={38}
          duration={0.8}
          ease="power3.out"
          threshold={0.12}
          className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-20"
        >
          <h2 className="max-w-2xl font-[var(--font-display)] text-[36px] font-semibold leading-[1.06] tracking-[-0.035em] text-[#0A0A0C] sm:text-[48px] lg:text-[54px]">
            Soluções para vender mais e organizar sua operação.
          </h2>

          <button
            type="button"
            onClick={() => openModal({ pillar: 'geral', subject: 'Conversar sobre Projeto' })}
            className="inline-flex min-h-[44px] w-fit shrink-0 cursor-pointer items-center text-[15.5px] font-medium text-[#0A0A0C] underline decoration-black/25 underline-offset-6 transition-colors hover:decoration-black"
          >
            Falar sobre meu projeto →
          </button>
        </AnimatedContent>

        {/* ROW 1 — Clay Staggered 2-Column Signature */}
        <div className="grid grid-cols-1 items-start gap-y-16 md:grid-cols-12 md:gap-x-12 lg:gap-x-20">
          <AnimatedContent
            distance={60}
            scale={0.96}
            blur={4}
            duration={0.9}
            ease="power3.out"
            threshold={0.12}
            className="md:col-span-6"
          >
            <button
              type="button"
              data-cursor-label="VER SOLUÇÃO →"
              onClick={() =>
                openModal({ pillar: 'sites', subject: 'Site ou E-commerce Profissional' })
              }
              className="group block w-full cursor-pointer text-left"
            >
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[16px] bg-[#F5F5F7] sm:rounded-[20px]">
                <Image
                  src="/v2/prod-ecommerce.jpg"
                  alt="Sites & E-commerce — MacBook exibindo loja Vitrine"
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-[22px] font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-[24px]">
                Sites &amp; E-commerce
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.5] text-[#6B7280]">
                Lojas e sites rápidos feitos para ranquear no Google e converter no celular.
              </p>
            </button>
          </AnimatedContent>

          <AnimatedContent
            distance={76}
            scale={0.96}
            blur={4}
            duration={0.95}
            delay={0.12}
            ease="power3.out"
            threshold={0.12}
            className="md:col-span-6 md:mt-28"
          >
            <button
              type="button"
              data-cursor-label="VER SOLUÇÃO →"
              onClick={() => openModal({ pillar: 'ia-agenda', subject: 'IA no WhatsApp 24h' })}
              className="group block w-full cursor-pointer text-left"
            >
              <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[16px] bg-[#F5F5F7] sm:rounded-[20px]">
                <Image
                  src="/v2/prod-whatsapp-ia.jpg"
                  alt="IA no WhatsApp — Atendimento e reserva automática no celular"
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-[22px] font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-[24px]">
                IA no WhatsApp
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.5] text-[#6B7280]">
                Atendimento instantâneo 24h que qualifica o lead e entrega pronto para fechar.
              </p>
            </button>
          </AnimatedContent>
        </div>

        {/* ROW 2 — Full-Width Editorial Feature */}
        <AnimatedContent
          distance={56}
          scale={0.97}
          wipe="up"
          duration={1}
          ease="power3.out"
          threshold={0.12}
          className="mt-20 lg:mt-28"
        >
          <Link
            href="/work/localiza-multas"
            data-cursor-label="VER CASE ↗"
            className="group block"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#F5F5F7] sm:aspect-[21/10] sm:rounded-[20px]">
              <Image
                src="/projects/localiza-erp-mockup.webp"
                alt="Localiza Multas — Sistema ERP próprio sob medida"
                fill
                sizes="(max-width: 1024px) 100vw, 1380px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </Link>

          <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
            <div>
              <h3 className="font-[var(--font-display)] text-[22px] font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-[24px]">
                Sistemas Sob Medida (CRM &amp; ERP)
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.5] text-[#6B7280]">
                Software 100% próprio para aposentar planilhas, sem taxa por usuário.
              </p>
            </div>

            <Link
              href="/work/localiza-multas"
              className="inline-flex min-h-[44px] shrink-0 items-center text-[15.5px] font-medium text-[#0A0A0C] underline decoration-black/25 underline-offset-6 transition-colors hover:decoration-black"
            >
              Ver case Localiza Multas →
            </Link>
          </div>
        </AnimatedContent>

        {/* ROW 3 — Asymmetrical 2-Column */}
        <div className="mt-20 grid grid-cols-1 items-start gap-y-16 md:grid-cols-12 md:gap-x-12 lg:mt-28 lg:gap-x-20">
          <AnimatedContent
            distance={60}
            scale={0.96}
            blur={4}
            duration={0.9}
            ease="power3.out"
            threshold={0.12}
            className="md:col-span-7"
          >
            <button
              type="button"
              data-cursor-label="VER SOLUÇÃO →"
              onClick={() => openModal({ pillar: 'ia-agenda', subject: 'Lexon Sistema Fiscal' })}
              className="group block w-full cursor-pointer text-left"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[16px] bg-[#F5F5F7] sm:rounded-[20px]">
                <Image
                  src="/v2/prod-fiscal.jpg"
                  alt="Lexon Emissor Fiscal — Painel de emissão NF-e e NFS-e"
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-[22px] font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-[24px]">
                Lexon Emissor Fiscal
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.5] text-[#6B7280]">
                NF-e, NFS-e e importação de XML direto com a SEFAZ em segundos.
              </p>
            </button>
          </AnimatedContent>

          <AnimatedContent
            distance={76}
            scale={0.96}
            blur={4}
            duration={0.95}
            delay={0.12}
            ease="power3.out"
            threshold={0.12}
            className="md:col-span-5 md:mt-20"
          >
            <button
              type="button"
              data-cursor-label="VER SOLUÇÃO →"
              onClick={() =>
                openModal({ pillar: 'ia-agenda', subject: 'Lexon Agendamento Online' })
              }
              className="group block w-full cursor-pointer text-left"
            >
              <div className="relative aspect-[4/4.8] w-full overflow-hidden rounded-[16px] bg-[#F5F5F7] sm:rounded-[20px]">
                <Image
                  src="/v2/prod-agendamento.jpg"
                  alt="Lexon Agendamento — Calendário online com confirmação no WhatsApp"
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mt-5 font-[var(--font-display)] text-[22px] font-semibold tracking-[-0.025em] text-[#0A0A0C] sm:text-[24px]">
                Lexon Agendamento
              </h3>
              <p className="mt-1.5 text-[15.5px] leading-[1.5] text-[#6B7280]">
                Agenda online com lembrete automático no WhatsApp para reduzir faltas.
              </p>
            </button>
          </AnimatedContent>
        </div>
      </div>
    </section>
  )
}
