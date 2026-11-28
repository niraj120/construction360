import type {
  ApprovalFlow,
  DocItem,
  DocModule,
  Expert,
  FormTemplate,
  MediaItem,
  Notification,
  Project,
  Role,
  Site,
  User,
  Visit,
} from './types'
import { checklistTemplates } from './checklists'
import { formatCategories, libraryDocs, methodCategories } from './library'
import { daysFromNow } from './utils'

// Checklists, method statements and formats are the Quality department's real documents (see checklists.ts, library.ts).
// Projects, people, visits, training and experts are sample data for the demo.

export const seedRoles: Role[] = [
  {
    id: 'head',
    name: 'Department Head',
    description: 'Full control, final approver, dashboards and settings',
    permissions: [
      'forms.manage', 'visits.assign', 'visits.fill', 'visits.approve', 'content.upload',
      'content.approve', 'experts.manage', 'admin.manage', 'reports.view',
    ],
  },
  {
    id: 'admin',
    name: 'Admin',
    description: 'Builds forms, uploads content, manages masters',
    permissions: ['forms.manage', 'visits.assign', 'content.upload', 'experts.manage', 'reports.view'],
  },
  {
    id: 'approver',
    name: 'Approver',
    description: 'Reviews visits and content',
    permissions: ['visits.assign', 'visits.approve', 'content.approve', 'reports.view'],
  },
  { id: 'field', name: 'Field User', description: 'Runs site visits and uses the knowledge hub', permissions: ['visits.fill'] },
  { id: 'viewer', name: 'Viewer', description: 'Read-only access to approved content', permissions: ['reports.view'] },
]

export const seedProjects: Project[] = [
  { id: 'p1', code: 'RVT-01', name: 'Riverside Towers', location: 'Thane', color: '#0eb09a' },
  { id: 'p2', code: 'PLM-02', name: 'Palm Heights Phase II', location: 'Mumbai', color: '#f59e0b' },
  { id: 'p3', code: 'GRN-03', name: 'Greenfield Villas', location: 'Pune', color: '#6366f1' },
  { id: 'p4', code: 'BAY-04', name: 'Bayview Residences', location: 'Navi Mumbai', color: '#0ea5e9' },
]

export const seedSites: Site[] = [
  { id: 's1', projectId: 'p1', name: 'Tower A · Floors 18–24', address: 'Ghodbunder Road' },
  { id: 's2', projectId: 'p1', name: 'Podium & Basement', address: 'Ghodbunder Road' },
  { id: 's3', projectId: 'p2', name: 'Tower 2 · Mivan Floors', address: 'Lower Parel' },
  { id: 's4', projectId: 'p2', name: 'Clubhouse', address: 'Lower Parel' },
  { id: 's5', projectId: 'p3', name: 'Villa Cluster C', address: 'Hinjewadi Phase 3' },
  { id: 's6', projectId: 'p4', name: 'Tower B · Finishing', address: 'Kharghar Sector 20' },
]

export const seedUsers: User[] = [
  { id: 'u1', name: 'Ananya Rao', email: 'head@fieldops.demo', phone: '+91 90000 10001', role: 'head', title: 'Head of Quality', projectIds: ['p1', 'p2', 'p3', 'p4'], active: true },
  { id: 'u2', name: 'Kavya Iyer', email: 'kavya@fieldops.demo', phone: '+91 90000 10002', role: 'admin', title: 'Quality Platform Admin', projectIds: ['p1', 'p2', 'p3', 'p4'], active: true },
  { id: 'u3', name: 'Rohit Deshmukh', email: 'rohit@fieldops.demo', phone: '+91 90000 10003', role: 'approver', title: 'QA/QC Manager', projectIds: ['p1', 'p3'], active: true },
  { id: 'u4', name: 'Paresh Verma', email: 'paresh@fieldops.demo', phone: '+91 90000 10004', role: 'field', title: 'Quality Engineer', projectIds: ['p1', 'p2'], active: true },
  { id: 'u5', name: 'Sneha Patil', email: 'sneha@fieldops.demo', phone: '+91 90000 10005', role: 'field', title: 'Quality Engineer', projectIds: ['p3', 'p4'], active: true },
  { id: 'u6', name: 'Farhan Sheikh', email: 'farhan@fieldops.demo', phone: '+91 90000 10006', role: 'viewer', title: 'Quality Auditor', projectIds: ['p1', 'p2', 'p3', 'p4'], active: true },
]

