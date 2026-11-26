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
import { daysFromNow } from './utils'

// All data below is sample data for the clickable demo.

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
  { id: 'p1', code: 'MTR-03', name: 'Metro Line 3 Depot', location: 'Pune', color: '#0eb09a' },
  { id: 'p2', code: 'SOL-02', name: 'Solar Park Phase II', location: 'Jodhpur', color: '#f59e0b' },
  { id: 'p3', code: 'NH-48', name: 'NH-48 Widening', location: 'Vadodara', color: '#6366f1' },
  { id: 'p4', code: 'WTP-01', name: 'Water Treatment Plant', location: 'Nagpur', color: '#0ea5e9' },
]

export const seedSites: Site[] = [
  { id: 's1', projectId: 'p1', name: 'Depot Block A', address: 'Hinjewadi Phase 3' },
  { id: 's2', projectId: 'p1', name: 'Stabling Yard', address: 'Maan Road' },
  { id: 's3', projectId: 'p2', name: 'Inverter Station 4', address: 'Bhadla Sector 2' },
  { id: 's4', projectId: 'p2', name: 'Module Field C', address: 'Bhadla Sector 5' },
  { id: 's5', projectId: 'p3', name: 'Chainage 112–118 km', address: 'Karjan Toll' },
  { id: 's6', projectId: 'p4', name: 'Clarifier Unit', address: 'Gorewada' },
]

export const seedUsers: User[] = [
  { id: 'u1', name: 'Ananya Rao', email: 'head@fieldops.demo', phone: '+91 90000 10001', role: 'head', title: 'Head of Quality & Inspection', projectIds: ['p1', 'p2', 'p3', 'p4'], active: true },
  { id: 'u2', name: 'Kavya Iyer', email: 'kavya@fieldops.demo', phone: '+91 90000 10002', role: 'admin', title: 'Platform Admin', projectIds: ['p1', 'p2', 'p3', 'p4'], active: true },
  { id: 'u3', name: 'Rohit Deshmukh', email: 'rohit@fieldops.demo', phone: '+91 90000 10003', role: 'approver', title: 'QA Manager', projectIds: ['p1', 'p3'], active: true },
  { id: 'u4', name: 'Paresh Verma', email: 'paresh@fieldops.demo', phone: '+91 90000 10004', role: 'field', title: 'Site Inspector', projectIds: ['p1', 'p2'], active: true },
  { id: 'u5', name: 'Sneha Patil', email: 'sneha@fieldops.demo', phone: '+91 90000 10005', role: 'field', title: 'Site Inspector', projectIds: ['p3', 'p4'], active: true },
  { id: 'u6', name: 'Farhan Sheikh', email: 'farhan@fieldops.demo', phone: '+91 90000 10006', role: 'viewer', title: 'Internal Auditor', projectIds: ['p1', 'p2', 'p3', 'p4'], active: true },
]

export const seedFlows: ApprovalFlow[] = [
  {
    id: 'f1',
    name: 'Site inspection · Manager, Head if score < 70',
    levels: [{ role: 'approver', label: 'QA Manager review', slaHours: 24 }],
    escalateBelowScore: 70,
  },
  { id: 'f2', name: 'Content publishing · 1 level', levels: [{ role: 'approver', label: 'Content review', slaHours: 48 }] },
  { id: 'f3', name: 'Quick check · 1 level', levels: [{ role: 'approver', label: 'Supervisor sign-off', slaHours: 24 }] },
]

