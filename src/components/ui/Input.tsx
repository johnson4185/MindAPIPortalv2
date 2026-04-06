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
          <label htmlFor={id} className="block text-sm font-bold text-db-text2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            'w-full bg-db-bg3 border border-db-border2 rounded-xl px-4 py-2.5 text-base text-db-text placeholder:text-db-text3 transition-all',
            'focus:border-db-red focus:shadow-[0_0_0_3px_rgba(255,69,0,0.10)] focus:outline-none',
            error && 'border-db-red',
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
