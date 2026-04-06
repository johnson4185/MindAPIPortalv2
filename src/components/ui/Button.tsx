import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap',
          {
            'bg-db-red text-white border border-db-red hover:bg-db-red2 hover:border-db-red2 shadow-sm':
              variant === 'primary',
            'bg-white text-db-text border border-db-border2 hover:bg-db-bg3 hover:border-db-border3':
              variant === 'outline',
            'bg-transparent text-db-text2 border border-transparent hover:bg-db-bg3 hover:text-db-text':
              variant === 'ghost',
            'bg-db-red-dim text-db-red2 border border-db-border2 hover:bg-[rgba(255,69,0,0.16)]':
              variant === 'danger',
          },
          {
            'px-3 py-1.5 text-sm':   size === 'sm',
            'px-4 py-2 text-sm':     size === 'md',
            'px-5 py-2.5 text-base': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'