export const seedTemplates: FormTemplate[] = [
  {
    id: 't1',
    name: 'Site Safety Audit',
    description: 'Weekly HSE walk-through covering PPE, scaffolding, electrical and housekeeping.',
    category: 'Safety',
    version: 3,
    status: 'published',
    approvalFlowId: 'f1',
    updatedAt: daysFromNow(-6),
    fields: [
      { id: 'q0', type: 'section', label: 'Personal protective equipment' },
      { id: 'q1', type: 'passfail', label: 'All workers wearing helmets, shoes and vests', required: true, weight: 3 },
      { id: 'q2', type: 'number', label: 'Number of workers on site', required: true },
      { id: 'q3', type: 'photo', label: 'Photo of PPE compliance at entry gate', required: true },
      { id: 'q4', type: 'section', label: 'Work at height' },
      { id: 'q5', type: 'passfail', label: 'Scaffolding tagged and inspected', required: true, weight: 3 },
      { id: 'q6', type: 'textarea', label: 'Describe the scaffolding defect', showIf: { fieldId: 'q5', equals: 'fail' }, required: true },
      { id: 'q7', type: 'passfail', label: 'Fall arrest harness in use above 2 m', required: true, weight: 2 },
      { id: 'q8', type: 'section', label: 'Electrical & housekeeping' },
      { id: 'q9', type: 'passfail', label: 'Distribution boards closed and earthed', required: true, weight: 2 },
      { id: 'q10', type: 'select', label: 'Housekeeping condition', options: ['Good', 'Average', 'Poor'], required: true },
      { id: 'q11', type: 'rating', label: 'Overall site safety culture', help: '1 = poor, 5 = excellent' },
      { id: 'q12', type: 'signature', label: 'Site in-charge signature', required: true },
    ],
  },
  {
    id: 't2',
    name: 'Concrete Pour Checklist',
    description: 'Pre-pour and during-pour checks for slabs, beams and columns.',
    category: 'Quality',
    version: 2,
    status: 'published',
    approvalFlowId: 'f1',
    updatedAt: daysFromNow(-12),
    fields: [
      { id: 'c1', type: 'text', label: 'Pour location / grid reference', required: true },
      { id: 'c2', type: 'select', label: 'Concrete grade', options: ['M20', 'M25', 'M30', 'M35', 'M40'], required: true },
      { id: 'c3', type: 'passfail', label: 'Reinforcement checked against drawing', required: true, weight: 3 },
      { id: 'c4', type: 'passfail', label: 'Cover blocks placed', required: true, weight: 2 },
      { id: 'c5', type: 'number', label: 'Slump value (mm)', required: true },
      { id: 'c6', type: 'yesno', label: 'Cube samples taken', required: true },
      { id: 'c7', type: 'photo', label: 'Photo of pour in progress' },
      { id: 'c8', type: 'signature', label: 'Engineer signature', required: true },
    ],
  },
  {
    id: 't3',
    name: 'Solar Module Installation',
    description: 'Mounting, torque and string-wiring checks for PV arrays.',
    category: 'Electrical',
    version: 1,
    status: 'draft',
    approvalFlowId: 'f3',
    updatedAt: daysFromNow(-1),
    fields: [
      { id: 'm1', type: 'passfail', label: 'Module clamps torqued to spec', required: true, weight: 2 },
      { id: 'm2', type: 'multiselect', label: 'Defects observed', options: ['Cracked glass', 'Hotspot', 'Loose MC4', 'Shading', 'None'] },
      { id: 'm3', type: 'photo', label: 'String label photo' },
    ],
  },
]

const pastAnswers = {
  q1: 'pass', q2: 46, q5: 'pass', q7: 'fail', q9: 'pass', q10: 'Average', q11: 3,
}

