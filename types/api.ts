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

/** Listeleme yan bilgileri: markaya göre ürün sayıları (marka filtresi hariç diğer tüm filtreler uygulanmış) */
export interface ListingFacets {
  brands: Record<string, number> // marka slug'ı → ürün sayısı
}

export interface PaginatedResponse<T> {
  success: true
  data: T[]
  meta: PaginationMeta
  facets?: ListingFacets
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
