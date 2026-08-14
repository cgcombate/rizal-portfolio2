import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Project } from '../../data/portfolio'
import { cn } from '../../lib/cn'
import { roman } from '../../lib/roman'
import UndealtCard from './UndealtCard'

export type Direction = 1 | -1

type ProjectDeckProps = {
  projects: Project[]
  onOpenProject?: (project: Project) => void
  paused?: boolean
}

const CARD = 'h-[440px] w-full max-w-[300px] sm:h-[480px] sm:max-w-[340px]'

const DEAL_EASE = [0.22, 1, 0.36, 1] as const

// How long the dealt card rests before the deck deals again on its own.
const AUTO_PLAY_DELAY = 3600

// Fan offsets — a fanned hand on wider screens, a tight stack on narrow ones
// so the deck never spills past the viewport edges.
const fx = (i: number, wide: boolean) => (wide ? -(i + 1) * 16 : 0)
const fy = (i: number, wide: boolean) => (wide ? -(i + 1) * 10 : -(i + 1) * 5)
const frot = (i: number, wide: boolean) => (wide ? i * 4 - 6 : i * 2 - 3)

function CardBack({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-between rounded-xl border border-ink/60 bg-parchment p-5 text-ink [background-image:radial-gradient(rgba(27,20,16,0.05)_1px,transparent_1px)] [background-size:14px_14px]">
      <div className="flex w-full items-center justify-between text-[9px] font-semibold uppercase tracking-[0.3em] text-ink/45">
        <span>UB</span>
        <span>RIZAL</span>
      </div>
      <div className="relative flex h-28 w-28 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-3 rotate-45 border border-gold/70"
        />
        <span
          aria-hidden="true"
          className="absolute inset-6 border border-maroon/30"
        />
        <span className="font-serif text-4xl text-maroon">R</span>
      </div>
      <div className="text-[9px] font-semibold uppercase tracking-[0.3em] text-ink/45">
        {label}
      </div>
    </div>
  )
}

function CardFront({
  project,
  onOpenProject,
}: {
  project: Project
  onOpenProject?: (project: Project) => void
}) {
  if (project.placeholder) {
    return <UndealtCard project={project} />
  }

  // Only the dealt card gets an open handler; fan cards render without one,
  // so they stay plain (their fronts are backface-hidden anyway).
  const interactive = Boolean(onOpenProject)

  return (
    <div
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? `Open ${project.title}` : undefined}
      onClick={interactive ? () => onOpenProject?.(project) : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onOpenProject?.(project)
              }
            }
          : undefined
      }
      className={cn(
        'flex h-full w-full flex-col justify-between gap-4 overflow-hidden rounded-xl border border-ink/60 bg-paper p-5 text-ink',
        interactive &&
          'cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:border-maroon/50 hover:shadow-[0_18px_40px_-20px_rgba(27,20,16,0.45)] focus-visible:outline-2 focus-visible:outline-maroon',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-serif text-2xl leading-none text-maroon sm:text-3xl">
          {roman(project.page)}
        </span>
        <span className="rounded-sm border border-maroon/30 bg-maroon/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-maroon">
          {project.type}
        </span>
      </div>

      <div>
        <h3 className="text-lg leading-tight sm:text-xl lg:text-2xl">
          {project.title}
        </h3>
        <p className="marginalia mt-1.5 text-base leading-snug text-gold sm:text-lg">
          “{project.marginalia}”
        </p>
        <p className="mt-3 text-xs leading-relaxed text-ink/65 sm:text-[13px]">
          {project.shortDescription}
        </p>
      </div>

      {project.preview ? (
        <div className="relative h-24 overflow-hidden rounded-sm border border-ink/10 sm:h-28">
          <img
            src={project.preview}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-sm border border-dashed border-ink/25 bg-parchment/60 sm:h-28">
          <span className="font-serif text-4xl text-maroon/20">
            {project.title.charAt(0)}
          </span>
        </div>
      )}

      <div className="flex items-center justify-between text-[9px] font-semibold uppercase tracking-[0.3em] text-ink/40">
        <span>Card {roman(project.page)}</span>
        <span>UB · RIZAL</span>
      </div>
    </div>
  )
}

function Card3D({
  project,
  onOpenProject,
}: {
  project: Project
  onOpenProject?: (project: Project) => void
}) {
  return (
    <div className="relative h-full w-full [transform-style:preserve-3d]">
      <div className="absolute inset-0 [backface-visibility:hidden]">
        <CardFront project={project} onOpenProject={onOpenProject} />
      </div>
      <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
        <CardBack label={`card ${roman(project.page)}`} />
      </div>
    </div>
  )
}

