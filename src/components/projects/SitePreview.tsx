import { cn } from '../../lib/cn'

type SitePreviewProps = {
  href: string
  frameClassName?: string
  interactive?: boolean
}

export default function SitePreview({
  href,
  frameClassName,
  interactive = false,
}: SitePreviewProps) {
  const domain = href.replace(/^https?:\/\//, '').replace(/\/+$/, '')

  return (
    <div className="overflow-hidden rounded-sm border border-ink/20 bg-paper">
      <div className="flex items-center gap-1.5 border-b border-ink/10 bg-paper/80 px-2.5 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-maroon/50" />
        <span className="h-1.5 w-1.5 rounded-full bg-gold/50" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
        <span className="ml-2 truncate text-[10px] font-medium tracking-wide text-ink/50">
          {domain}
        </span>
      </div>
      <iframe
        src={href}
        title={`Live preview of ${domain}`}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        className={cn(
          'block w-full border-0 bg-white',
          interactive ? '' : 'pointer-events-none',
          frameClassName,
        )}
      />
    </div>
  )
}