export const seedFlows: ApprovalFlow[] = [
  {
    id: 'f1',
    name: 'Quality inspection · QA Manager, Head if score < 70',
    levels: [{ role: 'approver', label: 'QA/QC Manager review', slaHours: 24 }],
    escalateBelowScore: 70,
  },
  { id: 'f2', name: 'Content publishing · 1 level', levels: [{ role: 'approver', label: 'Content review', slaHours: 48 }] },
  { id: 'f3', name: 'Quick check · 1 level', levels: [{ role: 'approver', label: 'Quality sign-off', slaHours: 24 }] },
]

export const seedTemplates: FormTemplate[] = checklistTemplates

// Checklists used by the sample visits below.
const PRE_POUR = 'cl-rcc-pre-pour-concrete-pour-card'
const PLASTER = 'cl-internal-plastering-checklist'
const TILING = 'cl-tiling-checklist-flooring-dado-kitchen-p'
const WATERPROOF = 'cl-waterproofing-wc-bath-kitchen-sunk-refug'
const MASONRY = 'cl-masonry-work-clearance'
const POST_POUR = 'cl-rcc-post-pour-checklist'

/** Sample answers for a submitted visit: every check passes except the first `fails` pass/fail items. */
const answered = (templateId: string, fails = 0) => {
  const t = checklistTemplates.find((x) => x.id === templateId)
  const answers: Record<string, unknown> = {}
  const failed: string[] = []
  for (const f of t?.fields ?? []) {
    if (f.type === 'passfail') {
      const fail = failed.length < fails
      answers[f.id] = fail ? 'fail' : 'pass'
      if (fail) failed.push(f.id)
    } else if (f.type === 'yesno') answers[f.id] = 'yes'
    else if (f.type === 'select' && f.options?.length) answers[f.id] = f.options[0]
  }
  return { answers, failed }
}
const sample = (templateId: string, fails = 0, note?: string) => {
  const { answers, failed } = answered(templateId, fails)
  return { answers, notes: note && failed[0] ? { [failed[0]]: note } : {} }
}

export const seedVisits: Visit[] = [
  { id: 'v1', templateId: PRE_POUR, templateVersion: 1, projectId: 'p1', siteId: 's1', assigneeId: 'u4', dueDate: daysFromNow(0, 17), status: 'scheduled', answers: {}, notes: {}, currentLevel: 0, history: [{ at: daysFromNow(-2), by: 'u2', action: 'created' }] },
  { id: 'v2', templateId: TILING, templateVersion: 1, projectId: 'p1', siteId: 's2', assigneeId: 'u4', dueDate: daysFromNow(1), status: 'scheduled', answers: {}, notes: {}, currentLevel: 0, history: [{ at: daysFromNow(-1), by: 'u3', action: 'created' }] },
  { id: 'v3', templateId: PRE_POUR, templateVersion: 1, projectId: 'p2', siteId: 's3', assigneeId: 'u4', dueDate: daysFromNow(-1), status: 'submitted', ...sample(PRE_POUR, 3, 'Cover blocks missing at beam B12 bottom; contractor placing 25 mm blocks before clearance.'), score: 77, submittedAt: daysFromNow(-1, 15), checkIn: { at: daysFromNow(-1, 13), lat: 19.0, lng: 72.83 }, currentLevel: 0, history: [{ at: daysFromNow(-3), by: 'u2', action: 'created' }, { at: daysFromNow(-1, 15), by: 'u4', action: 'submitted' }] },
  { id: 'v4', templateId: PLASTER, templateVersion: 1, projectId: 'p3', siteId: 's5', assigneeId: 'u5', dueDate: daysFromNow(-2), status: 'submitted', ...sample(PLASTER, 6, 'Wall out of plumb by 8 mm in living room; hollow sound near window jamb.'), score: 46, submittedAt: daysFromNow(-2, 16), currentLevel: 1, history: [{ at: daysFromNow(-4), by: 'u2', action: 'created' }, { at: daysFromNow(-2, 16), by: 'u5', action: 'submitted' }, { at: daysFromNow(-1, 11), by: 'u3', action: 'approved', level: 1, comment: 'Escalating: score below 70.' }] },
  { id: 'v5', templateId: WATERPROOF, templateVersion: 1, projectId: 'p4', siteId: 's6', assigneeId: 'u5', dueDate: daysFromNow(-5), status: 'approved', ...sample(WATERPROOF), score: 100, submittedAt: daysFromNow(-5, 12), currentLevel: 2, history: [{ at: daysFromNow(-7), by: 'u2', action: 'created' }, { at: daysFromNow(-5, 12), by: 'u5', action: 'submitted' }, { at: daysFromNow(-4), by: 'u3', action: 'approved', level: 1 }, { at: daysFromNow(-4, 14), by: 'u1', action: 'approved', level: 2 }] },
  { id: 'v6', templateId: PRE_POUR, templateVersion: 1, projectId: 'p1', siteId: 's1', assigneeId: 'u4', dueDate: daysFromNow(-8), status: 'approved', ...sample(PRE_POUR, 2), score: 84, submittedAt: daysFromNow(-8, 12), currentLevel: 2, history: [{ at: daysFromNow(-8, 12), by: 'u4', action: 'submitted' }, { at: daysFromNow(-7), by: 'u3', action: 'approved', level: 1 }, { at: daysFromNow(-7, 15), by: 'u1', action: 'approved', level: 2 }] },
  { id: 'v7', templateId: MASONRY, templateVersion: 1, projectId: 'p3', siteId: 's5', assigneeId: 'u5', dueDate: daysFromNow(-3), status: 'sent_back', answers: {}, notes: {}, submittedAt: daysFromNow(-3, 12), currentLevel: 0, history: [{ at: daysFromNow(-3, 12), by: 'u5', action: 'submitted' }, { at: daysFromNow(-2), by: 'u3', action: 'sent_back', level: 1, comment: 'MEP sleeve positions and lintel details missing. Please complete and resubmit.' }] },
  { id: 'v8', templateId: WATERPROOF, templateVersion: 1, projectId: 'p2', siteId: 's4', assigneeId: 'u4', dueDate: daysFromNow(3), status: 'scheduled', answers: {}, notes: {}, currentLevel: 0, history: [] },
  { id: 'v9', templateId: POST_POUR, templateVersion: 1, projectId: 'p4', siteId: 's6', assigneeId: 'u5', dueDate: daysFromNow(-12), status: 'approved', ...sample(POST_POUR, 4), score: 69, submittedAt: daysFromNow(-12, 12), currentLevel: 2, history: [] },
  { id: 'v10', templateId: PLASTER, templateVersion: 1, projectId: 'p3', siteId: 's5', assigneeId: 'u5', dueDate: daysFromNow(-16), status: 'approved', ...sample(PLASTER, 3), score: 72, submittedAt: daysFromNow(-16, 12), currentLevel: 2, history: [] },
  { id: 'v11', templateId: TILING, templateVersion: 1, projectId: 'p1', siteId: 's2', assigneeId: 'u4', dueDate: daysFromNow(-20), status: 'approved', ...sample(TILING, 1), score: 91, submittedAt: daysFromNow(-20, 12), currentLevel: 2, history: [] },
  { id: 'v12', templateId: POST_POUR, templateVersion: 1, projectId: 'p2', siteId: 's3', assigneeId: 'u4', dueDate: daysFromNow(-24), status: 'rejected', ...sample(POST_POUR, 9), score: 38, submittedAt: daysFromNow(-24, 12), currentLevel: 1, history: [] },
]

