import { queryOptions } from '@tanstack/react-query'
import { getPocketBase } from './pocketbase'

export interface HealthResponse {
  code: number
  message: string
  data: {
    canBackup?: boolean
  }
}

export interface HelloResponse {
  message: string
}

export const pbHealthQueryOptions = () =>
  queryOptions({
    queryKey: ['pocketbase', 'health'],
    queryFn: async () => {
      const pb = getPocketBase()
      return pb.health.check() as Promise<HealthResponse>
    },
    retry: false,
  })

export const pbHelloQueryOptions = () =>
  queryOptions({
    queryKey: ['pocketbase', 'hello'],
    queryFn: async () => {
      const pb = getPocketBase()
      return pb.send<HelloResponse>('/api/hello', { method: 'GET' })
    },
    retry: false,
  })
