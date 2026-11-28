import { useState } from 'react'
import { Copy, FilePlus2, FileText, ListChecks, Pencil, Search, Trash2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Badge, Button, EmptyState, Glass, IconButton, Input, PageHeader, StatusPill } from '@/components/ui'
import { toast } from '@/components/Toast'
import { useStore } from '@/lib/store'
import type { FormTemplate } from '@/lib/types'
import { cn, relTime, uid } from '@/lib/utils'

export default function Forms() {
  const { templates, flows, visits, saveTemplate, duplicateTemplate, deleteTemplate } = useStore()
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const cats = [...new Set(templates.map((t) => t.category))].sort()
  const needle = q.trim().toLowerCase()
  const list = templates.filter((t) => (!cat || t.category === cat) && (!needle || `${t.name} ${t.description} ${t.formatNo ?? ''}`.toLowerCase().includes(needle)))

  const create = () => {
    const t: FormTemplate = {
      id: uid('t'), name: 'Untitled checklist', description: '', category: 'General', version: 0, status: 'draft',
      approvalFlowId: flows[0]?.id ?? '', updatedAt: new Date().toISOString(),
      fields: [{ id: uid('q'), type: 'section', label: 'Section 1' }, { id: uid('q'), type: 'passfail', label: 'New check item', required: true, weight: 1 }],
    }
    saveTemplate(t)
    nav(`/forms/${t.id}`)
  }

  return (
    <>
      <PageHeader eyebrow="Quality checklists" title="Checklist Forms" subtitle="Site quality checklists built from the standard QC formats. Published versions are locked; edits create the next version." actions={<Button icon={<FilePlus2 size={16} />} onClick={create}>New checklist</Button>} />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative sm:w-72">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <Input aria-label="Search checklists" placeholder="Search checklists" value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
        </div>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {['', ...cats].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cn('shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold transition cursor-pointer', cat === c ? 'bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow' : 'glass text-muted hover:text-[var(--fg)]')}>
              {c || 'All'} <span className="opacity-70">{c ? templates.filter((t) => t.category === c).length : templates.length}</span>
            </button>
          ))}
        </div>
      </div>
      {list.length === 0 && <Glass><EmptyState icon={<ListChecks size={24} />} title="No checklists found" body="Try a different search term or category." /></Glass>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => {
          const uses = visits.filter((v) => v.templateId === t.id).length
          return (
            <Glass key={t.id} className="group flex flex-col p-5 transition hover:-translate-y-0.5">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-300 to-brand-600 text-white shadow-lg shadow-brand-500/25"><ListChecks size={20} /></span>
                <div className="flex items-center gap-1.5"><StatusPill status={t.status} /><span className="font-mono text-[11px] text-muted">v{t.version}</span></div>
              </div>
              <Link to={`/forms/${t.id}`} className="mt-4 text-lg font-bold hover:underline">{t.name}</Link>
              <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted">{t.description || 'No description yet.'}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone="brand">{t.category}</Badge>
                <Badge>{t.fields.filter((f) => f.type !== 'section').length} items</Badge>
                <Badge>{uses} visits</Badge>
                {t.formatNo && <Badge>{t.formatNo}</Badge>}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-edge pt-3">
                <span className="text-xs text-muted">Edited {relTime(t.updatedAt)}</span>
                <div className="flex">
                  {t.referenceUrl && <a href={t.referenceUrl} target="_blank" rel="noreferrer" aria-label="Original PDF" title="Original PDF" className="grid h-9 w-9 place-items-center rounded-xl text-muted transition hover:bg-black/5 hover:text-[var(--fg)] dark:hover:bg-white/10"><FileText size={15} /></a>}
                  <IconButton label="Edit" onClick={() => nav(`/forms/${t.id}`)}><Pencil size={15} /></IconButton>
                  <IconButton label="Duplicate" onClick={() => { const id = duplicateTemplate(t.id); toast.success('Duplicated'); nav(`/forms/${id}`) }}><Copy size={15} /></IconButton>
                  <IconButton label="Delete" disabled={uses > 0} onClick={() => { deleteTemplate(t.id); toast.success('Checklist deleted') }} className="disabled:opacity-30"><Trash2 size={15} /></IconButton>
                </div>
              </div>
            </Glass>
          )
        })}
      </div>
    </>
  )
}
