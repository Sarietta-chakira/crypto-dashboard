/**
 * Pastille de variation en pourcentage, verte/rouge selon le signe.
 * Réutilisée pour la variation 24h sur chaque carte et dans les résultats de recherche.
 */
export default function PriceChangeBadge({ value, size = 'md' }) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return <span className="text-xs font-mono text-inkmuted">—</span>
  }
  const isPositive = value >= 0
  const padding = size === 'sm' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-sm'

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md font-mono font-medium ${padding} ${
        isPositive ? 'bg-gain/10 text-gain' : 'bg-loss/10 text-loss'
      }`}
    >
      <svg
        className={`w-3 h-3 ${isPositive ? '' : 'rotate-180'}`}
        viewBox="0 0 24 24"
        fill="none"
      >
        <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {Math.abs(value).toFixed(2)}%
    </span>
  )
}
