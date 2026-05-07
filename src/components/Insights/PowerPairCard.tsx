import type { AssociationRule } from '../../types'

export function PowerPairCard({ rule }: { rule: AssociationRule }) {
  return (
    <div className="insight-card" style={{ padding: '1rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        {rule.antecedent.map(item => (
          <span key={item} className="badge" style={{ fontSize: '0.6rem' }}>{item}</span>
        ))}
      </div>
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.7rem', textAlign: 'center', marginBottom: '0.75rem' }}>
        leads to
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {rule.consequent.map(item => (
          <span key={item} className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-secondary)', fontSize: '0.6rem' }}>{item}</span>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
        <span>LIFT: {rule.lift.toFixed(2)}x</span>
        <span style={{ color: 'var(--text-secondary)' }}>{(rule.confidence * 100).toFixed(0)}% CONF.</span>
      </div>
    </div>
  )
}
