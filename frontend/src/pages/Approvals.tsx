import { BadgeCheck, ChevronRight, CornerUpLeft, FileText, Inbox, PlayCircle } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Badge, Button, EmptyState, Glass, PageHeader, ScoreRing, Tabs } from '@/components/ui'
import { toast } from '@/components/Toast'
import { useLookups, usePending } from '@/lib/selectors'
import { levelsForVisit, useStore } from '@/lib/store'
import { fmtDateTime, relTime } from '@/lib/utils'

type Tab = 'visits' | 'docs' | 'media'

export default function Approvals() {
  const pending = usePending()
  const store = useStore()
  const L = useLookups()
  const [tab, setTab] = useState<Tab>('visits')

  return (
    <>
      <PageHeader eyebrow="Approval engine" title="Approvals" subtitle="Everything waiting for your decision, oldest first." />
      <div className="mb-4">
        <Tabs value={tab} onChange={setTab} tabs={[
          { id: 'visits', label: 'Site visits', count: pending.visits.length },
          { id: 'docs', label: 'Documents', count: pending.docs.length },
          { id: 'media', label: 'Training media', count: pending.media.length },
        ]} />
      </div>

      <Glass className="overflow-hidden">
        {tab === 'visits' && (pending.visits.length === 0 ? <Empty /> : (
          <ul className="divide-y divide-[var(--glass-edge)]">
            {pending.visits.map((v) => {
              const lvl = levelsForVisit(store, v)[v.currentLevel]
              const u = L.user(v.assigneeId)
              return (
                <li key={v.id}>
                  <Link to={`/inspections/${v.id}`} className="group flex items-center gap-4 px-5 py-4 hover:bg-white/40 dark:hover:bg-white/5">
                    <ScoreRing value={v.score} size={46} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold">{L.template(v.templateId)?.name}</span>
                        <Badge tone={lvl?.role === 'head' ? 'rose' : 'amber'}>Level {v.currentLevel + 1}: {lvl?.label}</Badge>
                      </div>
                      <div className="mt-0.5 text-xs text-muted">{L.site(v.siteId)?.name} · {L.project(v.projectId)?.name} · submitted {v.submittedAt && relTime(v.submittedAt)}</div>
                    </div>
                    {u && <div className="hidden items-center gap-2 md:flex"><Avatar name={u.name} size={28} /><span className="text-sm">{u.name}</span></div>}
                    <ChevronRight size={16} className="text-muted" />
                  </Link>
                </li>
              )
            })}
          </ul>
        ))}

        {tab === 'docs' && (pending.docs.length === 0 ? <Empty /> : (
          <ul className="divide-y divide-[var(--glass-edge)]">
            {pending.docs.map((d) => {
              const mod = store.docModules.find((m) => m.id === d.moduleId)
              return (
                <li key={d.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-300"><FileText size={20} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2"><span className="font-semibold">{d.title}</span>{d.code && <span className="font-mono text-[11px] text-muted">{d.code}</span>}<Badge tone="blue">{mod?.name}</Badge></div>
                    <div className="mt-0.5 text-xs text-muted">{d.category} · v{d.version} · by {L.user(d.ownerId)?.name} · {fmtDateTime(d.updatedAt)}</div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="soft" icon={<CornerUpLeft size={14} />} onClick={() => { store.actOnDoc(d.id, 'sent_back', 'Please revise'); toast.info('Sent back to draft') }}>Send back</Button>
                    <Button size="sm" variant="success" icon={<BadgeCheck size={14} />} onClick={() => { store.actOnDoc(d.id, 'approved'); toast.success(`${d.title} published`) }}>Approve &amp; publish</Button>
                  </div>
                </li>
              )
            })}
          </ul>
        ))}

        {tab === 'media' && (pending.media.length === 0 ? <Empty /> : (
          <ul className="divide-y divide-[var(--glass-edge)]">
            {pending.media.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
                <span className="grid h-11 w-16 place-items-center rounded-xl text-white" style={{ background: `linear-gradient(135deg,hsl(${m.hue} 70% 50%),hsl(${m.hue + 50} 70% 35%))` }}><PlayCircle size={20} /></span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{m.title}</div>
                  <div className="mt-0.5 text-xs text-muted">{m.kind === 'video' ? 'Video' : 'Photo set'} · {m.topic} · by {L.user(m.ownerId)?.name}</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="soft" onClick={() => { store.actOnMedia(m.id, 'sent_back'); toast.info('Sent back to draft') }}>Send back</Button>
                  <Button size="sm" variant="success" icon={<BadgeCheck size={14} />} onClick={() => { store.actOnMedia(m.id, 'approved'); toast.success('Published to Training') }}>Approve</Button>
                </div>
              </li>
            ))}
          </ul>
        ))}
      </Glass>
    </>
  )
}

const Empty = () => <EmptyState icon={<Inbox size={24} />} title="Nothing waiting" body="New submissions that need your decision will appear here." />
