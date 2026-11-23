'use client'

import Image from 'next/image'
import BeloHorizonteNavbar from './Navbar'

export default function BeloHorizonteHero() {
  return (
    <div className="relative w-full overflow-hidden bg-black text-white selection:bg-white selection:text-black">
      {/* Ultra-High-Resolution Dark Architectural & Glass Hero Background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 select-none">
        <div className="relative w-full">
          <Image
            src="/belo-horizonte/hero-bg-monolith.webp"
            alt="Lexon Digital — Engenharia de Software e Crescimento em Belo Horizonte"
            width={2752}
            height={1536}
            priority
            unoptimized
            sizes="100vw"
            className="h-auto w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="
              absolute inset-x-0 bottom-0 h-36
              bg-gradient-to-t from-black via-black/75 to-transparent
              sm:h-48 lg:h-64
            "
          />
        </div>
      </div>

      {/* Top Navigation */}
      <BeloHorizonteNavbar />

      {/* Main Hero Container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-[130px] sm:px-10 sm:pt-[175px] lg:px-14 lg:pt-[230px]">
        {/* Row 1: Avatars + Micro Social Proof (Left) & Location/Year (Right) */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative h-[22px] w-[52px] shrink-0 overflow-hidden rounded-full lg:h-[25px] lg:w-[58px]">
              <Image
                src="/belo-horizonte/hero-avatars.webp"
                alt="Clientes e parceiros Lexon Digital"
                fill
                quality={95}
                sizes="(max-width: 1024px) 110px, 120px"
                className="object-contain"
              />
            </div>
            <p className="text-[10.5px] font-normal leading-[1.3] tracking-[-0.01em] text-white/75 lg:text-[11.5px]">
              Confiado por líderes ambiciosos
              <br />
              construindo o próximo nível.
            </p>
          </div>

          <span className="text-[11.5px] font-normal tracking-[-0.01em] text-white/90 lg:text-[13px]">
            BH - 2026
          </span>
        </div>

        {/* Row 2: Main Headline + Subtitle (Left) & Dual Square Visuals (Right) */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Headline & Subtitle */}
          <div className="lg:col-span-7">
            <h1 className="text-[34px] font-medium leading-[1.07] tracking-[-0.035em] text-white sm:text-[46px] lg:text-[54px] xl:text-[60px]">
              Impulsionando Marcas
              <br />
              Com Estratégia, Engenharia,
              <br />e Alta Performance.
            </h1>

            <p className="mt-6 max-w-[475px] text-[14px] font-normal leading-[1.6] tracking-[-0.01em] text-[#8A8A8E] lg:mt-8 lg:text-[13px]">
              Do posicionamento digital e criação de sites ao desenvolvimento de
              software sob medida e SEO em BH, criamos estratégias integradas que transformam
              atenção em crescimento mensurável.
            </p>
          </div>

          {/* Right Column: Dual Showcase Cards (Hand & Cell in High-Res) */}
          <div className="flex items-start justify-start gap-2.5 lg:col-span-5 lg:justify-end lg:gap-3">
            <div className="relative aspect-[131/118] w-[155px] shrink-0 overflow-hidden bg-zinc-900 sm:w-[195px] lg:w-[205px] xl:w-[232px]">
              <Image
                src="/belo-horizonte/hand.webp"
                alt="Identidade Tecnológica e Produto Digital — Lexon Digital"
                fill
                priority
                quality={95}
                sizes="(max-width: 768px) 160px, 235px"
                className="object-cover"
              />
            </div>

            <div className="relative aspect-[132/118] w-[155px] shrink-0 overflow-hidden bg-zinc-900 sm:w-[195px] lg:w-[205px] xl:w-[232px]">
              <Image
                src="/belo-horizonte/cell.webp"
                alt="Desenvolvimento de Aplicações e Sistemas Mobile — Lexon Digital"
                fill
                priority
                quality={95}
                sizes="(max-width: 768px) 160px, 235px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Row 3: Trusted By + Monochrome Brand Logos */}
        <div className="mt-16 pb-6 sm:mt-20 lg:mt-[90px] lg:pb-8">
          <p className="mb-6 text-center text-[11px] font-normal tracking-[-0.01em] text-white/75 lg:mb-7 lg:text-[12px]">
            Trusted by
          </p>

          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6 text-[#707075] lg:flex-nowrap">
            {/* 1. USA Construtora */}
            <div className="flex cursor-pointer select-none items-center opacity-45 transition-opacity duration-200 hover:opacity-100">
              <Image
                src="/belo-horizonte/logos/logo-usa-construtora.png"
                alt="USA Construtora"
                width={220}
                height={50}
                className="h-[20px] w-auto object-contain sm:h-[23px] lg:h-[25px]"
              />
            </div>

            {/* 2. Localiza Multas */}
            <div className="flex cursor-pointer select-none items-center opacity-45 transition-opacity duration-200 hover:opacity-100">
              <Image
                src="/belo-horizonte/logos/logo-localiza.png"
                alt="Localiza Multas"
                width={160}
                height={56}
                className="h-[21px] w-auto object-contain sm:h-[24px] lg:h-[26px]"
              />
            </div>

            {/* 3. Dra. Aline Gonçalves */}
            <div className="flex cursor-pointer select-none items-center opacity-45 transition-opacity duration-200 hover:opacity-100">
              <Image
                src="/belo-horizonte/logos/logo-dra-aline.png"
                alt="Dra. Aline Gonçalves"
                width={200}
                height={55}
                className="h-[21px] w-auto object-contain sm:h-[24px] lg:h-[26px]"
              />
            </div>

            {/* 4. Flinkia */}
            <div className="flex cursor-pointer select-none items-center opacity-45 transition-opacity duration-200 hover:opacity-100">
              <Image
                src="/belo-horizonte/logos/logo-flinkia.png"
                alt="Flinkia"
                width={195}
                height={50}
                className="h-[20px] w-auto object-contain sm:h-[23px] lg:h-[25px]"
              />
            </div>

            {/* 5. Viabike Shop */}
            <div className="flex cursor-pointer select-none items-center opacity-45 transition-opacity duration-200 hover:opacity-100">
              <Image
                src="/belo-horizonte/logos/logo-viabike.png"
                alt="Viabike Shop Diamantina"
                width={210}
                height={48}
                className="h-[18px] w-auto object-contain sm:h-[21px] lg:h-[23px]"
              />
            </div>

            {/* 6. Vitrine Masculina */}
            <div className="flex cursor-pointer select-none items-center opacity-45 transition-opacity duration-200 hover:opacity-100">
              <Image
                src="/belo-horizonte/logos/logo-vitrine-masculina.png"
                alt="Vitrine Masculina"
                width={190}
                height={55}
                className="h-[20px] w-auto object-contain sm:h-[23px] lg:h-[25px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Smooth Fog Gradient (Dark -> White Transition) */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[125px] w-full sm:h-[155px] lg:h-[185px]"
        style={{
          background:
            'linear-gradient(180deg, #000000 0%, #060606 20%, #222222 46%, #787878 70%, #d4d4d6 88%, #f8f9fa 100%)',
        }}
      />
    </div>
  )
}
