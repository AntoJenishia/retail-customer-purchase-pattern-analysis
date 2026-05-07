import type { AssociationRule } from '../../types'

export function RuleTable({ rules }: { rules: AssociationRule[] }) {
  return (
    <table className="terminal-table">
      <thead>
        <tr>
          <th>RULE</th>
          <th>SUPPORT</th>
          <th>CONFIDENCE</th>
          <th>LIFT</th>
          <th>COUNT</th>
        </tr>
      </thead>
      <tbody>
        {rules.slice(0, 120).map((rule) => (
          <tr
            key={`${rule.antecedent.join('|')}-${rule.consequent.join('|')}`}
            className={rule.lift > 3 ? 'lift-high' : rule.lift > 2 ? 'lift-mid' : ''}
          >
            <td>
              {rule.antecedent.join(', ')} {'->'} {rule.consequent.join(', ')}
            </td>
            <td>{rule.support.toFixed(3)}</td>
            <td>{rule.confidence.toFixed(3)}</td>
            <td>{rule.lift.toFixed(3)}</td>
            <td>{rule.count}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
