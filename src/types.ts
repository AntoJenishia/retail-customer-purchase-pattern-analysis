export interface TransactionRecord {
  invoiceNo: string
  description: string
  quantity: number
  invoiceDate: Date
  customerId?: string
}

export interface AssociationRule {
  antecedent: string[]
  consequent: string[]
  support: number
  confidence: number
  lift: number
  count: number
}

export interface ProductFrequency {
  product: string
  units: number
  transactionCount: number
  percentage: number
}

export interface ColumnMapping {
  transactionId: string
  productName: string
  quantity: string
  date: string
}
