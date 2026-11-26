import { AlertTriangle, BadgeCheck, CalendarClock, ClipboardCheck, Gauge, MapPin, PlayCircle } from 'lucide-react'
import { ModuleTiles } from '@/components/ModuleTiles'
import { BrandBanner } from '@/components/BrandBanner'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Badge, Button, Glass, ScoreRing, Stat, StatusPill } from '@/components/ui'
import { effectiveStatus, isOverdue, useLookups, usePending } from '@/lib/selectors'
import { useMe, useStore } from '@/lib/store'
import { fmtDateTime } from '@/lib/utils'

const tip = {
  contentStyle: { background: 'var(--glass-strong)', border: '1px solid var(--glass-border)', borderRadius: 12, backdropFilter: 'blur(12px)', color: 'var(--fg)', fontSize: 12 },
  labelStyle: { color: 'var(--muted)' },
}

const HeroText = ({ title, subtitle, action }: { title: string; subtitle: string; action?: React.ReactNode }) => (
  <div className="flex flex-wrap items-end justify-between gap-4">
    <div className="min-w-0 max-w-xl">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand-200/90">
        {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
      </div>
      <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl" style={{ textShadow: '0 2px 16px rgba(0,0,0,.4)' }}>{title}</h1>
      <p className="mt-1 text-sm text-white/80">{subtitle}</p>
    </div>
    {action}
  </div>
)

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
}

export default function Dashboard() {
  const me = useMe()
  return me.role === 'field' ? <FieldHome /> : <HeadDashboard />
}

