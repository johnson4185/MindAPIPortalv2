import { forwardRef, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  hint?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, hint, id, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={id} className="block text-[13px] font-semibold text-db-text2">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          className={cn(
            'w-full bg-db-bg3 border border-db-border2 rounded-md px-3.5 py-2.5 text-sm text-db-text placeholder:text-db-text3 resize-y min-h-[90px] leading-relaxed transition-all',
            'focus:border-db-red focus:shadow-[0_0_0_3px_rgba(255,54,33,0.12)] focus:outline-none',
            className
          )}
          {...props}
        />
        {hint && <p className="text-xs text-db-text3">{hint}</p>}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'
