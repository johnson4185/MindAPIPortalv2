'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { PublishStepper } from '@/components/publish/PublishStepper'
import { Button } from '@/components/ui/Button'
import { Step1Upload } from '@/components/publish/Step1Upload'
import { Step3BasicInfo } from '@/components/publish/Step3BasicInfo'
import { Step4Backend } from '@/components/publish/Step4Backend'
import { Step5Security } from '@/components/publish/Step5Security'
import { Step6Traffic } from '@/components/publish/Step6Traffic'
import { Step7Transforms } from '@/components/publish/Step7Transforms'
import { Step8Plugins } from '@/components/publish/Step8Plugins'
import { Step9Review } from '@/components/publish/Step9Review'
import { ChevronLeft, ChevronRight } from 'lucide-react'

// Step 2 (endpoint selection) removed — endpoints come from the uploaded spec automatically
const StepComponents = [Step1Upload, Step3BasicInfo, Step4Backend, Step5Security, Step6Traffic, Step7Transforms, Step8Plugins, Step9Review]

export default function PublishPage() {
  const { currentStep, setStep } = usePublishStore()
  const StepComponent = StepComponents[currentStep - 1] ?? Step1Upload

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Publish API</h1>
        <p className="text-sm text-db-text3 mt-1">8-step wizard to register and publish to Kong Gateway</p>
      </div>

      {/* Stepper */}
      <div className="bg-db-bg2 border border-db-border rounded-xl px-6 py-5">
        <PublishStepper current={currentStep} onStepClick={setStep} />
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-db-bg4 rounded-full overflow-hidden -mt-3">
        <div
          className="h-full bg-db-red rounded-full transition-all duration-300"
          style={{ width: `${((currentStep - 1) / 7) * 100}%` }}
        />
      </div>

      {/* Step content */}
      <div className="bg-db-bg2 border border-db-border rounded-xl p-6 min-h-100">
        <StepComponent />
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setStep(currentStep - 1)}
          disabled={currentStep <= 1}
        >
          <ChevronLeft size={16} /> Previous
        </Button>
        <div className="flex items-center gap-2">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i + 1 === currentStep ? 'w-5 bg-db-red' :
                i + 1 < currentStep  ? 'w-1.5 bg-db-green' :
                'w-1.5 bg-db-border2'
              }`}
            />
          ))}
        </div>
        {currentStep < 8 && (
          <Button onClick={() => setStep(currentStep + 1)}>
            Next <ChevronRight size={16} />
          </Button>
        )}
        {currentStep === 8 && <div />}
      </div>
    </div>
  )
}
