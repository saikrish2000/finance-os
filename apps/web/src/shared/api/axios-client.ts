import axios, { isAxiosError } from 'axios'

import { env } from '@/shared/config/env'
import type { ApiResponse } from '@/shared/api/types'

export const apiClient = axios.create({
  baseURL: env.VITE_API_URL,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => {
    const body = response.data as ApiResponse<unknown> | undefined
    if (body && typeof body === 'object' && 'success' in body && body.success === false) {
      return Promise.reject(new Error(body.message ?? 'Request failed'))
    }
    return response
  },
  (error) => {
    if (isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem('access_token')
      window.location.assign('/auth/login')
    }
    return Promise.reject(error)
  },
)
