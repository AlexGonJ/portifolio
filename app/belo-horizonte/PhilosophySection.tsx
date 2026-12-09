'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import styles from '@/styles/editorial-break.module.scss'
import { pt } from '@/i18n/pt'

export default function PhilosophySection() {
  const copy = pt.editorialBreak
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLParagraphElement>(null)
  const line2Ref = useRef<HTMLParagraphElement>(null)
  const supportRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let ctx: gsap.Context | undefined

    ;(async () => {
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        if (trackRef.current && sectionRef.current) {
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

        // Efeito de revelação em cascata de névoa no parágrafo de apoio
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
    <section ref={sectionRef} className={styles.breakSection} aria-label={copy.label}>
      <p className={styles.label}>{copy.label}</p>
      <div ref={trackRef} className={styles.track} aria-hidden="true">
        <span>{copy.track1}</span>
        <span>{copy.track2}</span>
        <span>{copy.track3}</span>
      </div>
      <div className={styles.statement}>
        <p ref={line1Ref}>{copy.statement1}</p>
        <p ref={line2Ref}>{copy.statement2}</p>
      </div>
      <p ref={supportRef} className={styles.support}>
        {copy.support.split(' ').map((word, i) => (
          <span key={i} className={styles.wordWrapper}>
            <span className={styles.supportWord}>{word}</span>
            <span className={styles.space}>&nbsp;</span>
          </span>
        ))}
      </p>
    </section>
  )
}
