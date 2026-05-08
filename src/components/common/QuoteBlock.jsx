export function QuoteBlock({ children, tone = 'light' }) {
  const borderColor = tone === 'dark' ? 'border-white/30' : 'border-gallery-gold/60'
  const textColor = tone === 'dark' ? 'text-gallery-white' : 'text-gallery-ink'

  return (
    <blockquote className={`border-l-2 ${borderColor} pl-6 font-display text-3xl italic leading-tight ${textColor}`}>
      {children}
    </blockquote>
  )
}
