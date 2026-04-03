'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'

export function Step3BasicInfo() {
  const { basicInfo, updateBasicInfo } = usePublishStore()

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Basic Information</h2>
        <p className="text-sm text-db-text3 mt-1">General details about your API</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="API Name"
          value={basicInfo.name}
          onChange={(e) => updateBasicInfo({ name: e.target.value })}
          placeholder="e.g. PaymentService"
        />
        <Input
          label="Version"
          value={basicInfo.version}
          onChange={(e) => updateBasicInfo({ version: e.target.value })}
          placeholder="e.g. v2.1.0"
        />
      </div>

      <Textarea
        label="Description"
        value={basicInfo.description}
        onChange={(e) => updateBasicInfo({ description: e.target.value })}
        placeholder="Brief description of what this API does..."
        rows={3}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Owner"
          value={basicInfo.owner}
          onChange={(e) => updateBasicInfo({ owner: e.target.value })}
          placeholder="Team or person name"
        />
        <Select
          label="Environment"
          value={basicInfo.environment}
          onChange={(e) => updateBasicInfo({ environment: e.target.value as 'production' | 'staging' | 'development' })}
          options={[
            { value: 'production', label: 'Production' },
            { value: 'staging', label: 'Staging' },
            { value: 'development', label: 'Development' },
          ]}
        />
      </div>

      <Select
        label="Visibility"
        value={basicInfo.visibility}
        onChange={(e) => updateBasicInfo({ visibility: e.target.value as 'internal' | 'partner' | 'public' })}
        options={[
          { value: 'internal', label: 'Internal' },
          { value: 'partner', label: 'Partner' },
          { value: 'public', label: 'Public' },
        ]}
      />

      <Input
        label="Tags"
        value={basicInfo.tags.join(', ')}
        onChange={(e) => updateBasicInfo({ tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })}
        placeholder="comma-separated tags"
        hint="e.g. payments, finance, core"
      />
    </div>
  )
}
