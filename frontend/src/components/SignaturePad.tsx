import { Eraser } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Button } from './ui'

export const SignaturePad = ({ value, onChange, disabled }: { value?: string; onChange: (v: string | undefined) => void; disabled?: boolean }) => {
  const ref = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)

  useEffect(() => {
    const c = ref.current!
    const ratio = window.devicePixelRatio || 1
    c.width = c.offsetWidth * ratio
    c.height = c.offsetHeight * ratio
    const ctx = c.getContext('2d')!
    ctx.scale(ratio, ratio)
    ctx.lineWidth = 2.2
    ctx.lineCap = 'round'
    ctx.strokeStyle = getComputedStyle(document.body).color
    if (value) {
      const img = new Image()
      img.onload = () => ctx.drawImage(img, 0, 0, c.offsetWidth, c.offsetHeight)
      img.src = value
    }
    // draw once on mount; value is the persisted image
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const pos = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top] as const
  }

  return (
    <div>
      <canvas
        ref={ref}
        aria-label="Signature area"
        className="h-36 w-full touch-none rounded-xl border border-dashed border-edge bg-white/50 dark:bg-white/5"
        onPointerDown={(e) => {
          if (disabled) return
          drawing.current = true
          ref.current!.setPointerCapture(e.pointerId)
          const ctx = ref.current!.getContext('2d')!
          ctx.beginPath()
          ctx.moveTo(...pos(e))
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return
          const ctx = ref.current!.getContext('2d')!
          ctx.lineTo(...pos(e))
          ctx.stroke()
        }}
        onPointerUp={() => {
          if (!drawing.current) return
          drawing.current = false
          onChange(ref.current!.toDataURL('image/png'))
        }}
      />
      {!disabled && (
        <div className="mt-2 flex items-center justify-between text-xs text-muted">
          <span>Sign with finger or mouse</span>
          <Button size="sm" variant="ghost" icon={<Eraser size={14} />} onClick={() => {
            const c = ref.current!
            c.getContext('2d')!.clearRect(0, 0, c.width, c.height)
            onChange(undefined)
          }}>Clear</Button>
        </div>
      )}
    </div>
  )
}
