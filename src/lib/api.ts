import ky from 'ky';
import type { Options } from 'ky';
import { useAuthStore } from '~/store/auth.store'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// Create ky instance with default configuration
export const api = ky.create({
  prefixUrl: API_URL,
  timeout: 30000,
  retry: {
    limit: 2,
    statusCodes: [408, 413, 429, 500, 502, 503, 504],
  },
  hooks: {
    beforeRequest: [
      (request) => {
        // Add auth token to requests
        const token = useAuthStore.getState().token
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`)
        }
        
        // Add common headers
        request.headers.set('Content-Type', 'application/json')
        request.headers.set('Accept', 'application/json')
      },
    ],
    afterResponse: [
      (_request, _options, response) => {
        // Handle 401 Unauthorized - clear auth and redirect
        if (response.status === 401) {
          useAuthStore.getState().clearAuth()
          window.location.href = '/auth/login'
        }
        return response
      },
    ],
  },
})

// Helper function for handling API errors
export function handleApiError(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }
  return 'An unexpected error occurred'
}

// Type-safe API wrapper functions
export const apiClient = {
  get: <T>(url: string, options?: Options) =>
    api.get(url, options).json<T>(),

  post: <T>(url: string, json?: unknown, options?: Options) =>
    api.post(url, { json, ...(options || {}) }).json<T>(),

  put: <T>(url: string, json?: unknown, options?: Options) =>
    api.put(url, { json, ...(options || {}) }).json<T>(),

  patch: <T>(url: string, json?: unknown, options?: Options) =>
    api.patch(url, { json, ...(options || {}) }).json<T>(),

  delete: <T>(url: string, options?: Options) =>
    api.delete(url, options).json<T>(),
}
