import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ClipboardCheck, FileText, PlayCircle, Search, User } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { useNav } from './Layout'

interface Hit { id: string; label: string; sub: string; to: string; icon: typeof Search; group: string }

export const CommandPalette = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const nav = useNav()
  const { docs, docModules, experts, visits, templates, sites, media } = useStore()

  useEffect(() => {
    if (open) { setQ(''); setIdx(0); setTimeout(() => input.current?.focus(), 30) }
  }, [open])

  const hits = useMemo<Hit[]>(() => {
    const t = q.trim().toLowerCase()
    const m = (s: string) => !t || s.toLowerCase().includes(t)
    const pages: Hit[] = nav.filter((n) => m(n.label)).map((n) => ({ id: n.to, label: n.label, sub: 'Go to page', to: n.to, icon: ArrowRight, group: 'Pages' }))
    if (!t) return pages
    const d: Hit[] = docs.filter((x) => x.status === 'published' && m(`${x.title} ${x.code ?? ''} ${x.tags.join(' ')}`)).slice(0, 6).map((x) => {
      const mod = docModules.find((dm) => dm.id === x.moduleId)
      return { id: x.id, label: x.title, sub: `${mod?.name} · ${x.category}`, to: `/docs/${mod?.slug}?open=${x.id}`, icon: FileText, group: 'Documents' }
    })
    const e: Hit[] = experts.filter((x) => m(`${x.name} ${x.expertise.join(' ')} ${x.organisation}`)).slice(0, 5).map((x) => ({ id: x.id, label: x.name, sub: `${x.designation} · ${x.expertise.join(', ')}`, to: `/experts?q=${encodeURIComponent(x.name)}`, icon: User, group: 'Experts' }))
    const v: Hit[] = visits.filter((x) => {
      const tp = templates.find((y) => y.id === x.templateId)
      const st = sites.find((y) => y.id === x.siteId)
      return m(`${tp?.name} ${st?.name}`)
    }).slice(0, 5).map((x) => ({
      id: x.id, label: templates.find((y) => y.id === x.templateId)?.name ?? 'Visit', sub: sites.find((y) => y.id === x.siteId)?.name ?? '', to: `/inspections/${x.id}`, icon: ClipboardCheck, group: 'Visits',
    }))
    const md: Hit[] = media.filter((x) => x.status === 'published' && m(`${x.title} ${x.topic}`)).slice(0, 4).map((x) => ({ id: x.id, label: x.title, sub: `Training · ${x.topic}`, to: `/training?play=${x.id}`, icon: PlayCircle, group: 'Training' }))
    return [...pages, ...v, ...d, ...md, ...e]
  }, [q, nav, docs, docModules, experts, visits, templates, sites, media])

  const go = (h?: Hit) => { if (!h) return; onClose(); navigate(h.to) }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[55] flex items-start justify-center px-4 pt-[12vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={onClose} />
          <motion.div initial={{ scale: 0.97, y: -8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97 }} className="glass-strong relative w-full max-w-xl overflow-hidden rounded-3xl" role="dialog" aria-label="Search">
            <div className="flex items-center gap-3 border-b border-edge px-5">
              <Search size={18} className="text-muted" />
              <input
                id="palette-search"
                ref={input}
                value={q}
                onChange={(e) => { setQ(e.target.value); setIdx(0) }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, hits.length - 1)) }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)) }
                  if (e.key === 'Enter') go(hits[idx])
                  if (e.key === 'Escape') onClose()
                }}
                placeholder="Search pages, visits, SOPs, formats, experts…"
                className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
              />
              <kbd className="rounded-md border border-edge px-1.5 font-mono text-[10px] text-muted">Esc</kbd>
            </div>
            <div className="max-h-[50vh] overflow-y-auto p-2 scrollbar-thin">
              {hits.length === 0 && <div className="px-4 py-8 text-center text-sm text-muted">No matches for “{q}”.</div>}
              {hits.map((h, i) => (
                <div key={h.group + h.id}>
                  {(i === 0 || hits[i - 1].group !== h.group) && <div className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{h.group}</div>}
                  <button onMouseEnter={() => setIdx(i)} onClick={() => go(h)} className={cn('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left cursor-pointer', i === idx && 'bg-brand-500/10')}>
                    <h.icon size={16} className="shrink-0 text-brand-600 dark:text-brand-300" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{h.label}</span>
                      <span className="block truncate text-xs text-muted">{h.sub}</span>
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
