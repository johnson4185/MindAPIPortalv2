import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ConsumersService } from '@/lib/api/consumers.service'
import toast from 'react-hot-toast'

export const useConsumers = () =>
  useQuery({ queryKey: ['consumers'], queryFn: ConsumersService.list, staleTime: 30_000 })

export const useCreateConsumer = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ConsumersService.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['consumers'] })
      toast.success('Consumer created')
    },
    onError: () => toast.error('Failed to create consumer'),
  })
}
