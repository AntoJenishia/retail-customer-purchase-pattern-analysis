export function HeatmapGrid({ cells }: { cells: Array<{ key: string; count: number }> }) {
  return (
    <div className="heat-grid">
      {cells.map((cell) => (
        <div key={cell.key} className="heat-cell" style={{ opacity: Math.min(1, 0.2 + cell.count / 10) }}>
          <span>{cell.key}</span>
          <strong>{cell.count}</strong>
        </div>
      ))}
    </div>
  )
}
