const API_BASE = '/api/met'
const responseCache = new Map()

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

async function readJson(url) {
  if (!responseCache.has(url)) {
    responseCache.set(
      url,
      fetch(url).then(async (response) => {
        if (!response.ok) {
          throw new Error(`The Met API request failed with ${response.status}`)
        }

        return response.json()
      }),
    )
  }

  return responseCache.get(url)
}

function buildUrl(path, params = {}) {
  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') {
      return
    }

    searchParams.set(key, String(value))
  })

  const queryString = searchParams.toString()
  return queryString ? `${API_BASE}${path}?${queryString}` : `${API_BASE}${path}`
}

function pickImage(object) {
  return object.primaryImageSmall || object.primaryImage || object.additionalImages?.[0] || ''
}

function pickHeroImage(object) {
  return object.primaryImage || object.primaryImageSmall || object.additionalImages?.[0] || ''
}

function pickArtist(object) {
  return object.artistDisplayName || object.culture || object.period || 'Unknown Artist'
}

function pickDate(object) {
  return object.objectDate || object.accessionYear || 'Date unavailable'
}

function pickLocation(object) {
  return object.repository || object.city || object.country || 'The Metropolitan Museum of Art'
}

function pickDimensions(object) {
  if (object.dimensions) {
    return object.dimensions
  }

  const measurements = object.measurements?.[0]?.elementMeasurements
  const firstEntry = measurements ? Object.values(measurements)[0] : ''
  return firstEntry || 'Dimensions unavailable'
}

export function formatArtistYears(artwork) {
  if (!artwork) {
    return ''
  }

  const start = artwork.artistBeginDate || ''
  const end = artwork.artistEndDate || ''

  if (!start && !end) {
    return artwork.objectDate
  }

  if (start && end) {
    return `${start} - ${end}`
  }

  return start || end
}

export function normalizeArtwork(object) {
  return {
    id: object.objectID,
    title: object.title || 'Untitled',
    artist: pickArtist(object),
    artistAlphaSort: object.artistAlphaSort || '',
    artistBio: object.artistDisplayBio || object.artistNationality || object.culture || '',
    artistBeginDate: object.artistBeginDate || '',
    artistEndDate: object.artistEndDate || '',
    objectDate: pickDate(object),
    image: pickImage(object),
    heroImage: pickHeroImage(object),
    medium: object.medium || object.objectName || 'Artwork',
    dimensions: pickDimensions(object),
    location: pickLocation(object),
    department: object.department || '',
    classification: object.classification || '',
    culture: object.culture || '',
    period: object.period || object.culture || object.objectDate || '',
    creditLine: object.creditLine || '',
    objectURL: object.objectURL || '',
    isHighlight: object.isHighlight || false,
    tags: object.tags?.map((tag) => tag.term) || [],
  }
}

function scoreArtwork(artwork, query) {
  const normalizedQuery = normalizeText(query)

  if (!normalizedQuery) {
    return 0
  }

  const artist = normalizeText(artwork.artist)
  const artistAlphaSort = normalizeText(artwork.artistAlphaSort)
  const title = normalizeText(artwork.title)
  const culture = normalizeText(artwork.culture)
  const period = normalizeText(artwork.period)
  const classification = normalizeText(artwork.classification)
  const tags = normalizeText(artwork.tags.join(' '))

  let score = 0

  if (artist === normalizedQuery || artistAlphaSort === normalizedQuery) {
    score += 160
  }

  if (artist.includes(normalizedQuery) || artistAlphaSort.includes(normalizedQuery)) {
    score += 100
  }

  if (title === normalizedQuery) {
    score += 80
  }

  if (title.includes(normalizedQuery)) {
    score += 56
  }

  if (culture.includes(normalizedQuery)) {
    score += 28
  }

  if (period.includes(normalizedQuery) || classification.includes(normalizedQuery)) {
    score += 20
  }

  if (tags.includes(normalizedQuery)) {
    score += 14
  }

  if (artwork.isHighlight) {
    score += 8
  }

  return score
}

async function searchObjectIdsByStrategies(params, limit) {
  const baseParams = { ...params }
  const query = baseParams.q
  delete baseParams.q

  const strategies = [
    { ...baseParams, q: query, artistOrCulture: true },
    { ...baseParams, q: query, title: true },
    { ...baseParams, q: query, tags: true },
    { ...baseParams, q: query },
  ]

  const idGroups = await Promise.all(strategies.map((strategy) => searchObjectIds(strategy)))
  const mergedIds = []
  const seenIds = new Set()
  const idsPerStrategy = Math.max(limit * 4, 16)

  for (const ids of idGroups) {
    for (const id of ids.slice(0, idsPerStrategy)) {
      if (!seenIds.has(id)) {
        seenIds.add(id)
        mergedIds.push(id)
      }
    }
  }

  return mergedIds
}

async function getObjectsUntilEnough(ids, limit, sampleSize) {
  const artworks = []
  const batchSize = 8

  for (let index = 0; index < sampleSize && artworks.length < limit; index += batchSize) {
    const batchIds = ids.slice(index, index + batchSize)
    const batchObjects = await Promise.all(batchIds.map((objectId) => getObject(objectId)))
    artworks.push(...batchObjects.filter((artwork) => artwork.image))
  }

  return artworks
}

export async function searchObjectIds(params) {
  const searchUrl = buildUrl('/search', params)
  const result = await readJson(searchUrl)
  return result.objectIDs || []
}

export async function getObject(objectId) {
  const objectUrl = buildUrl(`/objects/${objectId}`)
  const result = await readJson(objectUrl)
  return normalizeArtwork(result)
}

export async function searchCollection(params, limit = 6) {
  const shouldUseRankedSearch =
    Boolean(params?.q) && !params?.artistOrCulture && !params?.title && !params?.tags

  const ids = shouldUseRankedSearch
    ? await searchObjectIdsByStrategies(params, limit)
    : await searchObjectIds(params)

  if (!ids.length) {
    return []
  }

  const sampleSize = shouldUseRankedSearch ? Math.max(limit * 4, 24) : Math.max(limit * 3, 14)
  const objects = await getObjectsUntilEnough(ids, shouldUseRankedSearch ? limit * 2 : limit, sampleSize)

  const deduped = objects
    .filter((artwork) => artwork.image)
    .filter((artwork, index, array) => array.findIndex((entry) => entry.id === artwork.id) === index)

  const ranked = shouldUseRankedSearch
    ? deduped
        .map((artwork) => ({ artwork, score: scoreArtwork(artwork, params.q) }))
        .sort((left, right) => right.score - left.score)
        .map((entry) => entry.artwork)
    : deduped

  return ranked.slice(0, limit)
}
