import { Copy, FilePlus2, ListChecks, Pencil, Trash2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Badge, Button, Glass, IconButton, PageHeader, StatusPill } from '@/components/ui'
import { toast } from '@/components/Toast'
import { useStore } from '@/lib/store'
import type { FormTemplate } from '@/lib/types'
import { relTime, uid } from '@/lib/utils'

export default function Forms() {
  const { templates, flows, visits, saveTemplate, duplicateTemplate, deleteTemplate } = useStore()
  const nav = useNavigate()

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
      <PageHeader eyebrow="Configurable forms" title="Form Builder" subtitle="Design inspection checklists. Published versions are locked; edits create the next version." actions={<Button icon={<FilePlus2 size={16} />} onClick={create}>New checklist</Button>} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {templates.map((t) => {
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
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-edge pt-3">
                <span className="text-xs text-muted">Edited {relTime(t.updatedAt)}</span>
                <div className="flex">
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
