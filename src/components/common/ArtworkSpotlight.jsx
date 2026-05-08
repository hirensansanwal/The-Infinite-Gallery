import { motion } from 'framer-motion'
import { MuseumButton } from './MuseumButton'

export function ArtworkSpotlight({ artwork, title, copy, quote, to }) {
  if (!artwork) {
    return null
  }

  return (
    <section className="museum-shell grid gap-12 rounded-[2rem] bg-[rgba(255,253,248,0.72)] px-6 py-8 shadow-[0_30px_80px_rgba(30,24,16,0.08)] md:px-10 md:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,30rem)] lg:items-center">
      <motion.div
        className="overflow-hidden rounded-[0.4rem] bg-gallery-night/10 shadow-[0_22px_60px_rgba(20,16,12,0.12)]"
        initial={{ opacity: 0, x: -28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img alt={`${artwork.title} by ${artwork.artist}`} className="h-full w-full object-cover" src={artwork.heroImage} />
      </motion.div>

      <motion.div
        className="space-y-7"
        initial={{ opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="space-y-5">
          <h2 className="balanced-title font-display text-4xl leading-tight text-gallery-ink md:text-5xl">
            {title}
          </h2>
          <p className="text-sm leading-7 text-gallery-muted md:text-base">{copy}</p>
          <p className="border-l-2 border-gallery-gold pl-5 font-display text-2xl italic leading-snug text-gallery-ink">
            {quote}
          </p>
          <p className="text-sm leading-7 text-gallery-muted">
            {artwork.medium} · {artwork.dimensions}
          </p>
        </div>
        <MuseumButton showArrow to={to} variant="light">
          Explore the collection
        </MuseumButton>
      </motion.div>
    </section>
  )
}
