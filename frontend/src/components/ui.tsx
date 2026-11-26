import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes, useEffect } from 'react'
import { cn, initials } from '@/lib/utils'

/* ---------- Surfaces ---------- */

export const Glass = ({ className, children, strong, ...rest }: { className?: string; children: ReactNode; strong?: boolean } & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn(strong ? 'glass-strong' : 'glass', 'rounded-2xl', className)} {...rest}>
    {children}
  </div>
)

export const PageHeader = ({ title, subtitle, actions, eyebrow }: { title: string; subtitle?: string; actions?: ReactNode; eyebrow?: string }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div className="min-w-0">
      {eyebrow && <div className="mb-1 font-mono text-[11px] uppercase tracking-[0.14em] text-brand-600 dark:text-brand-300">{eyebrow}</div>}
      <h1 className="text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 max-w-2xl text-sm text-muted">{subtitle}</p>}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </div>
)

/* ---------- Buttons ---------- */

type BtnVariant = 'primary' | 'ghost' | 'soft' | 'danger' | 'success'
export const Button = ({ variant = 'primary', size = 'md', className, icon, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: 'sm' | 'md' | 'lg'; icon?: ReactNode }) => (
  <button
    className={cn(
      'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition active:scale-[.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
      size === 'sm' && 'h-8 px-3 text-xs',
      size === 'md' && 'h-10 px-4 text-sm',
      size === 'lg' && 'h-12 px-5 text-base',
      variant === 'primary' && 'bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow-[0_8px_24px_-8px] shadow-brand-500/60 hover:brightness-110',
      variant === 'success' && 'bg-gradient-to-b from-emerald-400 to-emerald-600 text-white shadow-[0_8px_24px_-8px] shadow-emerald-500/50 hover:brightness-110',
      variant === 'danger' && 'bg-gradient-to-b from-rose-400 to-rose-600 text-white shadow-[0_8px_24px_-8px] shadow-rose-500/50 hover:brightness-110',
      variant === 'soft' && 'glass hover:bg-white/70 dark:hover:bg-white/10',
      variant === 'ghost' && 'hover:bg-black/5 dark:hover:bg-white/10',
      className,
    )}
    {...rest}
  >
    {icon}
    {children}
  </button>
)

