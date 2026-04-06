'use client'

import { usePublishStore } from '@/store/usePublishStore'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Input } from '@/components/ui/Input'
import { Plus, Trash2, MoveRight } from 'lucide-react'
import { useState } from 'react'

type TransformAction = 'add-header' | 'remove-header' | 'rename-header' | 'mask-field' | 'add-query-param' | 'inject-correlation-id'

export function Step7Transforms() {
  const { transforms, addTransformRule, removeTransformRule } = usePublishStore()
  const [section, setSection] = useState<'request' | 'response'>('request')
  const [action, setAction] = useState('add-header')
  const [field, setField] = useState('')
  const [value, setValue] = useState('')

  const handleAdd = () => {
    if (!field) return
    addTransformRule({ section, action: action as TransformAction, field, value })
    setField('')
    setValue('')
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-db-text">Request / Response Transforms</h2>
        <p className="text-sm text-db-text3 mt-1">Modify headers, parameters, and body fields in-flight</p>
      </div>

      {/* Add Rule */}
      <div className="bg-db-bg3 border border-db-border rounded-xl p-4 space-y-3">
        <div className="text-xs font-bold uppercase text-db-text3 tracking-wider">Add Transform Rule</div>
        <div className="grid grid-cols-2 gap-3">
          <Select
            label="Section"
            value={section}
            onChange={(e) => setSection(e.target.value as 'request' | 'response')}
            options={[
              { value: 'request', label: 'Request' },
              { value: 'response', label: 'Response' },
            ]}
          />
          <Select
            label="Action"
            value={action}
            onChange={(e) => setAction(e.target.value)}
            options={[
              { value: 'add-header', label: 'Add Header' },
              { value: 'remove-header', label: 'Remove Header' },
              { value: 'rename-header', label: 'Rename Header' },
              { value: 'mask-field', label: 'Mask Field' },
              { value: 'add-query-param', label: 'Add Query Param' },
              { value: 'inject-correlation-id', label: 'Inject Correlation ID' },
            ]}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Field / Header Name" value={field} onChange={(e) => setField(e.target.value)} placeholder="X-Custom-Header" />
          <Input label="Value" value={value} onChange={(e) => setValue(e.target.value)} placeholder="some-value" />
        </div>
        <Button size="sm" onClick={handleAdd}><Plus size={14} /> Add Rule</Button>
      </div>

      {/* Rules List */}
      {transforms.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase text-db-text3 tracking-wider px-1">Active Rules ({transforms.length})</div>
          {transforms.map((rule) => (
            <div key={rule.id} className="flex items-center gap-3 bg-db-bg2 border border-db-border rounded-lg px-4 py-2.5">
              <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${rule.section === 'request' ? 'bg-db-blue-dim text-db-blue' : 'bg-db-purple-dim text-db-purple'}`}>
                {rule.section}
              </span>
              <span className="text-xs font-mono text-db-text2">{rule.action}</span>
              <span className="text-sm font-mono text-db-text">{rule.field}</span>
              {rule.value && <span className="flex items-center gap-1 text-xs text-db-text3"><MoveRight size={11} /> {rule.value}</span>}
              <button className="ml-auto p-1 hover:bg-db-bg4 rounded text-db-text3 hover:text-db-red2 transition-colors" onClick={() => removeTransformRule(rule.id)}>
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      )}

      {transforms.length === 0 && (
        <div className="text-center py-8 text-sm text-db-text3">No transform rules configured yet</div>
      )}
    </div>
  )
}
