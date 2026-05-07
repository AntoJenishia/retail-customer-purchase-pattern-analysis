import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts'
import type { ProductFrequency } from '../../types'

export function FrequencyBarChart({ data }: { data: ProductFrequency[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={data} 
        layout="vertical"
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid stroke="rgba(255,255,255,0.05)" horizontal={false} />
        <XAxis type="number" stroke="var(--text-secondary)" fontSize={10} axisLine={false} tickLine={false} />
        <YAxis 
          type="category" 
          dataKey="product" 
          width={100} 
          stroke="var(--text-secondary)" 
          fontSize={10} 
          axisLine={false} 
          tickLine={false} 
        />
        <Tooltip 
          contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
          itemStyle={{ color: 'var(--accent-primary)' }}
        />
        <Bar dataKey="units" fill="var(--accent-primary)" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
