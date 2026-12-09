'use client'

import { useEffect, useId, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export type BackdropMotif =
  | 'swiss-blueprint'
  | 'contour-ribbons'
  | 'perspective-grid'
  | 'radial-lens'
  | 'monolith-beams'

interface IsometricBackdropProps {
  variant: 'dark' | 'light'
  motif?: BackdropMotif
  position?: 'bottom-right' | 'top-right' | 'bottom-left' | 'bottom-full'
  flipX?: boolean
  className?: string
}

interface Palette {
  primaryStroke: string
  subGridStroke: string
  accentStroke: string
  glassFrom: string
  glassTo: string
}

function getPalette(variant: 'dark' | 'light'): Palette {
  return variant === 'dark'
    ? {
        primaryStroke: 'rgba(255, 255, 255, 0.09)',
        subGridStroke: 'rgba(255, 255, 255, 0.04)',
        accentStroke: 'rgba(212, 162, 67, 0.26)',
        glassFrom: 'rgba(255, 255, 255, 0.035)',
        glassTo: 'rgba(255, 255, 255, 0)',
      }
    : {
        primaryStroke: 'rgba(13, 15, 24, 0.075)',
        subGridStroke: 'rgba(13, 15, 24, 0.038)',
        accentStroke: 'rgba(159, 118, 37, 0.22)',
        glassFrom: 'rgba(13, 15, 24, 0.028)',
        glassTo: 'rgba(13, 15, 24, 0)',
      }
}

function SwissBlueprintSvg({ id, palette }: { id: string; palette: Palette }) {
  const maskId = `mask-swiss-${id}`
  const gradId = `grad-swiss-${id}`
  const vLines = [72, 144, 216, 288, 360, 432, 504, 576, 648]
  const hLines = [72, 144, 216, 288, 360, 432, 504]
  const crosshairs: Array<[number, number]> = [
    [396, 180],
    [540, 252],
    [324, 324],
  ]

  return (
    <svg viewBox="0 0 720 560" fill="none" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="470" cy="220" r="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="62%" stopColor="white" stopOpacity="0.65" />
          <stop offset="100%" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="720" height="560" fill={`url(#${gradId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        {/* 72x72 Swiss Orthogonal Drafting Grid */}
        <g stroke={palette.subGridStroke} strokeWidth={0.65}>
          {vLines.map((x) => (
            <line key={`vx-${x}`} x1={x} y1={0} x2={x} y2={560} />
          ))}
          {hLines.map((y) => (
            <line key={`hy-${y}`} x1={0} y1={y} x2={720} y2={y} />
          ))}
        </g>

        {/* Golden-ratio Compass Arcs & 45° Geometric Chord */}
        <circle cx="540" cy="140" r="288" stroke={palette.accentStroke} strokeWidth={0.95} />
        <circle
          cx="540"
          cy="140"
          r="432"
          stroke={palette.primaryStroke}
          strokeWidth={0.8}
          strokeDasharray="3 7"
        />
        <circle cx="396" cy="284" r="144" stroke={palette.primaryStroke} strokeWidth={0.85} />
        <line x1="180" y1="500" x2="684" y2="-4" stroke={palette.primaryStroke} strokeWidth={0.75} />

        {/* Registration Crosshairs */}
        <g stroke={palette.accentStroke} strokeWidth={1}>
          {crosshairs.map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1={cx - 5} y1={cy} x2={cx + 5} y2={cy} />
              <line x1={cx} y1={cy - 5} x2={cx} y2={cy + 5} />
            </g>
          ))}
        </g>
      </g>
    </svg>
  )
}

function ContourRibbonsSvg({ id, palette }: { id: string; palette: Palette }) {
  const maskId = `mask-contour-${id}`
  const radId = `rad-contour-${id}`
  const ribbons = Array.from({ length: 11 }, (_, i) => {
    const distFromCenter = Math.abs(i - 5) / 5
    const opacity = 1 - distFromCenter * 0.55
    const isAccent = i === 4 || i === 5
    const d = `M 40,${390 - i * 15} C 250,${145 + i * 19} 480,${440 - i * 21} 770,${80 + i * 17}`
    return { i, d, opacity, isAccent }
  })

  return (
    <svg viewBox="0 0 800 500" fill="none" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={radId} cx="420" cy="250" r="390" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="68%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="800" height="500" fill={`url(#${radId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        {ribbons.map((r) => (
          <path
            key={r.i}
            d={r.d}
            fill="none"
            stroke={r.isAccent ? palette.accentStroke : palette.primaryStroke}
            strokeOpacity={r.opacity}
            strokeWidth={r.isAccent ? 0.95 : 0.85}
          />
        ))}
      </g>
    </svg>
  )
}

