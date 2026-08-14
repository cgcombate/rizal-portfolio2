import { motion, useReducedMotion } from 'framer-motion'

type InkStrokeProps = {
  className?: string
  color?: string
  /** Independent path draw points for an organic stroke */
  d?: string
  delay?: number
}

const DIVIDER = 'M2 10 C 60 2, 120 18, 200 10 S 340 2, 398 10'

export default function InkStroke({
  className = '',
  color = 'var(--color-maroon)',
  d = DIVIDER,
  delay = 0,
}: InkStrokeProps) {
  const reduce = useReducedMotion()

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 400 20"
      fill="none"
      preserveAspectRatio="none"
      style={{ width: '100%', display: 'block' }}
    >
      <motion.path
        d={d}
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={reduce ? undefined : { pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={
          reduce
            ? undefined
            : { duration: 1.1, delay, ease: [0.65, 0, 0.35, 1] }
        }
      />
    </svg>
  )
}