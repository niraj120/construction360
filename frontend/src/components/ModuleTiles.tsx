import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePending } from '@/lib/selectors'
import { useMe, useStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { useNav } from './Layout'
import { YouTubeTile } from './YouTubeTile'

// Each module gets its own hue so tiles are recognisable at a glance.
const hues: Record<string, [string, string]> = {
  '/inspections': ['#2dd4bf', '#0d9488'],
  '/approvals': ['#fbbf24', '#d97706'],
  '/forms': ['#c084fc', '#7c3aed'],
  '/docs/library': ['#38bdf8', '#0369a1'],
  '/docs/formats': ['#818cf8', '#4338ca'],
  '/training': ['#fb7185', '#be123c'],
  '/experts': ['#4ade80', '#15803d'],
  '/admin': ['#94a3b8', '#334155'],
}
const fallbackHue: [string, string] = ['#5eead4', '#0f766e']

// Desktop columns chosen so each role's tiles fill whole rows (5 → one row of 5, 8 → two rows of 4).
// Keyed by total tiles including the YouTube tile.
const lgCols: Record<number, string> = {
  3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-3', 7: 'lg:grid-cols-4', 8: 'lg:grid-cols-4', 9: 'lg:grid-cols-3',
}

/** Clickable tiles for every module the current role can open. */
export function ModuleTiles({ overlap }: { overlap?: boolean }) {
  const me = useMe()
  const nav = useNav().filter((n) => n.to !== '/')
  const pending = usePending()
  const total = nav.length + 1 // + YouTube tile
  const { visits, templates, docs, docModules, media, experts, users } = useStore()

  const sub = (to: string): string => {
    if (to === '/inspections') {
      const mine = me.role === 'field' ? visits.filter((v) => v.assigneeId === me.id) : visits
      return `${mine.filter((v) => ['scheduled', 'in_progress', 'sent_back'].includes(v.status)).length} open`
    }
    if (to === '/approvals') return pending.total ? `${pending.total} waiting` : 'All clear'
    if (to === '/forms') return `${templates.length} checklists`
    if (to.startsWith('/docs/')) {
      const mod = docModules.find((m) => `/docs/${m.slug}` === to)
      return `${docs.filter((d) => d.moduleId === mod?.id && d.status === 'published').length} documents`
    }
    if (to === '/training') {
      const pub = media.filter((m) => m.status === 'published')
      return `${pub.filter((m) => m.kind === 'video').length} videos · ${pub.filter((m) => m.kind === 'photo').length} photos`
    }
    if (to === '/experts') return `${experts.filter((e) => e.active && e.projectIds.some((p) => me.projectIds.includes(p))).length} contacts`
    if (to === '/admin') return `${users.length} users`
    return ''
  }

  return (
    <nav aria-label="Modules" className={cn('relative z-10 mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3', lgCols[total] ?? 'lg:grid-cols-4', overlap && '-mt-16 px-3 sm:-mt-20 sm:px-5')}>
      {nav.map((n) => {
        const [a, b] = hues[n.to] ?? fallbackHue
        return (
          <Link
            key={n.to}
            to={n.to}
            className="glass group relative flex flex-col gap-4 overflow-hidden rounded-2xl p-4 transition hover:-translate-y-1 hover:shadow-xl focus-visible:-translate-y-1"
          >
            <span aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-25 blur-2xl transition group-hover:opacity-50" style={{ background: a }} />
            <div className="relative flex items-start justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${a}, ${b})`, boxShadow: `0 10px 24px -10px ${b}` }}>
                <n.icon size={22} strokeWidth={2.2} />
              </span>
              {n.badge ? (
                <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[11px] font-bold text-white tabular">{n.badge}</span>
              ) : (
                <ArrowUpRight size={18} className="text-muted opacity-0 transition group-hover:opacity-100" />
              )}
            </div>
            <div className="relative min-w-0">
              <div className="truncate text-[15px] font-bold">{n.label}</div>
              <div className="truncate text-xs text-muted">{sub(n.to)}</div>
            </div>
          </Link>
        )
      })}
      {/* On phones, if the total is odd the YouTube tile spans the row instead of leaving a gap. */}
      <YouTubeTile className={total % 2 === 1 ? 'col-span-2 sm:col-span-1' : undefined} />
    </nav>
  )
}
