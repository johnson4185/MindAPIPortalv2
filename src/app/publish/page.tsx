'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { PublishStepper } from '@/components/publish/PublishStepper'
import { Button } from '@/components/ui/Button'
import { Step1Upload } from '@/components/publish/Step1Upload'
import { Step2Endpoints } from '@/components/publish/Step2Endpoints'
import { Step3BasicInfo } from '@/components/publish/Step3BasicInfo'
import { Step4Backend } from '@/components/publish/Step4Backend'
import { Step5Security } from '@/components/publish/Step5Security'
import { Step6Traffic } from '@/components/publish/Step6Traffic'
import { Step7Transforms } from '@/components/publish/Step7Transforms'
import { Step8Plugins } from '@/components/publish/Step8Plugins'
import { Step9Review } from '@/components/publish/Step9Review'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const StepComponents = [Step1Upload, Step2Endpoints, Step3BasicInfo, Step4Backend, Step5Security, Step6Traffic, Step7Transforms, Step8Plugins, Step9Review]

export default function PublishPage() {
  const { currentStep, setStep } = usePublishStore()
  const StepComponent = StepComponents[currentStep - 1] ?? Step1Upload

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight">Publish API</h1>
        <p className="text-sm text-db-text3 mt-0.5">9-step wizard to register and publish to Kong Gateway</p>
      </div>

      <div className="bg-db-bg2 border border-db-border rounded-xl p-4">
        <PublishStepper current={currentStep} onStepClick={setStep} />
      </div>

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
          <ChevronLeft size={15} /> Previous
        </Button>
        <span className="text-xs text-db-text3 font-mono">Step {currentStep} of 9</span>
        {currentStep < 9 && (
          <Button onClick={() => setStep(currentStep + 1)}>
            Next <ChevronRight size={15} />
          </Button>
        )}
        {currentStep === 9 && <div />}
      </div>
    </div>
  )
}
