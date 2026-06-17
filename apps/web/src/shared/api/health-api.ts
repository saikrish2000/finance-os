import { apiClient } from '@/shared/api/axios-client'
import type { ApiResponse, HealthData } from '@/shared/api/types'

export async function fetchHealth(): Promise<ApiResponse<HealthData>> {
  const { data } = await apiClient.get<ApiResponse<HealthData>>('/health')
  return data
}