export const IconButton = ({ className, label, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) => (
  <button aria-label={label} title={label} className={cn('grid h-9 w-9 place-items-center rounded-xl transition hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer', className)} {...rest}>
    {children}
  </button>
)

/* ---------- Form controls ---------- */

// 16px text on phones stops iOS Safari zooming in when a field is focused; 14px from sm up.
const fieldBase =
  'w-full rounded-xl border border-edge bg-white/60 px-3.5 text-base sm:text-sm outline-none transition placeholder:text-muted focus:border-brand-400 focus:ring-4 focus:ring-brand-400/15 dark:bg-white/5'

export const Input = ({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) => <input className={cn(fieldBase, 'h-11 sm:h-10', className)} {...rest} />
export const Textarea = ({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea className={cn(fieldBase, 'min-h-[88px] py-2.5', className)} {...rest} />
export const Select = ({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select className={cn(fieldBase, 'h-11 pr-8 sm:h-10', className)} {...rest}>
    {children}
  </select>
)

export const Label = ({ children, htmlFor, hint }: { children: ReactNode; htmlFor?: string; hint?: string }) => (
  <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-2 text-xs font-semibold">
    <span>{children}</span>
    {hint && <span className="font-normal text-muted">{hint}</span>}
  </label>
)

export const Toggle = ({ checked, onChange, label, id }: { checked: boolean; onChange: (v: boolean) => void; label?: string; id?: string }) => (
  <button
    id={id}
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={cn('relative h-6 w-11 shrink-0 rounded-full transition cursor-pointer', checked ? 'bg-brand-500' : 'bg-black/15 dark:bg-white/15')}
  >
    <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all', checked ? 'left-[22px]' : 'left-0.5')} />
  </button>
)

/* ---------- Data display ---------- */

const tones = {
  gray: 'bg-slate-500/10 text-slate-600 dark:text-slate-300 ring-slate-500/20',
  brand: 'bg-brand-500/12 text-brand-700 dark:text-brand-300 ring-brand-500/25',
  amber: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 ring-amber-500/25',
  rose: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 ring-rose-500/25',
  green: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 ring-emerald-500/25',
  blue: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 ring-sky-500/25',
  violet: 'bg-violet-500/12 text-violet-700 dark:text-violet-300 ring-violet-500/25',
}
export type Tone = keyof typeof tones

export const Badge = ({ tone = 'gray', children, dot, className }: { tone?: Tone; children: ReactNode; dot?: boolean; className?: string }) => (
  <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset', tones[tone], className)}>
    {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
    {children}
  </span>
)

const statusMap: Record<string, { tone: Tone; label: string }> = {
  scheduled: { tone: 'blue', label: 'Scheduled' },
  in_progress: { tone: 'violet', label: 'In progress' },
  submitted: { tone: 'amber', label: 'Under review' },
  sent_back: { tone: 'rose', label: 'Sent back' },
  approved: { tone: 'green', label: 'Approved' },
  rejected: { tone: 'rose', label: 'Rejected' },
  overdue: { tone: 'rose', label: 'Overdue' },
  draft: { tone: 'gray', label: 'Draft' },
  review: { tone: 'amber', label: 'In review' },
  published: { tone: 'green', label: 'Published' },
  archived: { tone: 'gray', label: 'Archived' },
}
export const StatusPill = ({ status }: { status: string }) => {
  const s = statusMap[status] ?? { tone: 'gray' as Tone, label: status }
  return <Badge tone={s.tone} dot>{s.label}</Badge>
}

const avatarHues = [168, 210, 260, 30, 340, 120]
export const Avatar = ({ name, size = 36, className }: { name: string; size?: number; className?: string }) => {
  const h = avatarHues[name.length % avatarHues.length]
  return (
    <span
      className={cn('grid shrink-0 place-items-center rounded-full font-bold text-white ring-2 ring-white/40', className)}
      style={{ width: size, height: size, fontSize: size * 0.36, background: `linear-gradient(135deg, hsl(${h} 70% 55%), hsl(${h + 40} 70% 42%))` }}
    >
      {initials(name)}
    </span>
  )
}

export const ScoreRing = ({ value, size = 44 }: { value?: number; size?: number }) => {
  if (value === undefined) return <span className="text-xs text-muted">—</span>
  const r = (size - 6) / 2
  const c = 2 * Math.PI * r
  const color = value >= 80 ? '#10b981' : value >= 70 ? '#f59e0b' : '#f43f5e'
  return (
    <span className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeOpacity={0.12} strokeWidth={5} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * value) / 100} />
      </svg>
      <span className="absolute text-[11px] font-bold tabular">{value}</span>
    </span>
  )
}

export const EmptyState = ({ icon, title, body, action }: { icon: ReactNode; title: string; body?: string; action?: ReactNode }) => (
  <div className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-300">{icon}</div>
    <div className="font-bold">{title}</div>
    {body && <p className="max-w-sm text-sm text-muted">{body}</p>}
    {action}
  </div>
)

export const Tabs = <T extends string>({ value, onChange, tabs }: { value: T; onChange: (v: T) => void; tabs: { id: T; label: string; count?: number }[] }) => (
  <div className="glass inline-flex max-w-full gap-1 overflow-x-auto rounded-xl p-1 scrollbar-thin" role="tablist">
    {tabs.map((t) => (
      <button
        key={t.id}
        role="tab"
        aria-selected={value === t.id}
        onClick={() => onChange(t.id)}
        className={cn('relative whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-semibold transition cursor-pointer', value === t.id ? 'text-white' : 'text-muted hover:text-[var(--fg)]')}
      >
        {value === t.id && <motion.span layoutId={`tab-${tabs.map((x) => x.id).join('')}`} className="absolute inset-0 rounded-lg bg-gradient-to-b from-brand-400 to-brand-600 shadow" transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }} />}
        <span className="relative flex items-center gap-1.5">
          {t.label}
          {t.count !== undefined && <span className={cn('rounded-md px-1.5 text-[10px] tabular', value === t.id ? 'bg-white/25' : 'bg-black/5 dark:bg-white/10')}>{t.count}</span>}
        </span>
      </button>
    ))}
  </div>
)

/* ---------- Overlays ---------- */

export const Modal = ({ open, onClose, title, children, footer, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode; wide?: boolean }) => {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cn('glass-strong relative flex max-h-[92vh] w-full flex-col rounded-t-3xl sm:rounded-3xl', wide ? 'sm:max-w-3xl' : 'sm:max-w-lg')}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-edge px-6 py-4">
              <h2 className="text-lg font-bold">{title}</h2>
              <IconButton label="Close" onClick={onClose}>
                <X size={18} />
              </IconButton>
            </div>
            <div className="overflow-y-auto px-6 py-5 scrollbar-thin">{children}</div>
            {footer && <div className="flex flex-wrap justify-end gap-2 border-t border-edge px-6 py-4">{footer}</div>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export const Stat = ({ label, value, delta, icon, tone = 'brand' }: { label: string; value: ReactNode; delta?: string; icon: ReactNode; tone?: Tone }) => (
  <Glass className="p-5">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div className="text-xs font-semibold text-muted">{label}</div>
        <div className="mt-2 text-3xl font-extrabold tracking-tight tabular">{value}</div>
        {delta && <div className="mt-1 text-xs text-muted">{delta}</div>}
      </div>
      <div className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl ring-1 ring-inset', tones[tone])}>{icon}</div>
    </div>
  </Glass>
)
