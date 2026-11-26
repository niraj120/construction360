import { DndContext, type DragEndEvent, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  AlignLeft, ArrowLeft, Calendar, Camera, CheckSquare, ChevronDown, Copy, Eye, GitBranch, GripVertical, Hash, Heading, List,
  ListChecks, PenLine, Rocket, Save, Star, ToggleLeft, Trash2, Type,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FieldRenderer, isVisible } from '@/components/FieldRenderer'
import { Badge, Button, EmptyState, Glass, IconButton, Input, Label, Modal, Select, Tabs, Textarea, Toggle } from '@/components/ui'
import { useMedia } from '@/lib/useMedia'
import { toast } from '@/components/Toast'
import { useStore } from '@/lib/store'
import type { FieldType, FormField, FormTemplate } from '@/lib/types'
import { cn, uid } from '@/lib/utils'

const palette: { type: FieldType; label: string; icon: typeof Type; hint: string }[] = [
  { type: 'section', label: 'Section', icon: Heading, hint: 'Group heading' },
  { type: 'passfail', label: 'Pass / Fail', icon: CheckSquare, hint: 'Scored check' },
  { type: 'yesno', label: 'Yes / No', icon: ToggleLeft, hint: 'Binary answer' },
  { type: 'text', label: 'Short text', icon: Type, hint: 'One line' },
  { type: 'textarea', label: 'Long text', icon: AlignLeft, hint: 'Paragraph' },
  { type: 'number', label: 'Number', icon: Hash, hint: 'Measurement' },
  { type: 'select', label: 'Dropdown', icon: ChevronDown, hint: 'Pick one' },
  { type: 'multiselect', label: 'Multi-select', icon: List, hint: 'Pick many' },
  { type: 'date', label: 'Date', icon: Calendar, hint: 'Calendar' },
  { type: 'rating', label: 'Rating', icon: Star, hint: '1–5 stars' },
  { type: 'photo', label: 'Photo', icon: Camera, hint: 'Camera / gallery' },
  { type: 'signature', label: 'Signature', icon: PenLine, hint: 'Sign on screen' },
]
const iconFor = (t: FieldType) => palette.find((p) => p.type === t)?.icon ?? Type
const labelFor = (t: FieldType) => palette.find((p) => p.type === t)?.label ?? t

