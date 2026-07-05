import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchMarketData } from '../api/coingecko.js'

const REFRESH_INTERVAL_MS = 45_000

/**
 * Charge les données de marché pour une liste d'ids et les rafraîchit
 * périodiquement. Expose { data, status, error, reload, lastUpdated }.
 * status: 'idle' | 'loading' | 'success' | 'error'
 */
export function useMarketData(ids) {
  const [data, setData] = useState([])
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const idsKey = ids.join(',')

  const load = useCallback(async () => {
    if (ids.length === 0) {
      setData([])
      setStatus('success')
      return
    }
    setStatus((prev) => (prev === 'success' ? 'success' : 'loading'))
    setError(null)
    try {
      const result = await fetchMarketData(ids)
      setData(result)
      setStatus('success')
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message || 'Une erreur inattendue est survenue.')
      setStatus('error')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey])

  useEffect(() => {
    load()
    const timer = setInterval(load, REFRESH_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [load])

  return { data, status, error, reload: load, lastUpdated }
}
