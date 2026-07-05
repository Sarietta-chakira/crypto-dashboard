# Ticker — tableau de bord crypto

Tableau de bord React consommant l'API publique **[CoinGecko](https://www.coingecko.com/en/api/documentation)** (recherche + données de marché), sans clé d'API requise.

## Installation

```bash
npm install
npm run dev
```

Puis ouvrez l'URL affichée (généralement `http://localhost:5173`).

> Node.js 18 ou plus récent requis (Vite 5). Vérifiez avec `node -v`.

## Build de production

```bash
npm run build
npm run preview
```

## Fonctionnalités

- Recherche de cryptomonnaie avec suggestions en direct (debounce 350 ms)
- Ajout / suppression de cryptos suivies, persistées en `localStorage`
- Carte par crypto : prix, variation 24h (badge coloré), mini-graphique 7 jours, plafond de marché, volume, plus haut/bas 24h
- Rafraîchissement automatique toutes les 45 secondes + bouton de rafraîchissement manuel
- Gestion des erreurs réseau (y compris la limite de requêtes CoinGecko) avec bouton "réessayer"
- Responsive : 1 colonne en mobile, 2 en tablette, 3 en desktop

## Structure

```
src/
  api/
    coingecko.js         # appels fetch vers CoinGecko (recherche + marchés)
  hooks/
    useWatchlist.js       # liste des cryptos suivies (localStorage)
    useMarketData.js      # chargement + rafraîchissement périodique
  utils/
    format.js             # formatage prix / grands nombres
  components/
    SearchBar.jsx
    CoinCard.jsx
    Sparkline.jsx
    PriceChangeBadge.jsx
    StatRow.jsx
    LoadingSpinner.jsx
    ErrorMessage.jsx
    EmptyState.jsx
  App.jsx
  main.jsx
  index.css
```

## Notes techniques

- Aucune clé d'API : le point d'accès public CoinGecko est utilisé (limité en requêtes/minute sur le plan gratuit — une erreur 429 est gérée explicitement).
- Les données de marché sont récupérées en un seul appel groupé pour toute la watchlist, plutôt qu'un appel par carte, pour limiter la consommation de quota.
- `Sparkline` est l'élément signature : mini-courbe SVG dessinée à la main à partir des prix sur 7 jours, sans librairie de graphiques.
