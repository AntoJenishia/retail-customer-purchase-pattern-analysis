import { useMemo } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'
import { HeatmapGrid } from '../components/Charts/HeatmapGrid'
import { PageGrid } from '../components/Layout/PageGrid'
import { useDataStore } from '../store/dataStore'

export function PatternsPage() {
  const records = useDataStore((state) => state.records)
  
  const dayHeat = useMemo(() => {
    const map = new Map<string, number>()
    records.forEach((row) => {
      const day = row.invoiceDate.toLocaleDateString(undefined, { weekday: 'short' })
      const key = `${row.description}|${day}`
      map.set(key, (map.get(key) ?? 0) + 1)
    })
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 80)
      .map(([key, count]) => ({ key, count }))
  }, [records])

  const repeatFunnel = useMemo(() => {
    const basketsByCustomer = new Map<string, string[]>()
    records.forEach((row) => {
      if (!row.customerId) return
      basketsByCustomer.set(row.customerId, [...(basketsByCustomer.get(row.customerId) ?? []), row.description])
    })
    const totalCustomers = basketsByCustomer.size || 1
    let repeated = 0
    basketsByCustomer.forEach((products) => {
      if (new Set(products).size < products.length) repeated += 1
    })
    return { totalCustomers, repeated, rate: (repeated / totalCustomers) * 100 }
  }, [records])

  const hourHistogram = useMemo(() => {
    const map = new Map<number, number>()
    // Initialize all hours
    for (let i = 0; i < 24; i++) map.set(i, 0)
    records.forEach((row) => {
      const hour = row.invoiceDate.getHours()
      map.set(hour, (map.get(hour) ?? 0) + 1)
    })
    return Array.from(map.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([hour, count]) => ({ hour: `${hour}:00`, count }))
  }, [records])

  return (
    <div className="page-transition">
      <PageGrid>
        <div className="panel col-8">
          <h2>ACTIVITY BY HOUR</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Distribution of transactions throughout the day to identify peak shopping hours.
          </p>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourHistogram} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity={0.2}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="hour" 
                  stroke="var(--text-secondary)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="var(--text-secondary)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--accent-primary)' }}
                />
                <Bar dataKey="count" fill="url(#barGradient)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel col-4">
          <h2>RETENTION INSIGHTS</h2>
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2rem' }}>
            <div className="insight-card">
              <span className="badge">Retention Rate</span>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
                {repeatFunnel.rate.toFixed(1)}%
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                {repeatFunnel.repeated.toLocaleString()} out of {repeatFunnel.totalCustomers.toLocaleString()} customers are repeat buyers.
              </p>
            </div>
            <div className="insight-card" style={{ borderColor: 'var(--accent-secondary)' }}>
              <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-secondary)' }}>Status</span>
              <div style={{ fontSize: '1.2rem', fontWeight: '600' }}>
                {repeatFunnel.rate > 20 ? 'Strong Loyalty' : 'Growth Opportunity'}
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                Based on current purchase patterns.
              </p>
            </div>
          </div>
        </div>

        <div className="panel col-12">
          <h2>PRODUCT POPULARITY BY DAY</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            A heatmap visualizing the frequency of product purchases across different days of the week.
          </p>
          <div style={{ minHeight: '300px' }}>
            <HeatmapGrid cells={dayHeat} />
          </div>
        </div>
      </PageGrid>
    </div>
  )
}
