import { create } from 'zustand'
import type { AssociationRule, ProductFrequency, TransactionRecord } from '../types'

interface DataStore {
  datasetName: string
  records: TransactionRecord[]
  baskets: string[][]
  frequencies: ProductFrequency[]
  rules: AssociationRule[]
  loading: boolean
  progress: number
  lastAnalyzed?: string
  setDataset: (name: string, records: TransactionRecord[]) => void
  setRules: (rules: AssociationRule[]) => void
  setLoading: (loading: boolean) => void
  setProgress: (progress: number) => void
}

const buildBaskets = (records: TransactionRecord[]) => {
  const byInvoice = new Map<string, Set<string>>()
  records.forEach((row) => {
    const current = byInvoice.get(row.invoiceNo) ?? new Set<string>()
    current.add(row.description)
    byInvoice.set(row.invoiceNo, current)
  })
  return Array.from(byInvoice.values()).map((set) => Array.from(set))
}

const buildFrequency = (records: TransactionRecord[]): ProductFrequency[] => {
  const map = new Map<string, { units: number; invoices: Set<string> }>()
  const invoiceCount = new Set(records.map((r) => r.invoiceNo)).size || 1
  records.forEach((row) => {
    const current = map.get(row.description) ?? { units: 0, invoices: new Set<string>() }
    current.units += row.quantity
    current.invoices.add(row.invoiceNo)
    map.set(row.description, current)
  })
  return Array.from(map.entries())
    .map(([product, values]) => ({
      product,
      units: values.units,
      transactionCount: values.invoices.size,
      percentage: values.invoices.size / invoiceCount,
    }))
    .sort((a, b) => b.units - a.units)
}

export const useDataStore = create<DataStore>((set) => ({
  datasetName: 'No dataset loaded',
  records: [],
  baskets: [],
  frequencies: [],
  rules: [],
  loading: false,
  progress: 0,
  setDataset: (name, records) =>
    set({
      datasetName: name,
      records,
      baskets: buildBaskets(records),
      frequencies: buildFrequency(records),
      rules: [],
      progress: 0,
    }),
  setRules: (rules) => set({ rules, lastAnalyzed: new Date().toISOString() }),
  setLoading: (loading) => set({ loading }),
  setProgress: (progress) => set({ progress }),
}))
