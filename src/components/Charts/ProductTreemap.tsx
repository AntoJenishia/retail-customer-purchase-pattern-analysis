import { ResponsiveContainer, Treemap, Tooltip } from 'recharts'

export function ProductTreemap({ data }: { data: Array<{ name: string; size: number }> }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <Treemap 
        data={data} 
        dataKey="size" 
        nameKey="name" 
        stroke="var(--bg-secondary)" 
        fill="var(--accent-primary)"
        isAnimationActive={true}
      >
        <Tooltip 
          contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
          itemStyle={{ color: 'var(--accent-primary)' }}
        />
      </Treemap>
    </ResponsiveContainer>
  )
}