export default function ProjectDeck({
  projects,
  onOpenProject,
  paused = false,
}: ProjectDeckProps) {
  const reduce = useReducedMotion()
  const [order, setOrder] = useState<Project[]>(projects)
  const active = order[0]
  const deck = order.slice(1)
  const count = projects.length
  const prevActiveId = useRef(active.id)

  const rootRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  // Auto-deal runs whenever the deck is in view (and the detail is closed),
  // even under reduced-motion — it is only a timed content change there.
  // The pulsing indicator stays hidden for reduced motion.
  const autoplaying = inView && !paused
  const showPlayDot = autoplaying && !reduce

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Auto-deal loop — reschedules after every deal so the deck keeps
  // shuffling while it rests in view and the visitor isn't hovering it.
  useEffect(() => {
    if (!autoplaying) return
    const t = setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]])
    }, AUTO_PLAY_DELAY)
    return () => clearTimeout(t)
  }, [autoplaying, active.id])

  const [wide, setWide] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 640px)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)')
    const update = () => setWide(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const [deal, setDeal] = useState({ x: -340, y: 8 })
  const deckRef = useRef<HTMLDivElement>(null)
  const tableRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    prevActiveId.current = active.id
  }, [active.id])

  useLayoutEffect(() => {
    const measure = () => {
      const d = deckRef.current
      const t = tableRef.current
      if (!d || !t) return
      const dr = d.getBoundingClientRect()
      const tr = t.getBoundingClientRect()
      setDeal({
        x: dr.left + dr.width / 2 - (tr.left + tr.width / 2),
        y: dr.top + dr.height / 2 - (tr.top + tr.height / 2),
      })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const dealNext = () => setOrder((o) => [...o.slice(1), o[0]])
  const dealPrev = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)])

  return (
    <div ref={rootRef} className="relative">
      <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:gap-16">
        {/* the deck — fanned pile of card backs */}
        <div className="flex w-full max-w-[340px] flex-col items-center">
          <div
            ref={deckRef}
            role="button"
            tabIndex={0}
            aria-label="Deal the next card"
            onClick={dealNext}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') dealNext()
            }}
            className={cn(
              'group relative transition-[filter] duration-300 hover:[filter:brightness(1.04)]',
              CARD,
              'cursor-pointer',
            )}
            style={reduce ? undefined : { perspective: '1600px' }}
          >
            {reduce
              ? deck.map((p, i) => (
                  <div
                    key={p.id}
                    className="absolute inset-0"
                    style={{
                      transform: `translate(${fx(i, wide)}px, ${fy(i, wide)}px) rotate(${frot(i, wide)}deg) rotateY(180deg)`,
                    }}
                  >
                    <Card3D project={p} />
                  </div>
                ))
              : deck.map((p, i) => {
                  const returning = p.id === prevActiveId.current
                  return (
                    <motion.div
                      key={p.id}
                      className="absolute inset-0 [transform-style:preserve-3d]"
                      style={returning ? { zIndex: 20 } : undefined}
                      initial={
                        returning
                          ? { x: -deal.x, y: -deal.y, rotateY: 0, rotate: 0, opacity: 1 }
                          : { rotateY: 180, opacity: 0 }
                      }
                      animate={{
                        x: fx(i, wide),
                        y: fy(i, wide),
                        rotateY: 180,
                        rotate: frot(i, wide),
                        opacity: 1,
                      }}
                      transition={
                        returning
                          ? { duration: 0.65, ease: DEAL_EASE }
                          : { type: 'spring', stiffness: 240, damping: 28 }
                      }
                    >
                      <Card3D project={p} />
                    </motion.div>
                  )
                })}
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-ink/40">
            {showPlayDot && (
              <motion.span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-maroon"
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
            the deck — tap to deal
          </p>
        </div>

        {/* the dealt card — face up on the table */}
        <motion.div
          layoutId="project-zoom"
          className="flex w-full max-w-[340px] flex-col items-center"
        >
          <div
            ref={tableRef}
            className={cn('relative', CARD)}
            style={reduce ? undefined : { perspective: '1600px' }}
          >
            <AnimatePresence initial={false}>
              {reduce ? (
                <motion.div
                  key={active.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card3D project={active} onOpenProject={onOpenProject} />
                </motion.div>
              ) : (
                <motion.div
                  key={active.id}
                  className="absolute inset-0 [transform-style:preserve-3d]"
                  style={{ zIndex: 10 }}
                  initial={{ rotateY: 180, opacity: 1, x: deal.x, y: deal.y }}
                  animate={{ rotateY: 0, opacity: 1, x: 0, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0 } }}
                  transition={{ duration: 0.65, ease: DEAL_EASE }}
                >
                  <Card3D project={active} onOpenProject={onOpenProject} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <p className="marginalia mt-4 w-full max-w-[340px] truncate text-lg text-ink/40">
            {active.title}
          </p>
        </motion.div>
      </div>

      <nav
        aria-label="Deal between projects"
        className="mt-12 flex items-center justify-center gap-4 sm:justify-between"
      >
        <p className="hidden text-xs uppercase tracking-[0.25em] text-ink/40 sm:block">
          Deck · Card {roman(active.page)} of {count}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={dealPrev}
            aria-label="Deal previous card"
            className="flex h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm font-semibold text-ink transition-colors duration-300 hover:border-maroon hover:bg-maroon hover:text-paper sm:px-5"
          >
            <span aria-hidden="true">←</span> Previous
          </button>
          <button
            type="button"
            onClick={dealNext}
            aria-label="Deal next card"
            className="flex h-11 items-center gap-2 rounded-full border border-ink/20 px-4 text-sm font-semibold text-ink transition-colors duration-300 hover:border-maroon hover:bg-maroon hover:text-paper sm:px-5"
          >
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
