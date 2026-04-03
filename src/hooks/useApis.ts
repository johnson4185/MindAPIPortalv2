import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ApisService } from '@/lib/api/apis.service'
import toast from 'react-hot-toast'

export const useApis = () =>
  useQuery({ queryKey: ['apis'], queryFn: ApisService.list, staleTime: 30_000 })

export const useApi = (id: string) =>
  useQuery({ queryKey: ['apis', id], queryFn: () => ApisService.getById(id), enabled: !!id })

export const useDeleteApi = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ApisService.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['apis'] })
      toast.success('API deleted')
    },
    onError: () => toast.error('Failed to delete API'),
  })
}

export const usePublishApi = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ApisService.publish,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['apis'] })
      toast.success('API published to Kong successfully')
    },
    onError: () => toast.error('Publish failed — check your configuration'),
  })
}
