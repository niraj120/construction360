import { Clock, Eye, Image as ImageIcon, Play, PlayCircle, ShieldAlert, Upload } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Badge, Button, EmptyState, Glass, Input, Label, Modal, PageHeader, Select, StatusPill, Tabs, Textarea, Toggle } from '@/components/ui'
import { toast } from '@/components/Toast'
import { useCan, useStore } from '@/lib/store'
import type { MediaItem } from '@/lib/types'
import { cn, fmtDuration, relTime, uid } from '@/lib/utils'

const Thumb = ({ m, className }: { m: MediaItem; className?: string }) => (
  <div className={cn('relative overflow-hidden', className)} style={{ background: `radial-gradient(120% 90% at 20% 10%, hsl(${m.hue} 80% 62%), hsl(${m.hue + 40} 70% 38%) 60%, hsl(${m.hue + 80} 60% 18%))` }}>
    <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,.25) 0 2px, transparent 2px 14px)' }} />
    <div className="absolute inset-0 grid place-items-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-white/25 text-white ring-1 ring-white/40 backdrop-blur-md transition group-hover:scale-110">
        {m.kind === 'video' ? <Play size={22} className="ml-1 fill-white" /> : <ImageIcon size={22} />}
      </span>
    </div>
    {m.kind === 'video' && m.durationSec && <span className="absolute bottom-2 right-2 rounded-md bg-black/55 px-1.5 py-0.5 font-mono text-[10px] text-white tabular">{fmtDuration(m.durationSec)}</span>}
    {m.mandatory && <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-rose-500/90 px-1.5 py-0.5 text-[10px] font-bold text-white"><ShieldAlert size={10} />Mandatory</span>}
  </div>
)

