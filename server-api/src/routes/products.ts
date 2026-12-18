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
  const { items, meta } = applyProductQuery(parseProductQuery(req.query))
  sendPage(res, items, meta)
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
