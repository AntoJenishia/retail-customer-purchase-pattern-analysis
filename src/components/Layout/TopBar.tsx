import { useDataStore } from '../../store/dataStore'

export function TopBar() {
  const datasetName = useDataStore((state) => state.datasetName)
  const records = useDataStore((state) => state.records)
  const lastAnalyzed = useDataStore((state) => state.lastAnalyzed)

  return (
    <header className="top-bar">
      <span>
        Dataset: <b>{datasetName || 'No Dataset Loaded'}</b>
      </span>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <span>
          Total Rows: <b>{records.length.toLocaleString()}</b>
        </span>
        {lastAnalyzed && (
          <span>
            Last Sync: <b>{new Date(lastAnalyzed).toLocaleTimeString()}</b>
          </span>
        )}
      </div>
    </header>
  )
}
