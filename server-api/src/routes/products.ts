import { Router } from 'express'
import { db } from '../data'
import { HttpError, sendOk, sendPage } from '../utils/http'
import { applyProductQuery, parseProductQuery } from '../utils/product-query'

export const productsRouter = Router()

/**
 * GET /api/products
 * Filtre: category, brand (virgüllü), campaign, minPrice, maxPrice, tag, inStock, q
 * Sıralama: sort = onerilen | fiyat-artan | fiyat-azalan | yeni | cok-satan | indirim
 * Sayfalama: page (1..), limit (1..60, varsayılan 24)
 */
productsRouter.get('/products', (req, res) => {
  const { items, meta, facets } = applyProductQuery(parseProductQuery(req.query))
  sendPage(res, items, meta, facets)
})

/** GET /api/products/:slug — ürün detayı */
productsRouter.get('/products/:slug', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug)
  if (!product) throw new HttpError(404, `Ürün bulunamadı: ${req.params.slug}`)
  sendOk(res, product)
})

/** GET /api/products/:slug/related — benzer ürünler (önce aynı seri, sonra aynı kategori) */
productsRouter.get('/products/:slug/related', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug)
  if (!product) throw new HttpError(404, `Ürün bulunamadı: ${req.params.slug}`)
  const others = db.products.filter((p) => p.id !== product.id)
  const sameSeries = others.filter((p) => product.seriesName !== null && p.seriesName === product.seriesName)
  const sameCategory = others.filter((p) => p.categoryId === product.categoryId && !sameSeries.includes(p))
  sendOk(res, [...sameSeries, ...sameCategory].slice(0, 10))
})

const REVIEW_SORTS = ['yeni', 'puan-yuksek', 'puan-dusuk'] as const
type ReviewSort = (typeof REVIEW_SORTS)[number]
const isReviewSort = (v: string): v is ReviewSort => (REVIEW_SORTS as readonly string[]).includes(v)

/**
 * GET /api/products/:slug/reviews — örnek (seed) yorumlar
 * Sıralama: sort = yeni | puan-yuksek | puan-dusuk · Sayfalama: page, limit (1..20, varsayılan 5)
 * Not: kullanıcıların yazdığı yorumlar Firestore'da tutulur; bu uç yalnızca katalog örnek verisidir.
 */
productsRouter.get('/products/:slug/reviews', (req, res) => {
  const product = db.products.find((p) => p.slug === req.params.slug)
  if (!product) throw new HttpError(404, `Ürün bulunamadı: ${req.params.slug}`)

  const rawSort = typeof req.query.sort === 'string' ? req.query.sort : 'yeni'
  if (!isReviewSort(rawSort)) throw new HttpError(400, `Geçersiz sıralama: ${rawSort}. Geçerli: ${REVIEW_SORTS.join(', ')}`)
  const page = Number(req.query.page ?? 1)
  const limit = Number(req.query.limit ?? 5)
  if (!Number.isInteger(page) || page < 1) throw new HttpError(400, `Geçersiz "page" parametresi: ${String(req.query.page)}`)
  if (!Number.isInteger(limit) || limit < 1 || limit > 20) throw new HttpError(400, `Geçersiz "limit" parametresi (1-20): ${String(req.query.limit)}`)

  const list = db.reviews
    .filter((r) => r.productId === product.id)
    .sort((a, b) => {
      if (rawSort === 'puan-yuksek') return b.rating - a.rating || b.createdAt.localeCompare(a.createdAt)
      if (rawSort === 'puan-dusuk') return a.rating - b.rating || b.createdAt.localeCompare(a.createdAt)
      return b.createdAt.localeCompare(a.createdAt)
    })
  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const current = Math.min(page, totalPages)
  sendPage(res, list.slice((current - 1) * limit, current * limit), { page: current, limit, total, totalPages })
})
