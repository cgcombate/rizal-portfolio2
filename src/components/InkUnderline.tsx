import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../lib/cn'

const UNDERLINE = 'M1 6 C 40 2, 90 9, 199 5'

type InkUnderlineProps = {
  children: ReactNode
  className?: string
  color?: string
}

export default function InkUnderline({
  children,
  className,
  color = 'var(--color-maroon)',
}: InkUnderlineProps) {
  const reduce = useReducedMotion()

  return (
    <motion.span
      initial="rest"
      whileHover="hover"
      whileTap="hover"
      className={cn('relative inline-block', className)}
    >
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 10"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 block h-[3px] w-full"
      >
        <motion.path
          d={UNDERLINE}
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          variants={{
            rest: { pathLength: reduce ? 1 : 0.08, opacity: reduce ? 0 : 1 },
            hover: { pathLength: 1, opacity: 1 },
          }}
          transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
        />
      </svg>
    </motion.span>
  )
}