import { cn } from '@/lib/utils/cn'
import type { ReactNode } from 'react'

interface Column<T> {
  key: string
  header: string
  render: (row: T) => ReactNode
  className?: string
}

interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  keyFn: (row: T) => string
  className?: string
  onRowClick?: (row: T) => void
  emptyMessage?: string
}

export function Table<T>({ columns, data, keyFn, className, onRowClick, emptyMessage }: TableProps<T>) {
  return (
    <div className={cn('overflow-x-auto rounded-xl border border-db-border', className)}>
      <table className="w-full border-collapse bg-db-bg2">
        <thead>
          <tr className="bg-db-bg3 border-b border-db-border">
            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 text-left text-xs font-bold tracking-wider uppercase text-db-text3 whitespace-nowrap">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-12 text-center text-sm text-db-text3">
                {emptyMessage ?? 'No records found'}
              </td>
            </tr>
          ) : data.map(row => (
            <tr
              key={keyFn(row)}
              onClick={() => onRowClick?.(row)}
              className={cn(
                'border-b border-db-border last:border-0 hover:bg-db-bg3 transition-colors',
                onRowClick && 'cursor-pointer'
              )}
            >
              {columns.map(col => (
                <td key={col.key} className={cn('px-4 py-3.5 text-sm text-db-text align-middle', col.className)}>
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
