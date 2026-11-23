'use client'

import { useEffect, useState, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../styles/navbar.module.scss'
import { useLanguage } from '../i18n/LanguageContext'
import SideMenu from './SideMenu'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar({ isProjectPage = false }: { isProjectPage?: boolean }) {
  const pathname = usePathname()
  const { t, lang, toggleLanguage } = useLanguage()
  const [isScrolled, setIsScrolled] = useState(false) // Lista -> Sanduiche
  const [isPastHero, setIsPastHero] = useState(false) // Saiu da Hero
  const [isMenuOpen, setIsMenuOpen] = useState(false) // Estado do Menu Lateral
  const [isServicesMenuOpen, setIsServicesMenuOpen] = useState(false)
  const navRef = useRef(null)
  const servicesCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const openServicesMenu = () => {
    if (servicesCloseTimerRef.current) {
      clearTimeout(servicesCloseTimerRef.current)
      servicesCloseTimerRef.current = null
    }

    setIsServicesMenuOpen(true)
  }

  const scheduleServicesMenuClose = () => {
    if (servicesCloseTimerRef.current) {
      clearTimeout(servicesCloseTimerRef.current)
    }

    servicesCloseTimerRef.current = setTimeout(() => {
      setIsServicesMenuOpen(false)
      servicesCloseTimerRef.current = null
    }, 450)
  }

  useEffect(() => {
    return () => {
      if (servicesCloseTimerRef.current) {
        clearTimeout(servicesCloseTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // 1. Troca os links pelo sanduíche (ainda na Hero)
    ScrollTrigger.create({
      start: "top top",
      end: "+=400",
      onUpdate: (self) => {
        setIsScrolled(self.progress > 0.9)
      }
    })

    // 2. Detecta quando a Hero termina
    if (!isProjectPage) {
      ScrollTrigger.create({
        trigger: "section:first-of-type", // Alvo: Sua Hero
        start: "bottom 10%", // Quando o fim da hero chega no topo
        onEnter: () => setIsPastHero(true),
        onEnterBack: () => setIsPastHero(false),
      })
    }
  }, [isProjectPage])

  return (
    <>
      <nav
        ref={navRef}
        className={`${styles.nav} ${isPastHero ? styles.themeLight : ''} ${isProjectPage ? styles.projectNav : ''}`}
      >
        <Link href="/" className={styles.logo} aria-label="LEXON Digital">
          <svg
            viewBox="290 235 710 230"
            className={styles.logoSvg}
            aria-hidden="true"
          >
            <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M 329 292 L 360 264 L 360 356 L 329 385 Z" />
            <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M 369 264 L 400 292 L 400 356 L 369 385 Z" />
            <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M 329 395 L 360 366 L 360 400 L 436 400 C 441 411 447 420 455 428 L 356 428 L 329 404 Z" />
            <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M 379 391 L 407 362 L 449 362 C 452 329 476 308 510 308 C 546 308 570 332 570 369 L 570 380 L 478 380 C 481 396 494 405 512 405 C 525 405 535 400 542 392 L 564 407 C 552 422 534 431 511 431 C 476 431 452 411 449 380 L 449 391 Z M 478 356 L 540 356 C 537 340 526 331 510 331 C 493 331 481 340 478 356 Z" />
            <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M 573 312 L 609 312 L 639 351 L 669 312 L 704 312 L 657 369 L 706 428 L 670 428 L 639 387 L 607 428 L 572 428 L 621 369 Z" />
            <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M 768 308 C 805 308 832 334 832 370 C 832 406 805 431 768 431 C 731 431 704 406 704 370 C 704 334 731 308 768 308 Z M 768 334 C 748 334 735 349 735 370 C 735 391 748 405 768 405 C 788 405 801 391 801 370 C 801 349 788 334 768 334 Z" />
            <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M 847 312 L 877 312 L 877 327 C 886 314 900 308 917 308 C 944 308 960 325 960 354 L 960 428 L 929 428 L 929 360 C 929 342 920 334 905 334 C 889 334 878 344 878 362 L 878 428 L 847 428 Z" />
          </svg>
        </Link>

        <div className={styles.navRight}>
          {/* Lógica mantida: O CSS cuidará de esconder isso no mobile via @media */}
          {!isScrolled && !isPastHero && (
            <ul className={styles.menu} style={{ display: 'flex', alignItems: 'center' }}>
              {pathname !== '/' && (
                <li><Link href="/" className={styles.menuItem}>Home</Link></li>
              )}
              <li><Link href="/sobre" className={styles.menuItem}>{t.nav.about}</Link></li>
              <li
                className={`${styles.servicesMenu} ${isServicesMenuOpen ? styles.servicesMenuOpen : ''}`}
                onMouseEnter={openServicesMenu}
                onMouseLeave={scheduleServicesMenuClose}
                onFocus={openServicesMenu}
                onBlur={scheduleServicesMenuClose}
              >
                <Link href={pathname === '/' ? "#servicos" : "/#servicos"} className={styles.menuItem}>
                  {t.nav.services}
                </Link>
                <div className={styles.servicesDropdown}>
                  <span className={styles.servicesDropdownLabel}>{t.nav.services}</span>
                  {t.services.items.map((service) => {
                    const item = service as typeof service & { isExternal: boolean; link: string }
                    return item.isExternal ? (
                      <a key={item.title} href={item.link} target="_blank" rel="noopener noreferrer" className={styles.serviceDropdownLink}>
                        {item.title}<span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <Link key={item.title} href={item.link} className={styles.serviceDropdownLink}>
                        {item.title}<span aria-hidden="true">↗</span>
                      </Link>
                    )
                  })}
                </div>
              </li>
              <li><Link href={pathname === '/' ? "/work" : "/work"} className={styles.menuItem}>{t.nav.projects}</Link></li>

              <li><Link href={pathname === '/' ? "#contato" : "/#contato"} className={styles.menuItem}>{t.nav.contact}</Link></li>
              <li>
                <button
                  onClick={toggleLanguage}
                  className={styles.langBtn}
                  aria-label="EN • PT - Alternar idioma"
                >
                  <span style={{ opacity: lang === 'en' ? 1 : 0.4 }}>EN</span> • <span style={{ opacity: lang === 'pt' ? 1 : 0.4 }}>PT</span>
                </button>
              </li>
            </ul>
          )}

          {/* O Burger aparecerá se houver scroll OU se for mobile (via CSS) */}
          <div
            className={styles.burgerWrapper}
            style={{
              display: (isScrolled || isPastHero) ? 'flex' : 'none'
            }}
          >
            <button
              onClick={toggleLanguage}
              className={`${styles.langBtn} ${styles.mobileLangBtn}`}
              aria-label="EN • PT - Alternar idioma"
            >
              <span style={{ opacity: lang === 'en' ? 1 : 0.4 }}>EN</span> • <span style={{ opacity: lang === 'pt' ? 1 : 0.4 }}>PT</span>
            </button>

            <button
              className={`${styles.burgerBtn} ${isMenuOpen ? styles.isOpen : ''}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            >
              <span>{isMenuOpen ? 'Fechar' : t.nav.menu}</span>
              <div className={styles.burgerLines}>
                <div />
                <div />
              </div>
            </button>
          </div>
        </div>
      </nav>
      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  )
}
