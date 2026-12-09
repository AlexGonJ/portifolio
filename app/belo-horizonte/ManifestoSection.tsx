'use client'

import Image from 'next/image'
import AnimatedContent from '@/components/AnimatedContent'
import IsometricBackdrop from './IsometricBackdrop'

const CLIENT_LOGOS = [
  {
    name: 'USA Construtora',
    src: '/belo-horizonte/logos/logo-usa-construtora.png',
    w: 220,
    h: 50,
    imgClass: 'h-[28px] sm:h-[31px] lg:h-[33px]',
  },
  {
    name: 'Localiza Multas',
    src: '/belo-horizonte/logos/logo-localiza.png',
    w: 160,
    h: 56,
    imgClass: 'h-[24px] sm:h-[26px] lg:h-[28px]',
  },
  {
    name: 'Dra. Aline Gonçalves',
    src: '/belo-horizonte/logos/logo-dra-aline.png',
    w: 200,
    h: 55,
    imgClass: 'h-[31px] sm:h-[34px] lg:h-[36px]',
  },
  {
    name: 'Flinkia',
    src: '/belo-horizonte/logos/logo-flinkia.png',
    w: 195,
    h: 50,
    imgClass: 'h-[22px] sm:h-[24px] lg:h-[26px]',
  },
  {
    name: 'Viabike Shop',
    src: '/belo-horizonte/logos/logo-viabike.png',
    w: 210,
    h: 48,
    imgClass: 'h-[22px] sm:h-[24px] lg:h-[26px]',
  },
  {
    name: 'Vitrine Masculina',
    src: '/belo-horizonte/logos/logo-vitrine-masculina.png',
    w: 190,
    h: 55,
    imgClass: 'h-[27px] sm:h-[30px] lg:h-[32px]',
  },
]

