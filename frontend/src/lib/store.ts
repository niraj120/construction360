import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import * as seed from './seed'
import type {
  ApprovalEvent,
  ApprovalFlow,
  ApprovalLevel,
  ContactLog,
  DocItem,
  DocModule,
  Expert,
  FormTemplate,
  MediaItem,
  Notification,
  Permission,
  Project,
  Role,
  RoleId,
  Site,
  User,
  Visit,
} from './types'
import { uid } from './utils'

const now = () => new Date().toISOString()

const initialData = () => ({
  roles: seed.seedRoles,
  users: seed.seedUsers,
  projects: seed.seedProjects,
  sites: seed.seedSites,
  flows: seed.seedFlows,
  templates: seed.seedTemplates,
  visits: seed.seedVisits,
  docModules: seed.seedDocModules,
  docs: seed.seedDocs,
  media: seed.seedMedia,
  experts: seed.seedExperts,
  contacts: [] as ContactLog[],
  notifications: seed.seedNotifications,
})

type Data = ReturnType<typeof initialData>

interface Actions {
  currentUserId: string
  switchRole: (role: RoleId) => void
  resetDemo: () => void

  // forms
  saveTemplate: (t: FormTemplate) => void
  publishTemplate: (id: string) => void
  duplicateTemplate: (id: string) => string
  deleteTemplate: (id: string) => void

  // visits
  scheduleVisit: (v: Pick<Visit, 'templateId' | 'projectId' | 'siteId' | 'assigneeId' | 'dueDate'>) => void
  checkIn: (id: string, coords?: { lat: number; lng: number }) => void
  saveVisit: (id: string, answers: Record<string, unknown>, notes: Record<string, string>) => void
  submitVisit: (id: string) => void
  actOnVisit: (id: string, action: 'approved' | 'sent_back' | 'rejected', comment?: string) => void

  // documents
  saveDoc: (d: DocItem) => void
  submitDoc: (id: string) => void
  actOnDoc: (id: string, action: 'approved' | 'sent_back', comment?: string) => void
  archiveDoc: (id: string) => void
  saveDocModule: (m: DocModule) => void

  // media
  saveMedia: (m: MediaItem) => void
  actOnMedia: (id: string, action: 'approved' | 'sent_back') => void
  viewMedia: (id: string) => void

  // experts
  saveExpert: (e: Expert) => void
  logContact: (expertId: string, channel: 'call' | 'whatsapp') => void

  // admin
  togglePermission: (role: RoleId, p: Permission) => void
  saveUser: (u: User) => void
  saveFlow: (f: ApprovalFlow) => void
  saveProject: (p: Project) => void
  saveSite: (s: Site) => void
  markAllRead: () => void
}

export type Store = Data & Actions

const upsert = <T extends { id: string }>(list: T[], item: T) =>
  list.some((x) => x.id === item.id) ? list.map((x) => (x.id === item.id ? item : x)) : [item, ...list]

export const scoreVisit = (t: FormTemplate | undefined, answers: Record<string, unknown>) => {
  if (!t) return undefined
  let earned = 0
  let possible = 0
  for (const f of t.fields) {
    if (!f.weight) continue
    const a = answers[f.id]
    if (a === 'na' || a === undefined) continue
    possible += f.weight
    if (a === 'pass' || a === 'yes') earned += f.weight
  }
  return possible ? Math.round((earned / possible) * 100) : undefined
}

/** Approval levels that apply to a visit, including score-based escalation to the Head. */
export const levelsForVisit = (s: Data, v: Visit): ApprovalLevel[] => {
  const t = s.templates.find((x) => x.id === v.templateId)
  const flow = s.flows.find((f) => f.id === t?.approvalFlowId)
  if (!flow) return []
  const levels = [...flow.levels]
  if (flow.escalateBelowScore && (v.score ?? 100) < flow.escalateBelowScore && !levels.some((l) => l.role === 'head')) {
    levels.push({ role: 'head', label: `Head approval (score < ${flow.escalateBelowScore}%)`, slaHours: 48 })
  }
  return levels
}

export const can = (s: Data & { currentUserId: string }, p: Permission) => {
  const u = s.users.find((x) => x.id === s.currentUserId)
  const r = s.roles.find((x) => x.id === u?.role)
  return !!r?.permissions.includes(p)
}

