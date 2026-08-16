import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useRef, useState } from 'react'
import { lifeChapters } from '../data/rizalLife'

// The four rendered angles of Jael Laygo's 3D bust of José Rizal —
// on desktop, moving the cursor across the portrait turns the bust like a
// turntable; on touch, swipe left/right (or use the dots) to change angle.
// Each angle maps to a chapter of Rizal's life; tapping/clicking flips the
// card over to reveal the major events of that chapter on the back.
const VIEWS = [
  '/rizal-3d-1.jpg',
  '/rizal-3d-2.jpg',
  '/rizal-3d-3.jpg',
  '/rizal-3d-4.jpg',
]

const SWIPE_THRESHOLD = 40

export default function RizalBust3D() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const startRef = useRef<{ x: number; y: number } | null>(null)
  const didSwipeRef = useRef(false)
  const [view, setView] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [isTouch] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches,
  )

  const chapter = lifeChapters[view]
  const prev = (view - 1 + lifeChapters.length) % lifeChapters.length
  const next = (view + 1) % lifeChapters.length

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
    // Touch has no hover — the bust is turned with a swipe or the dots.
    if (e.pointerType === 'touch') return
    // While the back is showing, keep the chapter fixed to the one opened.
    if (!reduce && !flipped) {
      const idx = Math.round(
        Math.max(0, Math.min(x + 0.5, 1)) * (VIEWS.length - 1),
      )
      setView(idx)
    }
  }

  const onPointerLeave = (e: React.PointerEvent) => {
    mx.set(0)
    my.set(0)
    // A lifted finger isn't a "leave" on touch — keep the chosen chapter.
    if (e.pointerType === 'touch') return
    if (!reduce && !flipped) setView(0)
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'touch') return
    startRef.current = { x: e.clientX, y: e.clientY }
    didSwipeRef.current = false
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const start = startRef.current
    startRef.current = null
    if (e.pointerType !== 'touch' || !start) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didSwipeRef.current = true
      setView(
        (v) => (v + (dx < 0 ? 1 : -1) + lifeChapters.length) % lifeChapters.length,
      )
    }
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
        role="button"
        tabIndex={0}
        aria-label={
          flipped
            ? `Chapter "${chapter.title}" — ${chapter.era}. Activate to flip back to the portrait.`
            : `Open the chapter "${chapter.title}" — ${chapter.era}`
        }
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setFlipped((f) => !f)
          }
        }}
        onClick={() => {
          if (didSwipeRef.current) {
            didSwipeRef.current = false
            return
          }
          setFlipped((f) => !f)
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        className="relative cursor-pointer touch-pan-y select-none rounded-sm outline-none [transform-style:preserve-3d]"
        style={reduce ? undefined : { rotateX, rotateY, scale }}
      >
        {/* flip hinge — the whole framed card turns on a vertical axis */}
        <motion.div
          className="relative [transform-style:preserve-3d]"
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={
            reduce
              ? { duration: 0.3 }
              : { type: 'spring', stiffness: 240, damping: 26 }
          }
        >
          {/* FRONT — the portrait */}
          <div className="[backface-visibility:hidden]">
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

            {/* hint — the current chapter follows the hovered angle */}
            <div className="pointer-events-none absolute -bottom-2.5 right-2 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-gold/35">
              <span className="inline-block h-1 w-1 rounded-full bg-gold/35" />
              {isTouch
                ? view === 0 || reduce
                  ? 'tap · read his story'
                  : `swipe · ${chapter.short}`
                : reduce || view === 0
                  ? 'click · read his story'
                  : `move cursor · ${chapter.short}`}
            </div>
          </div>

          {/* BACK — the chapter's major events */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="relative h-full w-full rounded-sm bg-gradient-to-b from-gold/60 via-gold/25 to-gold/50 p-1.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)]">
              <div className="flex h-full flex-col rounded-[2px] border border-ink/70 bg-paper/5 p-2 sm:p-3">
                <div className="relative flex-1 overflow-hidden rounded-[2px] border border-ink/80 bg-paper">
                  <div className="absolute inset-0 flex flex-col overflow-hidden px-4 py-3 text-ink sm:px-5 sm:py-4">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-maroon">
                      Chapter of his life
                    </p>
                    <p className="marginalia mt-0.5 text-sm leading-none text-gold">
                      {chapter.era}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold leading-tight sm:text-xl">
                      {chapter.title}
                    </h3>

                    <p className="mt-1.5 text-[10px] leading-snug text-ink/70 sm:text-[11px]">
                      {chapter.summary}
                    </p>

                    <ul className="mt-2.5 border-l border-gold/40 pl-3.5">
                      {chapter.events.map((ev, i) => (
                        <li key={i} className="relative pb-2 last:pb-0">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[19px] top-1 h-2 w-2 rounded-full border border-gold bg-paper"
                          />
                          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-maroon">
                            {ev.year}
                          </p>
                          <p className="mt-0.5 text-[10px] leading-snug text-ink/75 sm:text-[11px]">
                            {ev.event}
                          </p>
                        </li>
                      ))}
                    </ul>

                    <p className="marginalia mt-auto pt-2 text-sm leading-snug text-gold sm:text-base">
                      {chapter.quote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* hint — how to turn back */}
            <div className="pointer-events-none absolute -bottom-2.5 right-2 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-gold/35">
              <span className="inline-block h-1 w-1 rounded-full bg-gold/35" />
              {isTouch ? 'tap · flip back' : 'click · flip back'}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* chapter controls — dots and arrows work on any device */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setView(prev)}
          aria-label="Previous chapter"
          className="grid h-6 w-6 place-items-center text-xs text-gold/35 transition-colors duration-300 hover:text-gold/80 active:text-gold"
        >
          <span aria-hidden="true">←</span>
        </button>

        <div
          role="group"
          aria-label="Rizal's life chapters"
          className="flex items-center gap-2"
        >
          {lifeChapters.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setView(i)}
              aria-label={`Chapter ${i + 1}: ${c.title} (${c.era})`}
              aria-current={i === view}
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                i === view
                  ? 'bg-gold/90'
                  : 'bg-gold/15 hover:bg-gold/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setView(next)}
          aria-label="Next chapter"
          className="grid h-6 w-6 place-items-center text-xs text-gold/35 transition-colors duration-300 hover:text-gold/80 active:text-gold"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}