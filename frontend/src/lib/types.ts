export type RoleId = 'head' | 'admin' | 'approver' | 'field' | 'viewer'

export type Permission =
  | 'forms.manage'
  | 'visits.assign'
  | 'visits.fill'
  | 'visits.approve'
  | 'content.upload'
  | 'content.approve'
  | 'experts.manage'
  | 'admin.manage'
  | 'reports.view'

export interface Role {
  id: RoleId
  name: string
  description: string
  permissions: Permission[]
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: RoleId
  title: string
  projectIds: string[]
  active: boolean
}

export interface Project {
  id: string
  code: string
  name: string
  location: string
  color: string
}

export interface Site {
  id: string
  projectId: string
  name: string
  address: string
}

export type FieldType =
  | 'section'
  | 'text'
  | 'textarea'
  | 'number'
  | 'yesno'
  | 'passfail'
  | 'select'
  | 'multiselect'
  | 'date'
  | 'rating'
  | 'photo'
  | 'signature'

export interface FormField {
  id: string
  type: FieldType
  label: string
  help?: string
  required?: boolean
  options?: string[]
  weight?: number
  showIf?: { fieldId: string; equals: string }
}

export interface FormTemplate {
  id: string
  name: string
  description: string
  category: string
  version: number
  status: 'draft' | 'published'
  fields: FormField[]
  approvalFlowId: string
  updatedAt: string
  /** Format number printed on the original paper checklist. */
  formatNo?: string
  /** Original checklist PDF this form was built from. */
  referenceUrl?: string
}

export type VisitStatus =
  | 'scheduled'
  | 'in_progress'
  | 'submitted'
  | 'sent_back'
  | 'approved'
  | 'rejected'

export interface ApprovalEvent {
  at: string
  by: string
  action: 'submitted' | 'approved' | 'sent_back' | 'rejected' | 'published' | 'created'
  level?: number
  comment?: string
}

export interface Visit {
  id: string
  templateId: string
  templateVersion: number
  projectId: string
  siteId: string
  assigneeId: string
  dueDate: string
  status: VisitStatus
  answers: Record<string, unknown>
  notes: Record<string, string>
  score?: number
  checkIn?: { at: string; lat?: number; lng?: number }
  submittedAt?: string
  currentLevel: number
  history: ApprovalEvent[]
}

export interface ApprovalLevel {
  role: RoleId
  label: string
  slaHours: number
}

export interface ApprovalFlow {
  id: string
  name: string
  levels: ApprovalLevel[]
  escalateBelowScore?: number
}

export type ContentStatus = 'draft' | 'review' | 'published' | 'archived'

export interface DocModule {
  id: string
  slug: string
  name: string
  description: string
  icon: 'book' | 'file' | 'ruler' | 'folder'
  categories: string[]
  approvalFlowId: string
  enabled: boolean
}

export interface DocItem {
  id: string
  moduleId: string
  title: string
  code?: string
  description: string
  category: string
  projectIds: string[]
  fileType: 'pdf' | 'docx' | 'xlsx' | 'pptx' | 'img'
  sizeKb: number
  version: number
  status: ContentStatus
  ownerId: string
  updatedAt: string
  tags: string[]
  fileUrl?: string
  /** Set on a new version; the replaced item is archived when this one is approved. */
  replacesId?: string
  history: ApprovalEvent[]
}

export interface MediaItem {
  id: string
  title: string
  description: string
  kind: 'video' | 'photo'
  topic: string
  durationSec?: number
  hue: number
  mandatory: boolean
  status: ContentStatus
  url?: string
  ownerId: string
  updatedAt: string
  views: number
}

export interface Expert {
  id: string
  name: string
  designation: string
  organisation: string
  kind: 'internal' | 'vendor' | 'consultant'
  expertise: string[]
  projectIds: string[]
  phone: string
  whatsapp: string
  email: string
  hours: string
  languages: string[]
  active: boolean
}

export interface ContactLog {
  id: string
  expertId: string
  userId: string
  channel: 'call' | 'whatsapp'
  at: string
}

export interface Notification {
  id: string
  userRole: RoleId | 'all'
  title: string
  body: string
  at: string
  read: boolean
  link?: string
}
