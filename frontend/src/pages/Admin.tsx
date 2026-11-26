import { ArrowDown, FolderPlus, Plus, Trash2, UserPlus, Workflow } from 'lucide-react'
import { useState } from 'react'
import { Avatar, Badge, Button, Glass, IconButton, Input, Label, Modal, PageHeader, Select, Tabs, Toggle } from '@/components/ui'
import { toast } from '@/components/Toast'
import { useStore } from '@/lib/store'
import type { ApprovalFlow, DocModule, Permission, RoleId, User } from '@/lib/types'
import { cn, uid } from '@/lib/utils'

type Tab = 'users' | 'roles' | 'flows' | 'modules' | 'masters'

const permLabels: Record<Permission, string> = {
  'forms.manage': 'Build & edit checklists',
  'visits.assign': 'Schedule site visits',
  'visits.fill': 'Fill & submit checklists',
  'visits.approve': 'Approve site visits',
  'content.upload': 'Upload documents & media',
  'content.approve': 'Approve content',
  'experts.manage': 'Manage expert directory',
  'admin.manage': 'Users, roles & settings',
  'reports.view': 'Dashboards & reports',
}

export default function Admin() {
  const [tab, setTab] = useState<Tab>('users')
  return (
    <>
      <PageHeader eyebrow="Configuration" title="Settings" subtitle="Everything here is configurable without code: users, roles, approval flows, modules and master data." />
      <div className="mb-5">
        <Tabs value={tab} onChange={setTab} tabs={[
          { id: 'users', label: 'Users' }, { id: 'roles', label: 'Roles & permissions' }, { id: 'flows', label: 'Approval flows' },
          { id: 'modules', label: 'Document modules' }, { id: 'masters', label: 'Projects & sites' },
        ]} />
      </div>
      {tab === 'users' && <Users />}
      {tab === 'roles' && <Roles />}
      {tab === 'flows' && <Flows />}
      {tab === 'modules' && <Modules />}
      {tab === 'masters' && <Masters />}
    </>
  )
}

