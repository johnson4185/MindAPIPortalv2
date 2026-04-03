'use client'
import { usePublishStore } from '@/store/usePublishStore'
import { usePublishApi } from '@/hooks/useApis'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

export function usePublishForm() {
  const store = usePublishStore()
  const publishMutation = usePublishApi()
  const router = useRouter()

  const canProceed = (step: number): boolean => {
    switch (step) {
      case 1: return !!store.parsedSpec
      case 2: return store.selectedEndpointIds.size > 0
      case 3: return !!store.basicInfo.name && !!store.basicInfo.version
      case 4: return !!store.backend.url
      default: return true
    }
  }

  const nextStep = () => {
    if (store.currentStep < 9) {
      store.setStep(store.currentStep + 1)
    }
  }

  const prevStep = () => {
    if (store.currentStep > 1) {
      store.setStep(store.currentStep - 1)
    }
  }

  const publish = async () => {
    store.setPublishing(true)
    try {
      const payload = {
        spec: store.parsedSpec,
        endpoints: Array.from(store.selectedEndpointIds),
        basicInfo: store.basicInfo,
        backend: store.backend,
        security: store.security,
        traffic: store.traffic,
        transforms: store.transforms,
      }
      await publishMutation.mutateAsync(payload)
      store.reset()
      router.push('/apis')
    } catch {
      toast.error('Publish failed')
    } finally {
      store.setPublishing(false)
    }
  }

  return { ...store, canProceed, nextStep, prevStep, publish }
}