export default function Training() {
  const { media, viewMedia } = useStore()
  const canUpload = useCan('content.upload')
  const [params, setParams] = useSearchParams()
  const [topic, setTopic] = useState('')
  const [kind, setKind] = useState<'all' | 'video' | 'photo'>('all')
  const [uploading, setUploading] = useState(false)
  const published = media.filter((m) => m.status === 'published' || (canUpload && m.status !== 'archived'))
  const topics = [...new Set(media.map((m) => m.topic))]
  const list = published.filter((m) => (kind === 'all' || m.kind === kind) && (!topic || m.topic === topic))
  const featured = list.find((m) => m.mandatory && m.status === 'published') ?? list[0]
  const playing = media.find((m) => m.id === params.get('play'))

  useEffect(() => { if (playing) viewMedia(playing.id) }, [playing?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <PageHeader eyebrow="Module 3 · Training" title="Training Media" subtitle="Videos and photo sets that show the team how work should be done." actions={canUpload && <Button icon={<Upload size={16} />} onClick={() => setUploading(true)}>Upload media</Button>} />

      <div className="mb-5">
        <Tabs value={kind} onChange={setKind} tabs={[
          { id: 'all', label: 'All', count: published.length },
          { id: 'video', label: 'Videos', count: published.filter((m) => m.kind === 'video').length },
          { id: 'photo', label: 'Photos', count: published.filter((m) => m.kind === 'photo').length },
        ]} />
      </div>

      {featured && kind !== 'photo' && (
        <button onClick={() => setParams({ play: featured.id })} className="glass group mb-6 grid w-full overflow-hidden rounded-3xl text-left md:grid-cols-[1.3fr_1fr] cursor-pointer">
          <Thumb m={featured} className="aspect-video md:aspect-auto md:min-h-[260px]" />
          <div className="flex flex-col justify-center p-6">
            <Badge tone="brand">Featured · {featured.topic}</Badge>
            <div className="mt-3 text-2xl font-extrabold tracking-tight">{featured.title}</div>
            <p className="mt-2 text-sm text-muted">{featured.description}</p>
            <div className="mt-4 flex gap-4 text-xs text-muted">
              {featured.durationSec && <span className="inline-flex items-center gap-1"><Clock size={12} />{fmtDuration(featured.durationSec)}</span>}
              <span className="inline-flex items-center gap-1"><Eye size={12} />{featured.views} views</span>
            </div>
            <span className="mt-5"><span className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-b from-brand-400 to-brand-600 px-4 text-sm font-semibold text-white"><PlayCircle size={16} />Watch now</span></span>
          </div>
        </button>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        {['', ...topics].map((t) => (
          <button key={t} onClick={() => setTopic(t)} className={cn('rounded-full px-4 py-1.5 text-sm font-semibold transition cursor-pointer', topic === t ? 'bg-gradient-to-b from-brand-400 to-brand-600 text-white shadow' : 'glass text-muted hover:text-[var(--fg)]')}>{t || 'All topics'}</button>
        ))}
      </div>

      {list.length === 0 ? <Glass><EmptyState icon={<PlayCircle size={24} />} title="No training media yet" /></Glass> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {list.map((m) => (
            <button key={m.id} onClick={() => setParams({ play: m.id })} className="glass group overflow-hidden rounded-2xl text-left transition hover:-translate-y-1 cursor-pointer">
              <Thumb m={m} className="aspect-video" />
              <div className="p-4">
                <div className="line-clamp-2 font-semibold leading-snug">{m.title}</div>
                <div className="mt-2 flex items-center justify-between gap-2 text-xs text-muted">
                  <span>{m.topic} · {m.views} views</span>
                  {m.status !== 'published' ? <StatusPill status={m.status} /> : <span>{relTime(m.updatedAt)}</span>}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <Modal open={!!playing} onClose={() => setParams({})} title={playing?.title ?? ''} wide>
        {playing && (
          <div>
            <div className="overflow-hidden rounded-2xl bg-black">
              {playing.url ? (
                playing.kind === 'video' ? <video src={playing.url} controls autoPlay className="aspect-video w-full" /> : <img src={playing.url} alt={playing.title} className="w-full" />
              ) : (
                <div className="relative">
                  <Thumb m={playing} className="aspect-video" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 p-4 text-sm text-white">Sample item · upload a real {playing.kind} to play it here</div>
                </div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge tone="brand">{playing.topic}</Badge>
              {playing.mandatory && <Badge tone="rose">Mandatory</Badge>}
              <span className="text-xs text-muted">{playing.views} views</span>
            </div>
            <p className="mt-2 text-sm">{playing.description}</p>
          </div>
        )}
      </Modal>
      <UploadMedia open={uploading} onClose={() => setUploading(false)} topics={topics} />
    </>
  )
}

function UploadMedia({ open, onClose, topics }: { open: boolean; onClose: () => void; topics: string[] }) {
  const { saveMedia, currentUserId } = useStore()
  const [f, setF] = useState({ title: '', description: '', topic: topics[0] ?? 'Concrete', mandatory: false })
  const [file, setFile] = useState<File | null>(null)
  const submit = () => {
    if (!f.title.trim()) return toast.error('Title is required.')
    const kind = file?.type.startsWith('image') ? 'photo' : 'video'
    const item: MediaItem = { id: uid('md'), ...f, kind, hue: Math.floor(Math.random() * 360), status: 'review', url: file ? URL.createObjectURL(file) : undefined, ownerId: currentUserId, updatedAt: new Date().toISOString(), views: 0 }
    if (file && kind === 'video') {
      const el = document.createElement('video')
      el.preload = 'metadata'
      el.onloadedmetadata = () => saveMedia({ ...item, durationSec: Math.round(el.duration) })
      el.src = item.url!
    }
    saveMedia(item)
    toast.success('Uploaded · sent for review')
    setF({ title: '', description: '', topic: topics[0] ?? 'Concrete', mandatory: false }); setFile(null); onClose()
  }
  return (
    <Modal open={open} onClose={onClose} title="Upload training media" footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button onClick={submit}>Submit for review</Button></>}>
      <div className="space-y-4">
        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-edge p-6 text-center hover:border-brand-400">
          <Upload size={24} className="text-brand-500" />
          <span className="text-sm font-semibold">{file ? file.name : 'Choose a video or photo'}</span>
          <input id="md-file" type="file" accept="video/*,image/*" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
        </label>
        <div><Label htmlFor="md-title">Title</Label><Input id="md-title" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></div>
        <div><Label htmlFor="md-topic">Topic</Label><Select id="md-topic" value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })}>{topics.map((t) => <option key={t}>{t}</option>)}</Select></div>
        <div><Label htmlFor="md-desc">Description</Label><Textarea id="md-desc" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
        <div className="flex items-center justify-between rounded-xl border border-edge p-3"><div><div className="text-sm font-semibold">Mandatory training</div><div className="text-xs text-muted">Field users see it on their home screen</div></div><Toggle id="md-mand" label="Mandatory" checked={f.mandatory} onChange={(v) => setF({ ...f, mandatory: v })} /></div>
      </div>
    </Modal>
  )
}
