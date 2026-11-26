import { CalendarPlus, ChevronRight, ClipboardList, MapPin, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Button, EmptyState, Glass, Input, Label, Modal, PageHeader, ScoreRing, Select, StatusPill, Tabs } from '@/components/ui'
import { toast } from '@/components/Toast'
import { effectiveStatus, isOverdue, useLookups } from '@/lib/selectors'
import { useCan, useMe, useStore } from '@/lib/store'
import { fmtDateTime } from '@/lib/utils'

type Tab = 'open' | 'review' | 'closed' | 'all'

export default function Inspections() {
  const me = useMe()
  const allVisits = useStore((s) => s.visits)
  const projects = useStore((s) => s.projects)
  const canAssign = useCan('visits.assign')
  const L = useLookups()
  const [tab, setTab] = useState<Tab>('open')
  const [q, setQ] = useState('')
  const [project, setProject] = useState('')
  const [scheduling, setScheduling] = useState(false)

  const mine = me.role === 'field' ? allVisits.filter((v) => v.assigneeId === me.id) : allVisits
  const groups: Record<Tab, typeof mine> = {
    open: mine.filter((v) => ['scheduled', 'in_progress', 'sent_back'].includes(v.status)),
    review: mine.filter((v) => v.status === 'submitted'),
    closed: mine.filter((v) => ['approved', 'rejected'].includes(v.status)),
    all: mine,
  }
  const list = useMemo(
    () =>
      groups[tab]
        .filter((v) => !project || v.projectId === project)
        .filter((v) => !q || `${L.template(v.templateId)?.name} ${L.site(v.siteId)?.name} ${L.user(v.assigneeId)?.name}`.toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => +new Date(a.dueDate) - +new Date(b.dueDate)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tab, q, project, allVisits, me.id],
  )

  return (
    <>
      <PageHeader
        eyebrow="Module 1 · Site inspections"
        title={me.role === 'field' ? 'Checklist' : 'Inspections'}
        subtitle="Scheduled site visits, checklists in progress and their approval status."
        actions={canAssign && <Button icon={<CalendarPlus size={16} />} onClick={() => setScheduling(true)}>Schedule visit</Button>}
      />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Tabs value={tab} onChange={setTab} tabs={[
          { id: 'open', label: 'Open', count: groups.open.length },
          { id: 'review', label: 'In review', count: groups.review.length },
          { id: 'closed', label: 'Closed', count: groups.closed.length },
          { id: 'all', label: 'All', count: groups.all.length },
        ]} />
        <div className="relative ml-auto w-full sm:w-64">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <Input id="visit-search" placeholder="Search site, checklist, person" value={q} onChange={(e) => setQ(e.target.value)} className="pl-9" />
        </div>
        <Select id="visit-project" value={project} onChange={(e) => setProject(e.target.value)} className="w-full sm:w-48">
          <option value="">All projects</option>
          {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </Select>
      </div>

      <Glass className="overflow-hidden">
        {list.length === 0 ? (
          <EmptyState icon={<ClipboardList size={24} />} title="No visits here" body="Visits matching this filter will show up here." />
        ) : (
          <ul className="divide-y divide-[var(--glass-edge)]">
            {list.map((v) => {
              const p = L.project(v.projectId)
              const u = L.user(v.assigneeId)
              return (
                <li key={v.id}>
                  <Link to={`/inspections/${v.id}`} className="group flex items-center gap-4 px-4 py-3.5 transition hover:bg-white/40 dark:hover:bg-white/5 sm:px-5">
                    <span className="hidden h-11 w-1 shrink-0 rounded-full sm:block" style={{ background: p?.color }} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-semibold">{L.template(v.templateId)?.name}</span>
                        <span className="font-mono text-[11px] text-muted">v{v.templateVersion}</span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted">
                        <span className="inline-flex items-center gap-1"><MapPin size={12} />{L.site(v.siteId)?.name}</span>
                        <span>{p?.code}</span>
                        <span className={isOverdue(v) ? 'font-semibold text-rose-500' : ''}>Due {fmtDateTime(v.dueDate)}</span>
                      </div>
                      {/* Phones: status sits under the details so the title gets the full width */}
                      <div className="mt-2 flex items-center gap-2 sm:hidden">
                        <StatusPill status={effectiveStatus(v)} />
                        {v.score !== undefined && <span className="text-xs font-semibold text-muted tabular">Score {v.score}%</span>}
                        {me.role !== 'field' && u && <span className="truncate text-xs text-muted">· {u.name}</span>}
                      </div>
                    </div>
                    {me.role !== 'field' && u && <div className="hidden items-center gap-2 md:flex"><Avatar name={u.name} size={28} /><span className="text-sm">{u.name}</span></div>}
                    <div className="hidden w-12 sm:block"><ScoreRing value={v.score} size={38} /></div>
                    <span className="hidden sm:inline-flex"><StatusPill status={effectiveStatus(v)} /></span>
                    <ChevronRight size={16} className="text-muted transition group-hover:translate-x-0.5" />
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </Glass>
      <ScheduleModal open={scheduling} onClose={() => setScheduling(false)} />
    </>
  )
}

function ScheduleModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { templates, projects, sites, users, scheduleVisit } = useStore()
  const published = templates.filter((t) => t.status === 'published')
  const [f, setF] = useState({ templateId: published[0]?.id ?? '', projectId: projects[0]?.id ?? '', siteId: '', assigneeId: '', dueDate: new Date(Date.now() + 864e5).toISOString().slice(0, 16), repeat: 'none' })
  const projSites = sites.filter((s) => s.projectId === f.projectId)
  const team = users.filter((u) => u.role === 'field' && u.projectIds.includes(f.projectId))
  const siteId = f.siteId || projSites[0]?.id || ''
  const assigneeId = f.assigneeId || team[0]?.id || ''

  const submit = () => {
    if (!f.templateId || !siteId || !assigneeId) return toast.error('Pick a checklist, site and inspector.')
    const count = f.repeat === 'weekly' ? 4 : 1
    for (let i = 0; i < count; i++) {
      const d = new Date(f.dueDate)
      d.setDate(d.getDate() + i * 7)
      scheduleVisit({ templateId: f.templateId, projectId: f.projectId, siteId, assigneeId, dueDate: d.toISOString() })
    }
    toast.success(count > 1 ? `${count} weekly visits scheduled` : 'Visit scheduled')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Schedule a site visit" footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button onClick={submit}>Schedule</Button></>}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="s-tpl">Checklist</Label>
          <Select id="s-tpl" value={f.templateId} onChange={(e) => setF({ ...f, templateId: e.target.value })}>
            {published.map((t) => <option key={t.id} value={t.id}>{t.name} · v{t.version}</option>)}
          </Select>
        </div>
        <div>
          <Label htmlFor="s-proj">Project</Label>
          <Select id="s-proj" value={f.projectId} onChange={(e) => setF({ ...f, projectId: e.target.value, siteId: '', assigneeId: '' })}>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </Select>
        </div>
        <div>
          <Label htmlFor="s-site">Site</Label>
          <Select id="s-site" value={siteId} onChange={(e) => setF({ ...f, siteId: e.target.value })}>
            {projSites.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </Select>
        </div>
        <div>
          <Label htmlFor="s-user">Inspector</Label>
          <Select id="s-user" value={assigneeId} onChange={(e) => setF({ ...f, assigneeId: e.target.value })}>
            {team.length === 0 && <option value="">No field users on this project</option>}
            {team.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
          </Select>
        </div>
        <div>
          <Label htmlFor="s-due">Due</Label>
          <Input id="s-due" type="datetime-local" value={f.dueDate} onChange={(e) => setF({ ...f, dueDate: e.target.value })} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="s-rep">Repeat</Label>
          <Select id="s-rep" value={f.repeat} onChange={(e) => setF({ ...f, repeat: e.target.value })}>
            <option value="none">Does not repeat</option>
            <option value="weekly">Weekly · next 4 weeks</option>
          </Select>
        </div>
      </div>
    </Modal>
  )
}
