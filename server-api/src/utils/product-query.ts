// Ürün listeleme: sorgu parametrelerini doğrular, filtreler, sıralar ve sayfalar.
// /api/products ve /api/search uçları bu modülü paylaşır.
import type { Request } from 'express'
import type { ListingFacets, PaginationMeta, Product, ProductQuery, ProductTag, SortOption } from '../../../types'
import { db } from '../data'
import { HttpError } from './http'
import { normalizeForSearch } from './slugify'

const SORT_OPTIONS: readonly SortOption[] = ['onerilen', 'fiyat-artan', 'fiyat-azalan', 'yeni', 'cok-satan', 'indirim']
const TAGS: readonly ProductTag[] = ['yeni', 'imzali', 'kargo-bedava', 'dukkan-ozel', 'limitli']
const DEFAULT_LIMIT = 24
const MAX_LIMIT = 60

type RawQuery = Request['query']

function str(raw: RawQuery, key: string): string | undefined {
  const v = raw[key]
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined
}

function num(raw: RawQuery, key: string, min = 0): number | undefined {
  const v = str(raw, key)
  if (v === undefined) return undefined
  const n = Number(v)
  if (!Number.isFinite(n) || n < min) throw new HttpError(400, `Geçersiz "${key}" parametresi: ${v}`)
  return n
}

function isSort(v: string): v is SortOption {
  return (SORT_OPTIONS as readonly string[]).includes(v)
}

function isTag(v: string): v is ProductTag {
  return (TAGS as readonly string[]).includes(v)
}

/** req.query -> tipli ProductQuery (geçersiz değerde 400) */
export function parseProductQuery(raw: RawQuery): ProductQuery {
  const sort = str(raw, 'sort')
  if (sort !== undefined && !isSort(sort)) {
    throw new HttpError(400, `Geçersiz sıralama: ${sort}. Geçerli: ${SORT_OPTIONS.join(', ')}`)
  }
  const tag = str(raw, 'tag')
  if (tag !== undefined && !isTag(tag)) {
    throw new HttpError(400, `Geçersiz etiket: ${tag}. Geçerli: ${TAGS.join(', ')}`)
  }
  return {
    page: num(raw, 'page', 1),
    limit: num(raw, 'limit', 1),
    sort,
    category: str(raw, 'category'),
    brand: str(raw, 'brand'),
    campaign: str(raw, 'campaign'),
    minPrice: num(raw, 'minPrice'),
    maxPrice: num(raw, 'maxPrice'),
    tag,
    inStock: str(raw, 'inStock') === 'true' ? true : undefined,
    q: str(raw, 'q'),
  }
}

/** Bir kategori slug'ı -> kendisi + alt kategorilerinin id kümesi */
function categoryIds(slug: string): Set<string> {
  const cat = db.categories.find((c) => c.slug === slug)
  if (!cat) throw new HttpError(404, `Kategori bulunamadı: ${slug}`)
  const ids = new Set([cat.id])
  for (const c of db.categories) if (c.parentId === cat.id) ids.add(c.id)
  return ids
}

export function matchesSearch(p: Product, q: string): boolean {
  const needle = normalizeForSearch(q)
  const hay = normalizeForSearch(`${p.title} ${p.seriesName ?? ''} ${p.author} ${p.illustrator}`)
  return needle.split(' ').every((word) => hay.includes(word))
}

const sorters: Record<SortOption, (a: Product, b: Product) => number> = {
  onerilen: (a, b) => b.rating * Math.log(b.reviewCount + 2) - a.rating * Math.log(a.reviewCount + 2),
  'fiyat-artan': (a, b) => a.price - b.price,
  'fiyat-azalan': (a, b) => b.price - a.price,
  yeni: (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  'cok-satan': (a, b) => b.reviewCount - a.reviewCount,
  indirim: (a, b) => b.discountRate - a.discountRate,
}

/** Sorgudaki filtreleri uygular. skipBrand: marka sayıları hesaplanırken marka filtresi atlanır (hedefteki "Marvel (344)" gibi) */
function filterProducts(query: ProductQuery, skipBrand = false): Product[] {
  let list = db.products

  if (query.category) {
    const ids = categoryIds(query.category)
    list = list.filter((p) => ids.has(p.categoryId))
  }
  if (query.brand && !skipBrand) {
    const slugs = query.brand.split(',')
    const brandIds = new Set(db.brands.filter((b) => slugs.includes(b.slug)).map((b) => b.id))
    if (brandIds.size === 0) throw new HttpError(404, `Marka bulunamadı: ${query.brand}`)
    list = list.filter((p) => brandIds.has(p.brandId))
  }
  if (query.campaign) {
    const campaign = db.campaigns.find((c) => c.slug === query.campaign)
    if (!campaign) throw new HttpError(404, `Kampanya bulunamadı: ${query.campaign}`)
    const ids = new Set(campaign.productIds)
    list = list.filter((p) => ids.has(p.id))
  }
  if (query.minPrice !== undefined) list = list.filter((p) => p.price >= (query.minPrice ?? 0))
  if (query.maxPrice !== undefined) list = list.filter((p) => p.price <= (query.maxPrice ?? Infinity))
  if (query.tag) {
    const tag = query.tag
    list = list.filter((p) => (p.tags as string[]).includes(tag))
  }
  if (query.inStock) list = list.filter((p) => p.stock > 0)
  if (query.q) {
    const q = query.q
    list = list.filter((p) => matchesSearch(p, q))
  }
  return list
}

/** Marka başına ürün sayısı; yalnızca en az 1 ürünü olan markalar döner */
function brandFacets(query: ProductQuery): ListingFacets {
  const byId = new Map<string, number>()
  for (const p of filterProducts(query, true)) byId.set(p.brandId, (byId.get(p.brandId) ?? 0) + 1)
  const brands: Record<string, number> = {}
  for (const b of db.brands) {
    const n = byId.get(b.id)
    if (n) brands[b.slug] = n
  }
  return { brands }
}

export function applyProductQuery(query: ProductQuery): { items: Product[]; meta: PaginationMeta; facets: ListingFacets } {
  const list = filterProducts(query)
  const sorted = [...list].sort(sorters[query.sort ?? 'onerilen'])

  const limit = Math.min(query.limit ?? DEFAULT_LIMIT, MAX_LIMIT)
  const total = sorted.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const page = Math.min(query.page ?? 1, totalPages)
  const items = sorted.slice((page - 1) * limit, page * limit)

  return { items, meta: { page, limit, total, totalPages }, facets: brandFacets(query) }
}
