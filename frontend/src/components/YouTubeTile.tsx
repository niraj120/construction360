import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { useEffect, useState } from 'react'
import { youtubePicks, youtubeSearchUrl } from '@/lib/youtube'
import { cn } from '@/lib/utils'

const ROTATE_MS = 4500

const YouTubeMark = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 28 20" aria-hidden>
    <rect width="28" height="20" rx="5" fill="#fff" />
    <path d="M11 5.5 L19 10 L11 14.5 Z" fill="#ff0033" />
  </svg>
)

/** Dashboard tile that cycles through construction video topics; clicking opens YouTube. */
export function YouTubeTile({ className }: { className?: string }) {
  // Start at a different topic each day so the tile feels fresh.
  const [i, setI] = useState(() => Math.floor(Date.now() / 864e5) % youtubePicks.length)
  const [paused, setPaused] = useState(false)
  const pick = youtubePicks[i]

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (paused || reduce) return
    const t = setInterval(() => setI((x) => (x + 1) % youtubePicks.length), ROTATE_MS)
    return () => clearInterval(t)
  }, [paused])

  return (
    <div
      className={cn('glass group relative flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-xl', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* slide background covers the whole tile, including the dots row */}
      <AnimatePresence initial={false}>
        <motion.span
          key={i}
          aria-hidden
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{ background: `radial-gradient(120% 100% at 100% 0%, hsl(${pick.hue} 70% 55% / .35), transparent 60%), linear-gradient(135deg, #1a0b0e, #0a0f1a)` }}
        />
      </AnimatePresence>
      <span aria-hidden className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.18) 0 1px, transparent 1px 12px)' }} />
      <a href={youtubeSearchUrl(pick.query)} target="_blank" rel="noopener noreferrer" className="relative flex flex-1 flex-col gap-3 p-4 pb-2" aria-label={`Watch on YouTube: ${pick.title}`}>

        <div className="relative flex items-start justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#ff4d5e] to-[#cc0022] shadow-lg shadow-red-900/40">
            <YouTubeMark />
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white/90 backdrop-blur">
            {pick.tag}
          </span>
        </div>

        <div className="relative min-w-0 text-white">
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">YouTube picks</div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={i} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.3 }} className="line-clamp-2 text-[15px] font-bold leading-snug">
              {pick.title}
            </motion.div>
          </AnimatePresence>
          <div className="mt-1 inline-flex items-center gap-1 text-xs text-white/70">Watch on YouTube <ExternalLink size={11} /></div>
        </div>
      </a>

      {/* round-robin indicator */}
      <div className="relative -mt-1 flex flex-wrap gap-1 px-4 pb-3" role="tablist" aria-label="Video topics" style={{ background: 'transparent' }}>
        {youtubePicks.map((p, j) => (
          <button
            key={p.query}
            role="tab"
            aria-selected={j === i}
            aria-label={p.title}
            onClick={() => setI(j)}
            className={cn('h-1.5 rounded-full transition-all cursor-pointer', j === i ? 'w-4 bg-white' : 'w-1.5 bg-white/35 hover:bg-white/60')}
          />
        ))}
      </div>
    </div>
  )
}
