'use client'

import Image from 'next/image'
import AnimatedContent from '@/components/AnimatedContent'
import { useV2Modal } from './V2ModalContext'

const STUDIO_IMAGES = [
  {
    src: '/v2/studio-craft-2.jpg',
    alt: 'Arquitetura limpa do estúdio Lexon Digital',
    wrapClass: 'aspect-[3/4]',
    sizes: '(max-width: 768px) 50vw, 20vw',
  },
  {
    src: '/v2/studio-craft-1.jpg',
    alt: 'Desenho de identidade visual e arquitetura de interface',
    wrapClass: 'aspect-[4/3]',
    sizes: '(max-width: 768px) 50vw, 20vw',
  },
  {
    src: '/projects/via-bike/fachada.webp',
    alt: 'Entrega física e posicionamento comercial da Via Bike Shop',
    wrapClass: 'aspect-[4/4.5]',
    sizes: '(max-width: 768px) 50vw, 20vw',
  },
  {
    src: '/v2/studio-craft-3.jpg',
    alt: 'Ambiente de engenharia e prototipação em Belo Horizonte',
    wrapClass: 'aspect-[4/3]',
    sizes: '(max-width: 768px) 50vw, 20vw',
  },
  {
    src: '/projects/cartao_real_frente.webp',
    alt: 'Identidade tátil aplicada para clínica Dra. Aline Gonçalves',
    wrapClass: 'col-span-2 aspect-[16/10] sm:col-span-1 sm:aspect-[4/4.2]',
    sizes: '(max-width: 640px) 100vw, (max-width: 768px) 50vw, 20vw',
  },
]

export default function V2StudioBand() {
  const { openModal } = useV2Modal()

  return (
    <section
      id="estudio"
      className="w-full bg-[#F7F7F8] py-24 font-[var(--font-sans)] text-[#0A0A0C] lg:py-32"
    >
      {/* Top Editorial Block */}
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <AnimatedContent
          distance={38}
          duration={0.8}
          stagger={0.08}
          threshold={0.15}
          className="max-w-[640px] lg:ml-[12%]"
        >
          <h2 className="font-[var(--font-display)] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0A0A0C] sm:text-[44px] lg:text-[50px]">
            Transformamos empresas com design e engenharia.
          </h2>
          <p className="mt-5 text-[17.5px] leading-[1.58] text-[#52525B]">
            Da clínica ao varejo em Minas Gerais, criamos produtos digitais sob medida unindo
            direção de arte, código próprio e automação com IA.
          </p>
          <div className="mt-6">
            <button
              type="button"
              onClick={() => openModal({ pillar: 'geral', subject: 'Conversa Direta com Alex' })}
              className="inline-flex min-h-[44px] cursor-pointer items-center text-[15.5px] font-medium text-[#0A0A0C] underline decoration-black/25 underline-offset-6 transition-colors hover:decoration-black"
            >
              Conversar com Alex Gonçalves →
            </button>
          </div>
        </AnimatedContent>
      </div>

      {/* Full-Width Horizontal Editorial Gallery Strip */}
      <div className="mt-14 overflow-hidden lg:mt-20">
        <AnimatedContent
          distance={54}
          scale={0.95}
          blur={4}
          duration={0.9}
          stagger={0.08}
          staggerFrom="center"
          ease="power3.out"
          threshold={0.12}
          className="grid grid-cols-2 items-center gap-4 px-4 sm:grid-cols-3 sm:gap-5 sm:px-6 lg:grid-cols-5"
        >
          {STUDIO_IMAGES.map((img) => (
            <div
              key={img.src}
              className={`relative w-full overflow-hidden rounded-[12px] bg-white ${img.wrapClass}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={img.sizes}
                className="object-cover"
              />
            </div>
          ))}
        </AnimatedContent>
      </div>

      {/* Bottom Quiet Studio Note */}
      <div className="mx-auto mt-14 w-full max-w-[1380px] px-5 sm:px-8 lg:mt-16 lg:px-12">
        <p className="max-w-[600px] text-[17px] leading-[1.6] text-[#52525B] lg:ml-[12%]">
          Sem intermediários nem templates genéricos. Você fala direto com quem desenha, programa e
          coloca sua estrutura no ar.
        </p>
      </div>
    </section>
  )
}
