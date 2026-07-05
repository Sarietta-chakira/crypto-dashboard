/**
 * Formate un prix en dollars, avec plus de décimales pour les très petites valeurs
 * (utile pour les memecoins dont le prix unitaire est proche de zéro).
 */
export function formatPrice(value) {
  if (value === null || value === undefined) return '—'
  const decimals = value < 1 ? 6 : value < 100 ? 2 : 0
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/**
 * Formate une grande quantité (market cap, volume) en notation compacte : 1,2 Md$, 850 M$...
 */
export function formatCompact(value) {
  if (value === null || value === undefined) return '—'
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value)
}
