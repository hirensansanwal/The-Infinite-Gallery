import { footerLinks } from '../../data/siteContent'

export function Footer({ tone = 'light' }) {
  const borderClass = tone === 'dark' ? 'border-white/10' : 'border-gallery-line'
  const titleColor = tone === 'dark' ? 'text-gallery-white' : 'text-gallery-ink'
  const copyColor = tone === 'dark' ? 'text-white/62' : 'text-gallery-muted'

  return (
    <footer className={`relative z-10 mt-20 border-t ${borderClass}`}>
      <div className="museum-shell flex flex-col gap-8 px-2 py-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm space-y-3">
          <h2 className={`font-display text-3xl ${titleColor}`}>The Timeless Gallery</h2>
          <p className={`text-sm leading-7 ${copyColor}`}>
            © 2026 The Timeless Gallery Archive. Curating the world’s most significant visual histories
            with archival reverence.
          </p>
        </div>

        <div className={`flex flex-wrap gap-x-8 gap-y-3 text-[0.62rem] font-semibold uppercase tracking-[0.24em] ${copyColor}`}>
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