export const seedVisits: Visit[] = [
  { id: 'v1', templateId: 't1', templateVersion: 3, projectId: 'p1', siteId: 's1', assigneeId: 'u4', dueDate: daysFromNow(0, 17), status: 'scheduled', answers: {}, notes: {}, currentLevel: 0, history: [{ at: daysFromNow(-2), by: 'u2', action: 'created' }] },
  { id: 'v2', templateId: 't2', templateVersion: 2, projectId: 'p1', siteId: 's2', assigneeId: 'u4', dueDate: daysFromNow(1), status: 'scheduled', answers: {}, notes: {}, currentLevel: 0, history: [{ at: daysFromNow(-1), by: 'u3', action: 'created' }] },
  { id: 'v3', templateId: 't1', templateVersion: 3, projectId: 'p2', siteId: 's3', assigneeId: 'u4', dueDate: daysFromNow(-1), status: 'submitted', answers: pastAnswers, notes: { q7: 'Two workers on mezzanine without harness; stopped work and briefed.' }, score: 77, submittedAt: daysFromNow(-1, 15), checkIn: { at: daysFromNow(-1, 13), lat: 26.53, lng: 72.06 }, currentLevel: 0, history: [{ at: daysFromNow(-3), by: 'u2', action: 'created' }, { at: daysFromNow(-1, 15), by: 'u4', action: 'submitted' }] },
  { id: 'v4', templateId: 't1', templateVersion: 3, projectId: 'p3', siteId: 's5', assigneeId: 'u5', dueDate: daysFromNow(-2), status: 'submitted', answers: { ...pastAnswers, q1: 'fail', q9: 'fail', q10: 'Poor' }, notes: { q1: '6 workers without shoes near batching plant.' }, score: 46, submittedAt: daysFromNow(-2, 16), currentLevel: 1, history: [{ at: daysFromNow(-4), by: 'u2', action: 'created' }, { at: daysFromNow(-2, 16), by: 'u5', action: 'submitted' }, { at: daysFromNow(-1, 11), by: 'u3', action: 'approved', level: 1, comment: 'Escalating: score below 70.' }] },
  { id: 'v5', templateId: 't2', templateVersion: 2, projectId: 'p4', siteId: 's6', assigneeId: 'u5', dueDate: daysFromNow(-5), status: 'approved', answers: { c1: 'Clarifier wall W2', c2: 'M30', c3: 'pass', c4: 'pass', c5: 95, c6: 'yes' }, notes: {}, score: 100, submittedAt: daysFromNow(-5, 12), currentLevel: 2, history: [{ at: daysFromNow(-7), by: 'u2', action: 'created' }, { at: daysFromNow(-5, 12), by: 'u5', action: 'submitted' }, { at: daysFromNow(-4), by: 'u3', action: 'approved', level: 1 }, { at: daysFromNow(-4, 14), by: 'u1', action: 'approved', level: 2 }] },
  { id: 'v6', templateId: 't1', templateVersion: 3, projectId: 'p1', siteId: 's1', assigneeId: 'u4', dueDate: daysFromNow(-8), status: 'approved', answers: pastAnswers, notes: {}, score: 84, submittedAt: daysFromNow(-8, 12), currentLevel: 2, history: [{ at: daysFromNow(-8, 12), by: 'u4', action: 'submitted' }, { at: daysFromNow(-7), by: 'u3', action: 'approved', level: 1 }, { at: daysFromNow(-7, 15), by: 'u1', action: 'approved', level: 2 }] },
  { id: 'v7', templateId: 't2', templateVersion: 2, projectId: 'p3', siteId: 's5', assigneeId: 'u5', dueDate: daysFromNow(-3), status: 'sent_back', answers: { c1: 'Pier P14', c2: 'M35', c3: 'pass' }, notes: {}, submittedAt: daysFromNow(-3, 12), currentLevel: 0, history: [{ at: daysFromNow(-3, 12), by: 'u5', action: 'submitted' }, { at: daysFromNow(-2), by: 'u3', action: 'sent_back', level: 1, comment: 'Slump value and cube sample details missing.' }] },
  { id: 'v8', templateId: 't1', templateVersion: 3, projectId: 'p2', siteId: 's4', assigneeId: 'u4', dueDate: daysFromNow(3), status: 'scheduled', answers: {}, notes: {}, currentLevel: 0, history: [] },
  { id: 'v9', templateId: 't1', templateVersion: 3, projectId: 'p4', siteId: 's6', assigneeId: 'u5', dueDate: daysFromNow(-12), status: 'approved', answers: pastAnswers, notes: {}, score: 69, submittedAt: daysFromNow(-12, 12), currentLevel: 2, history: [] },
  { id: 'v10', templateId: 't1', templateVersion: 3, projectId: 'p3', siteId: 's5', assigneeId: 'u5', dueDate: daysFromNow(-16), status: 'approved', answers: pastAnswers, notes: {}, score: 72, submittedAt: daysFromNow(-16, 12), currentLevel: 2, history: [] },
  { id: 'v11', templateId: 't2', templateVersion: 2, projectId: 'p1', siteId: 's2', assigneeId: 'u4', dueDate: daysFromNow(-20), status: 'approved', answers: {}, notes: {}, score: 91, submittedAt: daysFromNow(-20, 12), currentLevel: 2, history: [] },
  { id: 'v12', templateId: 't1', templateVersion: 3, projectId: 'p2', siteId: 's3', assigneeId: 'u4', dueDate: daysFromNow(-24), status: 'rejected', answers: {}, notes: {}, score: 38, submittedAt: daysFromNow(-24, 12), currentLevel: 1, history: [] },
]

