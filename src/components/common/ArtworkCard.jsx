import { motion } from 'framer-motion'

export function ArtworkCard({
  artwork,
  aspectClass = 'aspect-[4/5]',
  className = '',
  metaLayout = 'stacked',
  tone = 'light',
}) {
  if (!artwork) {
    return null
  }

  const titleColor = tone === 'dark' ? 'text-gallery-white' : 'text-gallery-ink'
  const copyColor = tone === 'dark' ? 'text-white/68' : 'text-gallery-muted'
  const panelClass =
    tone === 'dark'
      ? 'bg-white/[0.03] shadow-[0_24px_80px_rgba(0,0,0,0.28)]'
      : 'bg-white/60 shadow-[0_24px_60px_rgba(28,21,15,0.08)]'

  return (
    <motion.article
      className={`group ${className}`}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
    >
      <div className={`overflow-hidden rounded-[0.35rem] ${panelClass}`}>
        <div className={`overflow-hidden ${aspectClass}`}>
          <img
            alt={`${artwork.title} by ${artwork.artist}`}
            className="h-full w-full object-cover transition duration-[1400ms] ease-out group-hover:scale-[1.045]"
            src={artwork.image}
          />
        </div>
      </div>
      <div
        className={`pt-5 ${metaLayout === 'inline' ? 'flex items-start justify-between gap-4' : 'space-y-1'}`}
      >
        <div className="space-y-1">
          <h3 className={`font-display text-2xl leading-tight ${titleColor}`}>{artwork.title}</h3>
          <p className={`text-sm ${copyColor}`}>{artwork.artist}</p>
        </div>
        <div className={`space-y-1 text-xs uppercase tracking-[0.22em] ${copyColor}`}>
          <p>{artwork.objectDate}</p>
          <p>{artwork.location}</p>
        </div>
      </div>
    </motion.article>
  )
}
