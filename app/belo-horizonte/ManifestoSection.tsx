'use client'

import Image from 'next/image'

export default function ManifestoSection() {
  return (
    <div id="metricas" className="relative w-full bg-[#f8f9fa] text-[#09090B]">
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-10 pb-14 sm:px-10 lg:px-14 lg:pt-14 lg:pb-20">
        {/* Top Row: Left Eyebrow + Right Indented Manifesto & 2-Column Subtext */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Label */}
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-normal tracking-[-0.01em] text-[#71717A] lg:text-[12px]">
              <span className="h-1 w-1 rounded-full bg-[#71717A]" />
              Sobre a Lexon Digital
            </span>
          </div>

          {/* Right Statement + 2-Col Description */}
          <div className="lg:col-span-8">
            <h2 className="indent-10 text-[24px] font-medium leading-[1.18] tracking-[-0.03em] text-[#09090B] sm:indent-16 sm:text-[32px] lg:indent-20 lg:text-[38px]">
              Atuamos ao lado de startups, empresas em expansão e indústrias consolidadas{' '}
              <span className="font-normal text-[#8E8E93]">
                para resolver desafios complexos através de engenharia de software clara, design
                estratégico e execução focada.
              </span>
            </h2>

            <div className="mt-8 grid max-w-[660px] grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:gap-10">
              <p className="text-[12px] font-normal leading-[1.6] tracking-[-0.01em] text-[#71717A] lg:text-[12px]">
                Combinamos pensamento estratégico, arquitetura em nuvem e desenvolvimento de
                software sob medida em Belo Horizonte para criar sistemas e plataformas que
                eliminam gargalos operacionais sem taxas de licença por usuário.
              </p>
              <p className="text-[12px] font-normal leading-[1.6] tracking-[-0.01em] text-[#71717A] lg:text-[12px]">
                Atuamos com múltiplas tecnologias e arquiteturas — de desenvolvimento sob medida
                (Next.js, Python, Node.js) às principais plataformas do mercado — selecionando a
                solução ideal para gerar velocidade, conversão e retorno real sobre o investimento.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Row: 4 Alternating Light/Dark Metric Cards */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {/* CARD 1: Light (#EFEFF1) with 3-panel visual strip */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[2px] bg-[#EFEFF1]">
            <div className="p-2 pb-0">
              <div className="relative h-[86px] w-full overflow-hidden lg:h-[96px]">
                <Image
                  src="/belo-horizonte/metric-1-strip.webp"
                  alt="Projetos entregues pela Lexon Digital"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="px-5 pt-8 pb-5 lg:px-6 lg:pt-10 lg:pb-6">
              <div className="text-[32px] font-medium leading-none tracking-[-0.035em] text-[#09090B] lg:text-[38px]">
                120+
              </div>
              <p className="mt-2.5 text-[11px] font-normal leading-[1.4] tracking-[-0.01em] text-[#71717A]">
                Projetos e plataformas web
                <br />
                entregues com excelência.
              </p>
            </div>
          </div>

          {/* CARD 2: Dark (#08080A) with iridescent ribbons & mini brand tags */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2px] bg-[#08080A] text-white">
            {/* Ribbon texture background */}
            <div className="pointer-events-none absolute inset-0 z-0 opacity-85">
              <Image
                src="/belo-horizonte/hero-ribbons.webp"
                alt=""
                fill
                unoptimized
                sizes="320px"
                className="scale-125 object-cover object-right"
              />
            </div>

            {/* Top mini brand rows */}
            <div className="relative z-10 flex flex-col gap-2.5 p-4 pt-5 text-[10px] font-semibold tracking-tight text-white/75 lg:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1">● GitHub</span>
                <span className="inline-flex items-center gap-1 tracking-wider">▼ HELLOSIGN</span>
                <span className="inline-flex items-center gap-1">M monzo</span>
              </div>
              <div className="flex items-center justify-between gap-2 opacity-80">
                <span className="inline-flex items-center gap-1">∞ maze</span>
                <span className="inline-flex items-center gap-1">▣ Notion</span>
                <span className="inline-flex items-center gap-1">◉ Vercel</span>
              </div>
            </div>

            <div className="relative z-10 px-5 pt-10 pb-5 lg:px-6 lg:pt-12 lg:pb-6">
              <div className="text-[32px] font-medium leading-none tracking-[-0.035em] text-white lg:text-[38px]">
                40+
              </div>
              <p className="mt-2.5 text-[11px] font-normal leading-[1.4] tracking-[-0.01em] text-white/65">
                Empresas e indústrias aceleradas
                <br />
                em BH, MG e no Brasil.
              </p>
            </div>
          </div>

          {/* CARD 3: Light (#EFEFF1) with 4 monochrome portraits */}
          <div className="flex flex-col justify-between overflow-hidden rounded-[2px] bg-[#EFEFF1]">
            <div className="p-2 pb-0">
              <div className="relative h-[86px] w-full overflow-hidden lg:h-[96px]">
                <Image
                  src="/belo-horizonte/metric-3-team.webp"
                  alt="Squad de Engenharia Lexon Digital"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 320px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="px-5 pt-8 pb-5 lg:px-6 lg:pt-10 lg:pb-6">
              <div className="text-[32px] font-medium leading-none tracking-[-0.035em] text-[#09090B] lg:text-[38px]">
                98<span className="font-light text-[#71717A]">%</span>
              </div>
              <p className="mt-2.5 text-[11px] font-normal leading-[1.4] tracking-[-0.01em] text-[#71717A]">
                Índice de retenção de clientes
                <br />e satisfação em entregas.
              </p>
            </div>
          </div>

          {/* CARD 4: Dark (#08080A) with award wreaths at top */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2px] bg-[#08080A] text-white">
            {/* Subtle glossy curve */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40"
              style={{
                background:
                  'radial-gradient(circle at 85% 20%, rgba(255,255,255,0.18) 0%, transparent 55%)',
              }}
            />

            {/* Top Laurel Wreath Badges */}
            <div className="relative z-10 flex items-center justify-around px-4 pt-5 text-white/80">
              {['Core Vitals', 'Top B2B', 'ISO Cloud'].map((award) => (
                <div
                  key={award}
                  className="flex h-12 w-12 flex-col items-center justify-center rounded-full border border-white/20 px-1 text-center"
                >
                  <span className="text-[7px] font-semibold uppercase tracking-wider text-white/90">
                    ★ ★ ★
                  </span>
                  <span className="mt-0.5 text-[7.5px] font-medium leading-tight text-white/75">
                    {award}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative z-10 px-5 pt-10 pb-5 lg:px-6 lg:pt-12 lg:pb-6">
              <div className="text-[32px] font-medium leading-none tracking-[-0.035em] text-white lg:text-[38px]">
                15M<span className="font-light text-white/50">+</span>
              </div>
              <p className="mt-2.5 text-[11px] font-normal leading-[1.4] tracking-[-0.01em] text-white/65">
                Em eficiência operacional e receita
                <br />
                gerada para nossos parceiros.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Transition Fog (Light -> Dark) */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[130px] w-full sm:h-[160px] lg:h-[190px]"
        style={{
          background:
            'linear-gradient(180deg, #f8f9fa 0%, #dcdce0 22%, #828288 50%, #232326 76%, #000000 100%)',
        }}
      />
    </div>
  )
}
