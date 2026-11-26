import { Camera, Check, Minus, Star, X } from 'lucide-react'
import type { FormField } from '@/lib/types'
import { cn, fileToSmallDataUrl } from '@/lib/utils'
import { SignaturePad } from './SignaturePad'
import { Input, Select, Textarea } from './ui'

interface Props {
  field: FormField
  value: unknown
  onChange: (v: unknown) => void
  disabled?: boolean
}

const Seg = ({ options, value, onChange, disabled }: { options: { v: string; label: string; icon?: React.ReactNode; tone: string }[]; value: unknown; onChange: (v: string) => void; disabled?: boolean }) => (
  <div className="grid grid-cols-3 gap-2" role="radiogroup">
    {options.map((o) => (
      <button
        key={o.v}
        type="button"
        role="radio"
        aria-checked={value === o.v}
        disabled={disabled}
        onClick={() => onChange(o.v)}
        className={cn(
          'flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-bold transition cursor-pointer disabled:cursor-default',
          value === o.v ? o.tone : 'border-edge bg-white/50 text-muted hover:bg-white/80 dark:bg-white/5 dark:hover:bg-white/10',
        )}
      >
        {o.icon}
        {o.label}
      </button>
    ))}
  </div>
)

export const FieldRenderer = ({ field: f, value, onChange, disabled }: Props) => {
  const id = `f-${f.id}`
  switch (f.type) {
    case 'text':
      return <Input id={id} disabled={disabled} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} />
    case 'textarea':
      return <Textarea id={id} disabled={disabled} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} />
    case 'number':
      return <Input id={id} type="number" inputMode="decimal" disabled={disabled} value={(value as number) ?? ''} onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value))} className="max-w-[200px]" />
    case 'date':
      return <Input id={id} type="date" disabled={disabled} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} className="max-w-[220px]" />
    case 'select':
      return (
        <Select id={id} disabled={disabled} value={(value as string) ?? ''} onChange={(e) => onChange(e.target.value)} className="max-w-sm">
          <option value="">Select…</option>
          {f.options?.map((o) => <option key={o}>{o}</option>)}
        </Select>
      )
    case 'multiselect': {
      const arr = (value as string[]) ?? []
      return (
        <div className="flex flex-wrap gap-2">
          {f.options?.map((o) => {
            const on = arr.includes(o)
            return (
              <button key={o} type="button" disabled={disabled} aria-pressed={on} onClick={() => onChange(on ? arr.filter((x) => x !== o) : [...arr, o])}
                className={cn('rounded-full border px-3.5 py-1.5 text-sm font-semibold transition cursor-pointer', on ? 'border-brand-500 bg-brand-500/15 text-brand-700 dark:text-brand-200' : 'border-edge text-muted hover:bg-white/60 dark:hover:bg-white/5')}>
                {o}
              </button>
            )
          })}
        </div>
      )
    }
    case 'passfail':
      return (
        <Seg disabled={disabled} value={value} onChange={onChange} options={[
          { v: 'pass', label: 'Pass', icon: <Check size={16} />, tone: 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' },
          { v: 'fail', label: 'Fail', icon: <X size={16} />, tone: 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300' },
          { v: 'na', label: 'N/A', icon: <Minus size={16} />, tone: 'border-slate-400 bg-slate-500/15 text-slate-700 dark:text-slate-200' },
        ]} />
      )
    case 'yesno':
      return (
        <div className="max-w-xs">
          <Seg disabled={disabled} value={value} onChange={onChange} options={[
            { v: 'yes', label: 'Yes', tone: 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' },
            { v: 'no', label: 'No', tone: 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300' },
          ].map((o) => ({ ...o, icon: undefined }))} />
        </div>
      )
    case 'rating':
      return (
        <div className="flex gap-1" role="radiogroup" aria-label={f.label}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" disabled={disabled} role="radio" aria-checked={value === n} aria-label={`${n} of 5`} onClick={() => onChange(n)} className="rounded-lg p-1 transition hover:scale-110 cursor-pointer">
              <Star size={28} className={cn((value as number) >= n ? 'fill-amber-400 text-amber-400' : 'text-muted opacity-40')} />
            </button>
          ))}
        </div>
      )
    case 'photo': {
      const photos = (value as string[]) ?? []
      return (
        <div className="flex flex-wrap gap-3">
          {photos.map((p, i) => (
            <div key={i} className="group relative h-24 w-24 overflow-hidden rounded-xl ring-1 ring-black/10">
              <img src={p} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
              {!disabled && (
                <button type="button" aria-label="Remove photo" onClick={() => onChange(photos.filter((_, j) => j !== i))} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100 cursor-pointer">
                  <X size={12} />
                </button>
              )}
            </div>
          ))}
          {!disabled && (
            <label className="grid h-24 w-24 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-edge text-muted transition hover:border-brand-400 hover:text-brand-600">
              <span className="flex flex-col items-center gap-1 text-[11px] font-semibold"><Camera size={22} />Add photo</span>
              <input id={id} type="file" accept="image/*" capture="environment" multiple className="sr-only" onChange={async (e) => {
                const files = [...(e.target.files ?? [])]
                const urls = await Promise.all(files.map((file) => fileToSmallDataUrl(file)))
                onChange([...photos, ...urls])
                e.target.value = ''
              }} />
            </label>
          )}
          {disabled && photos.length === 0 && <span className="text-sm text-muted">No photos</span>}
        </div>
      )
    }
    case 'signature':
      return <SignaturePad value={value as string | undefined} onChange={onChange} disabled={disabled} />
    default:
      return null
  }
}

export const isAnswered = (f: FormField, v: unknown) => {
  if (f.type === 'section') return true
  if (v === undefined || v === null || v === '') return false
  if (Array.isArray(v)) return v.length > 0
  return true
}

export const isVisible = (f: FormField, answers: Record<string, unknown>) => !f.showIf || answers[f.showIf.fieldId] === f.showIf.equals
