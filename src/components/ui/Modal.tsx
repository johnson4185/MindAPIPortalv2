'use client'
import { useEffect, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}

export function Modal({ open, onClose, title, children, footer, className }: ModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div
        className={cn('bg-db-bg2 border border-db-border2 rounded-xl w-[560px] max-w-[95vw] max-h-[88vh] overflow-y-auto shadow-[0_40px_100px_rgba(0,0,0,0.8)] animate-fade-up', className)}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-db-border sticky top-0 bg-db-bg2 z-10">
          <h2 className="text-base font-bold tracking-tight">{title}</h2>
          <button onClick={onClose} className="p-1 rounded-md hover:bg-db-bg4 text-db-text2 hover:text-db-text transition-colors">
            <X size={16} />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2 px-6 py-4 border-t border-db-border bg-db-bg3 rounded-b-xl">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
