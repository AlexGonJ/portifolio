'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from '@/styles/navbar.module.scss'
import SideMenu from '@/components/SideMenu'
import LexonLogo from '@/components/LexonLogo'
import { useDiagnosticModal } from './DiagnosticModalContext'

const bhNavLinks = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Soluções', href: '#servicos' },
  { label: 'Cases Reais', href: '/work' },
  { label: 'Diamantina - MG', href: '/diamantina' },
  { label: 'Contato', href: '#contato-bh' },
]

export default function BeloHorizonteNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { openDiagnostic } = useDiagnosticModal()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-white/10 bg-black/85 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-md lg:py-3.5'
            : 'border-b border-transparent bg-transparent py-4 lg:py-6'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Brand Logo (Left) */}
          <div className="flex flex-1 items-center justify-start">
            <Link
              href="/"
              aria-label="Lexon Digital — Início"
              className="inline-flex items-center text-[#F7F8FA] transition-opacity hover:opacity-90"
            >
              <LexonLogo variant="horizontal" size="sm" />
            </Link>
          </div>

          {/* Center: Desktop Pill Navigation */}
          <div
            className={`hidden md:flex transition-all duration-300 ${
              isScrolled
                ? 'pointer-events-none -translate-y-2 opacity-0'
                : 'translate-y-0 opacity-100'
            }`}
          >
            <nav
              aria-label="Navegação Principal"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] ring-1 ring-white/10"
            >
              <Link
                href="/"
                className="rounded-full px-4 py-1.5 text-[15px] font-medium tracking-[-0.01em] text-white transition-all duration-200 hover:bg-white/10 lg:px-5 lg:text-[15.5px]"
              >
                Início
              </Link>
              <Link
                href="#servicos"
                className="rounded-full px-4 py-1.5 text-[15px] font-medium tracking-[-0.01em] text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white lg:px-5 lg:text-[15.5px]"
              >
                Soluções
              </Link>
              <Link
                href="#projetos"
                className="rounded-full px-4 py-1.5 text-[15px] font-medium tracking-[-0.01em] text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white lg:px-5 lg:text-[15.5px]"
              >
                Cases
              </Link>
              <Link
                href="#planos"
                className="rounded-full px-4 py-1.5 text-[15px] font-medium tracking-[-0.01em] text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white lg:px-5 lg:text-[15.5px]"
              >
                Como Contratar
              </Link>
              <Link
                href="/sobre"
                className="rounded-full px-4 py-1.5 text-[15px] font-medium tracking-[-0.01em] text-white/80 transition-all duration-200 hover:bg-white/10 hover:text-white lg:px-5 lg:text-[15.5px]"
              >
                Sobre
              </Link>
            </nav>
          </div>

          {/* Right Cluster: CTA Button + Hamburger Menu */}
          <div className="flex flex-1 items-center justify-end gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() =>
                openDiagnostic({
                  pillar: 'geral',
                  subject: 'Diagnóstico Estratégico',
                })
              }
              className="group inline-flex h-[34px] cursor-pointer items-center gap-2 rounded-[2px] bg-[#F7F8FA] pl-3 pr-1 text-[11.5px] font-medium tracking-[-0.01em] text-[#090A0D] transition-all hover:bg-white sm:gap-2.5 sm:pl-3.5 sm:pr-1.5 sm:text-[12px] lg:h-[36px] lg:pl-4 lg:text-[13px]"
            >
              <span>Solicitar Diagnóstico</span>
              <span className="flex h-[24px] w-[24px] items-center justify-center rounded-[1px] bg-[#090A0D] text-white transition-transform duration-200 group-hover:translate-x-0.5 lg:h-[26px] lg:w-[26px]">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3"
                >
                  <path
                    d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>

            {/* Hamburger Button */}
            <div
              className={`transition-all duration-300 ${
                isScrolled || isMenuOpen
                  ? 'translate-x-0 opacity-100 pointer-events-auto'
                  : 'pointer-events-none translate-x-3 opacity-0 hidden'
              }`}
            >
              <button
                className={`${styles.burgerBtn} ${isMenuOpen ? styles.isOpen : ''}`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              >
                <span className="text-[13px] font-medium tracking-[-0.01em] text-white">
                  {isMenuOpen ? 'Fechar' : 'Menu'}
                </span>
                <div className={styles.burgerLines}>
                  <div />
                  <div />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Pill Nav */}
        <div
          className={`flex md:hidden justify-center px-4 pt-2 transition-all duration-300 ${
            isScrolled
              ? 'pointer-events-none -translate-y-2 opacity-0 h-0 overflow-hidden pt-0'
              : 'translate-y-0 opacity-100'
          }`}
        >
          <nav
            aria-label="Navegação Mobile"
            className="inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-white/15 bg-white/[0.06] p-1.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] ring-1 ring-white/10"
          >
            <Link
              href="#servicos"
              className="rounded-full px-3 py-1 text-[13.5px] font-medium text-white transition-colors hover:bg-white/10"
            >
              Soluções
            </Link>
            <Link
              href="#projetos"
              className="rounded-full px-3 py-1 text-[13.5px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              Cases
            </Link>
            <Link
              href="#planos"
              className="rounded-full px-3 py-1 text-[13.5px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              Modelos
            </Link>
            <Link
              href="/sobre"
              className="rounded-full px-3 py-1 text-[13.5px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              Sobre
            </Link>
          </nav>
        </div>
      </header>

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        customLinks={bhNavLinks}
      />
    </>
  )
}
