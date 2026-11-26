import { AnimatePresence, motion } from 'framer-motion'
import { Archive, Download, FileImage, FileSpreadsheet, FileText, FolderOpen, LayoutGrid, List, Presentation, Search, Send, Star, Upload, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Badge, Button, EmptyState, Glass, IconButton, Input, Label, Modal, PageHeader, Select, StatusPill, Tabs, Textarea } from '@/components/ui'
import { toast } from '@/components/Toast'
import { useLookups } from '@/lib/selectors'
import { useCan, useMe, useStore } from '@/lib/store'
import type { DocItem } from '@/lib/types'
import { cn, fmtDate, fmtDateTime, fmtSize, uid } from '@/lib/utils'

const typeMeta = {
  pdf: { icon: FileText, color: 'from-rose-400 to-rose-600', label: 'PDF' },
  docx: { icon: FileText, color: 'from-sky-400 to-blue-600', label: 'Word' },
  xlsx: { icon: FileSpreadsheet, color: 'from-emerald-400 to-emerald-600', label: 'Excel' },
  pptx: { icon: Presentation, color: 'from-orange-400 to-orange-600', label: 'PowerPoint' },
  img: { icon: FileImage, color: 'from-violet-400 to-violet-600', label: 'Image' },
}

const FileIcon = ({ type, size = 44 }: { type: DocItem['fileType']; size?: number }) => {
  const m = typeMeta[type]
  return (
    <span className={cn('relative grid shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg', m.color)} style={{ width: size, height: size }}>
      <m.icon size={size * 0.45} />
      <span className="absolute -bottom-1 rounded bg-white px-1 font-mono text-[8px] font-bold text-slate-700 shadow">{m.label.slice(0, 4).toUpperCase()}</span>
    </span>
  )
}

const favKey = 'fo-favs'
const loadFavs = (): string[] => { try { return JSON.parse(localStorage.getItem(favKey) ?? '[]') } catch { return [] } }

