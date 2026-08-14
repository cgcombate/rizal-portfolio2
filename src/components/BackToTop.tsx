import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'

export default function BackToTop() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => {
    setShow(v > 600)
  })

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
          }
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 bg-paper/85 text-ink/60 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)] backdrop-blur transition-colors duration-300 hover:border-maroon/40 hover:text-maroon"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M10 16 V4 M4 10 L10 4 L16 10" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
