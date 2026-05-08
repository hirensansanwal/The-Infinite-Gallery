import { motion } from 'framer-motion'
import { ArtworkCard } from '../components/common/ArtworkCard'
import { ArtworkSpotlight } from '../components/common/ArtworkSpotlight'
import { LoadingPanel } from '../components/common/LoadingPanel'
import { MuseumButton } from '../components/common/MuseumButton'
import { SectionIntro } from '../components/common/SectionIntro'
import { homeFeaturedSearch, homeHeroSearch } from '../data/siteContent'
import { useMetCollection } from '../hooks/useMetCollection'
import { formatArtistYears } from '../lib/met'

export function HomePage() {
  const hero = useMetCollection(homeHeroSearch, 1)
  const featured = useMetCollection(homeFeaturedSearch, 3)
  const spotlight = hero.data[0]

  return (
    <div className="space-y-20 pb-8 md:space-y-28">
      <section className="museum-shell">
        <div className="relative min-h-[78svh] overflow-hidden rounded-[2rem]">
          {spotlight?.heroImage ? (
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${spotlight.heroImage})` }}
            />
          ) : null}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,20,0.34),rgba(16,15,14,0.42))]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_35%)]" />

          <div className="relative z-10 flex min-h-[78svh] flex-col items-center justify-center px-6 text-center text-gallery-white">
            <motion.span
              className="mb-8 inline-flex rounded-full bg-gallery-gold px-4 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gallery-white"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              Cinematic Museum Atmosphere
            </motion.span>

            <motion.h1
              className="balanced-title max-w-4xl font-display text-5xl leading-none drop-shadow-[0_10px_24px_rgba(0,0,0,0.2)] md:text-7xl lg:text-[5.9rem]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25 }}
            >
              The Timeless Gallery
            </motion.h1>

            <motion.p
              className="mt-7 max-w-2xl text-sm leading-7 text-white/80 md:text-base"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4 }}
            >
              A digital grand hall shaped like an editorial exhibition: restrained, luminous, and guided by
              the calm glow of painted interiors, deep blues, and gilded light.
            </motion.p>

            {spotlight ? (
              <motion.div
                className="mt-12 space-y-3"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.55 }}
              >
                <p className="font-display text-3xl md:text-5xl">{spotlight.artist}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-white/55">{formatArtistYears(spotlight)}</p>
              </motion.div>
            ) : null}

            <motion.div
              className="mt-12"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.7 }}
            >
              <MuseumButton showArrow to="/archive" variant="gold">
                Enter the exhibition
              </MuseumButton>
            </motion.div>
          </div>
        </div>
      </section>

      {spotlight ? (
        <ArtworkSpotlight
          artwork={spotlight}
          title="An Editorial Portal Into Quiet Light"
          copy={`${spotlight.artist} lends the homepage its contemplative pulse. The layout leaves generous breathing room around the work so the composition feels framed rather than crowded, echoing a museum wall rather than a storefront grid.`}
          quote="Light here feels suspended, as if the canvas were still quietly glowing after the gallery has emptied."
          to="/artist"
        />
      ) : (
        <div className="museum-shell">
          <LoadingPanel lines={4} />
        </div>
      )}

      <section className="museum-shell space-y-12 py-4 md:space-y-16">
        <SectionIntro
          eyebrow="The Collection"
          title="Featured Masterpieces"
          description="The Metropolitan Museum of Art API supplies the imagery and object records, while the interface arranges each work like a slow, luxurious procession through the hall."
        />

        {featured.loading ? (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            <LoadingPanel />
            <LoadingPanel />
            <LoadingPanel />
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featured.data.map((artwork, index) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                aspectClass={index === 1 ? 'aspect-square' : 'aspect-[4/5]'}
                metaLayout="stacked"
              />
            ))}
          </div>
        )}

        <div className="flex justify-center">
          <MuseumButton showArrow to="/archive" variant="light">
            Explore complete catalog
          </MuseumButton>
        </div>
      </section>

      <section className="border-y border-gallery-line bg-white/35 py-16 md:py-24">
        <div className="museum-shell">
          <SectionIntro
            eyebrow="Context"
            title="The Gallery Moves Like A Curated Essay"
            description="Every page is paced with slow transitions, editorial typography, and a restrained Van Gogh-inspired palette of midnight blues, worn golds, and archival cream. The result stays atmospheric without becoming themed around any single artist."
          />
        </div>
      </section>
    </div>
  )
}