export default function Documents() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const me = useMe()
  const { docModules, docs, projects, saveDoc, submitDoc, archiveDoc } = useStore()
  const canUpload = useCan('content.upload')
  const L = useLookups()
  const mod = docModules.find((m) => m.slug === slug)
  const [cat, setCat] = useState('')
  const [q, setQ] = useState('')
  const [project, setProject] = useState('')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [status, setStatus] = useState<'published' | 'mine' | 'review' | 'archived'>('published')
  const [favs, setFavs] = useState<string[]>(loadFavs)
  const [uploading, setUploading] = useState(false)
  const openId = params.get('open')

  useEffect(() => { setCat(''); setQ(''); setStatus('published') }, [slug])
  useEffect(() => { try { localStorage.setItem(favKey, JSON.stringify(favs)) } catch { /* ignore */ } }, [favs])

  const all = useMemo(() => docs.filter((d) => d.moduleId === mod?.id), [docs, mod])
  const list = all
    .filter((d) => (status === 'mine' ? d.status === 'draft' : d.status === status))
    .filter((d) => !cat || (cat === '__fav' ? favs.includes(d.id) : d.category === cat))
    .filter((d) => !project || d.projectIds.length === 0 || d.projectIds.includes(project))
    .filter((d) => !q || `${d.title} ${d.code ?? ''} ${d.description} ${d.tags.join(' ')}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
  const open = docs.find((d) => d.id === openId)

  if (!mod) return <EmptyState icon={<FolderOpen />} title="Module not found" />

  const toggleFav = (id: string) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
  const isNew = (d: DocItem) => Date.now() - +new Date(d.updatedAt) < 4 * 864e5

  return (
    <>
      <PageHeader
        eyebrow={mod.slug === 'formats' ? 'Module 4 · Formats' : mod.slug === 'library' ? 'Module 2 · Methodology' : 'Documents'}
        title={mod.name}
        subtitle={mod.description}
        actions={canUpload && <Button icon={<Upload size={16} />} onClick={() => setUploading(true)}>Upload</Button>}
      />

      {canUpload && (
        <div className="mb-4">
          <Tabs value={status} onChange={setStatus} tabs={[
            { id: 'published', label: 'Published', count: all.filter((d) => d.status === 'published').length },
            { id: 'mine', label: 'Drafts', count: all.filter((d) => d.status === 'draft').length },
            { id: 'review', label: 'In review', count: all.filter((d) => d.status === 'review').length },
            { id: 'archived', label: 'Archived', count: all.filter((d) => d.status === 'archived').length },
          ]} />
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
        <Glass className="h-fit p-2 lg:sticky lg:top-24">
          <div className="flex gap-1 overflow-x-auto lg:flex-col scrollbar-thin">
            {[{ id: '', label: 'All' }, { id: '__fav', label: 'Favourites' }, ...mod.categories.map((c) => ({ id: c, label: c }))].map((c) => {
              const n = c.id === '' ? all.filter((d) => d.status === 'published').length : c.id === '__fav' ? favs.filter((f) => all.some((d) => d.id === f)).length : all.filter((d) => d.category === c.id && d.status === 'published').length
              return (
                <button key={c.id} onClick={() => setCat(c.id)} className={cn('flex shrink-0 items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm font-semibold transition cursor-pointer', cat === c.id ? 'bg-brand-500/15 text-brand-700 dark:text-brand-200' : 'text-muted hover:bg-black/5 dark:hover:bg-white/5')}>
                  <span className="flex items-center gap-2">{c.id === '__fav' && <Star size={13} />}{c.label}</span>
                  <span className="font-mono text-[11px] tabular">{n}</span>
                </button>
              )
            })}
          </div>
        </Glass>

        <div className="min-w-0">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <Input id="doc-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${mod.name.toLowerCase()} by title, code or tag`} className="pl-9" />
            </div>
            <div className="flex gap-2">
            <Select id="doc-project" value={project} onChange={(e) => setProject(e.target.value)} className="min-w-0 flex-1 sm:w-52">
              <option value="">All projects</option>
              {projects.filter((p) => me.projectIds.includes(p.id)).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </Select>
            <div className="glass flex shrink-0 rounded-xl p-1">
              <IconButton label="Grid view" className={cn('h-8 w-8', view === 'grid' && 'bg-white/80 dark:bg-white/10')} onClick={() => setView('grid')}><LayoutGrid size={15} /></IconButton>
              <IconButton label="List view" className={cn('h-8 w-8', view === 'list' && 'bg-white/80 dark:bg-white/10')} onClick={() => setView('list')}><List size={15} /></IconButton>
            </div>
            </div>
          </div>

          {list.length === 0 ? (
            <Glass><EmptyState icon={<FolderOpen size={24} />} title="No documents found" body={q ? 'Try a different search term or category.' : 'Documents in this view will show up here.'} action={canUpload && <Button variant="soft" onClick={() => setUploading(true)}>Upload a document</Button>} /></Glass>
          ) : view === 'grid' ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((d) => (
                <motion.button layout key={d.id} onClick={() => setParams({ open: d.id })} className="glass group flex flex-col rounded-2xl p-4 text-left transition hover:-translate-y-0.5 cursor-pointer">
                  <div className="flex items-start justify-between">
                    <FileIcon type={d.fileType} />
                    <div className="flex items-center gap-1">
                      {isNew(d) && d.status === 'published' && <Badge tone="brand">New</Badge>}
                      <span role="button" tabIndex={0} aria-label="Toggle favourite" onClick={(e) => { e.stopPropagation(); toggleFav(d.id) }} className="rounded-lg p-1.5 hover:bg-black/5 dark:hover:bg-white/10">
                        <Star size={16} className={favs.includes(d.id) ? 'fill-amber-400 text-amber-400' : 'text-muted'} />
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 line-clamp-2 font-semibold leading-snug">{d.title}</div>
                  {d.code && <div className="mt-0.5 font-mono text-[11px] text-muted">{d.code}</div>}
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
                    <Badge>{d.category}</Badge><span>v{d.version}</span><span>· {fmtSize(d.sizeKb)}</span><span>· {fmtDate(d.updatedAt)}</span>
                  </div>
                  {status !== 'published' && <div className="mt-3"><StatusPill status={d.status} /></div>}
                </motion.button>
              ))}
            </div>
          ) : (
            <Glass className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead><tr className="text-left text-[11px] uppercase tracking-wider text-muted"><th className="px-4 py-3 font-semibold">Title</th><th className="px-4 py-3 font-semibold">Category</th><th className="px-4 py-3 font-semibold">Version</th><th className="px-4 py-3 font-semibold">Updated</th><th className="px-4 py-3 font-semibold">Status</th></tr></thead>
                <tbody className="divide-y divide-[var(--glass-edge)]">
                  {list.map((d) => (
                    <tr key={d.id} onClick={() => setParams({ open: d.id })} className="cursor-pointer hover:bg-white/40 dark:hover:bg-white/5">
                      <td className="px-4 py-3"><div className="flex items-center gap-3"><FileIcon type={d.fileType} size={32} /><div><div className="font-semibold">{d.title}</div>{d.code && <div className="font-mono text-[11px] text-muted">{d.code}</div>}</div></div></td>
                      <td className="px-4 py-3 text-muted">{d.category}</td>
                      <td className="px-4 py-3 font-mono tabular">v{d.version}</td>
                      <td className="px-4 py-3 text-muted">{fmtDate(d.updatedAt)}</td>
                      <td className="px-4 py-3"><StatusPill status={d.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Glass>
          )}
        </div>
      </div>

      {/* Detail drawer */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={() => setParams({})} />
            <motion.aside initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }} transition={{ type: 'spring', bounce: 0.12, duration: 0.4 }} className="glass-strong absolute inset-y-2 right-2 flex w-[min(480px,calc(100vw-16px))] flex-col overflow-hidden rounded-3xl">
              <div className="flex items-start gap-4 border-b border-edge p-5">
                <FileIcon type={open.fileType} size={52} />
                <div className="min-w-0 flex-1">
                  <div className="text-lg font-bold leading-snug">{open.title}</div>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">{open.code && <span className="font-mono">{open.code}</span>}<StatusPill status={open.status} /></div>
                </div>
                <IconButton label="Close" onClick={() => setParams({})}><X size={18} /></IconButton>
              </div>
              <div className="flex-1 space-y-5 overflow-y-auto p-5 scrollbar-thin">
                <div className="grid aspect-[4/3] max-w-full place-items-center rounded-2xl border border-edge bg-gradient-to-br from-white/60 to-white/20 dark:from-white/10 dark:to-white/0">
                  {open.fileUrl && open.fileType === 'img' ? <img src={open.fileUrl} alt="" className="max-h-full rounded-xl" /> : (
                    <div className="text-center text-sm text-muted"><FileIcon type={open.fileType} size={64} /><div className="mt-3">Preview opens in viewer</div></div>
                  )}
                </div>
                {open.description && <p className="text-sm">{open.description}</p>}
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    ['Category', open.category], ['Version', `v${open.version}`], ['Size', fmtSize(open.sizeKb)], ['Updated', fmtDate(open.updatedAt)],
                    ['Owner', L.user(open.ownerId)?.name], ['Projects', open.projectIds.length ? open.projectIds.map((p) => L.project(p)?.code).join(', ') : 'All projects'],
                  ].map(([k, v]) => <div key={k}><dt className="text-[11px] font-semibold text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}
                </dl>
                {open.tags.length > 0 && <div className="flex flex-wrap gap-1.5">{open.tags.map((t) => <Badge key={t} tone="brand">#{t}</Badge>)}</div>}
                {open.history.length > 0 && (
                  <div>
                    <div className="mb-2 text-sm font-bold">History</div>
                    <ul className="space-y-2 text-sm">{[...open.history].reverse().map((h, i) => <li key={i} className="flex justify-between gap-3"><span><span className="font-semibold">{L.user(h.by)?.name}</span> <span className="text-muted">{h.action.replace('_', ' ')}</span></span><span className="text-xs text-muted">{fmtDateTime(h.at)}</span></li>)}</ul>
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-2 border-t border-edge p-4">
                {open.status === 'published' && <Button className="flex-1" icon={<Download size={16} />} onClick={() => {
                  const href = open.fileUrl ?? URL.createObjectURL(new Blob([`${open.title}\n${open.code ?? ''}\nSample file from Quality 360 demo.`], { type: 'text/plain' }))
                  const a = document.createElement('a'); a.href = href; a.download = `${open.code ?? open.title}${open.fileUrl ? '' : '.txt'}`; a.click()
                  toast.success(`Downloaded v${open.version}`)
                }}>Download</Button>}
                {canUpload && open.status === 'draft' && <Button className="flex-1" icon={<Send size={16} />} onClick={() => { submitDoc(open.id); toast.success('Sent for review') }}>Submit for review</Button>}
                {canUpload && open.status === 'published' && <Button variant="soft" icon={<Upload size={16} />} onClick={() => { saveDoc({ ...open, id: uid('d'), version: open.version + 1, status: 'draft', replacesId: open.id, history: [{ at: new Date().toISOString(), by: me.id, action: 'created' }] }); toast.success(`Draft v${open.version + 1} created`); setParams({}); setStatus('mine') }}>New version</Button>}
                {canUpload && open.status === 'published' && <Button variant="ghost" icon={<Archive size={16} />} onClick={() => { archiveDoc(open.id); setParams({}); toast.info('Archived') }}>Archive</Button>}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <UploadModal open={uploading} onClose={() => setUploading(false)} moduleId={mod.id} categories={mod.categories} onSaved={() => setStatus('mine')} />
    </>
  )
}

function UploadModal({ open, onClose, moduleId, categories, onSaved }: { open: boolean; onClose: () => void; moduleId: string; categories: string[]; onSaved: () => void }) {
  const { projects, saveDoc, submitDoc, currentUserId } = useStore()
  const [f, setF] = useState({ title: '', code: '', category: categories[0], description: '', tags: '', projectId: '' })
  const [file, setFile] = useState<File | null>(null)
  const [drag, setDrag] = useState(false)

  const ext = (n: string): DocItem['fileType'] => {
    const e = n.split('.').pop()?.toLowerCase() ?? ''
    if (['doc', 'docx'].includes(e)) return 'docx'
    if (['xls', 'xlsx', 'csv'].includes(e)) return 'xlsx'
    if (['ppt', 'pptx'].includes(e)) return 'pptx'
    if (['png', 'jpg', 'jpeg', 'webp'].includes(e)) return 'img'
    return 'pdf'
  }

  const save = (andSubmit: boolean) => {
    if (!f.title.trim()) return toast.error('Title is required.')
    const id = uid('d')
    saveDoc({
      id, moduleId, title: f.title.trim(), code: f.code || undefined, description: f.description, category: f.category,
      projectIds: f.projectId ? [f.projectId] : [], fileType: file ? ext(file.name) : 'pdf', sizeKb: file ? Math.max(1, Math.round(file.size / 1024)) : 0,
      version: 1, status: 'draft', ownerId: currentUserId, updatedAt: new Date().toISOString(), tags: f.tags.split(',').map((t) => t.trim()).filter(Boolean),
      fileUrl: file ? URL.createObjectURL(file) : undefined, history: [{ at: new Date().toISOString(), by: currentUserId, action: 'created' }],
    })
    if (andSubmit) submitDoc(id)
    toast.success(andSubmit ? 'Uploaded and sent for review' : 'Saved as draft')
    setF({ title: '', code: '', category: categories[0], description: '', tags: '', projectId: '' })
    setFile(null)
    onSaved()
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Upload document" footer={<><Button variant="ghost" onClick={() => save(false)}>Save draft</Button><Button icon={<Send size={16} />} onClick={() => save(true)}>Submit for review</Button></>}>
      <div className="space-y-4">
        <label
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); const x = e.dataTransfer.files[0]; if (x) { setFile(x); if (!f.title) setF({ ...f, title: x.name.replace(/\.[^.]+$/, '') }) } }}
          className={cn('flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition', drag ? 'border-brand-400 bg-brand-500/10' : 'border-edge hover:border-brand-400')}
        >
          <Upload size={24} className="text-brand-500" />
          <span className="text-sm font-semibold">{file ? file.name : 'Drop a file or click to browse'}</span>
          <span className="text-xs text-muted">PDF, Word, Excel, PowerPoint or image</span>
          <input id="up-file" type="file" className="sr-only" onChange={(e) => { const x = e.target.files?.[0]; if (x) { setFile(x); if (!f.title) setF({ ...f, title: x.name.replace(/\.[^.]+$/, '') }) } }} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><Label htmlFor="up-title">Title</Label><Input id="up-title" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></div>
          <div><Label htmlFor="up-code" hint="Optional">Document code</Label><Input id="up-code" value={f.code} placeholder="e.g. FMT-QA-020" onChange={(e) => setF({ ...f, code: e.target.value })} /></div>
          <div><Label htmlFor="up-cat">Category</Label><Select id="up-cat" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{categories.map((c) => <option key={c}>{c}</option>)}</Select></div>
          <div><Label htmlFor="up-proj">Visible to</Label><Select id="up-proj" value={f.projectId} onChange={(e) => setF({ ...f, projectId: e.target.value })}><option value="">All projects</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</Select></div>
          <div><Label htmlFor="up-tags" hint="Comma separated">Tags</Label><Input id="up-tags" value={f.tags} onChange={(e) => setF({ ...f, tags: e.target.value })} /></div>
          <div className="sm:col-span-2"><Label htmlFor="up-desc">Description</Label><Textarea id="up-desc" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
        </div>
      </div>
    </Modal>
  )
}
