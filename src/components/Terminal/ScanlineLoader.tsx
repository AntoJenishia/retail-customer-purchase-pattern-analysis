export function ScanlineLoader({ progress }: { progress?: number }) {
  return (
    <div className="scanline-loader" aria-label="Analysis loading">
      <div className="scanline-fill" style={{ width: `${Math.round((progress ?? 0) * 100)}%` }} />
    </div>
  )
}
