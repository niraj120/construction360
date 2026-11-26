import { AnimatePresence, motion } from 'framer-motion'
import { type ReactNode, useEffect, useMemo, useState } from 'react'
import { brand, type HeroPhoto } from '@/lib/brand'
import { cn } from '@/lib/utils'

// Deterministic random so the skyline is identical on every render and device.
const rng = (seed: number) => () => {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

const W = 1200
const H = 320

interface Tower { x: number; w: number; h: number; windows: { x: number; y: number; lit: boolean }[] }

const layer = (seed: number, minH: number, maxH: number, minW: number, maxW: number, withWindows: boolean, litRate = 0.35): Tower[] => {
  const r = rng(seed)
  const out: Tower[] = []
  let x = -20
  while (x < W + 20) {
    const w = minW + r() * (maxW - minW)
    const h = minH + r() * (maxH - minH)
    const windows: Tower['windows'] = []
    if (withWindows) {
      const cols = Math.max(2, Math.floor((w - 10) / 9))
      const rows = Math.floor((h - 16) / 12)
      for (let c = 0; c < cols; c++) for (let rr = 0; rr < rows; rr++) {
        windows.push({ x: x + 6 + c * 9, y: H - h + 12 + rr * 12, lit: r() < litRate })
      }
    }
    out.push({ x, w, h, windows })
    x += w + 2 + r() * 10
  }
  return out
}

/** Dusk skyline of residential towers and a tower crane, drawn in SVG (no external images). */
const Skyline = () => {
  const far = useMemo(() => layer(7, 120, 210, 40, 80, false), [])
  const mid = useMemo(() => layer(21, 90, 190, 46, 92, true, 0.22), [])
  const near = useMemo(() => layer(42, 40, 120, 60, 120, true, 0.4), [])
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a0f1a" />
          <stop offset="0.55" stopColor="#1c2a44" />
          <stop offset="0.85" stopColor="#6f522a" />
          <stop offset="1" stopColor="#c49b5c" />
        </linearGradient>
        <radialGradient id="sun" cx="0.72" cy="0.92" r="0.35">
          <stop offset="0" stopColor="#f4ead6" stopOpacity="0.85" />
          <stop offset="0.4" stopColor="#d9b97e" stopOpacity="0.35" />
          <stop offset="1" stopColor="#d9b97e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2a3b5c" />
          <stop offset="0.5" stopColor="#3a4f75" />
          <stop offset="1" stopColor="#1c2a44" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      <rect width={W} height={H} fill="url(#sun)" />

      {/* far towers */}
      <g fill="#2a3a5a" opacity="0.65">
        {far.map((t, i) => <rect key={i} x={t.x} y={H - t.h} width={t.w} height={t.h} />)}
      </g>

      {/* signature super-tall towers */}
      <g>
        <path d="M842 20 L852 4 L862 20 L866 320 L838 320 Z" fill="url(#glass)" />
        <rect x="822" y="60" width="62" height="260" fill="url(#glass)" />
        <rect x="822" y="60" width="62" height="3" fill="#d9b97e" />
        <path d="M940 70 L990 52 L990 320 L940 320 Z" fill="#24334f" />
        <rect x="244" y="88" width="54" height="232" fill="url(#glass)" />
        <rect x="244" y="88" width="54" height="3" fill="#d9b97e" />
        {[...Array(20)].map((_, i) => <rect key={`a${i}`} x={828 + (i % 4) * 14} y={74 + Math.floor(i / 4) * 44} width="8" height="26" fill="#f4d9a0" opacity={i % 3 ? 0.18 : 0.55} />)}
        {[...Array(15)].map((_, i) => <rect key={`b${i}`} x={250 + (i % 3) * 16} y={100 + Math.floor(i / 3) * 44} width="9" height="26" fill="#f4d9a0" opacity={i % 4 ? 0.2 : 0.6} />)}
      </g>

      {/* tower crane on a building under construction */}
      <g stroke="#d9b97e" strokeWidth="2" fill="none" opacity="0.9">
        <rect x="520" y="150" width="70" height="170" fill="#1a2640" stroke="none" />
        <path d="M520 150 h70 M520 180 h70 M520 210 h70" stroke="#3a4f75" strokeDasharray="4 4" />
        <path d="M600 320 V60 M610 320 V60" />
        {[...Array(13)].map((_, i) => <path key={i} d={`M600 ${320 - i * 20} L610 ${300 - i * 20}`} strokeWidth="1" />)}
        <path d="M540 66 H720 M600 60 L540 66 M610 60 L720 66" />
        <path d="M604 40 V60" />
        <path d="M604 40 L540 66 M604 40 L720 66" strokeWidth="1" />
        <path d="M690 66 V120" strokeWidth="1" />
        <rect x="683" y="120" width="14" height="10" fill="#d9b97e" stroke="none" />
        <rect x="540" y="66" width="18" height="12" fill="#d9b97e" stroke="none" />
      </g>

      {/* mid towers with windows */}
      <g>
        {mid.map((t, i) => (
          <g key={i}>
            <rect x={t.x} y={H - t.h} width={t.w} height={t.h} fill="#17223a" />
            {t.windows.map((w, j) => <rect key={j} x={w.x} y={w.y} width="5" height="7" fill="#f4d9a0" opacity={w.lit ? 0.7 : 0.06} />)}
          </g>
        ))}
      </g>

      {/* near buildings */}
      <g>
        {near.map((t, i) => (
          <g key={i}>
            <rect x={t.x} y={H - t.h} width={t.w} height={t.h} fill="#0c1322" />
            {t.windows.map((w, j) => <rect key={j} x={w.x} y={w.y} width="5" height="7" fill="#ffe2a8" opacity={w.lit ? 0.85 : 0.05} />)}
          </g>
        ))}
      </g>
      <rect y={H - 6} width={W} height="6" fill="#080c16" />
    </svg>
  )
}

