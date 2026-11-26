import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, XCircle } from 'lucide-react'
import { create } from 'zustand'

type ToastKind = 'success' | 'info' | 'error'
interface ToastItem { id: number; kind: ToastKind; text: string }

const useToasts = create<{ items: ToastItem[]; push: (kind: ToastKind, text: string) => void; drop: (id: number) => void }>((set) => ({
  items: [],
  push: (kind, text) => {
    const id = Date.now() + Math.random()
    set((s) => ({ items: [...s.items, { id, kind, text }] }))
    setTimeout(() => set((s) => ({ items: s.items.filter((t) => t.id !== id) })), 3200)
  },
  drop: (id) => set((s) => ({ items: s.items.filter((t) => t.id !== id) })),
}))

export const toast = {
  success: (t: string) => useToasts.getState().push('success', t),
  info: (t: string) => useToasts.getState().push('info', t),
  error: (t: string) => useToasts.getState().push('error', t),
}

const icons = { success: CheckCircle2, info: Info, error: XCircle }
const colors = { success: 'text-emerald-500', info: 'text-sky-500', error: 'text-rose-500' }

export const Toaster = () => {
  const items = useToasts((s) => s.items)
  const drop = useToasts((s) => s.drop)
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex flex-col items-center gap-2 px-4 lg:items-end lg:pr-6" aria-live="polite">
      <AnimatePresence>
        {items.map((t) => {
          const I = icons[t.kind]
          return (
            <motion.button
              key={t.id}
              layout
              onClick={() => drop(t.id)}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className="glass-strong pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium"
            >
              <I size={18} className={colors[t.kind]} />
              {t.text}
            </motion.button>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
