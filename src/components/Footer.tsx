import { site } from '../data/portfolio'
import InkStroke from './InkStroke'
import Signature from './Signature'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="section-ink texture-ink bg-ink py-20 text-paper">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Colophon
            </p>
            <p className="mt-3 font-serif text-3xl font-semibold">{site.name}</p>
            <p className="mt-1 text-sm text-paper/50">
              {site.tagline} — {site.subject}
            </p>
          </div>

          <Signature name={site.name} className="text-gold" />
        </div>

        <InkStroke
          className="mt-14"
          color="var(--color-gold)"
        />

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    social.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="text-sm font-medium text-paper/70 transition-colors duration-300 hover:text-gold"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-paper/40">
            © {year} {site.name}. A portfolio of work for the Rizal subject.
          </p>
        </div>
      </div>
    </footer>
  )
}