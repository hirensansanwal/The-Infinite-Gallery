import { startTransition, useEffect, useMemo, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { ArtworkCard } from '../components/common/ArtworkCard'
import { LoadingPanel } from '../components/common/LoadingPanel'
import { MuseumButton } from '../components/common/MuseumButton'
import { archiveFilters } from '../data/siteContent'
import { useDebouncedValue } from '../hooks/useDebouncedValue'
import { useMetCollection } from '../hooks/useMetCollection'

export function ArchivePage() {
  const location = useLocation()
  const [activeFilterId, setActiveFilterId] = useState(archiveFilters[0].id)
  const [searchInput, setSearchInput] = useState('')
  const [visibleCount, setVisibleCount] = useState(6)
  const searchInputRef = useRef(null)
  const trimmedSearch = searchInput.trim()
  const debouncedSearch = useDebouncedValue(trimmedSearch, 500)
  const isShortSearch = trimmedSearch.length > 0 && trimmedSearch.length < 3
  const isWaitingForSearch = trimmedSearch.length >= 3 && debouncedSearch !== trimmedSearch
  const searchMode = debouncedSearch.length >= 3 ? 'query' : isShortSearch ? 'short' : 'filter'

  const activeFilter = archiveFilters.find((filter) => filter.id === activeFilterId) ?? archiveFilters[0]
  const searchParams = useMemo(() => {
    if (searchMode === 'query') {
      return { q: debouncedSearch, hasImages: true, medium: 'Paintings' }
    }

    if (searchMode === 'filter') {
      return activeFilter.search
    }

    return null
  }, [activeFilter.search, debouncedSearch, searchMode])

  const archive = useMetCollection(searchParams, visibleCount)
  const archiveError =
    archive.error === 'The Met API request failed with 403'
      ? 'Try a longer, more specific search term.'
      : archive.error

  useEffect(() => {
    function focusSearchInput() {
      searchInputRef.current?.focus()
      searchInputRef.current?.select()
    }

    if (new URLSearchParams(location.search).get('focus') === 'search') {
      window.requestAnimationFrame(focusSearchInput)
    }

    window.addEventListener('timeless-gallery:focus-search', focusSearchInput)

    return () => {
      window.removeEventListener('timeless-gallery:focus-search', focusSearchInput)
    }
  }, [location.search])

  return (
    <div className="museum-shell space-y-16 pb-10 md:space-y-20">
      <section className="space-y-10 pt-8 md:space-y-14 md:pt-10">
        <div className="space-y-5">
          <h1 className="font-display text-6xl leading-none text-gallery-ink md:text-[6rem]">The Archive</h1>
          <p className="max-w-3xl text-sm leading-7 text-gallery-muted md:text-base">
            Search the collection by artist, title, or movement, then drift through an airy wall of works
            shaped by soft shadows, generous margins, and slow reveal states.
          </p>
        </div>

        <label className="relative block border-b border-gallery-line pb-5">
          <Search className="absolute top-1 h-5 w-5 text-gallery-muted" />
          <input
            className="w-full bg-transparent pl-10 text-2xl font-display text-gallery-ink outline-none placeholder:text-gallery-stone/55 md:text-5xl"
            ref={searchInputRef}
            onChange={(event) => {
              setSearchInput(event.target.value)
              setVisibleCount(6)
            }}
            placeholder="Search the collection by artist, title, or movement..."
            value={searchInput}
          />
        </label>

        {isShortSearch ? (
          <p className="text-sm leading-7 text-gallery-muted">
            Type at least 3 characters to search artists, titles, or movements.
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3">
          {archiveFilters.map((filter) => {
            const isActive = filter.id === activeFilterId && searchMode !== 'query'

            return (
              <button
                key={filter.id}
                className={`rounded-full border px-5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] transition ${
                  isActive
                    ? 'border-gallery-ink bg-gallery-ink text-gallery-paper'
                    : 'border-gallery-line bg-white/40 text-gallery-ink hover:border-gallery-gold hover:text-gallery-gold'
                }`}
                onClick={() => {
                  startTransition(() => {
                    setSearchInput('')
                    setActiveFilterId(filter.id)
                    setVisibleCount(6)
                  })
                }}
                type="button"
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </section>

      <section>
        {isShortSearch ? (
          <div className="rounded-[1.5rem] border border-gallery-line bg-white/50 p-8 text-gallery-muted">
            Start with a fuller name like `van gogh`, `vermeer`, or `monet`.
          </div>
        ) : isWaitingForSearch ? (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            <LoadingPanel />
            <LoadingPanel />
            <LoadingPanel />
          </div>
        ) : archive.loading ? (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            <LoadingPanel />
            <LoadingPanel />
            <LoadingPanel />
          </div>
        ) : archiveError ? (
          <div className="rounded-[1.5rem] border border-gallery-line bg-white/50 p-8 text-gallery-muted">
            {archiveError}
          </div>
        ) : (
          <div className="columns-1 gap-8 md:columns-2 xl:columns-3">
            {archive.data.map((artwork, index) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                aspectClass={index % 3 === 1 ? 'aspect-square' : 'aspect-[4/5]'}
                className="mb-8 break-inside-avoid"
              />
            ))}
          </div>
        )}
      </section>

      <div className="flex justify-center pb-8">
        <MuseumButton
          className={isShortSearch ? 'pointer-events-none opacity-50' : ''}
          disabled={isShortSearch}
          onClick={() => setVisibleCount((count) => count + 3)}
          showArrow
          variant="light"
        >
          Reveal more archives
        </MuseumButton>
      </div>
    </div>
  )
}