function Users() {
  const { users, roles, projects, saveUser } = useStore()
  const [edit, setEdit] = useState<User | null>(null)
  return (
    <>
      <div className="mb-3 flex justify-end"><Button icon={<UserPlus size={16} />} onClick={() => setEdit({ id: uid('u'), name: '', email: '', phone: '', role: 'field', title: '', projectIds: [], active: true })}>Add user</Button></div>
      {/* Phones: one card per user */}
      <div className="space-y-3 sm:hidden">
        {users.map((u) => (
          <Glass key={u.id} className="p-4">
            <div className="flex items-start gap-3">
              <Avatar name={u.name} size={40} />
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{u.name}</div>
                <div className="truncate text-xs text-muted">{u.title}</div>
                <div className="truncate text-xs text-muted">{u.email}</div>
              </div>
              <Toggle label={`${u.name} active`} checked={u.active} onChange={(v) => saveUser({ ...u, active: v })} />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge tone={u.role === 'head' ? 'violet' : u.role === 'approver' ? 'amber' : u.role === 'admin' ? 'blue' : 'brand'}>{roles.find((r) => r.id === u.role)?.name}</Badge>
              {u.projectIds.map((p) => <span key={p} className="font-mono text-[11px] text-muted">{projects.find((x) => x.id === p)?.code}</span>)}
              <Button size="sm" variant="soft" className="ml-auto" onClick={() => setEdit(u)}>Edit</Button>
            </div>
          </Glass>
        ))}
      </div>
      <Glass className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[720px] text-sm">
          <thead><tr className="text-left text-[11px] uppercase tracking-wider text-muted">{['User', 'Role', 'Projects', 'Active', ''].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody className="divide-y divide-[var(--glass-edge)]">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="px-4 py-3"><div className="flex items-center gap-3"><Avatar name={u.name} size={34} /><div><div className="font-semibold">{u.name}</div><div className="text-xs text-muted">{u.title} · {u.email}</div></div></div></td>
                <td className="px-4 py-3"><Badge tone={u.role === 'head' ? 'violet' : u.role === 'approver' ? 'amber' : u.role === 'admin' ? 'blue' : 'brand'}>{roles.find((r) => r.id === u.role)?.name}</Badge></td>
                <td className="px-4 py-3"><div className="flex flex-wrap gap-1">{u.projectIds.map((p) => <span key={p} className="font-mono text-[11px] text-muted">{projects.find((x) => x.id === p)?.code}</span>)}</div></td>
                <td className="px-4 py-3"><Toggle label={`${u.name} active`} checked={u.active} onChange={(v) => saveUser({ ...u, active: v })} /></td>
                <td className="px-4 py-3 text-right"><Button size="sm" variant="ghost" onClick={() => setEdit(u)}>Edit</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Glass>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.name ? `Edit ${edit.name}` : 'Add user'} footer={<><Button variant="ghost" onClick={() => setEdit(null)}>Cancel</Button><Button onClick={() => { if (!edit?.name) return toast.error('Name is required.'); saveUser(edit); setEdit(null); toast.success('User saved') }}>Save</Button></>}>
        {edit && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label htmlFor="u-name">Name</Label><Input id="u-name" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></div>
            <div><Label htmlFor="u-title">Job title</Label><Input id="u-title" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} /></div>
            <div><Label htmlFor="u-email">Email</Label><Input id="u-email" type="email" value={edit.email} onChange={(e) => setEdit({ ...edit, email: e.target.value })} /></div>
            <div><Label htmlFor="u-phone">Mobile</Label><Input id="u-phone" value={edit.phone} onChange={(e) => setEdit({ ...edit, phone: e.target.value })} /></div>
            <div className="sm:col-span-2"><Label htmlFor="u-role">Role</Label><Select id="u-role" value={edit.role} onChange={(e) => setEdit({ ...edit, role: e.target.value as RoleId })}>{roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</Select></div>
            <div className="sm:col-span-2">
              <Label>Projects</Label>
              <div className="flex flex-wrap gap-2">{projects.map((p) => { const on = edit.projectIds.includes(p.id); return <button key={p.id} type="button" aria-pressed={on} onClick={() => setEdit({ ...edit, projectIds: on ? edit.projectIds.filter((x) => x !== p.id) : [...edit.projectIds, p.id] })} className={`rounded-full border px-3 py-1.5 text-sm font-semibold cursor-pointer ${on ? 'border-brand-500 bg-brand-500/15 text-brand-700 dark:text-brand-200' : 'border-edge text-muted'}`}>{p.name}</button> })}</div>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

function Roles() {
  const { roles, togglePermission } = useStore()
  const [mobileRole, setMobileRole] = useState<RoleId>('field')
  const toggle = (r: RoleId, p: Permission) => {
    if (r === 'head' && p === 'admin.manage') return toast.error('The Head must keep settings access.')
    togglePermission(r, p)
  }
  const active = roles.find((r) => r.id === mobileRole)!
  return (
    <>
    {/* Phones: pick a role, then switch its permissions on/off */}
    <div className="sm:hidden">
      <div className="mb-3 flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {roles.map((r) => (
          <button key={r.id} onClick={() => setMobileRole(r.id)} className={cn('shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition cursor-pointer', mobileRole === r.id ? 'bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow' : 'glass text-muted')}>
            {r.name}
          </button>
        ))}
      </div>
      <Glass className="divide-y divide-[var(--glass-edge)]">
        <div className="px-4 py-3 text-xs text-muted">{active.description} · {active.permissions.length} of {Object.keys(permLabels).length} permissions</div>
        {(Object.keys(permLabels) as Permission[]).map((p) => (
          <div key={p} className="flex items-center justify-between gap-4 px-4 py-3">
            <div className="min-w-0"><div className="text-sm font-semibold">{permLabels[p]}</div><div className="font-mono text-[10px] text-muted">{p}</div></div>
            <Toggle label={`${active.name}: ${permLabels[p]}`} checked={active.permissions.includes(p)} onChange={() => toggle(active.id, p)} />
          </div>
        ))}
      </Glass>
    </div>
    <Glass className="hidden overflow-x-auto sm:block">
      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr><th className="px-4 py-3 text-left text-[11px] uppercase tracking-wider text-muted">Capability</th>{roles.map((r) => <th key={r.id} className="px-3 py-3 text-center"><div className="text-sm font-bold">{r.name}</div><div className="text-[10px] font-normal text-muted">{r.permissions.length} permissions</div></th>)}</tr>
        </thead>
        <tbody className="divide-y divide-[var(--glass-edge)]">
          {(Object.keys(permLabels) as Permission[]).map((p) => (
            <tr key={p}>
              <td className="px-4 py-3"><div className="font-semibold">{permLabels[p]}</div><div className="font-mono text-[10px] text-muted">{p}</div></td>
              {roles.map((r) => (
                <td key={r.id} className="px-3 py-3 text-center">
                  <div className="inline-flex"><Toggle label={`${r.name}: ${permLabels[p]}`} checked={r.permissions.includes(p)} onChange={() => toggle(r.id, p)} /></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Glass>
    </>
  )
}

function Flows() {
  const { flows, saveFlow, roles } = useStore()
  const [edit, setEdit] = useState<ApprovalFlow | null>(null)
  return (
    <>
      <div className="mb-3 flex justify-end"><Button icon={<Plus size={16} />} onClick={() => setEdit({ id: uid('f'), name: 'New approval flow', levels: [{ role: 'approver', label: 'Review', slaHours: 24 }] })}>New flow</Button></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {flows.map((f) => (
          <Glass key={f.id} className="p-5">
            <div className="flex items-start justify-between gap-2"><div className="flex items-center gap-2 font-bold"><Workflow size={16} className="text-brand-500" />{f.name}</div><Button size="sm" variant="ghost" onClick={() => setEdit(f)}>Edit</Button></div>
            <ol className="mt-4 space-y-1">
              <li className="rounded-xl bg-black/5 px-3 py-2 text-xs font-semibold dark:bg-white/5">Submitted</li>
              {f.levels.map((l, i) => (
                <li key={i}>
                  <div className="flex justify-center py-0.5 text-muted"><ArrowDown size={12} /></div>
                  <div className="rounded-xl border border-edge px-3 py-2 text-xs"><div className="font-semibold">L{i + 1} · {l.label}</div><div className="text-muted">{roles.find((r) => r.id === l.role)?.name} · SLA {l.slaHours}h</div></div>
                </li>
              ))}
              {f.escalateBelowScore && (<li><div className="flex justify-center py-0.5 text-muted"><ArrowDown size={12} /></div><div className="rounded-xl border border-dashed border-rose-400/60 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">If score &lt; {f.escalateBelowScore}% → Department Head</div></li>)}
            </ol>
          </Glass>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title="Approval flow" wide footer={<><Button variant="ghost" onClick={() => setEdit(null)}>Cancel</Button><Button onClick={() => { saveFlow(edit!); setEdit(null); toast.success('Flow saved') }}>Save flow</Button></>}>
        {edit && (
          <div className="space-y-4">
            <div><Label htmlFor="fl-name">Flow name</Label><Input id="fl-name" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></div>
            {edit.levels.map((l, i) => (
              <div key={i} className="grid items-end gap-3 rounded-2xl border border-edge p-3 sm:grid-cols-[40px_1fr_160px_100px_36px]">
                <div className="grid h-10 place-items-center rounded-xl bg-brand-500/15 font-mono text-sm font-bold text-brand-700 dark:text-brand-300">L{i + 1}</div>
                <div><Label htmlFor={`fl-l-${i}`}>Step label</Label><Input id={`fl-l-${i}`} value={l.label} onChange={(e) => setEdit({ ...edit, levels: edit.levels.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)) })} /></div>
                <div><Label htmlFor={`fl-r-${i}`}>Approver role</Label><Select id={`fl-r-${i}`} value={l.role} onChange={(e) => setEdit({ ...edit, levels: edit.levels.map((x, j) => (j === i ? { ...x, role: e.target.value as RoleId } : x)) })}>{roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</Select></div>
                <div><Label htmlFor={`fl-s-${i}`}>SLA (h)</Label><Input id={`fl-s-${i}`} type="number" value={l.slaHours} onChange={(e) => setEdit({ ...edit, levels: edit.levels.map((x, j) => (j === i ? { ...x, slaHours: +e.target.value } : x)) })} /></div>
                <IconButton label="Remove level" disabled={edit.levels.length === 1} onClick={() => setEdit({ ...edit, levels: edit.levels.filter((_, j) => j !== i) })}><Trash2 size={15} /></IconButton>
              </div>
            ))}
            <Button variant="soft" icon={<Plus size={16} />} onClick={() => setEdit({ ...edit, levels: [...edit.levels, { role: 'head', label: 'Head approval', slaHours: 48 }] })}>Add level</Button>
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-edge p-3">
              <div><div className="text-sm font-semibold">Escalate low scores to the Head</div><div className="text-xs text-muted">Adds a Head approval step when the inspection score is below the threshold</div></div>
              <div className="flex items-center gap-2">
                {edit.escalateBelowScore !== undefined && <Input id="fl-esc" type="number" className="w-20" value={edit.escalateBelowScore} onChange={(e) => setEdit({ ...edit, escalateBelowScore: +e.target.value })} />}
                <Toggle label="Escalate low scores" checked={edit.escalateBelowScore !== undefined} onChange={(v) => setEdit({ ...edit, escalateBelowScore: v ? 70 : undefined })} />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  )
}

function Modules() {
  const { docModules, saveDocModule, flows } = useStore()
  const [edit, setEdit] = useState<DocModule | null>(null)
  return (
    <>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm text-muted">Methodology and Formats run on the same document engine. Add more document modules here (for example “Drawings”) without new development.</p>
        <Button icon={<FolderPlus size={16} />} onClick={() => setEdit({ id: `dm${Date.now()}`, slug: '', name: '', description: '', icon: 'folder', categories: ['General'], approvalFlowId: flows[0]?.id ?? '', enabled: true })}>New module</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {docModules.map((m) => (
          <Glass key={m.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div><div className="font-bold">{m.name}</div><div className="font-mono text-[11px] text-muted">/docs/{m.slug}</div></div>
              <div className="flex items-center gap-2"><Toggle label={`Enable ${m.name}`} checked={m.enabled} onChange={(v) => saveDocModule({ ...m, enabled: v })} /><Button size="sm" variant="ghost" onClick={() => setEdit(m)}>Edit</Button></div>
            </div>
            <p className="mt-2 text-sm text-muted">{m.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{m.categories.map((c) => <Badge key={c}>{c}</Badge>)}</div>
          </Glass>
        ))}
      </div>
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.name || 'New document module'} footer={<><Button variant="ghost" onClick={() => setEdit(null)}>Cancel</Button><Button onClick={() => {
        if (!edit?.name) return toast.error('Name is required.')
        const slug = edit.slug || edit.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
        saveDocModule({ ...edit, slug, categories: edit.categories.map((c) => c.trim()).filter(Boolean) }); setEdit(null); toast.success('Module saved · it now appears in the menu')
      }}>Save module</Button></>}>
        {edit && (
          <div className="space-y-4">
            <div><Label htmlFor="m-name">Menu name</Label><Input id="m-name" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></div>
            <div><Label htmlFor="m-desc">Description</Label><Input id="m-desc" value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></div>
            <div><Label htmlFor="m-icon">Icon</Label><Select id="m-icon" value={edit.icon} onChange={(e) => setEdit({ ...edit, icon: e.target.value as DocModule['icon'] })}><option value="book">Book</option><option value="ruler">Ruler</option><option value="file">File stack</option><option value="folder">Folder</option></Select></div>
            <div><Label htmlFor="m-cats" hint="One per line">Categories</Label><textarea id="m-cats" className="min-h-[120px] w-full rounded-xl border border-edge bg-white/60 p-3 text-sm dark:bg-white/5" value={edit.categories.join('\n')} onChange={(e) => setEdit({ ...edit, categories: e.target.value.split('\n') })} /></div>
            <div><Label htmlFor="m-flow">Approval flow before publishing</Label><Select id="m-flow" value={edit.approvalFlowId} onChange={(e) => setEdit({ ...edit, approvalFlowId: e.target.value })}>{flows.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}</Select></div>
          </div>
        )}
      </Modal>
    </>
  )
}

function Masters() {
  const { projects, sites, saveProject, saveSite } = useStore()
  const [np, setNp] = useState({ code: '', name: '', location: '' })
  const [ns, setNs] = useState({ projectId: projects[0]?.id ?? '', name: '', address: '' })
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Glass className="p-5">
        <div className="mb-3 font-bold">Projects</div>
        <ul className="divide-y divide-[var(--glass-edge)]">
          {projects.map((p) => <li key={p.id} className="flex items-center gap-3 py-2.5"><span className="h-3 w-3 rounded-full" style={{ background: p.color }} /><span className="w-16 font-mono text-xs">{p.code}</span><span className="flex-1 font-semibold">{p.name}</span><span className="text-xs text-muted">{p.location}</span></li>)}
        </ul>
        <div className="mt-3 grid gap-2 sm:grid-cols-[90px_1fr_1fr_auto]">
          <Input id="np-code" placeholder="Code" value={np.code} onChange={(e) => setNp({ ...np, code: e.target.value })} />
          <Input id="np-name" placeholder="Project name" value={np.name} onChange={(e) => setNp({ ...np, name: e.target.value })} />
          <Input id="np-loc" placeholder="City" value={np.location} onChange={(e) => setNp({ ...np, location: e.target.value })} />
          <Button onClick={() => { if (!np.name) return; saveProject({ id: uid('p'), ...np, color: `hsl(${Math.floor(Math.random() * 360)} 70% 50%)` }); setNp({ code: '', name: '', location: '' }); toast.success('Project added') }}>Add</Button>
        </div>
      </Glass>
      <Glass className="p-5">
        <div className="mb-3 font-bold">Sites</div>
        <ul className="divide-y divide-[var(--glass-edge)]">
          {sites.map((s) => <li key={s.id} className="flex items-center gap-3 py-2.5"><span className="w-16 font-mono text-xs">{projects.find((p) => p.id === s.projectId)?.code}</span><span className="flex-1 font-semibold">{s.name}</span><span className="text-xs text-muted">{s.address}</span></li>)}
        </ul>
        <div className="mt-3 grid gap-2 sm:grid-cols-[120px_1fr_1fr_auto]">
          <Select id="ns-proj" value={ns.projectId} onChange={(e) => setNs({ ...ns, projectId: e.target.value })}>{projects.map((p) => <option key={p.id} value={p.id}>{p.code}</option>)}</Select>
          <Input id="ns-name" placeholder="Site name" value={ns.name} onChange={(e) => setNs({ ...ns, name: e.target.value })} />
          <Input id="ns-addr" placeholder="Address" value={ns.address} onChange={(e) => setNs({ ...ns, address: e.target.value })} />
          <Button onClick={() => { if (!ns.name) return; saveSite({ id: uid('s'), ...ns }); setNs({ ...ns, name: '', address: '' }); toast.success('Site added') }}>Add</Button>
        </div>
      </Glass>
    </div>
  )
}
