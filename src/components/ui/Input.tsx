import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={id} className="block text-[13px] font-semibold text-db-text2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            'w-full bg-db-bg3 border border-db-border2 rounded-md px-3.5 py-2.5 text-sm text-db-text placeholder:text-db-text3 transition-all',
            'focus:border-db-red focus:shadow-[0_0_0_3px_rgba(255,54,33,0.12)] focus:outline-none',
            error && 'border-db-red2',
            className
          )}
          {...props}
        />
        {hint && !error && <p className="text-xs text-db-text3">{hint}</p>}
        {error && <p className="text-xs text-db-red2">{error}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'