function HeadDashboard() {
  const me = useMe()
  const visits = useStore((s) => s.visits)
  const projects = useStore((s) => s.projects)
  const pending = usePending()
  const L = useLookups()

  const stats = useMemo(() => {
    const scored = visits.filter((v) => v.score !== undefined)
    const avg = scored.length ? Math.round(scored.reduce((a, v) => a + (v.score ?? 0), 0) / scored.length) : 0
    const overdue = visits.filter(isOverdue).length
    const done = visits.filter((v) => ['submitted', 'approved', 'rejected'].includes(v.status)).length
    const byProject = projects.map((p) => {
      const pv = scored.filter((v) => v.projectId === p.id)
      return { name: p.code, score: pv.length ? Math.round(pv.reduce((a, v) => a + (v.score ?? 0), 0) / pv.length) : 0, color: p.color }
    })
    const weeks = [...Array(6)].map((_, i) => {
      const end = Date.now() - (5 - i) * 7 * 864e5
      const start = end - 7 * 864e5
      const wk = scored.filter((v) => { const t = new Date(v.submittedAt ?? v.dueDate).getTime(); return t > start && t <= end })
      return { week: i === 5 ? 'This wk' : `W-${5 - i}`, visits: wk.length, score: wk.length ? Math.round(wk.reduce((a, v) => a + (v.score ?? 0), 0) / wk.length) : null }
    })
    const statusCounts = [
      { name: 'Approved', value: visits.filter((v) => v.status === 'approved').length, color: '#10b981' },
      { name: 'Under review', value: visits.filter((v) => v.status === 'submitted').length, color: '#f59e0b' },
      { name: 'Scheduled', value: visits.filter((v) => v.status === 'scheduled' && !isOverdue(v)).length, color: '#0ea5e9' },
      { name: 'Overdue', value: overdue, color: '#f43f5e' },
      { name: 'Sent back', value: visits.filter((v) => v.status === 'sent_back').length, color: '#a855f7' },
    ].filter((x) => x.value)
    return { avg, overdue, done, byProject, weeks, statusCounts }
  }, [visits, projects])

  const lowScores = visits.filter((v) => (v.score ?? 100) < 70).sort((a, b) => (a.score ?? 0) - (b.score ?? 0)).slice(0, 4)
  const recent = [...visits].filter((v) => v.submittedAt).sort((a, b) => +new Date(b.submittedAt!) - +new Date(a.submittedAt!)).slice(0, 5)

  return (
    <>
      <BrandBanner>
        <HeroText title={`${greeting()}, ${me.name.split(' ')[0]}`} subtitle="Here's how quality inspections are tracking across your projects." action={
          <Link to="/approvals"><Button icon={<BadgeCheck size={16} />}>Review {pending.total} pending</Button></Link>
        } />
      </BrandBanner>
      <ModuleTiles overlap />

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <Stat label="Avg compliance score" value={`${stats.avg}%`} delta="Across all scored visits" icon={<Gauge size={20} />} />
        <Stat label="Visits completed" value={stats.done} delta={`of ${visits.length} scheduled`} icon={<ClipboardCheck size={20} />} tone="blue" />
        <Stat label="Awaiting your approval" value={pending.total} delta={`${pending.visits.length} visits · ${pending.docs.length + pending.media.length} content`} icon={<BadgeCheck size={20} />} tone="amber" />
        <Stat label="Overdue visits" value={stats.overdue} delta="Past due date, not submitted" icon={<AlertTriangle size={20} />} tone="rose" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Glass className="p-5 xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="font-bold">Compliance trend</div>
              <div className="text-xs text-muted">Average score and visits per week</div>
            </div>
            <Badge tone="brand">Last 6 weeks</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={stats.weeks} margin={{ left: -18, right: 8, top: 6 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a98144" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#a98144" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} vertical={false} />
                <XAxis dataKey="week" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip {...tip} />
                <Area type="monotone" dataKey="score" name="Avg score %" stroke="#a98144" strokeWidth={2.5} fill="url(#g1)" connectNulls isAnimationActive={false} dot={{ r: 3, fill: '#a98144' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Glass>

        <Glass className="p-5">
          <div className="font-bold">Visit status</div>
          <div className="text-xs text-muted">All visits on record</div>
          <div className="relative h-48">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={stats.statusCounts} dataKey="value" innerRadius={56} outerRadius={80} paddingAngle={3} stroke="none" isAnimationActive={false}>
                  {stats.statusCounts.map((s) => <Cell key={s.name} fill={s.color} />)}
                </Pie>
                <Tooltip {...tip} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="text-center"><div className="text-2xl font-extrabold tabular">{visits.length}</div><div className="text-[11px] text-muted">visits</div></div>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
            {stats.statusCounts.map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-xs">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: s.color }} />
                <span className="flex-1 text-muted">{s.name}</span>
                <span className="font-bold tabular">{s.value}</span>
              </div>
            ))}
          </div>
        </Glass>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        <Glass className="p-5">
          <div className="font-bold">Score by project</div>
          <div className="mb-3 text-xs text-muted">Average of scored visits</div>
          <div className="h-56">
            <ResponsiveContainer>
              <BarChart data={stats.byProject} margin={{ left: -18, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" strokeOpacity={0.08} vertical={false} />
                <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: 'var(--muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...tip} cursor={{ fill: 'currentColor', fillOpacity: 0.05 }} />
                <Bar dataKey="score" name="Avg score %" radius={[8, 8, 0, 0]} isAnimationActive={false}>
                  {stats.byProject.map((p) => <Cell key={p.name} fill={p.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Glass>

        <Glass className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <div><div className="font-bold">Needs attention</div><div className="text-xs text-muted">Visits scoring below 70%</div></div>
            <AlertTriangle size={18} className="text-rose-500" />
          </div>
          <div className="space-y-2">
            {lowScores.length === 0 && <div className="py-6 text-center text-sm text-muted">No low-scoring visits.</div>}
            {lowScores.map((v) => (
              <Link to={`/inspections/${v.id}`} key={v.id} className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-black/5 dark:hover:bg-white/5">
                <ScoreRing value={v.score} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{L.site(v.siteId)?.name}</div>
                  <div className="truncate text-xs text-muted">{L.template(v.templateId)?.name} · {L.user(v.assigneeId)?.name}</div>
                </div>
                <StatusPill status={effectiveStatus(v)} />
              </Link>
            ))}
          </div>
        </Glass>

        <Glass className="p-5">
          <div className="mb-3 font-bold">Recent submissions</div>
          <ol className="relative space-y-4 border-l border-edge pl-5">
            {recent.map((v) => (
              <li key={v.id} className="relative">
                <span className="absolute -left-[26px] top-1 h-3 w-3 rounded-full bg-brand-500 ring-4 ring-brand-500/20" />
                <Link to={`/inspections/${v.id}`} className="block hover:underline">
                  <div className="text-sm font-semibold">{L.user(v.assigneeId)?.name} submitted {L.template(v.templateId)?.name}</div>
                </Link>
                <div className="text-xs text-muted">{L.site(v.siteId)?.name} · {fmtDateTime(v.submittedAt)}</div>
              </li>
            ))}
          </ol>
        </Glass>
      </div>

    </>
  )
}

function FieldHome() {
  const me = useMe()
  const visits = useStore((s) => s.visits).filter((v) => v.assigneeId === me.id)
  const media = useStore((s) => s.media)
  const L = useLookups()
  const open = visits.filter((v) => ['scheduled', 'in_progress', 'sent_back'].includes(v.status)).sort((a, b) => +new Date(a.dueDate) - +new Date(b.dueDate))
  const next = open[0]
  const mandatory = media.filter((m) => m.mandatory && m.status === 'published')

  return (
    <>
      <BrandBanner>
        <HeroText title={`${greeting()}, ${me.name.split(' ')[0]}`} subtitle={`You have ${open.length} open visit${open.length === 1 ? '' : 's'} today.`} />
      </BrandBanner>
      <ModuleTiles overlap />
      {next && (
        <Glass strong className="relative overflow-hidden p-6">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-400/30 blur-3xl" />
          <div className="relative">
            <Badge tone={isOverdue(next) ? 'rose' : 'brand'} dot>{isOverdue(next) ? 'Overdue' : 'Up next'}</Badge>
            <div className="mt-3 text-2xl font-extrabold tracking-tight">{L.template(next.templateId)?.name}</div>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} />{L.site(next.siteId)?.name} · {L.project(next.projectId)?.name}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarClock size={14} />Due {fmtDateTime(next.dueDate)}</span>
            </div>
            <Link to={`/inspections/${next.id}`}><Button size="lg" className="mt-5" icon={<ClipboardCheck size={18} />}>{next.status === 'scheduled' ? 'Start visit' : 'Continue visit'}</Button></Link>
          </div>
        </Glass>
      )}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Glass className="p-5">
          <div className="mb-3 flex items-center justify-between"><div className="font-bold">My open visits</div><Link to="/inspections" className="text-xs font-semibold text-brand-600 dark:text-brand-300">View all</Link></div>
          <div className="space-y-1">
            {open.map((v) => (
              <Link key={v.id} to={`/inspections/${v.id}`} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-black/5 dark:hover:bg-white/5">
                <span className="h-9 w-1 rounded-full" style={{ background: L.project(v.projectId)?.color }} />
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold">{L.template(v.templateId)?.name}</div><div className="truncate text-xs text-muted">{L.site(v.siteId)?.name} · {fmtDateTime(v.dueDate)}</div></div>
                <StatusPill status={effectiveStatus(v)} />
              </Link>
            ))}
          </div>
        </Glass>
        <Glass className="p-5">
          <div className="mb-3 font-bold">Mandatory training</div>
          <div className="space-y-2">
            {mandatory.map((m) => (
              <Link key={m.id} to={`/training?play=${m.id}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-black/5 dark:hover:bg-white/5">
                <span className="grid h-12 w-16 place-items-center rounded-lg text-white" style={{ background: `linear-gradient(135deg,hsl(${m.hue} 70% 50%),hsl(${m.hue + 50} 70% 35%))` }}><PlayCircle size={20} /></span>
                <div className="min-w-0"><div className="truncate text-sm font-semibold">{m.title}</div><div className="text-xs text-muted">{m.topic}</div></div>
              </Link>
            ))}
          </div>
        </Glass>
      </div>
    </>
  )
}