export const useStore = create<Store>()(
  persist(
    (set, get) => {
      const me = () => get().currentUserId
      const ev = (action: ApprovalEvent['action'], extra: Partial<ApprovalEvent> = {}): ApprovalEvent => ({
        at: now(), by: me(), action, ...extra,
      })
      const notify = (n: Omit<Notification, 'id' | 'at' | 'read'>) =>
        set((s) => ({ notifications: [{ ...n, id: uid('n'), at: now(), read: false }, ...s.notifications] }))

      return {
        ...initialData(),
        currentUserId: 'u1',

        switchRole: (role) => {
          const u = get().users.find((x) => x.role === role && x.active)
          if (u) set({ currentUserId: u.id })
        },
        resetDemo: () => set({ ...initialData(), currentUserId: 'u1' }),

        saveTemplate: (t) => set((s) => ({ templates: upsert(s.templates, { ...t, updatedAt: now() }) })),
        publishTemplate: (id) =>
          set((s) => ({
            templates: s.templates.map((t) =>
              t.id === id ? { ...t, status: 'published', version: t.status === 'draft' && t.version === 0 ? 1 : t.version + 1, updatedAt: now() } : t,
            ),
          })),
        duplicateTemplate: (id) => {
          const src = get().templates.find((t) => t.id === id)!
          const copy: FormTemplate = { ...src, id: uid('t'), name: `${src.name} (copy)`, status: 'draft', version: 0, updatedAt: now() }
          set((s) => ({ templates: [copy, ...s.templates] }))
          return copy.id
        },
        deleteTemplate: (id) => set((s) => ({ templates: s.templates.filter((t) => t.id !== id) })),

        scheduleVisit: (v) => {
          const t = get().templates.find((x) => x.id === v.templateId)
          const visit: Visit = {
            ...v, id: uid('v'), templateVersion: t?.version ?? 1, status: 'scheduled', answers: {}, notes: {},
            currentLevel: 0, history: [ev('created')],
          }
          set((s) => ({ visits: [visit, ...s.visits] }))
          notify({ userRole: 'field', title: 'New visit assigned', body: `${t?.name} due ${new Date(v.dueDate).toLocaleDateString()}`, link: `/inspections/${visit.id}` })
        },
        checkIn: (id, coords) =>
          set((s) => ({
            visits: s.visits.map((v) => (v.id === id ? { ...v, status: 'in_progress', checkIn: { at: now(), ...coords } } : v)),
          })),
        saveVisit: (id, answers, notes) =>
          set((s) => ({
            visits: s.visits.map((v) =>
              v.id === id ? { ...v, answers, notes, status: v.status === 'scheduled' || v.status === 'sent_back' ? 'in_progress' : v.status } : v,
            ),
          })),
        submitVisit: (id) => {
          set((s) => ({
            visits: s.visits.map((v) => {
              if (v.id !== id) return v
              const t = s.templates.find((x) => x.id === v.templateId)
              return { ...v, status: 'submitted', submittedAt: now(), currentLevel: 0, score: scoreVisit(t, v.answers), history: [...v.history, ev('submitted')] }
            }),
          }))
          notify({ userRole: 'approver', title: 'Visit awaiting review', body: 'A site inspection was submitted', link: '/approvals' })
        },
        actOnVisit: (id, action, comment) => {
          const s = get()
          const v = s.visits.find((x) => x.id === id)
          if (!v) return
          const levels = levelsForVisit(s, v)
          const history = [...v.history, ev(action, { level: v.currentLevel + 1, comment })]
          let next: Visit
          if (action === 'approved') {
            const lvl = v.currentLevel + 1
            next = { ...v, history, currentLevel: lvl, status: lvl >= levels.length ? 'approved' : 'submitted' }
            if (lvl < levels.length) notify({ userRole: levels[lvl].role, title: 'Escalated for approval', body: `Score ${v.score ?? '—'}% needs ${levels[lvl].label}`, link: '/approvals' })
          } else {
            next = { ...v, history, status: action === 'sent_back' ? 'sent_back' : 'rejected', currentLevel: 0 }
            notify({ userRole: 'field', title: action === 'sent_back' ? 'Visit sent back' : 'Visit rejected', body: comment || 'See comments', link: `/inspections/${v.id}` })
          }
          set({ visits: s.visits.map((x) => (x.id === id ? next : x)) })
        },

        saveDoc: (d) => set((s) => ({ docs: upsert(s.docs, { ...d, updatedAt: now() }) })),
        submitDoc: (id) => {
          set((s) => ({ docs: s.docs.map((d) => (d.id === id ? { ...d, status: 'review', history: [...d.history, ev('submitted')] } : d)) }))
          notify({ userRole: 'approver', title: 'Document awaiting review', body: get().docs.find((d) => d.id === id)?.title ?? '', link: '/approvals' })
        },
        actOnDoc: (id, action, comment) =>
          set((s) => {
            const target = s.docs.find((d) => d.id === id)
            return {
              docs: s.docs.map((d) => {
                if (d.id === id) return { ...d, status: action === 'approved' ? 'published' : 'draft', updatedAt: now(), history: [...d.history, ev(action, { comment })] }
                if (action === 'approved' && target?.replacesId === d.id) return { ...d, status: 'archived' }
                return d
              }),
            }
          }),
        archiveDoc: (id) => set((s) => ({ docs: s.docs.map((d) => (d.id === id ? { ...d, status: 'archived' } : d)) })),
        saveDocModule: (m) => set((s) => ({ docModules: upsert(s.docModules, m).sort((a, b) => a.id.localeCompare(b.id)) })),

        saveMedia: (m) => set((s) => ({ media: upsert(s.media, { ...m, updatedAt: now() }) })),
        actOnMedia: (id, action) =>
          set((s) => ({ media: s.media.map((m) => (m.id === id ? { ...m, status: action === 'approved' ? 'published' : 'draft' } : m)) })),
        viewMedia: (id) => set((s) => ({ media: s.media.map((m) => (m.id === id ? { ...m, views: m.views + 1 } : m)) })),

        saveExpert: (e) => set((s) => ({ experts: upsert(s.experts, e) })),
        logContact: (expertId, channel) =>
          set((s) => ({ contacts: [{ id: uid('c'), expertId, channel, userId: s.currentUserId, at: now() }, ...s.contacts] })),

        togglePermission: (role, p) =>
          set((s) => ({
            roles: s.roles.map((r: Role) =>
              r.id === role ? { ...r, permissions: r.permissions.includes(p) ? r.permissions.filter((x) => x !== p) : [...r.permissions, p] } : r,
            ),
          })),
        saveUser: (u) => set((s) => ({ users: upsert(s.users, u) })),
        saveFlow: (f) => set((s) => ({ flows: upsert(s.flows, f) })),
        saveProject: (p) => set((s) => ({ projects: upsert(s.projects, p) })),
        saveSite: (x) => set((s) => ({ sites: upsert(s.sites, x) })),
        markAllRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      }
    },
    {
      name: 'fieldops-demo',
      version: 5,
      migrate: (persisted, version) => {
        // v4: sample data replaced with the Quality department's real checklists, method statements and formats.
        // Older saved demo data (safety audits etc.) is dropped; only the signed-in demo role is kept.
        if (version < 4) {
          const old = persisted as Partial<Store>
          return { ...initialData(), currentUserId: old.currentUserId ?? 'u1' } as Store
        }
        const s = persisted as Partial<Data>
        // v5: expert directory replaced with the Quality department's contacts
        if (version < 5) s.experts = initialData().experts
        // v3: field user u4 renamed from Aman to Paresh
        if (version < 3) {
          s.users = s.users?.map((u) => (u.id === 'u4' && u.name === 'Aman Verma' ? { ...u, name: 'Paresh Verma', email: 'paresh@fieldops.demo' } : u))
          s.notifications = s.notifications?.map((n) => ({ ...n, body: n.body.replace('Aman Verma', 'Paresh Verma') }))
        }
        // v2: "Reference Library" module renamed to "Methodology"
        if (version < 2 && s.docModules) {
          s.docModules = s.docModules.map((m) =>
            m.id === 'dm1' && m.name === 'Reference Library'
              ? { ...m, name: 'Methodology', description: 'Method statements, SOPs, standards and manuals to follow on site.' }
              : m,
          )
        }
        return s as Store
      },
    },
  ),
)

// Convenience selectors
export const useMe = () => {
  const id = useStore((s) => s.currentUserId)
  const users = useStore((s) => s.users)
  return users.find((u) => u.id === id)!
}
export const useCan = (p: Permission) => useStore((s) => can(s, p))
