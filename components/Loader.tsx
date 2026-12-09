'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import styles from '../styles/loader.module.scss'

/*
  Análise do ícone Lexon:
  O "L" é composto por 3 peças separadas por gaps horizontais.
  
  Cada peça tem:
  - Borda esquerda: vertical (lado esquerdo da haste do L)
  - Borda direita: diagonal — inclina de baixo-esquerda para cima-direita
    criando o efeito de "fatia" ou "cunha"
  
  Peça 1 (topo):    triângulo/cunha — mais fina, mais à direita
  Peça 2 (meio):    paralelogramo largo
  Peça 3 (fundo):   paralelogramo + pé horizontal do L
  
  Viewbox: 100 x 120
  Largura da haste: ~28px
  O ângulo diagonal: ~30°
*/

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const loaderRef = useRef<HTMLDivElement>(null)
  const wordmarkRef = useRef<HTMLDivElement>(null)
  const lPieceRef = useRef<SVGPathElement>(null)
  const blockPieceRef = useRef<SVGRectElement>(null)

  useEffect(() => {
    const pieces = [lPieceRef.current, blockPieceRef.current].filter(Boolean) as SVGElement[]

    gsap.set(pieces, { opacity: 0, y: 15 })
    gsap.set(wordmarkRef.current, { opacity: 0, y: 10 })

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          yPercent: -100,
          duration: 0.6,
          ease: 'power4.inOut',
          onComplete,
        })
      },
    })

    tl.to(pieces, {
      opacity: 1,
      y: 0,
      duration: 0.35,
      stagger: 0.1,
      ease: 'power3.out',
    })

    tl.to(wordmarkRef.current, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, '-=0.15')

    tl.to(pieces, {
      filter: 'drop-shadow(0 0 8px rgba(247,248,250,0.65))',
      duration: 0.25,
      ease: 'power2.inOut',
      stagger: 0.05,
    })
    tl.to(pieces, {
      filter: 'drop-shadow(0 0 2px rgba(247,248,250,0.15))',
      duration: 0.2,
      ease: 'power2.inOut',
    })

    tl.to({}, { duration: 0.15 })

    return () => { tl.kill() }
  }, [onComplete])

  return (
    <div ref={loaderRef} className={`loader-container ${styles.loader}`}>
      <div className={styles.content}>
        <svg
          className={styles.logoIcon}
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          aria-hidden="true"
        >
          <path ref={lPieceRef} d="M8 8 H21 V43 H56 V56 H8 Z" fill="#F7F8FA" />
          <rect ref={blockPieceRef} x="36" y="8" width="20" height="20" fill="#F7F8FA" />
        </svg>

        {/* Wordmark */}
        <div ref={wordmarkRef} className={styles.wordmark}>
          LEXON
        </div>
      </div>
    </div>
  )
}
