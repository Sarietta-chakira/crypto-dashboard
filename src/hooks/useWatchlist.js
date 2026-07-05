import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'crypto-ticker:watchlist'

const DEFAULT_COINS = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'btc' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'eth' },
  { id: 'solana', name: 'Solana', symbol: 'sol' },
]

function readStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_COINS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_COINS
  } catch {
    return DEFAULT_COINS
  }
}

/**
 * Gère la liste des cryptomonnaies suivies, persistée en localStorage.
 */
export function useWatchlist() {
  const [coins, setCoins] = useState(readStorage)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(coins))
    } catch {
      // stockage indisponible — on ignore silencieusement
    }
  }, [coins])

  const addCoin = useCallback((coin) => {
    setCoins((prev) => {
      if (prev.some((c) => c.id === coin.id)) return prev
      return [...prev, coin]
    })
  }, [])

  const removeCoin = useCallback((id) => {
    setCoins((prev) => prev.filter((c) => c.id !== id))
  }, [])

  return { coins, addCoin, removeCoin }
}
