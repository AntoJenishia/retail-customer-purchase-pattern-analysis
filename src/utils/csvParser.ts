import Papa from 'papaparse'
import type { ColumnMapping, TransactionRecord } from '../types'

export function parseCsvRows(content: string): Promise<Array<Record<string, string>>> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(content, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => resolve(result.data),
      error: reject,
    })
  })
}

export function parseRetailCsvWithMapping(
  rows: Array<Record<string, string>>,
  mapping: ColumnMapping,
): TransactionRecord[] {
  return rows
    .filter((row) => row[mapping.transactionId] && row[mapping.productName])
    .map((row) => ({
      invoiceNo: row[mapping.transactionId],
      description: row[mapping.productName].trim(),
      quantity: Number(row[mapping.quantity]) || 1,
      invoiceDate: new Date(row[mapping.date]),
      customerId: row.CustomerID,
    }))
}

export function exportCsv(rows: Array<Record<string, string | number>>): string {
  return Papa.unparse(rows)
}
