/**
 * Élément signature du tableau de bord : mini-courbe SVG des 7 derniers jours,
 * dessinée à la main (sans librairie de charts) à partir d'une série de prix.
 * La couleur suit le sens de la tendance (premier vs dernier point).
 */
export default function Sparkline({ prices, width = 120, height = 40 }) {
  if (!prices || prices.length < 2) {
    return <div style={{ width, height }} className="flex items-center justify-center text-inkmuted text-xs font-mono">n/a</div>
  }

  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const range = max - min || 1
  const stepX = width / (prices.length - 1)

  const points = prices.map((p, i) => {
    const x = i * stepX
    const y = height - ((p - min) / range) * (height - 4) - 2
    return [x, y]
  })

  const path = points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const areaPath = `${path} L${width},${height} L0,${height} Z`

  const trendUp = prices[prices.length - 1] >= prices[0]
  const color = trendUp ? '#2FD98A' : '#F0466B'
  const gradientId = `spark-grad-${trendUp ? 'up' : 'down'}-${Math.round(prices[0] * 100)}`

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradientId})`} stroke="none" />
      <path d={path} fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}
