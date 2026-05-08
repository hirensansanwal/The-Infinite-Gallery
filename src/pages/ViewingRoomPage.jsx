import { ArrowUpRight } from 'lucide-react'
import { ArtworkCard } from '../components/common/ArtworkCard'
import { LoadingPanel } from '../components/common/LoadingPanel'
import { QuoteBlock } from '../components/common/QuoteBlock'
import { useMetCollection } from '../hooks/useMetCollection'
import { formatArtistYears } from '../lib/met'
import { viewingRoomFallbackSearch, viewingRoomSearch } from '../data/siteContent'

export function ViewingRoomPage() {
  const featuredSearch = useMetCollection(viewingRoomSearch, 1)
  const fallbackSearch = useMetCollection(viewingRoomFallbackSearch, 4)
  const artwork = featuredSearch.data[0] || fallbackSearch.data[0]
  const related = fallbackSearch.data.filter((entry) => entry.id !== artwork?.id).slice(0, 3)

  return (
    <div className="space-y-24 pb-10 text-gallery-white md:space-y-32">
      <section className="museum-shell min-h-[78svh] pt-8">
        {artwork ? (
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-center xl:gap-16">
            <div className="overflow-hidden rounded-[0.2rem] bg-black/35 p-2 shadow-[0_50px_140px_rgba(0,0,0,0.42)]">
              <img alt={`${artwork.title} by ${artwork.artist}`} className="h-full w-full object-cover" src={artwork.heroImage} />
            </div>

            <aside className="rounded-[0.3rem] bg-[rgba(255,252,247,0.95)] p-8 text-gallery-ink shadow-[0_22px_80px_rgba(0,0,0,0.3)] md:p-10">
              <div className="space-y-3 border-b border-gallery-line pb-8">
                <h1 className="font-display text-5xl leading-none">{artwork.title}</h1>
                <p className="text-lg text-gallery-muted">
                  {artwork.artist}, {artwork.objectDate}
                </p>
              </div>

              <div className="space-y-6 py-8 text-sm text-gallery-muted">
                <div className="space-y-2 border-b border-gallery-line pb-4">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em]">Medium</p>
                  <p className="text-gallery-ink">{artwork.medium}</p>
                </div>
                <div className="space-y-2 border-b border-gallery-line pb-4">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em]">Dimensions</p>
                  <p className="text-gallery-ink">{artwork.dimensions}</p>
                </div>
                <div className="space-y-2 border-b border-gallery-line pb-4">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em]">Current location</p>
                  <p className="text-gallery-ink">{artwork.location}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em]">Artist years</p>
                  <p className="text-gallery-ink">{formatArtistYears(artwork)}</p>
                </div>
              </div>

              {artwork.objectURL ? (
                <a
                  className="inline-flex items-center gap-2 text-sm text-gallery-ink transition hover:text-gallery-gold"
                  href={artwork.objectURL}
                  rel="noreferrer"
                  target="_blank"
                >
                  View provenance
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </aside>
          </div>
        ) : (
          <LoadingPanel tone="dark" lines={5} />
        )}
      </section>

      {artwork ? (
        <section className="museum-shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-3">
            <div className="space-y-8 border-t border-white/10 pt-6 text-white/68">
              <h2 className="font-display text-4xl text-gallery-white md:text-5xl">Historical Resonance</h2>
              <p className="text-base leading-8">
                This viewing room deliberately lowers the ambient brightness and lets a single object carry the
                scene. The wall label, proportions, and slower interactions follow the screenshot reference:
                part digital museum, part cinematic close reading.
              </p>
              <p className="text-base leading-8">
                The painting record comes live from The Met API, so the experience is not a static mock. It
                brings real museum metadata into a darker, more contemplative stage where image, medium,
                dimensions, and provenance feel like part of one continuous exhibition moment.
              </p>
              <QuoteBlock tone="dark">
                The light does not merely illuminate the work; it seems to gather around it, asking the room
                to slow down.
              </QuoteBlock>
            </div>
          </div>
        </section>
      ) : null}

      <section className="museum-shell space-y-10 border-t border-white/10 pt-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gallery-gold-soft">
              Contemporaries &amp; Context
            </span>
            <h2 className="font-display text-4xl text-gallery-white md:text-5xl">Related Works</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/60">
            Supporting works stay dimmed and spacious, like adjacent walls in the room rather than a loud
            recommendation carousel.
          </p>
        </div>

        {fallbackSearch.loading ? (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            <LoadingPanel tone="dark" />
            <LoadingPanel tone="dark" />
            <LoadingPanel tone="dark" />
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {related.map((entry, index) => (
              <ArtworkCard
                key={entry.id}
                artwork={entry}
                aspectClass={index === 1 ? 'aspect-[5/4]' : 'aspect-[4/5]'}
                tone="dark"
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