export const seedDocModules: DocModule[] = [
  {
    id: 'dm1', slug: 'library', name: 'Methodology', icon: 'book', enabled: true, approvalFlowId: 'f2',
    description: 'Method statements, SOPs, standards and manuals to follow on site.',
    categories: ['SOPs', 'Standards & Codes', 'Manuals', 'Policies', 'Drawings'],
  },
  {
    id: 'dm2', slug: 'formats', name: 'Formats', icon: 'ruler', enabled: true, approvalFlowId: 'f2',
    description: 'Blank standard formats and templates to download and fill.',
    categories: ['Reports', 'Permits', 'Letters', 'Measurement Sheets', 'Registers'],
  },
]

const doc = (d: Partial<DocItem> & Pick<DocItem, 'id' | 'moduleId' | 'title' | 'category'>): DocItem => ({
  description: '', projectIds: [], fileType: 'pdf', sizeKb: 820, version: 1, status: 'published', ownerId: 'u2',
  updatedAt: daysFromNow(-10), tags: [], history: [], ...d,
})

export const seedDocs: DocItem[] = [
  doc({ id: 'd1', moduleId: 'dm1', title: 'Work at Height SOP', code: 'SOP-HSE-004', category: 'SOPs', description: 'Procedure for scaffolding, ladders and fall protection above 2 m.', version: 4, tags: ['safety', 'scaffolding'], updatedAt: daysFromNow(-3), sizeKb: 1240 }),
  doc({ id: 'd2', moduleId: 'dm1', title: 'IS 456:2000 Plain & Reinforced Concrete', code: 'STD-IS-456', category: 'Standards & Codes', description: 'Code of practice for concrete works.', sizeKb: 5320, tags: ['concrete'] }),
  doc({ id: 'd3', moduleId: 'dm1', title: 'PV Array Installation Manual', category: 'Manuals', projectIds: ['p2'], description: 'OEM manual for module mounting and string wiring.', sizeKb: 8800, version: 2, tags: ['solar'] }),
  doc({ id: 'd4', moduleId: 'dm1', title: 'Permit to Work Policy', code: 'POL-HSE-001', category: 'Policies', fileType: 'docx', description: 'When a PTW is required and who signs it.', version: 3, sizeKb: 310 }),
  doc({ id: 'd5', moduleId: 'dm1', title: 'Depot Block A — GA Drawing', category: 'Drawings', projectIds: ['p1'], fileType: 'img', sizeKb: 2900, version: 6, updatedAt: daysFromNow(-1) }),
  doc({ id: 'd6', moduleId: 'dm1', title: 'Excavation & Shoring SOP', code: 'SOP-HSE-009', category: 'SOPs', status: 'review', description: 'New SOP for trenches deeper than 1.5 m.', updatedAt: daysFromNow(0, 9), history: [{ at: daysFromNow(0, 9), by: 'u2', action: 'submitted' }] }),
  doc({ id: 'd7', moduleId: 'dm1', title: 'Highway Traffic Diversion Plan', category: 'Drawings', projectIds: ['p3'], status: 'draft', fileType: 'pdf' }),
  doc({ id: 'd8', moduleId: 'dm2', title: 'Daily Progress Report', code: 'FMT-PRJ-001', category: 'Reports', fileType: 'xlsx', version: 5, sizeKb: 84, tags: ['daily'] }),
  doc({ id: 'd9', moduleId: 'dm2', title: 'Hot Work Permit', code: 'FMT-HSE-012', category: 'Permits', fileType: 'docx', version: 2, sizeKb: 66 }),
  doc({ id: 'd10', moduleId: 'dm2', title: 'Non-Conformance Report', code: 'FMT-QA-007', category: 'Reports', fileType: 'docx', version: 3, sizeKb: 72, updatedAt: daysFromNow(-2) }),
  doc({ id: 'd11', moduleId: 'dm2', title: 'Measurement Book Sheet', code: 'FMT-QS-003', category: 'Measurement Sheets', fileType: 'xlsx', sizeKb: 48 }),
  doc({ id: 'd12', moduleId: 'dm2', title: 'Material Inspection Register', code: 'FMT-QA-015', category: 'Registers', fileType: 'xlsx', sizeKb: 52 }),
  doc({ id: 'd13', moduleId: 'dm2', title: 'Site Instruction Letter', code: 'FMT-PRJ-020', category: 'Letters', fileType: 'docx', status: 'review', sizeKb: 40, history: [{ at: daysFromNow(-1), by: 'u2', action: 'submitted' }] }),
]

