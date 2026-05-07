/// <reference lib="webworker" />
import { runApriori } from '../utils/apriori'

interface WorkerRequest {
  transactions: string[][]
  minSupport: number
  minConfidence: number
  minLift: number
}

self.onmessage = (event: MessageEvent<WorkerRequest>) => {
  const { transactions, minSupport, minConfidence, minLift } = event.data
  const rules = runApriori(
    transactions,
    minSupport,
    minConfidence,
    minLift,
    (progress) => self.postMessage({ type: 'progress', progress }),
  )
  self.postMessage({ type: 'done', rules })
}

export {}
