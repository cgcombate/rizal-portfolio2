import {
  motion,
  useAnimationControls,
  useReducedMotion,
} from 'framer-motion'
import type { Project } from '../../data/portfolio'
import { roman } from '../../lib/roman'

export default function UndealtCard({ project }: { project: Project }) {
  const reduce = useReducedMotion()
  const shake = useAnimationControls()

  const onPress = () => {
    if (reduce) return
    shake.start({
      x: [0, -2.5, 2.5, -2, 0],
      transition: { duration: 0.35, ease: 'easeInOut' },
    })
  }

  return (
    <motion.div
      aria-disabled="true"
      tabIndex={-1}
      onClick={onPress}
      animate={shake}
      whileHover={
        reduce
          ? undefined
          : { scale: 1.01, boxShadow: '0 20px 45px -25px rgba(27,20,16,0.45)' }
      }
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="relative flex h-full w-full cursor-default select-none overflow-hidden rounded-xl border border-ink/40 bg-paper p-5 text-ink"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(27,20,16,0.05)_1px,transparent_1px)] [background-size:14px_14px]"
      />

      <motion.div
        className="relative flex h-full w-full flex-col items-center justify-between gap-4 text-center"
        style={reduce ? undefined : { opacity: 0.92 }}
        animate={reduce ? undefined : { y: [0, -4, 0] }}
        transition={reduce ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex w-full items-center justify-between opacity-70">
          <span className="font-serif text-2xl leading-none text-maroon/70 sm:text-3xl">
            {roman(project.page)}
          </span>
          <span className="rounded-sm border border-maroon/25 bg-maroon/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-maroon/70">
            {project.type}
          </span>
        </div>

        <div className="flex flex-col items-center gap-4 px-2">
          <span aria-hidden="true" className="inline-block h-px w-10 bg-gold/60" />
          <p className="font-serif text-xl leading-snug text-ink/55 sm:text-2xl">
            This card has yet to be dealt.
          </p>
          <p className="marginalia text-sm leading-snug text-ink/45 sm:text-base">
            Continue exploring Rizal's works to reveal the next reflection.
          </p>
        </div>

        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ink/40">
          Awaiting Discovery
        </p>

        <div className="flex w-full items-center justify-between text-[9px] font-semibold uppercase tracking-[0.3em] text-ink/35">
          <span>Card {roman(project.page)}</span>
          <span>UB · RIZAL</span>
        </div>
      </motion.div>
    </motion.div>
  )
}