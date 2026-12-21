// Ürün listeleme sayfalarının ortak mantığı (kategori, marka, kampanya, arama, yeni ürünler).
// Tek doğruluk kaynağı URL sorgusudur: ?brand=a,b&minPrice=100&maxPrice=500&tag=imzali&inStock=true&sort=fiyat-artan&page=2
// - Filtre/sıralama değişince URL güncellenir (router.push → geri tuşu önceki filtreye döner), sayfa 1'e döner.
// - URL değişince useAsyncData yeniden çalışır; SSR'de ilk istek sunucuda yapılır (paylaşılabilir/indekslenebilir URL).
// - Geçersiz URL değerleri (sort=abc, page=-1) API'ye gönderilmeden temizlenir; böylece kullanıcı 400 hatası görmez.
import type { LocationQuery, LocationQueryValue } from 'vue-router'
import type { FilterOption, ListingFilters, PaginatedResponse, Product, SortOption } from '~/types'
import type { QueryParams } from './useApi'

const SORTS: readonly SortOption[] = ['onerilen', 'fiyat-artan', 'fiyat-azalan', 'yeni', 'cok-satan', 'indirim']
const TAGS = ['yeni', 'imzali', 'kargo-bedava', 'dukkan-ozel', 'limitli'] as const

export interface ProductListingOptions {
  /** useAsyncData anahtarı; sayfa + slug'a özgü olmalı (ör. "kategori-manga") */
  key: string
  /** Hangi uç: /products veya /search */
  endpoint?: '/products' | '/search'
  /** Sayfanın sabit filtresi (ör. { category: 'manga' }); URL'den değiştirilemez */
  fixed?: () => QueryParams
  defaultSort?: SortOption
  limit?: number
  /** false dönerse istek atılmaz (ör. arama terimi 2 karakterden kısa) */
  enabled?: () => boolean
}

function first(v: LocationQueryValue | LocationQueryValue[] | undefined): string | undefined {
  const raw = Array.isArray(v) ? v[0] : v
  return typeof raw === 'string' && raw.trim() !== '' ? raw.trim() : undefined
}

function positiveNumber(v: string | undefined): number | undefined {
  if (v === undefined) return undefined
  const n = Number(v)
  return Number.isFinite(n) && n >= 0 ? n : undefined
}

function isSort(v: string | undefined): v is SortOption {
  return v !== undefined && (SORTS as readonly string[]).includes(v)
}

/** URL sorgusu -> filtre durumu (geçersiz değerler atılır) */
export function filtersFromQuery(q: LocationQuery): ListingFilters {
  const tag = first(q.tag)
  return {
    brands: (first(q.brand) ?? '').split(',').filter(Boolean),
    minPrice: positiveNumber(first(q.minPrice)),
    maxPrice: positiveNumber(first(q.maxPrice)),
    tag: tag && (TAGS as readonly string[]).includes(tag) ? tag : undefined,
    inStock: first(q.inStock) === 'true',
  }
}

export async function useProductListing(options: ProductListingOptions) {
  const route = useRoute()
  const router = useRouter()
  const api = useApi()
  const defaultSort = options.defaultSort ?? 'yeni' // hedefteki varsayılan: Yeniden Eskiye

  const filters = computed<ListingFilters>({
    get: () => filtersFromQuery(route.query),
    set: (f) => {
      void router.push({
        query: {
          ...route.query,
          brand: f.brands.length ? f.brands.join(',') : undefined,
          minPrice: f.minPrice?.toString(),
          maxPrice: f.maxPrice?.toString(),
          tag: f.tag,
          inStock: f.inStock ? 'true' : undefined,
          page: undefined, // filtre değişince 1. sayfaya dön
        },
      })
    },
  })

  const sort = computed<SortOption>({
    get: () => {
      const s = first(route.query.sort)
      return isSort(s) ? s : defaultSort
    },
    set: (s) => {
      void router.push({ query: { ...route.query, sort: s === defaultSort ? undefined : s, page: undefined } })
    },
  })

  const page = computed<number>(() => {
    const n = Number(first(route.query.page) ?? 1)
    return Number.isInteger(n) && n >= 1 ? n : 1
  })

  function setPage(p: number): void {
    void router.push({ query: { ...route.query, page: p > 1 ? String(p) : undefined } })
    if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /** Etkin filtre sayısı (mobil "Filtrele (2)" düğmesi ve "Temizle" için) */
  const activeFilterCount = computed(() => {
    const f = filters.value
    return f.brands.length + (f.minPrice !== undefined || f.maxPrice !== undefined ? 1 : 0) + (f.tag ? 1 : 0) + (f.inStock ? 1 : 0)
  })

  function clearFilters(): void {
    filters.value = { brands: [], inStock: false }
  }

  /**
   * API'ye gidecek sorgu. Sayfanın sabit filtresi (fixed) URL filtrelerinden SONRA yazılır ve her zaman kazanır:
   * aksi halde marka sayfasında URL'de marka seçilmemişken `brand: undefined` sabit markayı silip tüm ürünleri getirir.
   */
  const apiQuery = computed<QueryParams>(() => {
    const f = filters.value
    const fromUrl: QueryParams = {
      brand: f.brands.length ? f.brands.join(',') : undefined,
      minPrice: f.minPrice,
      maxPrice: f.maxPrice,
      tag: f.tag,
      inStock: f.inStock || undefined,
    }
    return { ...fromUrl, ...options.fixed?.(), sort: sort.value, page: page.value, limit: options.limit ?? 24 }
  })

  const empty: PaginatedResponse<Product> = {
    success: true,
    data: [],
    meta: { page: 1, limit: options.limit ?? 24, total: 0, totalPages: 1 },
  }

  const { data, status, error, refresh } = await useAsyncData(
    options.key,
    () => {
      if (options.enabled && !options.enabled()) return Promise.resolve(empty)
      return api.getPage<Product>(options.endpoint ?? '/products', apiQuery.value)
    },
    { watch: [apiQuery] },
  )

  const products = computed(() => data.value?.data ?? [])
  const meta = computed(() => data.value?.meta ?? null)
  /** Marka slug'ı → ürün sayısı (filtre panelindeki "Marka (12)" sayıları) */
  const brandCounts = computed<Record<string, number>>(() => data.value?.facets?.brands ?? {})
  /**
   * Filtre panelindeki marka seçenekleri: hedefteki gibi yalnızca bu listede ürünü olan markalar, yanında ürün sayısı.
   * Seçili bir marka sayısı 0 olsa da listede kalır (kullanıcı işaretini kaldırabilsin diye).
   */
  function brandOptionsFrom(brands: ReadonlyArray<{ name: string; slug: string }>): FilterOption[] {
    const counts = brandCounts.value
    const selected = filters.value.brands
    return brands
      .filter((b) => (counts[b.slug] ?? 0) > 0 || selected.includes(b.slug))
      .map((b) => ({ label: b.name, value: b.slug, count: counts[b.slug] ?? 0 }))
  }
  const pending = computed(() => status.value === 'pending')
  const errorMessage = computed(() => (error.value ? apiErrorMessage(error.value) : null))

  return { filters, sort, page, setPage, activeFilterCount, clearFilters, products, meta, brandCounts, brandOptionsFrom, pending, error, errorMessage, refresh }
}