/** Company + product name lockup: LODHA in gold display serif, Quality 360 beneath. */
export const Wordmark = ({ size = 'lg' }: { size?: 'sm' | 'lg' }) => (
  <div className="leading-none">
    <div
      className={cn(
        'font-[family-name:var(--font-display)] font-semibold uppercase text-brand-300',
        size === 'lg'
          ? brand.company.length > 6 ? 'text-[34px] tracking-[0.16em] sm:text-[56px]' : 'text-[44px] tracking-[0.32em] sm:text-[64px]'
          : 'text-[22px] tracking-[0.28em]',
      )}
      style={{ textShadow: size === 'lg' ? '0 2px 24px rgba(0,0,0,.45)' : undefined }}
    >
      {brand.company}
    </div>
    <div className={cn('flex items-center gap-2', size === 'lg' ? 'mt-2' : 'mt-1')}>
      <span className={cn('h-px bg-brand-400/70', size === 'lg' ? 'w-10' : 'w-5')} />
      <span className={cn('font-bold tracking-[0.08em]', size === 'lg' ? 'text-lg text-white sm:text-2xl' : 'text-[12px]')}>{brand.product}</span>
    </div>
  </div>
)

const SLIDE_MS = 8000

/** Dashboard hero: crossfading Lodha project photos; falls back to the drawn skyline if none load. */
export function BrandBanner({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState<HeroPhoto[]>([])
  const [i, setI] = useState(0)

  // Only show photos that actually load.
  useEffect(() => {
    let alive = true
    Promise.all(
      brand.heroPhotos.map((p) => new Promise<HeroPhoto | null>((res) => {
        const img = new Image()
        img.onload = () => res(img.naturalWidth ? p : null)
        img.onerror = () => res(null)
        img.src = p.src
      })),
    ).then((list) => alive && setReady(list.filter(Boolean) as HeroPhoto[]))
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (ready.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((x) => (x + 1) % ready.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [ready.length])

  const cur = ready[i]
  return (
    <section className="relative overflow-hidden rounded-3xl bg-[#0a0f1a] text-white shadow-2xl shadow-black/20 ring-1 ring-white/10">
      {ready.length === 0 ? <Skyline /> : (
        <AnimatePresence initial={false}>
          <motion.img
            key={cur.src}
            src={cur.src}
            alt={cur.alt}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: cur.position }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4 }, scale: { duration: SLIDE_MS / 1000 + 1.4, ease: 'linear' } }}
          />
        </AnimatePresence>
      )}
      {/* Readability: dark from the left (and top on phones), plus a navy wash at the bottom where tiles overlap. */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1a]/80 via-[#0a0f1a]/45 to-[#0a0f1a]/30 sm:bg-gradient-to-r sm:from-[#0a0f1a]/90 sm:via-[#0a0f1a]/45 sm:to-[#0a0f1a]/5" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0f1a]/70 to-transparent" />

      <div className="relative flex min-h-[340px] flex-col justify-between gap-8 px-5 pb-24 pt-14 sm:min-h-[440px] sm:px-9 sm:pb-32 sm:pt-10">
        <Wordmark />
        {children}
      </div>

      {cur && (
        <a href={cur.creditUrl} target="_blank" rel="noopener noreferrer" className="absolute right-3 top-3 max-w-[85%] truncate rounded-full bg-black/35 px-2.5 py-1 text-[10px] text-white/70 backdrop-blur hover:text-white sm:right-4 sm:top-4">
          {cur.credit}
        </a>
      )}
      {ready.length > 1 && (
        <div className="absolute right-4 top-12 hidden gap-1.5 sm:flex" aria-label="Banner photos">
          {ready.map((p, j) => (
            <button key={p.src} aria-label={p.alt} onClick={() => setI(j)} className={cn('h-1.5 rounded-full transition-all cursor-pointer', j === i ? 'w-6 bg-brand-300' : 'w-1.5 bg-white/40 hover:bg-white/70')} />
          ))}
        </div>
      )}
    </section>
  )
}
