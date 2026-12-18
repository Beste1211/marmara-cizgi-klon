// API sözleşmesi tipleri — tüm Express yanıtları bu zarflarla döner.

export interface ApiResponse<T> {
  success: true
  data: T
}

export interface ApiError {
  success: false
  error: {
    code: number // HTTP durum kodu (400, 404, 500 ...)
    message: string
  }
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface PaginatedResponse<T> {
  success: true
  data: T[]
  meta: PaginationMeta
}

export type SortOption =
  | 'onerilen'
  | 'fiyat-artan'
  | 'fiyat-azalan'
  | 'yeni'
  | 'cok-satan'
  | 'indirim'

/** Listeleme uçlarının (/products, /search) kabul ettiği sorgu parametreleri */
export interface ProductQuery {
  page?: number
  limit?: number
  sort?: SortOption
  category?: string // kategori slug
  brand?: string // marka slug (virgülle çoklu)
  campaign?: string // kampanya slug
  minPrice?: number
  maxPrice?: number
  tag?: string
  inStock?: boolean
  q?: string
}
