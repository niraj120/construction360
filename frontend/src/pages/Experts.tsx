import { Building2, Clock, Copy, Languages, Mail, MessageCircle, Phone, Search, UserPlus, Users2 } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Avatar, Badge, Button, EmptyState, Glass, IconButton, Input, Label, Modal, PageHeader, Select, type Tone } from '@/components/ui'
import { toast } from '@/components/Toast'
import { useCan, useMe, useStore } from '@/lib/store'
import type { Expert } from '@/lib/types'
import { cn, digits, uid } from '@/lib/utils'
import { brand } from '@/lib/brand'

const kindTone: Record<Expert['kind'], Tone> = { internal: 'brand', vendor: 'blue', consultant: 'violet' }

export default function Experts() {
  const me = useMe()
  const { experts, projects, logContact } = useStore()
  const canManage = useCan('experts.manage')
  const [params] = useSearchParams()
  const [project, setProject] = useState(params.get('project') ?? '')
  const [area, setArea] = useState('')
  const [q, setQ] = useState(params.get('q') ?? '')
  const [adding, setAdding] = useState(false)

  const myProjects = projects.filter((p) => me.projectIds.includes(p.id))
  const areas = [...new Set(experts.flatMap((e) => e.expertise))].sort()
  const list = experts
    .filter((e) => e.active)
    .filter((e) => e.projectIds.some((p) => me.projectIds.includes(p)))
    .filter((e) => !project || e.projectIds.includes(project))
    .filter((e) => !area || e.expertise.includes(area))
    .filter((e) => !q || `${e.name} ${e.designation} ${e.organisation} ${e.expertise.join(' ')}`.toLowerCase().includes(q.toLowerCase()))

  const proj = projects.find((p) => p.id === project)
  const waText = (e: Expert) => encodeURIComponent(`Hello ${e.name.split(' ').slice(-1)[0]}, this is ${me.name} from ${brand.company} ${brand.product}${proj ? ` (${proj.name})` : ''}. I need your advice on a site issue.`)

  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); toast.success('Number copied') } catch { toast.info(text) }
  }

  return (
    <>
      <PageHeader eyebrow="Module 5 · Experts" title="Expert Directory" subtitle="Project-wise specialists. Tap to call or message on WhatsApp." actions={canManage && <Button icon={<UserPlus size={16} />} onClick={() => setAdding(true)}>Add expert</Button>} />

      <div className="mb-3 flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {[{ id: '', name: 'All my projects', color: '#0eb09a', code: '' }, ...myProjects].map((p) => (
          <button key={p.id} onClick={() => setProject(p.id)} className={cn('flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer', project === p.id ? 'glass-strong ring-2 ring-brand-400' : 'glass text-muted hover:text-[var(--fg)]')}>
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />{p.name}
          </button>
        ))}
      </div>
      <div className="mb-5 flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <Input id="ex-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, skill or company" className="pl-9" />
        </div>
        <Select id="ex-area" value={area} onChange={(e) => setArea(e.target.value)} className="sm:w-56">
          <option value="">All expertise</option>
          {areas.map((a) => <option key={a}>{a}</option>)}
        </Select>
      </div>

      {list.length === 0 ? <Glass><EmptyState icon={<Users2 size={24} />} title="No experts match" body="Try another project or expertise area." /></Glass> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((e) => (
            <Glass key={e.id} className="flex flex-col p-5">
              <div className="flex items-start gap-4">
                <Avatar name={e.name} size={52} />
                <div className="min-w-0 flex-1">
                  <div className="font-bold leading-tight">{e.name}</div>
                  <div className="text-sm text-muted">{e.designation}</div>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted"><Building2 size={12} /><span className="truncate">{e.organisation}</span><Badge tone={kindTone[e.kind]} className="capitalize">{e.kind}</Badge></div>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">{e.expertise.map((x) => <Badge key={x} tone="gray">{x}</Badge>)}</div>
              <div className="mt-4 space-y-1.5 text-xs text-muted">
                {e.hours && <div className="flex items-center gap-2"><Clock size={12} />{e.hours}</div>}
                {e.languages.length > 0 && <div className="flex items-center gap-2"><Languages size={12} />{e.languages.join(', ')}</div>}
                <div className="flex items-center gap-2"><Phone size={12} /><span className="select-all font-mono">{e.phone}</span><IconButton label="Copy number" className="h-6 w-6" onClick={() => copy(e.phone)}><Copy size={11} /></IconButton></div>
                {e.email && <div className="flex items-center gap-2"><Mail size={12} /><span className="select-all">{e.email}</span></div>}
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {e.projectIds.map((pid) => { const p = projects.find((x) => x.id === pid); return p && <span key={pid} className="rounded-md px-1.5 py-0.5 font-mono text-[10px] font-semibold" style={{ background: `${p.color}22`, color: p.color }}>{p.code}</span> })}
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2 pt-1">
                <a href={`tel:+${digits(e.phone)}`} onClick={() => { logContact(e.id, 'call'); toast.info(`Calling ${e.name}…`) }} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-brand-400 to-brand-600 text-sm font-semibold text-white shadow-[0_8px_24px_-8px] shadow-brand-500/60 transition hover:brightness-110 active:scale-[.98]">
                  <Phone size={16} />Call
                </a>
                <a href={`https://wa.me/${digits(e.whatsapp)}?text=${waText(e)}`} target="_blank" rel="noreferrer" onClick={() => logContact(e.id, 'whatsapp')} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#3ee07a] to-[#1ea952] text-sm font-semibold text-white shadow-[0_8px_24px_-8px] shadow-green-500/60 transition hover:brightness-110 active:scale-[.98]">
                  <MessageCircle size={16} />WhatsApp
                </a>
              </div>
            </Glass>
          ))}
        </div>
      )}
      <AddExpert open={adding} onClose={() => setAdding(false)} />
    </>
  )
}

