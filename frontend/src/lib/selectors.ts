import { useMemo } from 'react'
import { can, levelsForVisit, useStore } from './store'
import type { Visit } from './types'

export const isOverdue = (v: Visit) =>
  (v.status === 'scheduled' || v.status === 'in_progress') && new Date(v.dueDate).getTime() < Date.now()

export const effectiveStatus = (v: Visit) => (isOverdue(v) ? 'overdue' : v.status)

/** Items waiting for the current user's decision. */
export const usePending = () => {
  const s = useStore()
  return useMemo(() => {
    const me = s.users.find((u) => u.id === s.currentUserId)
    const role = me?.role
    const visits = can(s, 'visits.approve')
      ? s.visits.filter((v) => {
          if (v.status !== 'submitted') return false
          const lvl = levelsForVisit(s, v)[v.currentLevel]
          return !!lvl && (lvl.role === role || role === 'head')
        })
      : []
    const docs = can(s, 'content.approve') ? s.docs.filter((d) => d.status === 'review') : []
    const media = can(s, 'content.approve') ? s.media.filter((m) => m.status === 'review') : []
    return { visits, docs, media, total: visits.length + docs.length + media.length }
  }, [s])
}

export const useLookups = () => {
  const users = useStore((s) => s.users)
  const projects = useStore((s) => s.projects)
  const sites = useStore((s) => s.sites)
  const templates = useStore((s) => s.templates)
  return useMemo(
    () => ({
      user: (id: string) => users.find((u) => u.id === id),
      project: (id: string) => projects.find((p) => p.id === id),
      site: (id: string) => sites.find((x) => x.id === id),
      template: (id: string) => templates.find((t) => t.id === id),
    }),
    [users, projects, sites, templates],
  )
}
