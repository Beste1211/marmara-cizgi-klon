// Express katalog API'sine tipli erişim.
// Sayfalar veriyi useAsyncData(() => api.get(...)) ile çeker; organism'ler doğrudan api.get kullanabilir.
import type { ApiError, ApiResponse, PaginatedResponse } from '~/types'

type QueryValue = string | number | boolean | undefined
export type QueryParams = Record<string, QueryValue>

function isApiError(value: unknown): value is ApiError {
  return typeof value === 'object' && value !== null && 'success' in value && value.success === false
}

/** $fetch hatasından kullanıcıya gösterilecek mesajı çıkarır */
export function apiErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'data' in error && isApiError(error.data)) {
    return error.data.error.message
  }
  return 'Sunucuya ulaşılamadı. Lütfen daha sonra tekrar deneyin.'
}

function cleanQuery(query?: QueryParams): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {}
  if (!query) return out
  for (const [k, v] of Object.entries(query)) if (v !== undefined && v !== '') out[k] = v
  return out
}

export function useApi() {
  const baseURL = useRuntimeConfig().public.apiBase

  /** { success, data } zarfını açar ve yalnızca data'yı döndürür */
  async function get<T>(path: string, query?: QueryParams): Promise<T> {
    const res = await $fetch<ApiResponse<T>>(path, { baseURL, query: cleanQuery(query) })
    return res.data
  }

  /** Sayfalı uçlar: data + meta birlikte döner */
  function getPage<T>(path: string, query?: QueryParams): Promise<PaginatedResponse<T>> {
    return $fetch<PaginatedResponse<T>>(path, { baseURL, query: cleanQuery(query) })
  }

  return { get, getPage }
}
