'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useV2Modal } from './V2ModalContext'

export default function V2Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { openModal } = useV2Modal()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-black/[0.06] bg-white/88 py-3 backdrop-blur-xl'
          : 'bg-transparent py-5 lg:py-6'
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/v2"
          className="inline-flex items-center gap-2.5 font-[var(--font-display)] text-[21px] font-semibold tracking-[-0.035em] text-[#0A0A0C]"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M9 1a8 8 0 1 0 0 16V1Z" fill="#0A0A0C" />
          </svg>
          <span>Lexon</span>
        </Link>

        <nav
          aria-label="Navegação Principal"
          className="hidden items-center gap-9 text-[15px] font-medium text-[#27272A] md:flex"
        >
          <a href="#solucoes" className="transition-opacity hover:opacity-60">
            Soluções
          </a>
          <a href="#cases" className="transition-opacity hover:opacity-60">
            Projetos
          </a>
          <a href="#estudio" className="transition-opacity hover:opacity-60">
            Estúdio
          </a>
          <a href="#processo" className="transition-opacity hover:opacity-60">
            Processo
          </a>
        </nav>

        <button
          type="button"
          onClick={() => openModal({ pillar: 'geral', subject: 'Contato Topo' })}
          className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#0A0A0C] px-5 text-[14.5px] font-medium text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]"
        >
          Contato
        </button>
      </div>
    </header>
  )
}