export const seedDocModules: DocModule[] = [
  {
    id: 'dm1', slug: 'library', name: 'Methodology', icon: 'book', enabled: true, approvalFlowId: 'f2',
    description: 'Approved method statements to follow on site, by trade.',
    categories: methodCategories,
  },
  {
    id: 'dm2', slug: 'formats', name: 'Formats', icon: 'ruler', enabled: true, approvalFlowId: 'f2',
    description: 'Standard quality formats, registers and templates to download and fill.',
    categories: formatCategories,
  },
]

export const seedDocs: DocItem[] = libraryDocs

export const seedMedia: MediaItem[] = [
  { id: 'md1', title: 'Checking rebar before a slab pour', description: 'Bar size, spacing, laps and cover against the drawing.', kind: 'video', topic: 'Reinforcement', durationSec: 312, hue: 168, mandatory: true, status: 'published', ownerId: 'u2', updatedAt: daysFromNow(-4), views: 128 },
  { id: 'md2', title: 'Aluminium formwork alignment checks', description: 'Plumb, level and joint sealing before concreting.', kind: 'video', topic: 'Formwork', durationSec: 245, hue: 38, mandatory: true, status: 'published', ownerId: 'u2', updatedAt: daysFromNow(-9), views: 96 },
  { id: 'md3', title: 'Slump test on site', description: 'Running a slump cone test and reading the result.', kind: 'video', topic: 'Concrete', durationSec: 420, hue: 220, mandatory: false, status: 'published', ownerId: 'u2', updatedAt: daysFromNow(-15), views: 64 },
  { id: 'md4', title: 'Good vs bad rebar cover', description: 'Site photos of correct and incorrect cover blocks.', kind: 'photo', topic: 'Reinforcement', hue: 260, mandatory: false, status: 'published', ownerId: 'u3', updatedAt: daysFromNow(-6), views: 41 },
  { id: 'md5', title: 'Tile laying: level and lippage', description: 'Checking hollowness, joints and lippage with a straight edge.', kind: 'video', topic: 'Finishing', durationSec: 198, hue: 10, mandatory: false, status: 'published', ownerId: 'u2', updatedAt: daysFromNow(-2), views: 22 },
  { id: 'md6', title: 'Plaster finish benchmarks', description: 'Photo set of what a "Good" plaster finish looks like.', kind: 'photo', topic: 'Plaster', hue: 140, mandatory: false, status: 'published', ownerId: 'u3', updatedAt: daysFromNow(-20), views: 77 },
  { id: 'md7', title: 'Ponding test for toilet waterproofing', description: 'Pre- and post-ponding test, duration and how to record it.', kind: 'video', topic: 'Waterproofing', durationSec: 150, hue: 350, mandatory: false, status: 'review', ownerId: 'u2', updatedAt: daysFromNow(0, 8), views: 0 },
]

