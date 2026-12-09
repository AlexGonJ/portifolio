import React from 'react'

export interface LexonLogoProps {
  variant?: 'horizontal' | 'principal' | 'icon'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const SIZE_CONFIG = {
  sm: {
    icon: 'h-6 w-6',
    gap: 'gap-2.5',
    wordmark: 'text-[17px] lg:text-[19px]',
    subtitle: 'text-[8px] mt-1',
  },
  md: {
    icon: 'h-8 w-8',
    gap: 'gap-3',
    wordmark: 'text-[22px]',
    subtitle: 'text-[9.5px] mt-1',
  },
  lg: {
    icon: 'h-11 w-11 sm:h-13 sm:w-13 lg:h-14 lg:w-14',
    gap: 'gap-3.5 sm:gap-4',
    wordmark: 'text-[30px] sm:text-[38px] lg:text-[44px]',
    subtitle: 'text-[10px] sm:text-[11px] lg:text-[12px] mt-1.5',
  },
} as const

export default function LexonLogo({
  variant = 'horizontal',
  size = 'md',
  className = '',
}: LexonLogoProps) {
  const cfg = SIZE_CONFIG[size]

  const symbol = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${cfg.icon} shrink-0`}
    >
      <path d="M8 8 H21 V43 H56 V56 H8 Z" fill="currentColor" />
      <rect x="36" y="8" width="20" height="20" fill="currentColor" />
    </svg>
  )

  if (variant === 'icon') {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        {symbol}
      </span>
    )
  }

  if (variant === 'principal') {
    return (
      <span
        className={`inline-flex items-center select-none ${cfg.gap} ${className}`}
      >
        {symbol}
        <span className="flex flex-col">
          <span
            className={`font-[var(--font-logo)] font-bold uppercase tracking-[0.06em] leading-none ${cfg.wordmark}`}
          >
            LEXON
          </span>
          <span
            className={`font-[var(--font-logo-sub)] font-semibold uppercase tracking-[0.34em] leading-none opacity-70 ${cfg.subtitle}`}
          >
            DIGITAL
          </span>
        </span>
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center select-none ${cfg.gap} ${className}`}
    >
      {symbol}
      <span
        className={`font-[var(--font-logo)] font-bold uppercase tracking-[0.06em] leading-none ${cfg.wordmark}`}
      >
        LEXON
      </span>
    </span>
  )
}
