export const navItems = [
  { label: 'Grand Hall', to: '/' },
  { label: 'The Archive', to: '/archive' },
  { label: 'Masters', to: '/artist' },
  { label: 'Curations', to: '/viewing-room' },
]

export const footerLinks = [
  { label: 'The Ledger', href: '#' },
  { label: 'Acquisitions', href: '#' },
  { label: 'Conservation', href: '#' },
  { label: 'Privacy Policy', href: '#' },
]

export const archiveFilters = [
  {
    id: 'masters-of-light',
    label: 'Masters of Light',
    search: { q: 'portrait', hasImages: true, medium: 'Paintings', isHighlight: true },
  },
  {
    id: 'golden-age-portraits',
    label: 'Golden Age Portraits',
    search: { q: 'portrait', hasImages: true, medium: 'Paintings', dateBegin: 1600, dateEnd: 1700 },
  },
  {
    id: 'night-paintings',
    label: 'Night Paintings',
    search: { q: 'night', hasImages: true, medium: 'Paintings' },
  },
  {
    id: 'women-in-renaissance-art',
    label: 'Women in Renaissance Art',
    search: { q: 'woman', hasImages: true, medium: 'Paintings', dateBegin: 1400, dateEnd: 1600 },
  },
  {
    id: 'birth-of-impressionism',
    label: 'The Birth of Impressionism',
    search: { q: 'landscape', hasImages: true, medium: 'Paintings', dateBegin: 1850, dateEnd: 1890 },
  },
]

export const homeHeroSearch = {
  q: 'Johannes Vermeer',
  artistOrCulture: true,
  hasImages: true,
  medium: 'Paintings',
}

export const homeFeaturedSearch = {
  q: 'interior',
  hasImages: true,
  medium: 'Paintings',
  isHighlight: true,
}

export const artistSpotlightSearch = {
  q: 'Johannes Vermeer',
  artistOrCulture: true,
  hasImages: true,
  medium: 'Paintings',
}

export const viewingRoomSearch = {
  q: 'Young Woman with a Water Pitcher',
  title: true,
  hasImages: true,
}

export const viewingRoomFallbackSearch = {
  q: 'Johannes Vermeer',
  artistOrCulture: true,
  hasImages: true,
  medium: 'Paintings',
}
