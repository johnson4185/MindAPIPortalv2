'use client'

import { cn } from '@/lib/utils/cn'
import { Check } from 'lucide-react'

const steps = [
  { label: 'Upload',    short: '1' },
  { label: 'Basic',     short: '2' },
  { label: 'Backend',   short: '3' },
  { label: 'Security',  short: '4' },
  { label: 'Traffic',   short: '5' },
  { label: 'Transforms',short: '6' },
  { label: 'Plugins',   short: '7' },
  { label: 'Review',    short: '8' },
]

interface PublishStepperProps {
  current: number
  onStepClick: (step: number) => void
}

export function PublishStepper({ current, onStepClick }: PublishStepperProps) {
  return (
    <div className="flex items-center w-full">
      {steps.map((step, i) => {
        const num      = i + 1
        const done     = num < current
        const active   = num === current

        return (
          <div key={step.label} className="flex items-center flex-1 last:flex-none">
            {/* Step node */}
            <button
              onClick={() => onStepClick(num)}
              className="flex flex-col items-center gap-1.5 group shrink-0"
            >
              <span className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all',
                active && 'bg-db-red border-db-red text-white shadow-[0_0_0_4px_rgba(37,99,235,0.12)]',
                done   && 'bg-db-green border-db-green text-white',
                !active && !done && 'border-db-border2 text-db-text3 bg-db-bg2 group-hover:border-db-red group-hover:text-db-red'
              )}>
                {done ? <Check size={14} strokeWidth={2.5} /> : num}
              </span>
              <span className={cn(
                'text-[11px] font-bold whitespace-nowrap transition-colors',
                active && 'text-db-red',
                done   && 'text-db-text2',
                !active && !done && 'text-db-text3'
              )}>
                {step.label}
              </span>
            </button>

            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className={cn(
                'flex-1 h-0.5 mx-2 mb-5 rounded-full transition-colors',
                num < current ? 'bg-db-green' : 'bg-db-border2'
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}
