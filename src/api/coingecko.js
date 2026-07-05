// Client pour l'API publique CoinGecko — gratuite, sans clé requise pour les
// endpoints de base. Docs : https://www.coingecko.com/en/api/documentation
// Note : le niveau gratuit est limité en requêtes/minute ; en cas de code 429,
// on renvoie une erreur explicite plutôt que de réessayer en boucle.

const BASE_URL = 'https://api.coingecko.com/api/v3'

class CryptoApiError extends Error {
  constructor(message, cause) {
    super(message)
    this.name = 'CryptoApiError'
    this.cause = cause
  }
}

async function request(path) {
  let res
  try {
    res = await fetch(`${BASE_URL}${path}`)
  } catch (err) {
    throw new CryptoApiError('Connexion à CoinGecko impossible. Vérifiez votre réseau.', err)
  }

  if (res.status === 429) {
    throw new CryptoApiError('Limite de requêtes CoinGecko atteinte. Patientez une minute puis réessayez.')
  }
  if (!res.ok) {
    throw new CryptoApiError(`CoinGecko a répondu avec une erreur (${res.status}).`)
  }
  return res.json()
}

/**
 * Recherche des cryptomonnaies par nom ou symbole.
 * @param {string} query
 * @returns {Promise<Array<{id:string, name:string, symbol:string, thumb:string}>>}
 */
export async function searchCoins(query) {
  if (!query || query.trim().length < 2) return []
  const data = await request(`/search?query=${encodeURIComponent(query.trim())}`)
  return (data.coins || []).slice(0, 8).map((c) => ({
    id: c.id,
    name: c.name,
    symbol: c.symbol,
    thumb: c.thumb,
  }))
}

/**
 * Récupère les données de marché (prix, variation, sparkline) pour une liste d'ids.
 * @param {string[]} ids
 */
export async function fetchMarketData(ids) {
  if (!ids || ids.length === 0) return []
  const params = new URLSearchParams({
    vs_currency: 'usd',
    ids: ids.join(','),
    order: 'market_cap_desc',
    sparkline: 'true',
    price_change_percentage: '24h',
  })
  const data = await request(`/coins/markets?${params.toString()}`)
  return data.map((c) => ({
    id: c.id,
    name: c.name,
    symbol: c.symbol,
    image: c.image,
    price: c.current_price,
    change24h: c.price_change_percentage_24h,
    marketCap: c.market_cap,
    volume24h: c.total_volume,
    high24h: c.high_24h,
    low24h: c.low_24h,
    sparkline: c.sparkline_in_7d?.price || [],
  }))
}

export { CryptoApiError }
