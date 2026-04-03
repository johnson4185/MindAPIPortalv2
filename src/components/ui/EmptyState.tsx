import { cn } from '@/lib/utils/cn'
import { Button } from './Button'

interface EmptyStateProps {
  title: string
  description?: string
  action?: string
  onAction?: () => void
  icon?: React.ReactNode
  className?: string
}

export function EmptyState({ title, description, action, onAction, icon, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 text-center', className)}>
      {icon && <div className="mb-4 text-db-text3 opacity-40">{icon}</div>}
      <h3 className="text-base font-bold text-db-text mb-1">{title}</h3>
      {description && <p className="text-sm text-db-text3 mb-4">{description}</p>}
      {action && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>{action}</Button>
      )}
    </div>
  )
}
