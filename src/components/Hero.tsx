import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { site } from '../data/portfolio'
import RizalBust3D from './RizalBust3D'
import Signature from './Signature'
import InkStroke from './InkStroke'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const driftSlow = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  const heroMotion = {
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  }

  return (
    <section
      ref={ref}
      id="top"
      className="section-ink texture-ink relative overflow-hidden bg-ink pb-28 pt-24 text-paper sm:pb-36 sm:pt-32"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 select-none font-serif text-[26rem] leading-none text-paper/[0.045] sm:text-[34rem]"
        style={reduce ? undefined : { y: drift }}
      >
        R
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-6 select-none font-serif text-[10rem] leading-none text-gold/[0.05] sm:text-[15rem]"
        style={reduce ? undefined : { y: driftSlow }}
      >
        .
      </motion.span>

      <div className="relative mx-auto max-w-5xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <motion.p
              {...heroMotion}
              transition={{ ...heroMotion.transition, delay: 0.1 }}
              className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              {site.subject} · Subject Portfolio
            </motion.p>

            <motion.h1
              {...heroMotion}
              transition={{ ...heroMotion.transition, delay: 0.2 }}
              className="text-5xl font-semibold leading-[1.02] sm:text-7xl md:text-8xl"
            >
              {site.name}
            </motion.h1>

            <motion.p
              {...heroMotion}
              transition={{ ...heroMotion.transition, delay: 0.32 }}
              className="mt-5 max-w-xl text-lg font-medium text-paper/70 sm:text-xl"
            >
              {site.tagline}
              <span className="mx-2 text-gold">—</span>
              {site.course} · {site.section}
            </motion.p>

            <motion.p
              {...heroMotion}
              transition={{ ...heroMotion.transition, delay: 0.44 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-paper/55"
            >
              {site.heroNote}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-12 text-gold"
            >
              <Signature name={site.name} />
            </motion.div>

            <InkStroke
              className="mt-16 max-w-2xl"
              color="var(--color-gold)"
              delay={1.2}
            />
          </div>

          {/* Rizal bust — a 3D pop-up portrait on the right */}
          <motion.figure
            aria-label="3D portrait of José Rizal"
            initial={{ opacity: 0, y: 34, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            style={reduce ? undefined : { y: driftSlow }}
            className="relative mx-auto w-full max-w-xs md:col-span-5 md:max-w-none"
          >
            <RizalBust3D />

            <figcaption className="mt-8 text-center">
              <p className="font-serif text-sm leading-snug text-paper/80 sm:text-base">
                José Rizal — 3D Portrait
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-paper/40">
                3D sculpt · by Jael Laygo · ZBrush · Arnold
              </p>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}