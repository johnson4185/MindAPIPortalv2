'use client'

import { cn } from '@/lib/utils/cn'
import { Check } from 'lucide-react'

const steps = [
  'Upload Spec',
  'Select Endpoints',
  'Basic Info',
  'Backend',
  'Security',
  'Traffic Control',
  'Transforms',
  'Plugins',
  'Review',
]

interface PublishStepperProps {
  current: number
  onStepClick: (step: number) => void
}

export function PublishStepper({ current, onStepClick }: PublishStepperProps) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto pb-1">
      {steps.map((label, i) => {
        const stepNum = i + 1
        const isCompleted = stepNum < current
        const isActive = stepNum === current
        return (
          <button
            key={label}
            onClick={() => onStepClick(stepNum)}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-all',
              isActive && 'bg-db-red-dim text-db-red2',
              isCompleted && 'text-db-green cursor-pointer hover:bg-db-bg4',
              !isActive && !isCompleted && 'text-db-text3 cursor-pointer hover:bg-db-bg4'
            )}
          >
            <span className={cn(
              'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 border',
              isActive && 'bg-db-red text-white border-db-red',
              isCompleted && 'bg-db-green text-white border-db-green',
              !isActive && !isCompleted && 'border-db-border2 text-db-text3'
            )}>
              {isCompleted ? <Check size={11} /> : stepNum}
            </span>
            <span className="hidden xl:inline">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
