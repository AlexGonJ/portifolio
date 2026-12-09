'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import AnimatedContent from '@/components/AnimatedContent'
import V2HeroShowcase from './V2HeroShowcase'
import { useV2Modal } from './V2ModalContext'

export default function V2Hero() {
  const { openModal } = useV2Modal()

  return (
    <section className="relative w-full bg-white pt-[124px] pb-14 font-[var(--font-sans)] text-[#0A0A0C] lg:pt-[152px] lg:pb-20">
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Crisp Display Headline + Clear Value Proposition + Immediate CTA */}
          <AnimatedContent
            trigger="mount"
            distance={36}
            duration={0.85}
            ease="power3.out"
            stagger={0.09}
            className="lg:col-span-8"
          >
            <h1 className="max-w-[920px] font-[var(--font-display)] text-[42px] font-semibold leading-[1.03] tracking-[-0.04em] text-[#0A0A0C] sm:text-[58px] lg:text-[76px]">
              Sites, IA e sistemas para empresas em crescimento.
            </h1>

            <p className="mt-6 max-w-[560px] text-[18px] leading-[1.55] text-[#52525B] sm:text-[20px]">
              Design e engenharia digital em Belo Horizonte — do site à operação.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => openModal({ pillar: 'geral', subject: 'Diagnóstico pela Hero' })}
                className="inline-flex h-[50px] shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#0A0A0C] px-7 text-[15.5px] font-medium text-white transition-transform duration-200 hover:scale-[1.02]"
              >
                <span>Solicitar diagnóstico</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href="#solucoes"
                className="inline-flex min-h-[44px] items-center text-[15.5px] font-medium text-[#0A0A0C] underline decoration-black/25 underline-offset-6 transition-colors hover:decoration-black"
              >
                Ver soluções ↓
              </a>
            </div>
          </AnimatedContent>

          {/* Right: Clay-Inspired Minimalist Porcelain Sculpture on Seamless #FFFFFF */}
          <div className="hidden items-center justify-end lg:col-span-4 lg:flex">
            <AnimatedContent
              trigger="mount"
              distance={24}
              scale={0.94}
              blur={6}
              duration={1}
              delay={0.2}
              ease="power3.out"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative h-[320px] w-[320px] xl:h-[360px] xl:w-[360px]"
              >
                <Image
                  src="/v2/hero-sculpture.jpg"
                  alt="Escultura minimalista Lexon Digital"
                  fill
                  priority
                  sizes="(max-width: 1280px) 320px, 360px"
                  className="object-contain mix-blend-multiply select-none"
                />
              </motion.div>
            </AnimatedContent>
          </div>
        </div>

        {/* Full-bleed Editorial Showcase */}
        <AnimatedContent
          trigger="mount"
          distance={48}
          scale={0.97}
          duration={0.95}
          delay={0.22}
          ease="power3.out"
          className="mt-12 sm:mt-16"
        >
          <V2HeroShowcase />
        </AnimatedContent>
      </div>
    </section>
  )
}
