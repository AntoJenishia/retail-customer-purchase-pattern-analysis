import { useMemo, useState } from 'react'
import { AssociationNetwork } from '../components/Charts/AssociationNetwork'
import { PowerPairCard } from '../components/Insights/PowerPairCard'
import { PageGrid } from '../components/Layout/PageGrid'
import { ScanlineLoader } from '../components/Terminal/ScanlineLoader'
import { RuleTable } from '../components/Tables/RuleTable'
import { useDataStore } from '../store/dataStore'
import type { AssociationRule } from '../types'

const worker = new Worker(new URL('../workers/apriori.worker.ts', import.meta.url), { type: 'module' })

export function BasketPage() {
  const baskets = useDataStore((state) => state.baskets)
  const rules = useDataStore((state) => state.rules)
  const setRules = useDataStore((state) => state.setRules)
  const loading = useDataStore((state) => state.loading)
  const progress = useDataStore((state) => state.progress)
  const setLoading = useDataStore((state) => state.setLoading)
  const setProgress = useDataStore((state) => state.setProgress)

  const [minSupport, setMinSupport] = useState(0.05)
  const [minConfidence, setMinConfidence] = useState(0.3)
  const [minLift, setMinLift] = useState(1.2)

  const powerPairs = useMemo(() => rules.slice(0, 5), [rules])

  const runAnalysis = () => {
    setLoading(true)
    setProgress(0)
    worker.onmessage = (event: MessageEvent<{ type: string; progress?: number; rules?: AssociationRule[] }>) => {
      if (event.data.type === 'progress') setProgress(event.data.progress ?? 0)
      if (event.data.type === 'done') {
        setRules(event.data.rules ?? [])
        setLoading(false)
        setProgress(1)
      }
    }
    worker.postMessage({ transactions: baskets, minSupport, minConfidence, minLift })
  }

  return (
    <div className="page-transition">
      <PageGrid>
        <div className="panel col-12">
          <h2>MARKET BASKET ANALYSIS</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Adjust parameters to find significant product associations. Support filters by rarity, Confidence by reliability.
          </p>
          
          <div className="controls">
            <div className="control-group">
              <label>Min Support: {(minSupport * 100).toFixed(1)}%</label>
              <input 
                type="range" 
                min="0.01" 
                max="0.5" 
                step="0.01" 
                value={minSupport} 
                onChange={(e) => setMinSupport(Number(e.target.value))} 
              />
            </div>
            <div className="control-group">
              <label>Min Confidence: {(minConfidence * 100).toFixed(0)}%</label>
              <input 
                type="range" 
                min="0.1" 
                max="1" 
                step="0.05" 
                value={minConfidence} 
                onChange={(e) => setMinConfidence(Number(e.target.value))} 
              />
            </div>
            <div className="control-group">
              <label>Min Lift Threshold</label>
              <input 
                type="number" 
                step="0.1" 
                value={minLift} 
                onChange={(e) => setMinLift(Number(e.target.value))} 
              />
            </div>
            <button 
              type="button" 
              className="terminal-btn" 
              disabled={loading || baskets.length === 0} 
              onClick={runAnalysis}
              style={{ alignSelf: 'end', padding: '0.8rem' }}
            >
              {loading ? `ANALYZING...` : 'START ANALYSIS'}
            </button>
          </div>
          
          {loading && (
            <div style={{ marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                <span>Processing Itemsets...</span>
                <span>{Math.round(progress * 100)}%</span>
              </div>
              <ScanlineLoader progress={progress} />
            </div>
          )}
        </div>

        <div className="panel col-4">
          <h2>POWER PAIRS</h2>
          <div className="insight-grid" style={{ gridTemplateColumns: '1fr' }}>
            {powerPairs.length > 0 ? (
              powerPairs.map((rule) => (
                <PowerPairCard key={`${rule.antecedent.join('-')}-${rule.consequent.join('-')}`} rule={rule} />
              ))
            ) : (
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>Run analysis to see results</p>
            )}
          </div>
        </div>

        <div className="panel col-8">
          <h2>ASSOCIATION NETWORK</h2>
          <div style={{ height: '450px', background: 'rgba(0,0,0,0.2)', borderRadius: '16px', overflow: 'hidden' }}>
            <AssociationNetwork rules={rules} />
          </div>
        </div>

        <div className="panel col-12">
          <h2>IDENTIFIED RULES</h2>
          <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
            <RuleTable rules={rules} />
          </div>
        </div>
      </PageGrid>
    </div>
  )
}
