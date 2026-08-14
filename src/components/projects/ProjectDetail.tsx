import { motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import type { Project } from '../../data/portfolio'
import InkStroke from '../InkStroke'
import SitePreview from './SitePreview'

type ProjectDetailProps = {
  project: Project
  onClose: () => void
}

export default function ProjectDetail({
  project,
  onClose,
}: ProjectDetailProps) {
  const reduce = useReducedMotion()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      layoutId="project-zoom"
      className="fixed inset-0 z-50 overflow-y-auto bg-paper text-ink"
      transition={reduce ? { duration: 0.2 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex min-h-full max-w-6xl flex-col px-6 py-10 sm:px-8 sm:py-14">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="group inline-flex items-center gap-2 rounded-sm border border-ink/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:border-maroon hover:text-maroon"
          >
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            >
              ←
            </span>
            Back to the deck
          </button>
          <span className="marginalia text-sm uppercase tracking-[0.25em] text-ink/40">
            p. {project.page}
          </span>
        </div>

        <InkStroke className="mt-12 max-w-sm" />

        <h2 className="mt-8 text-4xl font-semibold leading-tight sm:text-6xl">
          {project.title}
        </h2>
        <p className="marginalia mt-5 text-2xl leading-snug text-gold sm:text-3xl">
          “{project.marginalia}”
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span className="inline-block rounded-sm border border-maroon/30 bg-maroon/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-maroon">
            {project.type}
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-ink/40">
            Card {project.page} of the deck
          </span>
        </div>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/70">
          {project.shortDescription}
        </p>

        {project.href === '#' ? (
          <div className="mt-14 flex flex-1 flex-col items-center justify-center rounded-md border border-dashed border-ink/25 bg-parchment/50 px-6 py-16 text-center">
            <span
              aria-hidden="true"
              className="font-serif text-8xl leading-none text-maroon/15 sm:text-9xl"
            >
              {String(project.page).padStart(2, '0')}
            </span>
            <p className="marginalia mt-4 text-lg text-ink/40">
              the full {project.title} will live here
            </p>
          </div>
        ) : (
          <div className="mt-14 flex flex-1 flex-col">
            <SitePreview
              href={project.href}
              frameClassName="h-[60vh] min-h-96 sm:h-[70vh]"
              interactive
            />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="marginalia max-w-sm text-sm leading-relaxed text-ink/45">
                Browse the site right here — scroll inside the window to
                explore it, or open it in a new tab.
              </p>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-sm bg-maroon px-6 py-3 text-sm font-semibold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-maroon-deep"
              >
                Open in a new tab
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </a>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}