export const seedMedia: MediaItem[] = [
  { id: 'md1', title: 'Wearing a full-body harness correctly', description: 'Step-by-step fitting and anchor point selection.', kind: 'video', topic: 'Safety', durationSec: 312, hue: 168, mandatory: true, status: 'published', ownerId: 'u2', updatedAt: daysFromNow(-4), views: 128 },
  { id: 'md2', title: 'Scaffold tag system explained', description: 'Green, yellow and red tags and what each allows.', kind: 'video', topic: 'Safety', durationSec: 245, hue: 38, mandatory: true, status: 'published', ownerId: 'u2', updatedAt: daysFromNow(-9), views: 96 },
  { id: 'md3', title: 'Slump test on site', description: 'Running a slump cone test and reading the result.', kind: 'video', topic: 'Quality', durationSec: 420, hue: 220, mandatory: false, status: 'published', ownerId: 'u2', updatedAt: daysFromNow(-15), views: 64 },
  { id: 'md4', title: 'Good vs bad rebar cover', description: 'Real photos from Depot Block A pours.', kind: 'photo', topic: 'Quality', hue: 260, mandatory: false, status: 'published', ownerId: 'u3', updatedAt: daysFromNow(-6), views: 41 },
  { id: 'md5', title: 'MC4 connector crimping', description: 'Common crimping mistakes that cause hotspots.', kind: 'video', topic: 'Electrical', durationSec: 198, hue: 10, mandatory: false, status: 'published', ownerId: 'u2', updatedAt: daysFromNow(-2), views: 22 },
  { id: 'md6', title: 'Housekeeping benchmarks', description: 'Photo set of what a "Good" rating looks like.', kind: 'photo', topic: 'Safety', hue: 140, mandatory: false, status: 'published', ownerId: 'u3', updatedAt: daysFromNow(-20), views: 77 },
  { id: 'md7', title: 'Fire extinguisher PASS method', description: 'Pull, Aim, Squeeze, Sweep.', kind: 'video', topic: 'Safety', durationSec: 150, hue: 350, mandatory: false, status: 'review', ownerId: 'u2', updatedAt: daysFromNow(0, 8), views: 0 },
]