export const seedExperts: Expert[] = [
  { id: 'e1', name: 'Dr. Meera Kulkarni', designation: 'Structural Consultant', organisation: 'Kulkarni Structural Associates', kind: 'consultant', expertise: ['Structure', 'Concrete'], projectIds: ['p1', 'p4'], phone: '+91 90000 20001', whatsapp: '+91 90000 20001', email: 'meera@ksa.demo', hours: 'Mon–Sat · 9:00–18:00', languages: ['English', 'Marathi', 'Hindi'], active: true },
  { id: 'e2', name: 'Vikram Rathore', designation: 'Quality Lead', organisation: 'In-house', kind: 'internal', expertise: ['QA/QC', 'Audits', 'NCRs'], projectIds: ['p1', 'p2', 'p3', 'p4'], phone: '+91 90000 20002', whatsapp: '+91 90000 20002', email: 'vikram@fieldops.demo', hours: 'All days · 8:00–20:00', languages: ['English', 'Hindi'], active: true },
  { id: 'e3', name: 'Anjali Mehta', designation: 'Waterproofing Specialist', organisation: 'DryShield Systems', kind: 'vendor', expertise: ['Waterproofing', 'Ponding tests'], projectIds: ['p2', 'p4'], phone: '+91 90000 20003', whatsapp: '+91 90000 20003', email: 'anjali@dryshield.demo', hours: 'Mon–Fri · 9:30–18:30', languages: ['English', 'Hindi', 'Gujarati'], active: true },
  { id: 'e4', name: 'Suresh Nair', designation: 'Geotechnical Consultant', organisation: 'GeoSure Consultants', kind: 'consultant', expertise: ['Piling', 'Backfilling'], projectIds: ['p3'], phone: '+91 90000 20004', whatsapp: '+91 90000 20004', email: 'suresh@geosure.demo', hours: 'Mon–Sat · 10:00–17:00', languages: ['English', 'Malayalam'], active: true },
  { id: 'e5', name: 'Pooja Shah', designation: 'Facade & Windows Engineer', organisation: 'Alumax Fenestration', kind: 'vendor', expertise: ['Aluminium windows', 'Water test'], projectIds: ['p2', 'p4'], phone: '+91 90000 20005', whatsapp: '+91 90000 20005', email: 'pooja@alumax.demo', hours: 'Mon–Fri · 9:00–17:00', languages: ['English', 'Gujarati', 'Hindi'], active: true },
  { id: 'e6', name: 'Arjun Bhat', designation: 'Finishing Quality Lead', organisation: 'In-house', kind: 'internal', expertise: ['Plaster', 'Tiling', 'Painting'], projectIds: ['p1', 'p2', 'p4'], phone: '+91 90000 20006', whatsapp: '+91 90000 20006', email: 'arjun@fieldops.demo', hours: 'Mon–Sat · 9:00–19:00', languages: ['English', 'Kannada', 'Hindi'], active: true },
]

export const seedNotifications: Notification[] = [
  { id: 'n1', userRole: 'approver', title: 'Visit awaiting review', body: 'RCC Pre-Pour & Concrete Pour Card · Tower 2 · Mivan Floors submitted by Paresh Verma', at: daysFromNow(-1, 15), read: false, link: '/approvals' },
  { id: 'n2', userRole: 'head', title: 'Escalated: low score', body: 'Internal Plastering · Villa Cluster C scored 46%', at: daysFromNow(-1, 11), read: false, link: '/approvals' },
  { id: 'n3', userRole: 'field', title: 'Visit due today', body: 'RCC Pre-Pour & Concrete Pour Card · Tower A · Floors 18–24 by 17:00', at: daysFromNow(0, 8), read: false, link: '/inspections' },
  { id: 'n4', userRole: 'all', title: 'New training in review', body: 'Ponding test for toilet waterproofing submitted for publishing', at: daysFromNow(0, 9), read: false, link: '/approvals' },
]
