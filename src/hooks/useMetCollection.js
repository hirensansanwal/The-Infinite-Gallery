import { useEffect, useState } from 'react'
import { searchCollection } from '../lib/met'

export function useMetCollection(searchParams, limit = 6) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(Boolean(searchParams))
  const [error, setError] = useState('')
  const key = JSON.stringify(searchParams ?? null)
  const hasSearchParams = Boolean(searchParams)

  useEffect(() => {
    let cancelled = false

    async function loadCollection() {
      if (!hasSearchParams) {
        setData([])
        setError('')
        setLoading(false)
        return
      }

      setLoading(true)
      setError('')

      try {
        const nextData = await searchCollection(JSON.parse(key), limit)

        if (!cancelled) {
          setData(nextData)
        }
      } catch (nextError) {
        if (!cancelled) {
          setError(nextError instanceof Error ? nextError.message : 'Unable to load the collection.')
          setData([])
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadCollection()

    return () => {
      cancelled = true
    }
  }, [key, limit, hasSearchParams])

  return { data, loading, error }
}