export const seedExperts: Expert[] = [
  { id: 'e1', name: 'Dr. Meera Kulkarni', designation: 'Structural Consultant', organisation: 'Kulkarni Structural Associates', kind: 'consultant', expertise: ['Structural', 'Concrete'], projectIds: ['p1', 'p4'], phone: '+91 90000 20001', whatsapp: '+91 90000 20001', email: 'meera@ksa.demo', hours: 'Mon–Sat · 9:00–18:00', languages: ['English', 'Marathi', 'Hindi'], active: true },
  { id: 'e2', name: 'Vikram Rathore', designation: 'HSE Lead', organisation: 'In-house', kind: 'internal', expertise: ['Safety', 'Permits'], projectIds: ['p1', 'p2', 'p3', 'p4'], phone: '+91 90000 20002', whatsapp: '+91 90000 20002', email: 'vikram@fieldops.demo', hours: 'All days · 8:00–20:00', languages: ['English', 'Hindi'], active: true },
  { id: 'e3', name: 'Anjali Mehta', designation: 'Solar Commissioning Engineer', organisation: 'SunGrid Systems', kind: 'vendor', expertise: ['Electrical', 'Solar PV'], projectIds: ['p2'], phone: '+91 90000 20003', whatsapp: '+91 90000 20003', email: 'anjali@sungrid.demo', hours: 'Mon–Fri · 9:30–18:30', languages: ['English', 'Hindi', 'Gujarati'], active: true },
  { id: 'e4', name: 'Suresh Nair', designation: 'Highway Pavement Specialist', organisation: 'RoadTech Consultants', kind: 'consultant', expertise: ['Pavement', 'Geotech'], projectIds: ['p3'], phone: '+91 90000 20004', whatsapp: '+91 90000 20004', email: 'suresh@roadtech.demo', hours: 'Mon–Sat · 10:00–17:00', languages: ['English', 'Malayalam'], active: true },
  { id: 'e5', name: 'Pooja Shah', designation: 'Process Engineer', organisation: 'AquaPure Engineering', kind: 'vendor', expertise: ['Water Treatment', 'Mechanical'], projectIds: ['p4'], phone: '+91 90000 20005', whatsapp: '+91 90000 20005', email: 'pooja@aquapure.demo', hours: 'Mon–Fri · 9:00–17:00', languages: ['English', 'Gujarati', 'Hindi'], active: true },
  { id: 'e6', name: 'Arjun Bhat', designation: 'Electrical Systems Lead', organisation: 'In-house', kind: 'internal', expertise: ['Electrical', 'Earthing'], projectIds: ['p1', 'p2', 'p4'], phone: '+91 90000 20006', whatsapp: '+91 90000 20006', email: 'arjun@fieldops.demo', hours: 'Mon–Sat · 9:00–19:00', languages: ['English', 'Kannada', 'Hindi'], active: true },
]

export const seedNotifications: Notification[] = [
  { id: 'n1', userRole: 'approver', title: 'Visit awaiting review', body: 'Site Safety Audit · Inverter Station 4 submitted by Paresh Verma', at: daysFromNow(-1, 15), read: false, link: '/approvals' },
  { id: 'n2', userRole: 'head', title: 'Escalated: low score', body: 'NH-48 Chainage 112–118 km scored 46%', at: daysFromNow(-1, 11), read: false, link: '/approvals' },
  { id: 'n3', userRole: 'field', title: 'Visit due today', body: 'Site Safety Audit · Depot Block A by 17:00', at: daysFromNow(0, 8), read: false, link: '/inspections' },
  { id: 'n4', userRole: 'all', title: 'New SOP in review', body: 'Excavation & Shoring SOP submitted for publishing', at: daysFromNow(0, 9), read: false, link: '/approvals' },
]
