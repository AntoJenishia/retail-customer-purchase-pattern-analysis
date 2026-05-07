import { useMemo, useState } from 'react'

type Direction = 'asc' | 'desc'

interface Column<T> {
  key: keyof T
  label: string
}

export function SortableTable<T extends Record<string, string | number>>({
  rows,
  columns,
}: {
  rows: T[]
  columns: Array<Column<T>>
}) {
  const [sortKey, setSortKey] = useState<keyof T>(columns[0].key)
  const [direction, setDirection] = useState<Direction>('desc')

  const sortedRows = useMemo(() => {
    return [...rows].sort((a, b) => {
      const left = a[sortKey]
      const right = b[sortKey]
      if (left === right) return 0
      if (direction === 'asc') return left > right ? 1 : -1
      return left < right ? 1 : -1
    })
  }, [direction, rows, sortKey])

  return (
    <table className="terminal-table">
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={String(column.key)}
              onClick={() => {
                if (sortKey === column.key) {
                  setDirection(direction === 'asc' ? 'desc' : 'asc')
                } else {
                  setSortKey(column.key)
                  setDirection('desc')
                }
              }}
            >
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedRows.map((row, index) => (
          <tr key={index}>
            {columns.map((column) => (
              <td key={String(column.key)}>{row[column.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
