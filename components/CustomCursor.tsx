'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import styles from '../styles/cursor.module.scss'

export default function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    const el = cursor.current
    if (!el) return
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return

    gsap.set(el, { xPercent: -50, yPercent: -50 })

    const move = (e: MouseEvent) => {
      gsap.to(el, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.22,
        ease: 'power3.out',
      })
    }

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      const labeledEl = target.closest<HTMLElement>('[data-cursor-label]')
      if (labeledEl) {
        const text = labeledEl.getAttribute('data-cursor-label')
        setLabel(text)
        gsap.to(el, { scale: 1, duration: 0.2, ease: 'power3.out' })
        return
      }

      setLabel(null)
      if (target.closest('a, button, [data-cursor]')) {
        gsap.to(el, { scale: 1.85, duration: 0.22, ease: 'power3.out' })
      }
    }

    const onMouseOut = (e: MouseEvent) => {
      const related = e.relatedTarget as HTMLElement | null
      const stillLabeled = related?.closest?.('[data-cursor-label]')
      if (!stillLabeled) {
        setLabel(null)
      }
      if (!related?.closest?.('a, button, [data-cursor], [data-cursor-label]')) {
        gsap.to(el, { scale: 1, duration: 0.22, ease: 'power3.out' })
      }
    }

    window.addEventListener('mousemove', move, { passive: true })
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  return (
    <div
      ref={cursor}
      className={`${styles.cursor} ${label ? styles.cursorLabeled : ''}`}
      aria-hidden="true"
    >
      {label ? <span>{label}</span> : null}
    </div>
  )
}
