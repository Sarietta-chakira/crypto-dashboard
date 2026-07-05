import PriceChangeBadge from './PriceChangeBadge.jsx'
import Sparkline from './Sparkline.jsx'
import StatRow from './StatRow.jsx'
import { formatPrice, formatCompact } from '../utils/format.js'

/**
 * Carte "ticker" pour une cryptomonnaie : prix courant, variation 24h,
 * mini-graphique 7 jours, statistiques secondaires. Reçoit les données déjà
 * chargées par le parent (le rafraîchissement est géré au niveau du dashboard
 * pour toute la watchlist en un seul appel API groupé).
 */
export default function CoinCard({ coin, onRemove }) {
  return (
    <div className="rounded-xl border border-hairline bg-surface shadow-card p-5 flex flex-col gap-4">
      <header className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {coin.image && <img src={coin.image} alt="" className="w-7 h-7 rounded-full" />}
          <div>
            <h3 className="font-display font-semibold text-ink leading-tight">{coin.name}</h3>
            <p className="text-xs text-inkmuted font-mono uppercase">{coin.symbol}</p>
          </div>
        </div>
        <button
          onClick={() => onRemove(coin.id)}
          aria-label={`Retirer ${coin.name} de la watchlist`}
          className="text-inkmuted hover:text-loss transition-colors p-1 -mr-1 -mt-1"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
            <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-2xl font-mono font-medium text-ink leading-none">
            {formatPrice(coin.price)}
          </p>
          <div className="mt-1.5">
            <PriceChangeBadge value={coin.change24h} size="sm" />
          </div>
        </div>
        <Sparkline prices={coin.sparkline} />
      </div>

      <div className="pt-3 border-t border-hairline space-y-1.5">
        <StatRow label="Plafond de marché" value={formatCompact(coin.marketCap)} />
        <StatRow label="Volume 24h" value={formatCompact(coin.volume24h)} />
        <StatRow label="Plus haut / bas 24h" value={`${formatPrice(coin.high24h)} / ${formatPrice(coin.low24h)}`} />
      </div>
    </div>
  )
}
