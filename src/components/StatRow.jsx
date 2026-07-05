/**
 * Ligne label / valeur générique, réutilisée pour toutes les statistiques
 * secondaires d'une carte (volume, plafond de marché, plus haut/bas 24h...).
 */
export default function StatRow({ label, value }) {
  return (
    <div className="flex justify-between text-xs">
      <span className="text-inkmuted">{label}</span>
      <span className="font-mono text-ink">{value}</span>
    </div>
  )
}
