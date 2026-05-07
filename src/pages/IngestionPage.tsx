import { useMemo, useState } from 'react'
import { FrequencyBarChart } from '../components/Charts/FrequencyBarChart'
import { TransactionTimeline } from '../components/Charts/TransactionTimeline'
import { PageGrid } from '../components/Layout/PageGrid'
import { generateDemoCsv } from '../utils/demoDataset'
import { parseCsvRows, parseRetailCsvWithMapping } from '../utils/csvParser'
import { useDataStore } from '../store/dataStore'
import type { ColumnMapping } from '../types'

export function IngestionPage() {
  const frequencies = useDataStore((state) => state.frequencies)
  const records = useDataStore((state) => state.records)
  const setDataset = useDataStore((state) => state.setDataset)
  const [rows, setRows] = useState<Array<Record<string, string>>>([])
  const [name, setName] = useState('')
  const [mapping, setMapping] = useState<ColumnMapping>({
    transactionId: 'InvoiceNo',
    productName: 'Description',
    quantity: 'Quantity',
    date: 'InvoiceDate',
  })

  const topProducts = useMemo(() => frequencies.slice(0, 10), [frequencies])
  const timeline = useMemo(() => {
    const map = new Map<string, number>()
    records.forEach((record) => {
      const key = record.invoiceDate.toISOString().slice(0, 10)
      map.set(key, (map.get(key) ?? 0) + 1)
    })
    return Array.from(map.entries()).map(([date, count]) => ({ date, count }))
  }, [records])

  const handleCsv = async (content: string, datasetName: string) => {
    const parsedRows = await parseCsvRows(content)
    setRows(parsedRows)
    setName(datasetName)
  }

  const applyMapping = () => {
    if (rows.length === 0) return
    setDataset(name, parseRetailCsvWithMapping(rows, mapping))
  }

  const columns = rows.length > 0 ? Object.keys(rows[0]) : []

  return (
    <div className="page-transition">
      <PageGrid>
        <div className="panel col-6">
          <h2>DATA INGESTION</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Upload your retail transaction dataset (CSV format) to begin analysis.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input
              aria-label="Upload CSV"
              type="file"
              accept=".csv"
              style={{ width: '100%' }}
              onChange={async (event) => {
                const file = event.target.files?.[0]
                if (!file) return
                handleCsv(await file.text(), file.name)
              }}
            />
            
            <button 
              className="terminal-btn" 
              type="button" 
              onClick={() => handleCsv(generateDemoCsv(), 'Demo Dataset')}
              style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--glass-border)' }}
            >
              LOAD SAMPLE DATASET
            </button>
          </div>

          {columns.length > 0 && (
            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid var(--border-color)' }}>
              <h3 style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>COLUMN MAPPING</h3>
              <div className="mapping-grid">
                <div className="mapping-item">
                  <label>Transaction ID</label>
                  <select value={mapping.transactionId} onChange={(e) => setMapping({ ...mapping, transactionId: e.target.value })}>
                    {columns.map((column) => <option key={column}>{column}</option>)}
                  </select>
                </div>
                <div className="mapping-item">
                  <label>Product Name</label>
                  <select value={mapping.productName} onChange={(e) => setMapping({ ...mapping, productName: e.target.value })}>
                    {columns.map((column) => <option key={column}>{column}</option>)}
                  </select>
                </div>
                <div className="mapping-item">
                  <label>Quantity</label>
                  <select value={mapping.quantity} onChange={(e) => setMapping({ ...mapping, quantity: e.target.value })}>
                    {columns.map((column) => <option key={column}>{column}</option>)}
                  </select>
                </div>
                <div className="mapping-item">
                  <label>Invoice Date</label>
                  <select value={mapping.date} onChange={(e) => setMapping({ ...mapping, date: e.target.value })}>
                    {columns.map((column) => <option key={column}>{column}</option>)}
                  </select>
                </div>
              </div>
              <button 
                className="terminal-btn" 
                type="button" 
                onClick={applyMapping}
                style={{ width: '100%', marginTop: '1.5rem' }}
              >
                PROCESS DATASET
              </button>
            </div>
          )}
        </div>

        <div className="panel col-6">
          <h2>TOP PRODUCTS</h2>
          <div style={{ height: '300px' }}>
            <FrequencyBarChart data={topProducts} />
          </div>
        </div>

        <div className="panel col-12">
          <h2>TRANSACTION VOLUME OVER TIME</h2>
          <div style={{ height: '250px' }}>
            <TransactionTimeline data={timeline} />
          </div>
        </div>
      </PageGrid>
    </div>
  )
}
