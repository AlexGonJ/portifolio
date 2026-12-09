'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { useV2Modal } from './V2ModalContext'

interface ShowcaseSlide {
  id: string
  title: string
  category: string
  image: string
  href?: string
  modalSubject?: string
}

const SLIDES: ShowcaseSlide[] = [
  {
    id: 'vitrine',
    title: 'Vitrine Masculina',
    category: 'E-commerce & Alta Conversão',
    image: '/v2/prod-ecommerce.jpg',
    href: '/work/vitrine-masculina',
  },
  {
    id: 'ia-whatsapp',
    title: 'IA no WhatsApp & Agenda',
    category: 'Automação 24h • Solução Lexon',
    image: '/v2/prod-whatsapp-ia.jpg',
    modalSubject: 'IA no WhatsApp & Agenda',
  },
  {
    id: 'localiza',
    title: 'Localiza Multas',
    category: 'Portal Comercial + ERP Próprio',
    image: '/projects/localiza-erp-mockup.webp',
    href: '/work/localiza-multas',
  },
  {
    id: 'viabike',
    title: 'Via Bike Shop',
    category: 'Rebranding & Presença Digital',
    image: '/projects/via-bike/cap.webp',
    href: '/work/via-bike',
  },
]

const SLIDE_MS = 5600

export default function V2HeroShowcase() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const { openModal } = useV2Modal()

  useEffect(() => {
    if (paused) return
    const timer = window.setTimeout(() => setIdx((i) => (i + 1) % SLIDES.length), SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [idx, paused])

  const slide = SLIDES[idx]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative h-[400px] w-full overflow-hidden rounded-[20px] bg-[#F5F5F7] sm:h-[520px] sm:rounded-[28px] lg:h-[620px]"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={`${slide.title} — ${slide.category}`}
            fill
            priority={idx === 0}
            sizes="(max-width: 1024px) 100vw, 1380px"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Bottom Scrim for Crisp White Editorial Caption */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
      />

      {/* Top-Right Action Pill */}
      <div className="absolute top-4 right-4 z-20 sm:top-6 sm:right-6">
        {slide.href ? (
          <Link
            href={slide.href}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white/92 px-5 text-[14.5px] font-medium text-[#0A0A0C] shadow-sm backdrop-blur-md transition-transform hover:scale-[1.03]"
          >
            <span>Ver projeto</span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => openModal({ pillar: 'ia-agenda', subject: slide.modalSubject || slide.title })}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white/92 px-5 text-[14.5px] font-medium text-[#0A0A0C] shadow-sm backdrop-blur-md transition-transform hover:scale-[1.03]"
          >
            <span>Quero na minha empresa</span>
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>

      {/* Bottom Caption + Minimal Slide Selectors */}
      <div className="absolute inset-x-5 bottom-5 z-20 flex flex-wrap items-end justify-between gap-4 sm:inset-x-8 sm:bottom-7">
        <div className="text-white">
          <div className="font-[var(--font-display)] text-[20px] font-semibold tracking-[-0.02em] sm:text-[24px]">
            {slide.title}
          </div>
          <div className="mt-0.5 text-[14px] text-white/80 sm:text-[15px]">{slide.category}</div>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-black/25 px-3 py-1 backdrop-blur-md">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Mostrar ${s.title}`}
              onClick={() => setIdx(i)}
              className="group flex h-9 min-w-[20px] cursor-pointer items-center justify-center px-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === idx ? 'w-7 bg-white' : 'w-1.5 bg-white/45 group-hover:bg-white/80'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