export default function FormBuilder() {
  const { id } = useParams()
  const nav = useNavigate()
  const { templates, flows, saveTemplate, publishTemplate } = useStore()
  const original = templates.find((t) => t.id === id)
  const [t, setT] = useState<FormTemplate | undefined>(original)
  const [selected, setSelected] = useState<string | undefined>(original?.fields[1]?.id ?? original?.fields[0]?.id)
  const [mode, setMode] = useState<'build' | 'preview'>('build')
  const [previewAnswers, setPreviewAnswers] = useState<Record<string, unknown>>({})
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }))
  const isDesktop = useMedia('(min-width: 1024px)')
  const [sheetOpen, setSheetOpen] = useState(false)

  if (!t) return <EmptyState icon={<ListChecks />} title="Checklist not found" action={<Link to="/forms"><Button variant="soft">Back</Button></Link>} />

  const dirty = JSON.stringify(t) !== JSON.stringify(original)
  const sel = t.fields.find((f) => f.id === selected)
  const setFields = (fields: FormField[]) => setT({ ...t, fields })
  const updateField = (fid: string, patch: Partial<FormField>) => setFields(t.fields.map((f) => (f.id === fid ? { ...f, ...patch } : f)))

  const add = (type: FieldType) => {
    const f: FormField = { id: uid('q'), type, label: type === 'section' ? 'New section' : `New ${labelFor(type).toLowerCase()} question`, required: type !== 'section' }
    if (type === 'select' || type === 'multiselect') f.options = ['Option 1', 'Option 2']
    if (type === 'passfail') f.weight = 1
    const idx = sel ? t.fields.findIndex((x) => x.id === sel.id) + 1 : t.fields.length
    const next = [...t.fields]
    next.splice(idx, 0, f)
    setFields(next)
    setSelected(f.id)
    setSheetOpen(true)
  }

  const onDragEnd = (e: DragEndEvent) => {
    if (!e.over || e.active.id === e.over.id) return
    const from = t.fields.findIndex((f) => f.id === e.active.id)
    const to = t.fields.findIndex((f) => f.id === e.over!.id)
    setFields(arrayMove(t.fields, from, to))
  }

  const save = () => { saveTemplate({ ...t, status: 'draft' }); setT({ ...t, status: 'draft' }); toast.success('Draft saved') }
  const publish = () => {
    if (!t.name.trim()) return toast.error('Give the checklist a name first.')
    saveTemplate(t)
    publishTemplate(t.id)
    toast.success('Published · new visits will use this version')
    nav('/forms')
  }

  const fieldSettings = sel ? <FieldSettings t={t} sel={sel} updateField={updateField} /> : null

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Link to="/forms" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-[var(--fg)]"><ArrowLeft size={16} />All checklists</Link>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Tabs value={mode} onChange={setMode} tabs={[{ id: 'build', label: 'Build' }, { id: 'preview', label: 'Preview' }]} />
          <Button variant="soft" icon={<Save size={16} />} onClick={save} disabled={!dirty}>Save draft</Button>
          <Button icon={<Rocket size={16} />} onClick={publish}>Publish v{t.status === 'draft' && t.version === 0 ? 1 : t.version + 1}</Button>
        </div>
      </div>

      <Glass strong className="mb-4 grid gap-4 p-5 md:grid-cols-[1fr_200px_260px]">
        <div className="min-w-0">
          <input id="tpl-name" aria-label="Checklist name" value={t.name} onChange={(e) => setT({ ...t, name: e.target.value })} className="w-full bg-transparent text-2xl font-extrabold tracking-tight outline-none" />
          <input id="tpl-desc" aria-label="Description" value={t.description} placeholder="Add a short description for inspectors" onChange={(e) => setT({ ...t, description: e.target.value })} className="mt-1 w-full bg-transparent text-sm text-muted outline-none" />
        </div>
        <div><Label htmlFor="tpl-cat">Category</Label><Input id="tpl-cat" value={t.category} onChange={(e) => setT({ ...t, category: e.target.value })} /></div>
        <div>
          <Label htmlFor="tpl-flow">Approval flow</Label>
          <Select id="tpl-flow" value={t.approvalFlowId} onChange={(e) => setT({ ...t, approvalFlowId: e.target.value })}>
            {flows.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
          </Select>
        </div>
      </Glass>

      {mode === 'preview' ? (
        <div className="mx-auto max-w-2xl space-y-3">
          <div className="text-center text-xs text-muted">This is how inspectors see the checklist on their phone. Conditional questions appear as you answer.</div>
          {t.fields.filter((f) => isVisible(f, previewAnswers)).map((f) =>
            f.type === 'section' ? <h2 key={f.id} className="px-1 pt-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">{f.label}</h2> : (
              <Glass key={f.id} className="p-4">
                <div className="mb-3 font-semibold">{f.label}{f.required && <span className="text-rose-500">*</span>}{f.help && <span className="block text-xs font-normal text-muted">{f.help}</span>}</div>
                <FieldRenderer field={f} value={previewAnswers[f.id]} onChange={(v) => setPreviewAnswers({ ...previewAnswers, [f.id]: v })} />
              </Glass>
            ))}
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)_300px]">
          <Glass className="h-fit p-3 lg:sticky lg:top-24">
            <div className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Add field<span className="lg:hidden"> · swipe for more</span></div>
            {/* Phones/tablets: one swipeable row; desktop: vertical list */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin lg:grid lg:grid-cols-1 lg:overflow-visible lg:pb-0">
              {palette.map((p) => (
                <button key={p.type} onClick={() => add(p.type)} className="flex shrink-0 items-center gap-2.5 rounded-xl px-2.5 py-2 text-left ring-1 ring-black/5 transition hover:bg-brand-500/10 cursor-pointer lg:ring-0 dark:ring-white/10">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/70 text-brand-600 ring-1 ring-black/5 dark:bg-white/10 dark:text-brand-300"><p.icon size={15} /></span>
                  <span className="min-w-0"><span className="block text-sm font-semibold">{p.label}</span><span className="block truncate text-[11px] text-muted">{p.hint}</span></span>
                </button>
              ))}
            </div>
          </Glass>

          <div className="min-w-0">
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
              <SortableContext items={t.fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-2">
                  {t.fields.map((f, i) => (
                    <SortableRow key={f.id} field={f} index={i} active={f.id === selected} onSelect={() => { setSelected(f.id); setSheetOpen(true) }}
                      onDuplicate={() => { const c = { ...f, id: uid('q'), label: `${f.label} (copy)` }; const n = [...t.fields]; n.splice(i + 1, 0, c); setFields(n); setSelected(c.id) }}
                      onDelete={() => { setFields(t.fields.filter((x) => x.id !== f.id)); setSelected(undefined) }} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
            {t.fields.length === 0 && <Glass><EmptyState icon={<ListChecks size={22} />} title="Empty checklist" body="Add fields from the field list." /></Glass>}
          </div>

          {isDesktop && <Glass className="h-fit p-5 lg:sticky lg:top-24">{fieldSettings ?? <div className="py-10 text-center text-sm text-muted">Select a field to edit its settings.</div>}</Glass>}
        </div>
      )}

      {/* Phones/tablets: field settings open in a bottom sheet when a field is tapped */}
      {!isDesktop && (
        <Modal open={sheetOpen && !!sel} onClose={() => setSheetOpen(false)} title={sel ? `Edit ${labelFor(sel.type).toLowerCase()}` : 'Edit field'} footer={<Button onClick={() => setSheetOpen(false)}>Done</Button>}>
          {fieldSettings}
        </Modal>
      )}
    </div>
  )
}

function FieldSettings({ t, sel, updateField }: { t: FormTemplate; sel: FormField; updateField: (fid: string, patch: Partial<FormField>) => void }) {
  return (
              <div className="space-y-4">
                <div className="flex items-center gap-2"><Badge tone="brand">{labelFor(sel.type)}</Badge><span className="font-mono text-[10px] text-muted">{sel.id}</span></div>
                <div><Label htmlFor="p-label">{sel.type === 'section' ? 'Section title' : 'Question'}</Label><Textarea id="p-label" className="min-h-[60px]" value={sel.label} onChange={(e) => updateField(sel.id, { label: e.target.value })} /></div>
                {sel.type !== 'section' && (
                  <>
                    <div><Label htmlFor="p-help">Help text</Label><Input id="p-help" value={sel.help ?? ''} placeholder="Shown under the question" onChange={(e) => updateField(sel.id, { help: e.target.value })} /></div>
                    <div className="flex items-center justify-between"><span className="text-sm font-semibold">Required</span><Toggle id="p-req" label="Required" checked={!!sel.required} onChange={(v) => updateField(sel.id, { required: v })} /></div>
                    {(sel.type === 'passfail' || sel.type === 'yesno') && (
                      <div><Label htmlFor="p-weight" hint="0 = not scored">Score weight</Label><Input id="p-weight" type="number" min={0} max={10} value={sel.weight ?? 0} onChange={(e) => updateField(sel.id, { weight: Number(e.target.value) })} /></div>
                    )}
                    {(sel.type === 'select' || sel.type === 'multiselect') && (
                      <div><Label htmlFor="p-opts" hint="One per line">Options</Label><Textarea id="p-opts" value={(sel.options ?? []).join('\n')} onChange={(e) => updateField(sel.id, { options: e.target.value.split('\n') })} /></div>
                    )}
                    <div className="rounded-xl border border-edge p-3">
                      <div className="mb-2 flex items-center gap-2 text-sm font-semibold"><GitBranch size={14} />Show only if</div>
                      <Select id="p-cond-field" value={sel.showIf?.fieldId ?? ''} onChange={(e) => updateField(sel.id, { showIf: e.target.value ? { fieldId: e.target.value, equals: sel.showIf?.equals ?? 'fail' } : undefined })}>
                        <option value="">Always show</option>
                        {t.fields.filter((f) => f.id !== sel.id && ['passfail', 'yesno', 'select'].includes(f.type)).map((f) => <option key={f.id} value={f.id}>{f.label.slice(0, 48)}</option>)}
                      </Select>
                      {sel.showIf && (() => {
                        const src = t.fields.find((f) => f.id === sel.showIf!.fieldId)
                        const opts = src?.type === 'passfail' ? ['pass', 'fail', 'na'] : src?.type === 'yesno' ? ['yes', 'no'] : src?.options ?? []
                        return (
                          <Select id="p-cond-val" className="mt-2" value={sel.showIf.equals} onChange={(e) => updateField(sel.id, { showIf: { ...sel.showIf!, equals: e.target.value } })}>
                            {opts.map((o) => <option key={o} value={o}>equals “{o}”</option>)}
                          </Select>
                        )
                      })()}
                    </div>
                  </>
                )}
                <div className="rounded-xl bg-black/5 p-3 dark:bg-white/5">
                  <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-muted"><Eye size={12} />Live preview</div>
                  {sel.type === 'section' ? <div className="text-xs font-bold uppercase tracking-widest text-brand-700 dark:text-brand-300">{sel.label}</div> : <FieldRenderer field={sel} value={undefined} onChange={() => {}} disabled={sel.type === 'signature'} />}
                </div>
              </div>
  )
}

function SortableRow({ field: f, index, active, onSelect, onDuplicate, onDelete }: { field: FormField; index: number; active: boolean; onSelect: () => void; onDuplicate: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: f.id })
  const Icon = iconFor(f.type)
  return (
    <div ref={setNodeRef} style={{ transform: CSS.Transform.toString(transform), transition }} className={cn(isDragging && 'z-10 opacity-80')}>
      <div
        onClick={onSelect}
        className={cn(
          'group flex cursor-pointer items-center gap-3 rounded-2xl border px-3 py-3 transition',
          f.type === 'section' ? 'mt-3 border-transparent bg-transparent' : 'glass',
          active ? 'border-brand-400 ring-4 ring-brand-400/15' : 'border-transparent',
        )}
      >
        <button aria-label="Drag to reorder" className="cursor-grab touch-none text-muted opacity-50 hover:opacity-100 active:cursor-grabbing" {...attributes} {...listeners}><GripVertical size={16} /></button>
        <span className={cn('grid h-8 w-8 shrink-0 place-items-center rounded-lg', f.type === 'section' ? 'bg-brand-500 text-white' : 'bg-brand-500/12 text-brand-600 dark:text-brand-300')}><Icon size={15} /></span>
        <div className="min-w-0 flex-1">
          <div className={cn('truncate', f.type === 'section' ? 'text-xs font-bold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300' : 'text-sm font-semibold')}>{f.label}</div>
          {f.type !== 'section' && (
            <div className="mt-0.5 flex flex-wrap gap-1.5 text-[11px] text-muted">
              <span className="font-mono">Q{index}</span><span>· {labelFor(f.type)}</span>
              {f.required && <span className="text-rose-500">· required</span>}
              {f.weight ? <span>· weight {f.weight}</span> : null}
              {f.showIf && <span className="inline-flex items-center gap-0.5 text-violet-500"><GitBranch size={10} />conditional</span>}
            </div>
          )}
        </div>
        {/* Always visible on touch screens; reveal on hover on desktop */}
        <div className="flex transition lg:opacity-0 lg:group-hover:opacity-100 lg:focus-within:opacity-100">
          <IconButton label="Duplicate field" onClick={(e) => { e.stopPropagation(); onDuplicate() }}><Copy size={14} /></IconButton>
          <IconButton label="Delete field" onClick={(e) => { e.stopPropagation(); onDelete() }}><Trash2 size={14} /></IconButton>
        </div>
      </div>
    </div>
  )
}