function AddExpert({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { projects, saveExpert } = useStore()
  const blank = { name: '', designation: '', organisation: '', kind: 'internal' as Expert['kind'], expertise: '', projectIds: [] as string[], phone: '', whatsapp: '', email: '', hours: 'Mon–Sat · 9:00–18:00', languages: 'English, Hindi' }
  const [f, setF] = useState(blank)
  const save = () => {
    if (!f.name || !f.phone || f.projectIds.length === 0) return toast.error('Name, phone and at least one project are required.')
    saveExpert({ id: uid('e'), ...f, whatsapp: f.whatsapp || f.phone, expertise: f.expertise.split(',').map((x) => x.trim()).filter(Boolean), languages: f.languages.split(',').map((x) => x.trim()).filter(Boolean), active: true })
    toast.success('Expert added'); setF(blank); onClose()
  }
  return (
    <Modal open={open} onClose={onClose} title="Add expert" wide footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button onClick={save}>Save expert</Button></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><Label htmlFor="x-name">Full name</Label><Input id="x-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
        <div><Label htmlFor="x-des">Designation</Label><Input id="x-des" value={f.designation} onChange={(e) => setF({ ...f, designation: e.target.value })} /></div>
        <div><Label htmlFor="x-org">Organisation</Label><Input id="x-org" value={f.organisation} onChange={(e) => setF({ ...f, organisation: e.target.value })} /></div>
        <div><Label htmlFor="x-kind">Type</Label><Select id="x-kind" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value as Expert['kind'] })}><option value="internal">Internal</option><option value="vendor">Vendor</option><option value="consultant">Consultant</option></Select></div>
        <div><Label htmlFor="x-phone">Mobile</Label><Input id="x-phone" type="tel" placeholder="+91 …" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
        <div><Label htmlFor="x-wa" hint="If different">WhatsApp</Label><Input id="x-wa" type="tel" value={f.whatsapp} onChange={(e) => setF({ ...f, whatsapp: e.target.value })} /></div>
        <div><Label htmlFor="x-email">Email</Label><Input id="x-email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
        <div><Label htmlFor="x-hours">Available</Label><Input id="x-hours" value={f.hours} onChange={(e) => setF({ ...f, hours: e.target.value })} /></div>
        <div><Label htmlFor="x-exp" hint="Comma separated">Expertise</Label><Input id="x-exp" value={f.expertise} onChange={(e) => setF({ ...f, expertise: e.target.value })} /></div>
        <div><Label htmlFor="x-lang" hint="Comma separated">Languages</Label><Input id="x-lang" value={f.languages} onChange={(e) => setF({ ...f, languages: e.target.value })} /></div>
        <div className="sm:col-span-2">
          <Label>Projects</Label>
          <div className="flex flex-wrap gap-2">
            {projects.map((p) => {
              const on = f.projectIds.includes(p.id)
              return <button key={p.id} type="button" aria-pressed={on} onClick={() => setF({ ...f, projectIds: on ? f.projectIds.filter((x) => x !== p.id) : [...f.projectIds, p.id] })} className={cn('rounded-full border px-3 py-1.5 text-sm font-semibold cursor-pointer', on ? 'border-brand-500 bg-brand-500/15 text-brand-700 dark:text-brand-200' : 'border-edge text-muted')}>{p.name}</button>
            })}
          </div>
        </div>
      </div>
    </Modal>
  )
}
