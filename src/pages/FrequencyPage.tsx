import { useMemo, useState } from 'react'
import { ProductTreemap } from '../components/Charts/ProductTreemap'
import { PageGrid } from '../components/Layout/PageGrid'
import { TerminalInput } from '../components/Terminal/TerminalInput'
import { SortableTable } from '../components/Tables/SortableTable'
import { exportCsv } from '../utils/csvParser'
import { useDataStore } from '../store/dataStore'

export function FrequencyPage() {
  const frequencies = useDataStore((state) => state.frequencies)
  const [query, setQuery] = useState('')
  const filtered = useMemo(
    () => frequencies.filter((item) => item.product.toLowerCase().includes(query.toLowerCase())),
    [frequencies, query],
  )
  const treemapData = useMemo(
    () => filtered.slice(0, 40).map((item) => ({ name: item.product, size: item.units })),
    [filtered],
  )

  const handleExport = () => {
    const csv = exportCsv(
      filtered.map((item) => ({
        Product: item.product,
        Units: item.units,
        Transactions: item.transactionCount,
        Percentage: item.percentage.toFixed(4),
      })),
    )
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = 'frequency_analysis.csv'
    link.click()
  }

  return (
    <div className="page-transition">
      <PageGrid>
        <div className="panel col-8">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ marginBottom: 0 }}>PRODUCT FREQUENCY</h2>
            <button
              type="button"
              className="terminal-btn"
              onClick={handleExport}
              style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-primary)', border: '1px solid rgba(59, 130, 246, 0.2)' }}
            >
              EXPORT REPORT
            </button>
          </div>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <TerminalInput 
              value={query} 
              onChange={setQuery} 
              placeholder="Filter products by name..." 
            />
          </div>

          <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
            <SortableTable
              rows={filtered.slice(0, 200).map((item) => ({
                product: item.product,
                units: item.units,
                txnCount: item.transactionCount,
                pctTxns: `${(item.percentage * 100).toFixed(2)}%`,
              }))}
              columns={[
                { key: 'product', label: 'PRODUCT NAME' },
                { key: 'units', label: 'TOTAL UNITS' },
                { key: 'txnCount', label: 'TRANSACTIONS' },
                { key: 'pctTxns', label: 'PENETRATION' },
              ]}
            />
          </div>
        </div>
        
        <div className="panel col-4">
          <h2>VOLUME DISTRIBUTION</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
            Treemap visualization of the top 40 products by total units sold.
          </p>
          <div style={{ height: '500px' }}>
            <ProductTreemap data={treemapData} />
          </div>
        </div>
      </PageGrid>
    </div>
  )
}