const round2 = (n: number) => Number(n.toFixed(2))

function PerspectiveGridSvg({
  id,
  variant,
  palette,
}: {
  id: string
  variant: 'dark' | 'light'
  palette: Palette
}) {
  const maskId = `mask-persp-${id}`
  const vGradId = `vgrad-persp-${id}`
  const hMaskGradId = `hgrad-persp-${id}`
  const hMaskId = `hmask-persp-${id}`
  const slateOrbId = `orb-slate-${id}`
  const amberOrbId = `orb-amber-${id}`

  const rayCount = 17
  const rays = Array.from({ length: rayCount }, (_, i) => {
    const x2 = round2(-240 + (i * (1680 - -240)) / (rayCount - 1))
    return { i, x2 }
  })

  const horizontals = [195, 228, 268, 315, 366, 421, 480]

  const bokehCircles: Array<{ cx: number; cy: number; r: number; o: number; amber?: boolean }> = [
    { cx: 140, cy: 360, r: 18, o: 0.08 },
    { cx: 290, cy: 425, r: 9, o: 0.14, amber: true },
    { cx: 430, cy: 330, r: 14, o: 0.07 },
    { cx: 1010, cy: 345, r: 16, o: 0.08 },
    { cx: 1170, cy: 410, r: 22, o: 0.07, amber: true },
    { cx: 1290, cy: 315, r: 7, o: 0.14 },
    { cx: 1365, cy: 440, r: 12, o: 0.1 },
  ]

  return (
    <svg
      viewBox="0 0 1440 480"
      preserveAspectRatio="none"
      fill="none"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={vGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="black" stopOpacity="0" />
          <stop offset="38%" stopColor="black" stopOpacity="0" />
          <stop offset="88%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={hMaskGradId} cx="720" cy="360" r="760" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="72%" stopColor="white" stopOpacity="0.85" />
          <stop offset="100%" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="1440" height="480" fill={`url(#${vGradId})`} />
        </mask>
        <mask id={hMaskId}>
          <rect width="1440" height="480" fill={`url(#${hMaskGradId})`} />
        </mask>
        <radialGradient id={slateOrbId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B447A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#11131E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={amberOrbId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4A243" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#11131E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Altar.io Out-of-Focus Bokeh Ambient Spheres */}
      {variant === 'dark' && (
        <g>
          <circle cx="230" cy="380" r="210" fill={`url(#${slateOrbId})`} />
          <circle cx="1220" cy="390" r="200" fill={`url(#${amberOrbId})`} />
          {bokehCircles.map((b, idx) => (
            <circle
              key={idx}
              cx={b.cx}
              cy={b.cy}
              r={b.r}
              fill={b.amber ? '#D4A243' : '#7D87B8'}
              fillOpacity={b.o}
            />
          ))}
        </g>
      )}

      {/* Masked Architectural Perspective Stage Floor */}
      <g mask={`url(#${maskId})`}>
        <g mask={`url(#${hMaskId})`}>
          {rays.map((ray) => (
            <line
              key={ray.i}
              x1={720}
              y1={-140}
              x2={ray.x2}
              y2={480}
              stroke={palette.primaryStroke}
              strokeWidth={0.8}
            />
          ))}
          {horizontals.map((y) => (
            <line
              key={y}
              x1={0}
              y1={y}
              x2={1440}
              y2={y}
              stroke={y === 315 ? palette.accentStroke : palette.primaryStroke}
              strokeWidth={y === 315 ? 0.95 : 0.8}
            />
          ))}
        </g>
      </g>
    </svg>
  )
}

function RadialLensSvg({ id, palette }: { id: string; palette: Palette }) {
  const maskId = `mask-radial-${id}`
  const radId = `rad-radial-${id}`
  const cx = 220
  const cy = 460
  const rings = [110, 185, 265, 355, 455]

  const ticks = Array.from({ length: 12 }, (_, idx) => {
    const angle = (idx * 30 * Math.PI) / 180
    const rInner = 259
    const rOuter = 271
    return {
      idx,
      x1: round2(cx + Math.cos(angle) * rInner),
      y1: round2(cy + Math.sin(angle) * rInner),
      x2: round2(cx + Math.cos(angle) * rOuter),
      y2: round2(cy + Math.sin(angle) * rOuter),
    }
  })

  const axis30 = {
    x1: round2(cx - Math.cos(Math.PI / 6) * 460),
    y1: round2(cy + Math.sin(Math.PI / 6) * 460),
    x2: round2(cx + Math.cos(Math.PI / 6) * 460),
    y2: round2(cy - Math.sin(Math.PI / 6) * 460),
  }
  const axis60 = {
    x1: round2(cx - Math.cos(Math.PI / 3) * 460),
    y1: round2(cy + Math.sin(Math.PI / 3) * 460),
    x2: round2(cx + Math.cos(Math.PI / 3) * 460),
    y2: round2(cy - Math.sin(Math.PI / 3) * 460),
  }

  return (
    <svg viewBox="0 0 680 680" fill="none" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={radId} cx={cx} cy={cy} r="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="65%" stopColor="white" stopOpacity="0.65" />
          <stop offset="100%" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="680" height="680" fill={`url(#${radId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        {/* Subtle Angled Datum Axes */}
        <line
          x1={axis30.x1}
          y1={axis30.y1}
          x2={axis30.x2}
          y2={axis30.y2}
          stroke={palette.subGridStroke}
          strokeWidth={0.75}
        />
        <line
          x1={axis60.x1}
          y1={axis60.y1}
          x2={axis60.x2}
          y2={axis60.y2}
          stroke={palette.subGridStroke}
          strokeWidth={0.75}
        />

        {/* 5 Concentric Engineering Rings */}
        {rings.map((r) => (
          <circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            stroke={r === 265 ? palette.accentStroke : palette.primaryStroke}
            strokeWidth={r === 265 ? 0.95 : 0.8}
            strokeDasharray={r === 355 ? '2 7' : undefined}
          />
        ))}

        {/* 12 Vernier Caliper Ticks on r=265 */}
        <g stroke={palette.accentStroke} strokeWidth={0.9}>
          {ticks.map((t) => (
            <line key={t.idx} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
          ))}
        </g>
      </g>
    </svg>
  )
}

function MonolithBeamsSvg({
  id,
  variant,
  palette,
}: {
  id: string
  variant: 'dark' | 'light'
  palette: Palette
}) {
  const maskId = `mask-beams-${id}`
  const radId = `rad-beams-${id}`
  const glassGradId = `glass-beams-${id}`
  const slateOrbId = `orb-beams-s-${id}`
  const amberOrbId = `orb-beams-a-${id}`

  const planes = [-210, -135, -60, 15, 90, 165]

  return (
    <svg viewBox="0 0 760 560" fill="none" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={radId} cx="480" cy="280" r="380" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="64%" stopColor="white" stopOpacity="0.65" />
          <stop offset="100%" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={glassGradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={palette.glassFrom} />
          <stop offset="100%" stopColor={palette.glassTo} />
        </linearGradient>
        <mask id={maskId}>
          <rect width="760" height="560" fill={`url(#${radId})`} />
        </mask>
        <radialGradient id={slateOrbId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B447A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#11131E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={amberOrbId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4A243" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#11131E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {variant === 'dark' && (
        <g>
          <circle cx="520" cy="240" r="190" fill={`url(#${slateOrbId})`} />
          <circle cx="340" cy="370" r="145" fill={`url(#${amberOrbId})`} />
          <circle cx="445" cy="185" r="11" fill="#7D87B8" fillOpacity="0.1" />
          <circle cx="600" cy="315" r="16" fill="#D4A243" fillOpacity="0.09" />
          <circle cx="290" cy="295" r="7" fill="#7D87B8" fillOpacity="0.12" />
        </g>
      )}

      <g mask={`url(#${maskId})`}>
        {/* Parallel -32deg Translucent Louver Planes */}
        <g transform="translate(480 280) rotate(-32)">
          {planes.map((x, idx) => {
            const isAccent = idx === 2 || idx === 4
            return (
              <g key={x}>
                <rect x={x} y={-460} width={26} height={920} fill={`url(#${glassGradId})`} />
                <line
                  x1={x}
                  y1={-460}
                  x2={x}
                  y2={460}
                  stroke={isAccent ? palette.accentStroke : palette.primaryStroke}
                  strokeWidth={isAccent ? 0.95 : 0.8}
                />
              </g>
            )
          })}
        </g>

        {/* Counter-Angled +58deg Structural Datum Hairlines */}
        <g transform="translate(480 280) rotate(58)" stroke={palette.subGridStroke} strokeWidth={0.8}>
          <line x1={-75} y1={-460} x2={-75} y2={460} />
          <line x1={85} y1={-460} x2={85} y2={460} />
        </g>
      </g>
    </svg>
  )
}

export default function IsometricBackdrop({
  variant,
  motif = 'swiss-blueprint',
  position = 'bottom-right',
  flipX = false,
  className = '',
}: IsometricBackdropProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const cleanId = useId().replace(/[^a-zA-Z0-9]/g, '')
  const palette = getPalette(variant)

  useEffect(() => {
    const root = rootRef.current
    if (!root || position === 'bottom-full') return
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const layer = root.querySelector<HTMLElement>('[data-arch-layer]')
      if (!layer) return
      gsap.fromTo(
        layer,
        { y: -24 },
        {
          y: 24,
          ease: 'none',
          scrollTrigger: {
            trigger: root.parentElement || root,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, root)

    return () => ctx.revert()
  }, [position])

  const posClassMap: Record<NonNullable<IsometricBackdropProps['position']>, string> = {
    'bottom-full': 'inset-x-0 bottom-0 h-[340px] w-full lg:h-[430px]',
    'top-right':
      '-right-16 -top-10 h-[340px] w-[480px] sm:-right-6 sm:h-[440px] sm:w-[620px] lg:h-[500px] lg:w-[700px]',
    'bottom-right':
      '-bottom-12 -right-16 h-[340px] w-[480px] sm:-right-6 sm:h-[430px] sm:w-[600px] lg:h-[480px] lg:w-[680px]',
    'bottom-left':
      '-bottom-16 -left-20 h-[360px] w-[480px] sm:-left-10 sm:h-[460px] sm:w-[600px] lg:h-[520px] lg:w-[660px]',
  }

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden select-none ${className}`}
    >
      <div
        data-arch-layer
        className={`absolute ${posClassMap[position]}`}
        style={flipX ? { transform: 'scaleX(-1)' } : undefined}
      >
        {motif === 'swiss-blueprint' && <SwissBlueprintSvg id={cleanId} palette={palette} />}
        {motif === 'contour-ribbons' && <ContourRibbonsSvg id={cleanId} palette={palette} />}
        {motif === 'perspective-grid' && (
          <PerspectiveGridSvg id={cleanId} variant={variant} palette={palette} />
        )}
        {motif === 'radial-lens' && <RadialLensSvg id={cleanId} palette={palette} />}
        {motif === 'monolith-beams' && (
          <MonolithBeamsSvg id={cleanId} variant={variant} palette={palette} />
        )}
      </div>
    </div>
  )
}
