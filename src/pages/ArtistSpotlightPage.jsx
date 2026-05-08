import { ArtworkCard } from '../components/common/ArtworkCard'
import { LoadingPanel } from '../components/common/LoadingPanel'
import { MuseumButton } from '../components/common/MuseumButton'
import { QuoteBlock } from '../components/common/QuoteBlock'
import { SectionIntro } from '../components/common/SectionIntro'
import { artistSpotlightSearch } from '../data/siteContent'
import { useMetCollection } from '../hooks/useMetCollection'
import { formatArtistYears } from '../lib/met'

export function ArtistSpotlightPage() {
  const spotlight = useMetCollection(artistSpotlightSearch, 4)
  const leadArtwork = spotlight.data[0]
  const relatedWorks = spotlight.data.slice(1, 4)

  return (
    <div className="space-y-20 pb-8 md:space-y-28">
      <section className="museum-shell min-h-[64svh] rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(212,190,140,0.18),transparent_38%),linear-gradient(180deg,rgba(237,231,220,0.88),rgba(247,242,235,0.82))] px-6 py-16 shadow-[0_28px_80px_rgba(32,24,16,0.08)] md:px-12 md:py-24">
        {leadArtwork ? (
          <div className="flex min-h-[56svh] flex-col items-center justify-center text-center">
            <span className="rounded-full bg-gallery-gold px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gallery-white">
              Dutch Golden Age
            </span>
            <h1 className="balanced-title mt-8 max-w-4xl font-display text-5xl leading-none text-gallery-white drop-shadow-[0_12px_34px_rgba(0,0,0,0.08)] md:text-[5.5rem]">
              {leadArtwork.artist}
            </h1>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-gallery-muted md:text-base">
              Master of still light, quiet domesticity, and the poetic silence of rooms observed with
              uncommon patience.
            </p>
            <p className="mt-7 text-xs uppercase tracking-[0.3em] text-gallery-stone">{formatArtistYears(leadArtwork)}</p>
          </div>
        ) : (
          <LoadingPanel lines={4} />
        )}
      </section>

      {leadArtwork ? (
        <section className="museum-shell grid gap-10 rounded-[2rem] bg-white/55 px-6 py-8 shadow-[0_30px_90px_rgba(24,18,12,0.08)] md:px-10 md:py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(22rem,1fr)] lg:items-start">
          <div className="overflow-hidden rounded-[0.4rem] bg-gallery-night/10 shadow-[0_24px_60px_rgba(20,16,12,0.12)]">
            <img alt={`${leadArtwork.title} by ${leadArtwork.artist}`} className="h-full w-full object-cover" src={leadArtwork.heroImage} />
          </div>

          <div className="space-y-8 lg:pt-6">
            <div className="space-y-4">
              <h2 className="font-display text-4xl leading-tight text-gallery-ink md:text-5xl">
                The Observer of the Everyday
              </h2>
              <p className="text-sm leading-7 text-gallery-muted md:text-base">
                {leadArtwork.artist} approached interiors with unusual stillness. In the Met collection,
                light is rarely theatrical; it arrives slowly, settles onto cloth, wall, metal, and skin,
                and leaves the whole scene feeling inhabited rather than staged.
              </p>
              <p className="text-sm leading-7 text-gallery-muted md:text-base">
                The API record grounds the editorial layer in museum metadata: {leadArtwork.medium.toLowerCase()},
                {` `}{leadArtwork.objectDate}, now held at {leadArtwork.location}. That factual spine lets the
                interface stay poetic without drifting away from the collection itself.
              </p>
            </div>

            <QuoteBlock>
              His paintings are silent, but they resonate with a profound psychological depth.
            </QuoteBlock>

            <p className="text-sm leading-7 text-gallery-muted md:text-base">
              The spotlight page stretches typography, image framing, and descriptive pacing so the artist
              feels introduced with the same ceremony as a gallery wall text and a dedicated room.
            </p>
          </div>
        </section>
      ) : null}

      <section className="museum-shell space-y-12">
        <SectionIntro
          eyebrow="The Collection"
          title="Featured Masterpieces"
          description="A tighter editorial grid turns the artist’s Met works into a procession of highlights without losing the calm pace of the page."
        />

        {spotlight.loading ? (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            <LoadingPanel />
            <LoadingPanel />
            <LoadingPanel />
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {relatedWorks.map((artwork, index) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                aspectClass={index === 1 ? 'aspect-square' : 'aspect-[4/5]'}
              />
            ))}
          </div>
        )}

        <div className="flex justify-center">
          <MuseumButton showArrow to="/viewing-room" variant="light">
            Enter the viewing room
          </MuseumButton>
        </div>
      </section>

      <section className="border-y border-gallery-line bg-white/35 py-16 md:py-24">
        <div className="museum-shell">
          <SectionIntro
            eyebrow="Context"
            title="A Quiet World With Lasting Reverberation"
            description="The movement section keeps the page grounded in historical atmosphere rather than celebrity biography, matching the screenshots’ blend of scholarship, emptiness, and luxury."
          />
        </div>
      </section>
    </div>
  )
}
