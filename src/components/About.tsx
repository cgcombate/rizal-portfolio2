import { site } from '../data/portfolio'
import InkStroke from './InkStroke'
import Reveal from './Reveal'

export default function About() {
  return (
    <section
      id="about"
      className="relative border-y border-ink/10 bg-parchment py-24 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-maroon">
            II — The Preface
          </p>
          <h2 className="text-4xl sm:text-5xl">About this portfolio</h2>
          <InkStroke className="mt-6 max-w-xs" />
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-5 md:gap-14">
          <Reveal delay={0.05} className="md:col-span-3">
            <p className="text-xl leading-relaxed text-ink/80">
              {site.aboutIntro}
            </p>
            <p className="mt-6 max-w-lg leading-relaxed text-ink/60">
              {site.aboutBody}
            </p>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-2">
            <blockquote className="sticky top-24 border-l-2 border-gold pl-6">
              <p className="marginalia text-3xl leading-snug text-maroon">
                “{site.aboutQuote}”
              </p>
              <footer className="mt-3 text-xs font-semibold uppercase tracking-[0.25em] text-ink/40">
                — José Rizal
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  )
}