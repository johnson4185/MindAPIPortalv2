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
}

export function Table<T>({ columns, data, keyFn, className }: TableProps<T>) {
  return (
    <div className={cn('overflow-x-auto rounded-xl border border-db-border', className)}>
      <table className="w-full border-collapse bg-db-bg2">
        <thead>
          <tr className="bg-db-bg3 border-b border-db-border">
            {columns.map(col => (
              <th key={col.key} className="px-4 py-3 text-left text-[11px] font-bold tracking-wider uppercase text-db-text3 whitespace-nowrap">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={keyFn(row)} className="border-b border-db-border last:border-0 hover:bg-white/[0.02]">
              {columns.map(col => (
                <td key={col.key} className={cn('px-4 py-3 text-sm text-db-text align-middle', col.className)}>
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
