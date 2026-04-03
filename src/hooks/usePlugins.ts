import { useQuery } from '@tanstack/react-query'
import { PluginsService } from '@/lib/api/plugins.service'

export const usePlugins = () =>
  useQuery({ queryKey: ['plugins'], queryFn: PluginsService.list, staleTime: 60_000 })
