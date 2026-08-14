import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useRef, useState } from 'react'

// The four rendered angles of Jael Laygo's 3D bust of José Rizal —
// moving the cursor across the portrait turns the bust like a turntable.
const VIEWS = [
  '/rizal-3d-1.jpg',
  '/rizal-3d-2.jpg',
  '/rizal-3d-3.jpg',
  '/rizal-3d-4.jpg',
]

export default function RizalBust3D() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [view, setView] = useState(0)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const rotateX = useSpring(
    useTransform(my, [-0.5, 0.5], [11, -11]),
    { stiffness: 140, damping: 18 },
  )
  const rotateY = useSpring(
    useTransform(mx, [-0.5, 0.5], [-13, 13]),
    { stiffness: 140, damping: 18 },
  )
  const scale = useSpring(
    useTransform(mx, (v) => 1 + Math.abs(v) * 0.12),
    { stiffness: 160, damping: 20 },
  )
  const shadow = useSpring(
    useTransform(mx, [0, 0.5], [0.45, 0.7]),
    { stiffness: 140, damping: 20 },
  )

  const onPointerMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    mx.set(x)
    my.set(y)
    if (!reduce) {
      const idx = Math.round(
        Math.max(0, Math.min(x + 0.5, 1)) * (VIEWS.length - 1),
      )
      setView(idx)
    }
  }

  const onPointerLeave = () => {
    mx.set(0)
    my.set(0)
    if (!reduce) setView(0)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative [perspective:1400px]"
    >
      {/* grounding shadow — spreads as the card pops toward you */}
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { opacity: shadow }}
        className="absolute inset-x-8 -bottom-8 h-16 rounded-[50%] bg-black/60 blur-2xl"
      />

      <motion.div
        className="relative [transform-style:preserve-3d]"
        style={reduce ? undefined : { rotateX, rotateY, scale }}
      >
        {/* frame */}
        <div className="relative rounded-sm bg-gradient-to-b from-gold/60 via-gold/25 to-gold/50 p-1.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)]">
          <div className="rounded-[2px] border border-ink/70 bg-paper/5 p-2 sm:p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] border border-ink/80 bg-ink">
              {VIEWS.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={
                    i === 0
                      ? '3D sculpted portrait of José Rizal by Jael Laygo'
                      : ''
                  }
                  aria-hidden={i !== 0}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    i === view ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-ink/10"
              />
            </div>
          </div>
        </div>

        {/* hint */}
        <div
          className={`pointer-events-none absolute -bottom-2.5 right-2 flex items-center gap-1.5 rounded-full border border-gold/40 bg-ink/85 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur transition-opacity duration-500 ${
            reduce || view === 0 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="inline-block h-1 w-1 rounded-full bg-gold" />
          3D · move cursor
        </div>
      </motion.div>
    </div>
  )
}
