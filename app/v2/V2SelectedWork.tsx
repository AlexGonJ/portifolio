'use client'

import Image from 'next/image'
import Link from 'next/link'
import AnimatedContent from '@/components/AnimatedContent'

const CASES = [
  {
    title: 'Via Bike Shop',
    summary: 'Rebranding, fachada 3D e presença digital.',
    image: '/projects/via-bike/cap.webp',
    href: '/work/via-bike',
    imgClass: 'object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]',
  },
  {
    title: 'Dra. Aline Gonçalves',
    summary: 'Identidade médica de alto padrão e base comercial.',
    image: '/projects/PlacaAline.webp',
    href: '/work/aline-goncalves',
    // Cleanly crops out the tiny bottom-right corner mark while keeping full architectural framing
    imgClass:
      'object-cover scale-[1.07] transition-transform duration-700 ease-out group-hover:scale-[1.10]',
  },
  {
    title: 'Vitrine Masculina',
    summary: 'E-commerce próprio com checkout rápido no celular.',
    image: '/projects/vitrine-masculina/product.webp',
    href: '/work/vitrine-masculina',
    imgClass:
      'object-cover object-center scale-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.09]',
  },
]

export default function V2SelectedWork() {
  return (
    <section
      id="cases"
      className="w-full bg-white pt-6 pb-24 font-[var(--font-sans)] text-[#0A0A0C] lg:pb-32"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="border-t border-black/[0.08] pt-14">
          <h2 className="font-[var(--font-display)] text-[28px] font-semibold tracking-[-0.03em] text-[#0A0A0C] sm:text-[34px]">
            Projetos em operação
          </h2>

          <AnimatedContent
            distance={50}
            scale={0.96}
            duration={0.85}
            stagger={0.11}
            ease="power3.out"
            threshold={0.12}
            className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3"
          >
            {CASES.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                data-cursor-label="VER CASE ↗"
                className="group block"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#F5F5F7]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 440px"
                    className={item.imgClass}
                  />
                </div>

                <h3 className="mt-5 font-[var(--font-display)] text-[21px] font-semibold tracking-[-0.02em] text-[#0A0A0C] sm:text-[22px]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[15px] leading-[1.5] text-[#6B7280]">{item.summary}</p>
              </Link>
            ))}
          </AnimatedContent>

          <div className="mt-16 text-center">
            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center text-[16px] font-medium text-[#0A0A0C] underline decoration-black/25 underline-offset-6 transition-colors hover:decoration-black"
            >
              Explorar todos os projetos →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
