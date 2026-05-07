import { NavLink } from 'react-router-dom'
import { useDataStore } from '../../store/dataStore'

const links = [
  ['/', 'Dataset Ingestion'],
  ['/frequency', 'Product Frequency'],
  ['/basket', 'Market Basket'],
  ['/patterns', 'Purchase Patterns'],
  ['/insights', 'Actionable Insights'],
] as const

export function Sidebar() {
  const frequencies = useDataStore((state) => state.frequencies)
  const baskets = useDataStore((state) => state.baskets)
  
  return (
    <aside className="sidebar">
      <div className="terminal-heading">
        <div style={{ width: '32px', height: '32px', background: 'var(--accent-primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>R</div>
        RETAIL ANALYTICS
      </div>
      
      <nav className="sidebar-nav">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {label}
          </NavLink>
        ))}
      </nav>
      
      <div className="metric-stack">
        <div className="metric-item">
          <span>Transactions</span>
          <span className="metric-value">{baskets.length.toLocaleString()}</span>
        </div>
        <div className="metric-item">
          <span>Unique Items</span>
          <span className="metric-value">{frequencies.length.toLocaleString()}</span>
        </div>
      </div>
    </aside>
  )
}
