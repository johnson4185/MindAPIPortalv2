import { cn } from '@/lib/utils/cn'

interface CodeBlockProps {
  code: string
  title?: string
  className?: string
}

export function CodeBlock({ code, title, className }: CodeBlockProps) {
  return (
    <div className={cn('bg-db-bg border border-db-border rounded-md overflow-hidden', className)}>
      {title && (
        <div className="bg-db-bg3 px-3.5 py-2.5 border-b border-db-border text-[11px] font-bold tracking-wider uppercase text-db-text3">
          {title}
        </div>
      )}
      <pre className="p-3.5 font-mono text-[13px] text-db-cyan leading-relaxed overflow-x-auto max-h-[360px] whitespace-pre-wrap break-words">
        {code}
      </pre>
    </div>
  )
}
