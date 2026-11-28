import { AnimatePresence, motion } from 'framer-motion'
import {
  BadgeCheck, Bell, BookOpen, ChevronLeft, ChevronRight, ClipboardCheck, FileStack, FolderOpen, LayoutDashboard, Menu, Moon, PlayCircle,
  RotateCcw, Ruler, Search, Settings2, Sun, Users2, Wand2, X,
} from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useCan, useMe, useStore } from '@/lib/store'
import { usePending } from '@/lib/selectors'
import type { RoleId } from '@/lib/types'
import { cn, relTime } from '@/lib/utils'
import { Avatar, IconButton } from './ui'
import { CommandPalette } from './CommandPalette'
import { ErrorBoundary } from './ErrorBoundary'
import { brand } from '@/lib/brand'

/** Uses the company logo from public/brand if present, otherwise a "Q360" monogram. */
const BrandMark = () => {
  const [logoOk, setLogoOk] = useState(!!brand.logoUrl)
  return (
    <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-[#1c2a44] to-[#0a0f1a] shadow-lg ring-1 ring-brand-400/40">
      {logoOk ? (
        <img src={brand.logoUrl} alt="" className="h-8 w-8 object-contain" onError={() => setLogoOk(false)} />
      ) : (
        <span className="text-center font-extrabold leading-none text-brand-300">
          <span className="block text-[15px]">Q</span>
          <span className="block text-[9px] tracking-wider">360</span>
        </span>
      )}
    </span>
  )
}
import { toast } from './Toast'

const docIcons = { book: BookOpen, ruler: Ruler, file: FileStack, folder: FolderOpen }

export interface NavItem { to: string; label: string; icon: typeof LayoutDashboard; badge?: number; group: string }

export const useNav = (): NavItem[] => {
  const docModules = useStore((s) => s.docModules)
  const pending = usePending()
  const canForms = useCan('forms.manage')
  const canApproveVisits = useCan('visits.approve')
  const canApproveContent = useCan('content.approve')
  const canApprove = canApproveVisits || canApproveContent
  const canAdmin = useCan('admin.manage')
  const me = useMe()
  const items: NavItem[] = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard, group: 'Overview' },
    { to: '/inspections', label: me.role === 'field' ? 'Checklist' : 'Inspections', icon: ClipboardCheck, group: 'Field work' },
  ]
  if (canApprove) items.push({ to: '/approvals', label: 'Approvals', icon: BadgeCheck, badge: pending.total, group: 'Field work' })
  if (canForms) items.push({ to: '/forms', label: 'Checklist Forms', icon: Wand2, group: 'Field work' })
  docModules.filter((m) => m.enabled).forEach((m) => items.push({ to: `/docs/${m.slug}`, label: m.name, icon: docIcons[m.icon], group: 'Knowledge hub' }))
  items.push({ to: '/training', label: 'Training', icon: PlayCircle, group: 'Knowledge hub' })
  items.push({ to: '/experts', label: 'Experts', icon: Users2, group: 'Knowledge hub' })
  if (canAdmin) items.push({ to: '/admin', label: 'Settings', icon: Settings2, group: 'Admin' })
  return items
}

