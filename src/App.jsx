import { useWatchlist } from './hooks/useWatchlist.js'
import { useMarketData } from './hooks/useMarketData.js'
import SearchBar from './components/SearchBar.jsx'
import CoinCard from './components/CoinCard.jsx'
import EmptyState from './components/EmptyState.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'

export default function App() {
  const { coins, addCoin, removeCoin } = useWatchlist()
  const ids = coins.map((c) => c.id)
  const { data, status, error, reload, lastUpdated } = useMarketData(ids)

  return (
    <div className="min-h-screen">
      <header className="border-b border-hairline bg-surface/70 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div className="flex items-baseline gap-2.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-gain" aria-hidden="true" />
            <h1 className="font-display font-bold text-lg text-ink tracking-tight">Ticker</h1>
            <span className="text-xs font-mono text-inkmuted hidden sm:inline">
              cours en direct — CoinGecko
            </span>
          </div>
          <SearchBar onSelect={addCoin} excludeIds={ids} />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {coins.length === 0 ? (
          <EmptyState
            title="Watchlist vide"
            description="Ajoutez une première cryptomonnaie pour afficher son cours."
          />
        ) : status === 'loading' ? (
          <div className="py-16 flex justify-center">
            <LoadingSpinner label="Récupération des cours…" />
          </div>
        ) : status === 'error' ? (
          <ErrorMessage message={error} onRetry={reload} />
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-mono text-inkmuted">
                {lastUpdated &&
                  `Dernière mise à jour ${new Intl.DateTimeFormat('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  }).format(lastUpdated)}`}
              </p>
              <button
                onClick={reload}
                className="text-xs font-mono text-accent hover:text-accent/80 transition-colors flex items-center gap-1.5"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 4v5h5M20 20v-5h-5M4.6 15A8 8 0 0 0 19 9M19.4 9A8 8 0 0 0 5 15"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Actualiser
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.map((coin) => (
                <CoinCard key={coin.id} coin={coin} onRemove={removeCoin} />
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-8 text-xs font-mono text-inkmuted">
        Données fournies par CoinGecko — actualisation automatique toutes les 45 secondes.
      </footer>
    </div>
  )
}
