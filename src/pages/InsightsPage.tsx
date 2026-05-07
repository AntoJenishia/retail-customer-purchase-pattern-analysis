import { useMemo } from 'react'
import { InsightCard } from '../components/Insights/InsightCard'
import { PageGrid } from '../components/Layout/PageGrid'
import { useDataStore } from '../store/dataStore'

export function InsightsPage() {
  const rules = useDataStore((state) => state.rules)
  const insights = useMemo(
    () =>
      rules.slice(0, 12).map((rule, idx) => ({
        id: idx,
        metric: `STRATEGY #${idx + 1}`,
        title: `Cross-sell Opportunity`,
        text: `Customers purchasing [${rule.antecedent.join(', ')}] have a high probability of also buying [${rule.consequent.join(', ')}]. Recommended for product bundling or checkout recommendations.`,
        confidence: `Confidence: ${(rule.confidence * 100).toFixed(1)}%`,
        lift: `Lift Score: ${rule.lift.toFixed(2)}x`
      })),
    [rules],
  )

  return (
    <div className="page-transition">
      <PageGrid>
        <div className="panel col-12">
          <h2>MARKETING STRATEGY RECOMMENDATIONS</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
            Derived from Market Basket Analysis. These insights suggest high-probability product combinations that can be used for inventory placement and promotional bundles.
          </p>
          
          {insights.length > 0 ? (
            <div className="insight-grid">
              {insights.map((insight, index) => (
                <div key={insight.id} className="insight-card" style={{ animationDelay: `${index * 50}ms` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span className="badge">{insight.metric}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-secondary)', fontWeight: 600 }}>{insight.lift}</span>
                  </div>
                  <h3 style={{ fontSize: '1rem', margin: '0.5rem 0', color: 'var(--text-primary)' }}>{insight.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                    {insight.text}
                  </p>
                  <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--accent-primary)' }}>
                    {insight.confidence}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
              <h3>No insights generated yet</h3>
              <p>Run the Market Basket Analysis on the "Market Basket" page to generate recommendations.</p>
            </div>
          )}
        </div>
      </PageGrid>
    </div>
  )
}
