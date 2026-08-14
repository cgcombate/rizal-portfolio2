import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const FLOURISH =
  'M10 52 C 24 30, 36 26, 46 38 C 55 49, 64 56, 76 44 C 86 34, 98 30, 106 42 C 113 53, 122 58, 132 46 C 141 35, 153 32, 162 44 C 170 54, 178 58, 188 48 C 198 37, 210 34, 220 46 C 229 56, 240 60, 252 48'

const FLOURISH_TAIL = 'M252 48 C 270 62, 292 66, 306 56'

const DRAW_EASE = [0.65, 0, 0.35, 1] as const

type SignatureProps = {
  name: string
  className?: string
}

export default function Signature({ name, className }: SignatureProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const [drawing, setDrawing] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setDrawing(true)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  if (reduce) {
    return (
      <div className={className} aria-hidden="true">
        <svg viewBox="0 0 320 80" fill="none" className="h-16 w-56">
          <path
            d={FLOURISH + ' ' + FLOURISH_TAIL}
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    )
  }

  return (
    <div ref={ref} className={className} aria-hidden="true">
      <svg viewBox="0 0 320 80" fill="none" className="h-16 w-56">
        <motion.path
          d={FLOURISH}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: drawing ? 1 : 0 }}
          transition={{ duration: 1.6, ease: DRAW_EASE, delay: 0.4 }}
        />
        <motion.path
          d={FLOURISH_TAIL}
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: drawing ? 1 : 0 }}
          transition={{ duration: 0.8, ease: DRAW_EASE, delay: 1.4 }}
        />
        {/* the nib — rides the same path as the ink, then fades once signed */}
        {drawing && (
          <g
            style={{
              offsetPath: `path("${FLOURISH} ${FLOURISH_TAIL}")`,
              offsetRotate: 'auto',
              offsetAnchor: '0% 50%',
              animation:
                'pen-write 1.8s cubic-bezier(0.65, 0, 0.35, 1) 0.4s both, pen-fade 0.5s ease 2.3s forwards',
            }}
          >
            <path d="M0 -4 L15 0 L0 4 Z" fill="currentColor" />
          </g>
        )}
      </svg>
      <motion.span
        className="marginalia -mt-1 block text-right text-2xl text-gold"
        initial={{ opacity: 0 }}
        animate={{ opacity: drawing ? 1 : 0 }}
        transition={{ duration: 0.8, delay: 1.9 }}
      >
        {name}
      </motion.span>
    </div>
  )
}