'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from '../styles/about.module.scss'
import { useLanguage } from '../i18n/LanguageContext'

export default function About() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  const titleWords = t.about.title.split(' ')
  const descWords = t.about.description.split(' ')

  useEffect(() => {
    let ctx: gsap.Context | undefined

    ;(async () => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      if (!sectionRef.current) return

      ctx = gsap.context(() => {
        // Título: cascata blur-to-focus palavra por palavra com sensação fluida
        if (titleRef.current) {
          const words = titleRef.current.querySelectorAll(`.${styles.titleWord}`)
          gsap.fromTo(
            words,
            {
              opacity: 0,
              y: 24,
              filter: 'blur(12px)',
            },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 1,
              stagger: 0.025,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 82%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }

        // Descrição: cascata com leve atraso, blur suave
        if (descRef.current) {
          const words = descRef.current.querySelectorAll(`.${styles.descWord}`)
          gsap.fromTo(
            words,
            {
              opacity: 0,
              y: 16,
              filter: 'blur(8px)',
            },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.85,
              stagger: 0.015,
              delay: 0.2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }

        // CTA: surge suave com fade e slide
        if (ctaRef.current) {
          gsap.fromTo(
            ctaRef.current,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: 0.4,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }
      }, sectionRef)
    })()

    return () => ctx?.revert()
  }, [t.about.title, t.about.description])

  return (
    <section ref={sectionRef} id="sobre" className={styles.about}>
      {/* Lado Esquerdo: Título editorial de alto impacto */}
      <div className={styles.titleWrapper}>
        <h2 ref={titleRef} className={styles.aboutHeading}>
          {titleWords.map((word, i) => (
            <span key={i} className={styles.wordWrapper}>
              <span className={styles.titleWord}>{word}</span>
              <span className={styles.space}>&nbsp;</span>
            </span>
          ))}
        </h2>
      </div>

      {/* Lado Direito: Texto narrativo + CTA */}
      <div className={styles.textWrapper}>
        <p ref={descRef} className={styles.aboutParagraph}>
          {descWords.map((word, i) => (
            <span key={i} className={styles.wordWrapper}>
              <span className={styles.descWord}>{word}</span>
              <span className={styles.space}>&nbsp;</span>
            </span>
          ))}
        </p>

        <div ref={ctaRef} className={styles.aboutFooter}>
          <a href="/sobre" className={styles.aboutCta} aria-label={t.about.ctaText}>
            <span>{t.about.ctaText}</span>
            <svg viewBox="0 0 24 24" className={styles.aboutCtaIcon}>
              <path d="M7 17 17 7M8.5 7H17v8.5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
