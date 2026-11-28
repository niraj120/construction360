import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, BadgeCheck, CalendarClock, CheckCircle2, Circle, CornerUpLeft, FileText, LocateFixed, MapPin, MessageSquareWarning, Phone, Send, User, XCircle } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FieldRenderer, isAnswered, isVisible } from '@/components/FieldRenderer'
import { Avatar, Badge, Button, EmptyState, Glass, ScoreRing, StatusPill, Textarea } from '@/components/ui'
import { toast } from '@/components/Toast'
import { effectiveStatus, useLookups, usePending } from '@/lib/selectors'
import { levelsForVisit, scoreVisit, useMe, useStore } from '@/lib/store'
import { cn, fmtDateTime } from '@/lib/utils'

export default function VisitRunner() {
  const { id } = useParams()
  const nav = useNavigate()
  const me = useMe()
  const store = useStore()
  const { checkIn, saveVisit, submitVisit, actOnVisit } = store
  const L = useLookups()
  const pending = usePending()
  const v = store.visits.find((x) => x.id === id)
  const [comment, setComment] = useState('')
  const [showErrors, setShowErrors] = useState(false)
  const [locating, setLocating] = useState(false)

  if (!v) return <EmptyState icon={<MapPin />} title="Visit not found" action={<Link to="/inspections"><Button variant="soft">Back to visits</Button></Link>} />

  const t = L.template(v.templateId)
  if (!t) return <EmptyState icon={<MapPin />} title="Checklist for this visit no longer exists" body="The template may have been deleted. Reset demo data from the sidebar to restore it." action={<Link to="/inspections"><Button variant="soft">Back to visits</Button></Link>} />
  const site = L.site(v.siteId)
  const project = L.project(v.projectId)
  const assignee = L.user(v.assigneeId)
  const isMine = v.assigneeId === me.id
  const editable = isMine && ['in_progress', 'sent_back'].includes(v.status)
  const needsCheckIn = isMine && v.status === 'scheduled'
  const canDecide = pending.visits.some((x) => x.id === v.id)
  const levels = levelsForVisit(store, v)

  const visible = t.fields.filter((f) => isVisible(f, v.answers))
  const required = visible.filter((f) => f.required && f.type !== 'section')
  const done = required.filter((f) => isAnswered(f, v.answers[f.id])).length
  const pct = required.length ? Math.round((done / required.length) * 100) : 100
  const liveScore = scoreVisit(t, v.answers)

  const setAnswer = (fid: string, val: unknown) => saveVisit(v.id, { ...v.answers, [fid]: val }, v.notes)
  const setNote = (fid: string, val: string) => saveVisit(v.id, v.answers, { ...v.notes, [fid]: val })

  const doCheckIn = () => {
    setLocating(true)
    const finish = (coords?: { lat: number; lng: number }) => { checkIn(v.id, coords); setLocating(false); toast.success(coords ? 'Checked in with location' : 'Checked in (location unavailable)') }
    if (!navigator.geolocation) return finish()
    navigator.geolocation.getCurrentPosition(
      (p) => finish({ lat: +p.coords.latitude.toFixed(5), lng: +p.coords.longitude.toFixed(5) }),
      () => finish(),
      { timeout: 6000 },
    )
  }

  const submit = () => {
    if (done < required.length) { setShowErrors(true); toast.error(`${required.length - done} required item(s) still empty`); return }
    submitVisit(v.id)
    toast.success('Submitted for approval')
    nav('/inspections')
  }

  const decide = (action: 'approved' | 'sent_back' | 'rejected') => {
    if (action !== 'approved' && !comment.trim()) return toast.error('Add a comment so the inspector knows what to fix.')
    actOnVisit(v.id, action, comment.trim() || undefined)
    toast.success(action === 'approved' ? 'Approved' : action === 'sent_back' ? 'Sent back to inspector' : 'Rejected')
    nav('/approvals')
  }

  const lastSendBack = [...v.history].reverse().find((h) => h.action === 'sent_back')

  return (
    <div className="pb-40 sm:pb-24">
      <button onClick={() => nav(-1)} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-[var(--fg)] cursor-pointer"><ArrowLeft size={16} />Back</button>

      <Glass strong className="relative mb-5 overflow-hidden p-5 sm:p-6">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl" style={{ background: project?.color }} />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">{t.category}</Badge>
              <StatusPill status={effectiveStatus(v)} />
              <span className="font-mono text-[11px] text-muted">Form v{v.templateVersion}</span>
            </div>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">{t.name}</h1>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{site?.name}, {site?.address} · {project?.name}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarClock size={14} />Due {fmtDateTime(v.dueDate)}</span>
              <span className="inline-flex items-center gap-1.5"><User size={14} />{assignee?.name}</span>
              {t.referenceUrl && <a href={t.referenceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline dark:text-brand-300"><FileText size={14} />Original checklist{t.formatNo ? ` · ${t.formatNo}` : ''}</a>}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[11px] font-semibold text-muted">{v.status === 'in_progress' ? 'Live score' : 'Score'}</div>
              <div className="text-xs text-muted">{done}/{required.length} required</div>
            </div>
            <ScoreRing value={v.score ?? liveScore} size={60} />
          </div>
        </div>
        {(editable || v.status === 'in_progress') && (
          <div className="relative mt-5 h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-300 to-brand-600" animate={{ width: `${pct}%` }} />
          </div>
        )}
      </Glass>

      {v.status === 'sent_back' && lastSendBack && (
        <div className="mb-5 flex gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
          <MessageSquareWarning size={20} className="shrink-0 text-rose-500" />
          <div><div className="text-sm font-bold">Sent back by {L.user(lastSendBack.by)?.name}</div><div className="text-sm">{lastSendBack.comment}</div></div>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          {needsCheckIn ? (
            <Glass className="p-8 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-300"><LocateFixed size={28} /></div>
              <div className="mt-4 text-lg font-bold">Check in at site to begin</div>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted">We record your location and time so the visit can be verified. The checklist has {t.fields.filter((f) => f.type !== 'section').length} items.</p>
              <Button size="lg" className="mt-5" onClick={doCheckIn} disabled={locating} icon={<LocateFixed size={18} />}>{locating ? 'Getting location…' : 'Check in now'}</Button>
            </Glass>
          ) : (
            visible.map((f, i) => {
              if (f.type === 'section') return <h2 key={f.id} className={cn('px-1 pt-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300', i === 0 && 'pt-0')}>{f.label}</h2>
              const missing = showErrors && f.required && !isAnswered(f, v.answers[f.id])
              const failed = v.answers[f.id] === 'fail' || v.answers[f.id] === 'no'
              return (
                <motion.div layout key={f.id}>
                  <Glass className={cn('p-4 sm:p-5', missing && 'ring-2 ring-rose-500/60', failed && 'ring-1 ring-rose-500/30')}>
                    <label htmlFor={`f-${f.id}`} className="mb-3 block">
                      <span className="font-semibold">{f.label}{f.required && <span className="ml-0.5 text-rose-500">*</span>}</span>
                      {f.weight ? <span className="ml-2 font-mono text-[10px] text-muted">weight {f.weight}</span> : null}
                      {f.help && <span className="mt-0.5 block text-xs text-muted">{f.help}</span>}
                    </label>
                    <FieldRenderer field={f} value={v.answers[f.id]} onChange={(val) => setAnswer(f.id, val)} disabled={!editable} />
                    <AnimatePresence>
                      {(failed || v.notes[f.id]) && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="mt-3 space-y-2 rounded-xl bg-rose-500/5 p-3">
                            <Textarea id={`note-${f.id}`} disabled={!editable} placeholder="Describe the observation and action taken" value={v.notes[f.id] ?? ''} onChange={(e) => setNote(f.id, e.target.value)} className="min-h-[64px] bg-white/70" />
                            {editable && <Link to={`/experts?project=${v.projectId}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 dark:text-brand-300"><Phone size={12} />Ask a project expert</Link>}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Glass>
                </motion.div>
              )
            })
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Glass className="p-5">
            <div className="mb-4 font-bold">Approval path</div>
            <ol className="space-y-4">
              <Step done={!!v.submittedAt} label="Submitted by inspector" sub={v.submittedAt ? fmtDateTime(v.submittedAt) : 'Not yet'} />
              {levels.map((l, i) => {
                const st = v.status === 'rejected' && i === v.currentLevel ? 'rejected' : i < v.currentLevel || v.status === 'approved' ? 'done' : i === v.currentLevel && v.status === 'submitted' ? 'current' : 'todo'
                return <Step key={i} done={st === 'done'} current={st === 'current'} rejected={st === 'rejected'} label={l.label} sub={`${l.role === 'head' ? 'Department Head' : 'Approver'} · SLA ${l.slaHours}h`} />
              })}
            </ol>
          </Glass>
          {v.checkIn && (
            <Glass className="p-5 text-sm">
              <div className="mb-2 font-bold">Check-in</div>
              <div className="text-muted">{fmtDateTime(v.checkIn.at)}</div>
              {v.checkIn.lat && <div className="mt-1 font-mono text-xs">{v.checkIn.lat}, {v.checkIn.lng}</div>}
            </Glass>
          )}
          <Glass className="p-5">
            <div className="mb-3 font-bold">Activity</div>
            <ul className="space-y-3">
              {[...v.history].reverse().map((h, i) => {
                const u = L.user(h.by)
                return (
                  <li key={i} className="flex gap-3">
                    <Avatar name={u?.name ?? '?'} size={28} />
                    <div className="min-w-0 text-sm">
                      <div><span className="font-semibold">{u?.name}</span> <span className="text-muted">{h.action.replace('_', ' ')}{h.level ? ` · L${h.level}` : ''}</span></div>
                      {h.comment && <div className="mt-0.5 rounded-lg bg-black/5 px-2 py-1 text-xs dark:bg-white/5">{h.comment}</div>}
                      <div className="text-[11px] text-muted">{fmtDateTime(h.at)}</div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Glass>
        </aside>
      </div>

      {(editable || canDecide) && (
        <div className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-30 lg:bottom-4 lg:left-[calc(var(--rail)+0.75rem)] lg:right-6">
          <Glass strong className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-2 p-3">
            {editable && (
              <>
                <div className="hidden flex-1 text-sm text-muted sm:block">Changes save automatically · {pct}% complete</div>
                <Button variant="soft" className="flex-1 sm:flex-none" onClick={() => toast.success('Draft saved')}>Save draft</Button>
                <Button className="flex-[2] sm:flex-none" onClick={submit} icon={<Send size={16} />}>Submit<span className="hidden sm:inline">&nbsp;for approval</span></Button>
              </>
            )}
            {canDecide && (
              <>
                <input id="decision-comment" value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Comment (required to send back or reject)" className="h-11 min-w-0 basis-full rounded-xl border border-edge bg-white/60 px-3 text-base outline-none focus:border-brand-400 sm:h-10 sm:flex-1 sm:basis-auto sm:text-sm dark:bg-white/5" />
                <Button variant="soft" className="flex-1 px-2 sm:flex-none sm:px-4" icon={<CornerUpLeft size={16} />} onClick={() => decide('sent_back')}>Send back</Button>
                <Button variant="danger" className="flex-1 px-2 sm:flex-none sm:px-4" icon={<XCircle size={16} />} onClick={() => decide('rejected')}>Reject</Button>
                <Button variant="success" className="flex-1 px-2 sm:flex-none sm:px-4" icon={<BadgeCheck size={16} />} onClick={() => decide('approved')}>Approve</Button>
              </>
            )}
          </Glass>
        </div>
      )}
    </div>
  )
}

const Step = ({ done, current, rejected, label, sub }: { done?: boolean; current?: boolean; rejected?: boolean; label: string; sub: string }) => (
  <li className="flex gap-3">
    {rejected ? <XCircle size={20} className="shrink-0 text-rose-500" /> : done ? <CheckCircle2 size={20} className="shrink-0 text-emerald-500" /> : current ? <span className="relative grid h-5 w-5 shrink-0 place-items-center"><span className="absolute h-5 w-5 animate-ping rounded-full bg-amber-400/40" /><Circle size={20} className="fill-amber-400 text-amber-400" /></span> : <Circle size={20} className="shrink-0 text-muted opacity-40" />}
    <div><div className={cn('text-sm font-semibold', !done && !current && 'text-muted')}>{label}</div><div className="text-xs text-muted">{sub}</div></div>
  </li>
)
