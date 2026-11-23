'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from '../styles/editorial-break.module.scss'
import { useLanguage } from '../i18n/LanguageContext'

export default function EditorialBreak() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLParagraphElement>(null)
  const line2Ref = useRef<HTMLParagraphElement>(null)
  const supportRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    let ctx: gsap.Context | undefined

    ;(async () => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        if (trackRef.current) {
          gsap.fromTo(
            trackRef.current,
            { xPercent: -25 },
            {
              xPercent: 25,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          )
        }

        // Efeito Fantasma: Frases surgem com névoa/desfoque em direções opostas com delay perceptível
        if (line1Ref.current && line2Ref.current) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: line1Ref.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          })

          // Frase 1 ("Não é só bonito."): Desliza da esquerda para o centro como fantasma
          tl.fromTo(
            line1Ref.current,
            {
              opacity: 0,
              x: -80,
              y: -8,
              scale: 0.94,
              filter: 'blur(20px)',
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              duration: 1.4,
              ease: 'power3.out',
            }
          )

          // Frase 2 ("É lucrativo."): Sentido oposto (desliza da direita), com delay perceptível (~0.45s)
          tl.fromTo(
            line2Ref.current,
            {
              opacity: 0,
              x: 80,
              y: 8,
              scale: 0.94,
              filter: 'blur(20px)',
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              filter: 'blur(0px)',
              duration: 1.4,
              ease: 'power3.out',
            },
            '-=0.95'
          )
        }

        // Efeito de revelação em cascata de névoa no parágrafo de apoio ("Antes de qualquer pixel...")
        if (supportRef.current) {
          const wordSpans = supportRef.current.querySelectorAll(`.${styles.supportWord}`)

          gsap.fromTo(
            wordSpans,
            {
              opacity: 0,
              y: 18,
              filter: 'blur(10px)',
            },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.85,
              stagger: 0.02,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: supportRef.current,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          )
        }
      }, sectionRef)
    })()

    return () => ctx?.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.breakSection}>
      <p className={styles.label}>{t.editorialBreak.label}</p>
      <div ref={trackRef} className={styles.track} aria-hidden="true">
        <span>{t.editorialBreak.track1}</span>
        <span>{t.editorialBreak.track2}</span>
        <span>{t.editorialBreak.track3}</span>
      </div>
      <div className={styles.statement}>
        <p ref={line1Ref}>{t.editorialBreak.statement1}</p>
        <p ref={line2Ref}>{t.editorialBreak.statement2}</p>
      </div>
      <p ref={supportRef} className={styles.support}>
        {t.editorialBreak.support.split(' ').map((word, i) => (
          <span key={i} className={styles.wordWrapper}>
            <span className={styles.supportWord}>{word}</span>
            <span className={styles.space}>&nbsp;</span>
          </span>
        ))}
      </p>
    </section>
  )
}