const Sidebar = ({ onNavigate, collapsed = false, onExpand }: { onNavigate?: () => void; collapsed?: boolean; onExpand?: () => void }) => {
  const nav = useNav()
  const groups = [...new Set(nav.map((n) => n.group))]
  return (
    <div className={cn('flex h-full flex-col gap-6', collapsed ? 'items-center px-2 py-4' : 'p-4')}>
      <div className={cn('flex items-center gap-3 pt-1', !collapsed && 'px-2')}>
        <BrandMark />
        {!collapsed && <div className="min-w-0 leading-none">
          <div className={cn('font-[family-name:var(--font-display)] font-bold uppercase text-brand-700 dark:text-brand-300', brand.company.length > 6 ? 'text-[19px] tracking-[0.12em]' : 'text-[24px] tracking-[0.26em]')}>{brand.company}</div>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="h-px w-4 bg-brand-500/70" />
            <span className="truncate whitespace-nowrap text-[12px] font-bold tracking-[0.04em]">{brand.product}</span>
          </div>
        </div>}
      </div>
      <nav className={cn('flex-1 overflow-y-auto scrollbar-thin', collapsed ? 'w-full space-y-3' : 'space-y-5')} aria-label="Main">
        {groups.map((g) => (
          <div key={g}>
            {collapsed
              ? <div className="mx-auto mb-2 h-px w-6 bg-[var(--glass-edge)]" aria-hidden />
              : <div className="mb-1.5 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{g}</div>}
            <div className="space-y-0.5">
              {nav.filter((n) => n.group === g).map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === '/'}
                  onClick={onNavigate}
                  title={collapsed ? n.label : undefined}
                  aria-label={collapsed ? n.label : undefined}
                  className={({ isActive }) =>
                    cn('group relative flex items-center rounded-xl py-2.5 text-sm font-semibold transition',
                      collapsed ? 'justify-center px-0' : 'gap-3 px-3',
                      isActive ? 'text-brand-700 dark:text-brand-200' : 'text-muted hover:bg-white/40 hover:text-[var(--fg)] dark:hover:bg-white/5')
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId={collapsed ? 'nav-active-rail' : 'nav-active'} className="absolute inset-0 rounded-xl bg-white/80 shadow-sm ring-1 ring-black/5 dark:bg-white/10 dark:ring-white/10" transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }} />}
                      <n.icon size={collapsed ? 20 : 18} className="relative" />
                      {!collapsed && <span className="relative flex-1">{n.label}</span>}
                      {!!n.badge && (collapsed
                        ? <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
                        : <span className="relative rounded-full bg-rose-500 px-1.5 text-[10px] font-bold leading-5 text-white tabular">{n.badge}</span>)}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <RoleCard collapsed={collapsed} onExpand={onExpand} />
    </div>
  )
}

const RoleCard = ({ collapsed, onExpand }: { collapsed?: boolean; onExpand?: () => void }) => {
  const me = useMe()
  const roles = useStore((s) => s.roles)
  const switchRole = useStore((s) => s.switchRole)
  const reset = useStore((s) => s.resetDemo)
  const nav = useNavigate()
  if (collapsed) {
    return (
      <button onClick={onExpand} title={`${me.name} · ${roles.find((r) => r.id === me.role)?.name} — expand to switch role`} aria-label="Expand sidebar to switch role" className="rounded-full cursor-pointer">
        <Avatar name={me.name} />
      </button>
    )
  }
  return (
    <div className="glass rounded-2xl p-3">
      <div className="flex items-center gap-3">
        <Avatar name={me.name} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-bold">{me.name}</div>
          <div className="truncate text-[11px] text-muted">{me.title}</div>
        </div>
      </div>
      <label htmlFor="role-switch" className="mt-3 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Demo · view as</label>
      <div className="mt-1 flex gap-1.5">
        <select
          id="role-switch"
          value={me.role}
          onChange={(e) => { switchRole(e.target.value as RoleId); nav('/'); toast.info(`Viewing as ${roles.find((r) => r.id === e.target.value)?.name}`) }}
          className="h-10 min-w-0 flex-1 rounded-lg border border-edge bg-white/60 px-2 text-base font-semibold sm:h-8 sm:text-xs dark:bg-white/5"
        >
          {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
        <IconButton label="Reset demo data" className="h-8 w-8" onClick={() => { reset(); toast.success('Demo data reset') }}>
          <RotateCcw size={14} />
        </IconButton>
      </div>
    </div>
  )
}

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('fo-theme', dark ? 'dark' : 'light') } catch { /* storage blocked */ }
  }, [dark])
  return (
    <IconButton label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setDark(!dark)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={dark ? 'm' : 's'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
          {dark ? <Moon size={18} /> : <Sun size={18} />}
        </motion.span>
      </AnimatePresence>
    </IconButton>
  )
}

