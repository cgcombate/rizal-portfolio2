import { AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { projects, type Project } from '../../data/portfolio'
import InkStroke from '../InkStroke'
import Reveal from '../Reveal'
import ProjectDeck from './ProjectDeck'
import ProjectDetail from './ProjectDetail'

export default function Projects() {
  const [viewing, setViewing] = useState<Project | null>(null)

  return (
    <section id="projects" className="relative bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-maroon">
            I — The Deck
          </p>
          <h2 className="text-4xl sm:text-5xl">Projects</h2>
          <InkStroke className="mt-6 max-w-xs" />
          <p className="mt-6 max-w-xl leading-relaxed text-ink/60">
            The work of the term, dealt from a deck — one project per card.
            Deal the next to flip through the entries, or press{' '}
            <span className="font-semibold text-maroon">the card itself</span> to
            step inside.
          </p>
        </Reveal>

        <div className="mt-14">
          <Reveal delay={0.1}>
            <ProjectDeck
              projects={projects}
              onOpenProject={setViewing}
              paused={viewing !== null}
            />
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {viewing && (
          <ProjectDetail
            key={viewing.id}
            project={viewing}
            onClose={() => setViewing(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}