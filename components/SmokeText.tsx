'use client'

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

interface SmokeTextProps {
  primaryText: string
  secondaryText?: string
  className?: string
  secondaryClassName?: string
}

export default function SmokeText({
  primaryText,
  secondaryText,
  className = '',
  secondaryClassName = 'font-normal text-[#6B7280]',
}: SmokeTextProps) {
  const rootRef = useRef<HTMLHeadingElement>(null)

  const primaryWords = useMemo(() => primaryText.split(/(\s+)/), [primaryText])
  const secondaryWords = useMemo(
    () => (secondaryText ? secondaryText.split(/(\s+)/) : []),
    [secondaryText]
  )

  useIsomorphicLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return undefined

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const words = el.querySelectorAll<HTMLElement>('[data-smoke-word]')
    if (!words.length) return undefined

    if (reduce) {
      gsap.set(words, { opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 })
      return undefined
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          opacity: 0,
          filter: 'blur(16px)',
          y: 16,
          scale: 1.04,
        },
        {
          opacity: 1,
          filter: 'blur(0px)',
          y: 0,
          scale: 1,
          duration: 1.35,
          stagger: 0.075,
          ease: 'power2.out',
          clearProps: 'filter,transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        }
      )
    }, el)

    return () => ctx.revert()
  }, [primaryText, secondaryText])

  return (
    <h2 ref={rootRef} className={className}>
      {primaryWords.map((token, idx) =>
        /^\s+$/.test(token) ? (
          token
        ) : (
          <span
            key={`p-${idx}`}
            data-smoke-word
            className="inline-block will-change-[opacity,filter,transform]"
          >
            {token}
          </span>
        )
      )}

      {secondaryWords.length > 0 && (
        <>
          <br />
          <span className={secondaryClassName}>
            {secondaryWords.map((token, idx) =>
              /^\s+$/.test(token) ? (
                token
              ) : (
                <span
                  key={`s-${idx}`}
                  data-smoke-word
                  className="inline-block will-change-[opacity,filter,transform]"
                >
                  {token}
                </span>
              )
            )}
          </span>
        </>
      )}
    </h2>
  )
}