const Notifications = () => {
  const [open, setOpen] = useState(false)
  const me = useMe()
  const all = useStore((s) => s.notifications)
  const markAllRead = useStore((s) => s.markAllRead)
  const nav = useNavigate()
  const mine = all.filter((n) => n.userRole === 'all' || n.userRole === me.role || me.role === 'head').slice(0, 8)
  const unread = mine.filter((n) => !n.read).length
  return (
    <div className="relative">
      <IconButton label="Notifications" onClick={() => setOpen(!open)} className="relative">
        <Bell size={18} />
        {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-[var(--bg)]" />}
      </IconButton>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="glass-strong absolute right-0 z-50 mt-2 w-[min(92vw,360px)] rounded-2xl p-2">
              <div className="flex items-center justify-between px-3 py-2">
                <div className="text-sm font-bold">Notifications</div>
                <button onClick={markAllRead} className="text-xs font-semibold text-brand-600 dark:text-brand-300 cursor-pointer">Mark all read</button>
              </div>
              {mine.length === 0 && <div className="px-3 py-6 text-center text-sm text-muted">You're all caught up.</div>}
              {mine.map((n) => (
                <button key={n.id} onClick={() => { setOpen(false); if (n.link) nav(n.link) }} className="flex w-full gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer">
                  <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', n.read ? 'bg-transparent' : 'bg-brand-500')} />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{n.title}</span>
                    <span className="block truncate text-xs text-muted">{n.body}</span>
                    <span className="block text-[11px] text-muted">{relTime(n.at)}</span>
                  </span>
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export const Layout = ({ children }: { children?: ReactNode }) => {
  const [drawer, setDrawer] = useState(false)
  const [palette, setPalette] = useState(false)
  const loc = useLocation()
  const [collapsed, setCollapsed] = useState(() => { try { return localStorage.getItem('fo-sidebar') === 'collapsed' } catch { return false } })
  useEffect(() => {
    // --rail = space reserved for the desktop sidebar; also used by fixed bars (e.g. visit action bar)
    document.documentElement.style.setProperty('--rail', collapsed ? '6.5rem' : '17.5rem')
    try { localStorage.setItem('fo-sidebar', collapsed ? 'collapsed' : 'open') } catch { /* storage blocked */ }
  }, [collapsed])
  useEffect(() => setDrawer(false), [loc.pathname])
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette((p) => !p) }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  return (
    <div className="relative min-h-full">
      <div className="aurora" aria-hidden><span /><span /><span /><span /></div>
      <div className="grain" aria-hidden />

      <aside className={cn('glass fixed inset-y-3 left-3 z-30 hidden rounded-3xl transition-[width] duration-300 lg:block', collapsed ? 'w-[76px]' : 'w-64')}>
        <Sidebar collapsed={collapsed} onExpand={() => setCollapsed(false)} />
        <button
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="glass-strong absolute -right-3 top-[4.5rem] grid h-7 w-7 place-items-center rounded-full text-muted transition hover:text-[var(--fg)] cursor-pointer"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </aside>

      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setDrawer(false)} />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'spring', bounce: 0.1, duration: 0.4 }} className="glass-strong absolute inset-y-2 left-2 w-72 rounded-3xl">
              <IconButton label="Close menu" className="absolute right-3 top-3" onClick={() => setDrawer(false)}><X size={18} /></IconButton>
              <Sidebar onNavigate={() => setDrawer(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 transition-[padding] duration-300 lg:pl-[var(--rail)]">
        <header className="sticky top-0 z-20 px-3 pt-3 sm:px-6">
          <div className="glass flex h-14 items-center gap-2 rounded-2xl px-2 sm:px-3">
            <IconButton label="Open menu" className="lg:hidden" onClick={() => setDrawer(true)}><Menu size={20} /></IconButton>
            <button onClick={() => setPalette(true)} className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl px-3 text-sm text-muted transition hover:bg-black/5 dark:hover:bg-white/5 sm:max-w-md cursor-pointer">
              <Search size={16} />
              <span className="truncate">Search visits, documents, experts…</span>
              <kbd className="ml-auto hidden rounded-md border border-edge px-1.5 font-mono text-[10px] sm:inline">Ctrl K</kbd>
            </button>
            <div className="ml-auto flex items-center gap-1">
              <ThemeToggle />
              <Notifications />
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-[1400px] px-4 pb-10 pt-6 sm:px-6">
          {/* Enter-only transition: no exit phase, so a route change can never leave the page stuck blank. */}
          <motion.div key={loc.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            <ErrorBoundary resetKey={loc.pathname}>{children ?? <Outlet />}</ErrorBoundary>
          </motion.div>
        </main>
      </div>
      <CommandPalette open={palette} onClose={() => setPalette(false)} />
    </div>
  )
}
