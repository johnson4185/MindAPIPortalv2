import { cn } from '@/lib/utils/cn'

export function Spinner({ className, size = 20 }: { className?: string; size?: number }) {
  return (
    <div
      className={cn('border-2 border-db-red border-t-transparent rounded-full animate-spin', className)}
      style={{ width: size, height: size }}
    />
  )
}