export default function ManifestoSection() {
  return (
    <div id="metricas" className="relative w-full overflow-x-clip font-[var(--font-sans)] text-[#0D0D0D]">
      {/* Client Logos Band on Deep Slate-Navy Dark Canvas */}
      <div
        className="relative w-full overflow-hidden border-t border-white/[0.08] text-white"
        style={{
          background: 'linear-gradient(180deg, #050508 0%, #11131E 100%)',
        }}
      >
        <IsometricBackdrop variant="dark" motif="contour-ribbons" position="bottom-right" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-14 pb-16 sm:px-10 lg:px-14 lg:pt-20 lg:pb-20">
          <h2 className="mb-10 text-center font-[var(--font-display)] text-[19px] font-medium tracking-[-0.02em] text-white/85 sm:text-[22px] lg:mb-12 lg:text-[26px]">
            Empresas que confiam na Lexon Digital
          </h2>

          <AnimatedContent
            distance={24}
            duration={1.8}
            stagger={0.15}
            threshold={0.15}
            className="grid grid-cols-2 items-center justify-items-center gap-x-8 gap-y-8 sm:grid-cols-3 lg:flex lg:flex-nowrap lg:justify-between"
          >
            {CLIENT_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="group flex select-none items-center justify-center"
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={logo.w}
                  height={logo.h}
                  className={`${logo.imgClass} w-auto object-contain brightness-[0.75] opacity-90 transition-all duration-300 group-hover:brightness-100 group-hover:opacity-100`}
                />
              </div>
            ))}
          </AnimatedContent>
        </div>
      </div>

      {/* Main Manifesto & 4 Editorial Proof Cards */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #EFEFF2 0%, #F5F5F7 56%, #FAFAFA 100%)',
        }}
      >
        <IsometricBackdrop variant="light" motif="swiss-blueprint" position="top-right" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-16 pb-16 sm:px-10 lg:px-14 lg:pt-20 lg:pb-24">
          <AnimatedContent
            distance={50}
            duration={1.35}
            ease="power3.out"
            threshold={0.15}
            className="max-w-[980px]"
          >
            <h2 className="font-[var(--font-display)] text-[26px] font-medium leading-[1.2] tracking-[-0.03em] text-[#0D0D0D] sm:text-[34px] lg:text-[40px]">
              Unimos posicionamento comercial e engenharia de software{' '}
              <span className="font-normal text-[#0D0D0D]/52">
                para que sua empresa atraia clientes melhores na internet e atenda mais rápido com{' '}
              </span>
              <span className="font-medium text-[#9F7625]">
                automação e sistemas próprios.
              </span>
            </h2>
          </AnimatedContent>

          {/* Bottom Row: 4 Proof & Capability Cards */}
          <AnimatedContent
            distance={64}
            scale={0.96}
            duration={1.35}
            stagger={0.14}
            ease="power3.out"
            threshold={0.12}
            className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          >
            {/* CARD 1 */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[4px] bg-white ring-1 ring-black/[0.06]">
              <div className="p-2.5 pb-0">
                <div className="relative h-[96px] w-full overflow-hidden rounded-[2px] lg:h-[106px]">
                  <Image
                    src="/belo-horizonte/metric-1-strip.webp"
                    alt="Projetos e sistemas entregues pela Lexon Digital"
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="px-6 pt-8 pb-6 lg:pt-10">
                <div className="font-[var(--font-display)] tabular-nums text-[36px] font-semibold leading-none tracking-[-0.035em] text-[#0F1117] lg:text-[42px]">
                  60<span className="text-[#9F7625]">+</span>
                </div>
                <p className="mt-3 text-[14.5px] font-normal leading-[1.55] tracking-[-0.01em] text-[#0D0D0D]/68">
                  Sites, marcas e sistemas entregues gerando resultado real.
                </p>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[4px] bg-[#11131E] text-white ring-1 ring-white/[0.08]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background:
                    'radial-gradient(circle at 85% 85%, rgba(255,255,255,0.07) 0%, transparent 58%)',
                }}
              />

              <div className="relative z-10 flex flex-wrap gap-2 p-5 justify-center">
                {[
                  'Sites & E-commerce',
                  'WhatsApp IA',
                  'Branding',
                  "Sistemas e Aplicativos"


                  ,
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[2px] border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[12.5px] font-medium text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="relative z-10 px-6 pt-8 pb-6 lg:pt-10">
                <div className="font-[var(--font-display)] tabular-nums text-[36px] font-semibold leading-none tracking-[-0.035em] text-white lg:text-[42px]">
                  04 <span className="text-[#D4A243]">Pilares</span>
                </div>
                <p className="mt-3 text-[14.5px] font-normal leading-[1.55] tracking-[-0.01em] text-white/75">
                  Vendas web, automação com IA, sistemas sob medida e marketing integrados.
                </p>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="flex flex-col justify-between overflow-hidden rounded-[4px] bg-white ring-1 ring-black/[0.06]">
              <div className="p-2.5 pb-0">
                <div className="relative h-[96px] w-full overflow-hidden rounded-[2px] lg:h-[106px]">
                  <Image
                    src="/belo-horizonte/metric-3-team.webp"
                    alt="Atendimento consultivo e engenharia Lexon Digital"
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="px-6 pt-8 pb-6 lg:pt-10">
                <div className="font-[var(--font-display)] tabular-nums text-[36px] font-semibold leading-none tracking-[-0.035em] text-[#0F1117] lg:text-[42px]">
                  2 a 6<span className="ml-1.5 text-[22px] font-normal text-[#8A641B]">sem.</span>
                </div>
                <p className="mt-3 text-[14.5px] font-normal leading-[1.55] tracking-[-0.01em] text-[#0D0D0D]/68">
                  Prazo médio de implantação com acompanhamento direto e suporte.
                </p>
              </div>
            </div>

            {/* CARD 4 */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[4px] bg-[#11131E] text-white ring-1 ring-white/[0.08]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background:
                    'radial-gradient(circle at 85% 20%, rgba(255,255,255,0.07) 0%, transparent 58%)',
                }}
              />

              <div className="relative z-10 flex flex-col gap-2 p-5">
                {['Google PageSpeed 95+', 'Código & Domínio Próprios', 'Segurança LGPD & Cloud'].map(
                  (badge) => (
                    <div
                      key={badge}
                      className="inline-flex w-fit items-center gap-2.5 rounded-[2px] border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[12.5px] font-medium text-white/90"
                    >
                      <span className="h-1.5 w-1.5 rounded-none bg-[#D4A243]" />
                      <span>{badge}</span>
                    </div>
                  )
                )}
              </div>

              <div className="relative z-10 px-6 pt-8 pb-6 lg:pt-10">
                <div className="font-[var(--font-display)] tabular-nums text-[36px] font-semibold leading-none tracking-[-0.035em] text-white lg:text-[42px]">
                  100<span className="font-normal text-[#D4A243]">%</span>
                </div>
                <p className="mt-3 text-[14.5px] font-normal leading-[1.55] tracking-[-0.01em] text-white/75">
                  Arquitetura pensada para a sua regra de negócio — sem travas.
                </p>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </div>
  )
}
