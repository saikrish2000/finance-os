import { useQuery } from '@tanstack/react-query'

import { fetchHealth } from '@/shared/api/health-api'

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: fetchHealth,
    retry: 2,
  })
}
