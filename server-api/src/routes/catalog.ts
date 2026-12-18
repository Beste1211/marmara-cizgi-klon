import { Router } from 'express'
import type { CategoryDetail, HomeSectionWithProducts } from '../../../types'
import { db, productsByIds } from '../data'
import { HttpError, sendOk } from '../utils/http'

export const catalogRouter = Router()

/** GET /api/categories — tüm kategoriler (?root=true yalnızca ana kategoriler) */
catalogRouter.get('/categories', (req, res) => {
  const onlyRoot = req.query.root === 'true'
  sendOk(res, onlyRoot ? db.categories.filter((c) => c.parentId === null) : db.categories)
})

/** GET /api/categories/:slug — kategori + üst + alt kategoriler */
catalogRouter.get('/categories/:slug', (req, res) => {
  const category = db.categories.find((c) => c.slug === req.params.slug)
  if (!category) throw new HttpError(404, `Kategori bulunamadı: ${req.params.slug}`)
  const detail: CategoryDetail = {
    category,
    parent: db.categories.find((c) => c.id === category.parentId) ?? null,
    children: db.categories.filter((c) => c.parentId === category.id),
  }
  sendOk(res, detail)
})

/** GET /api/brands — tüm markalar (alfabetik) */
catalogRouter.get('/brands', (_req, res) => {
  sendOk(res, [...db.brands].sort((a, b) => a.name.localeCompare(b.name, 'tr')))
})

/** GET /api/brands/:slug — marka detayı (ürünleri: /api/products?brand=slug) */
catalogRouter.get('/brands/:slug', (req, res) => {
  const brand = db.brands.find((b) => b.slug === req.params.slug)
  if (!brand) throw new HttpError(404, `Marka bulunamadı: ${req.params.slug}`)
  sendOk(res, brand)
})

/** GET /api/campaigns — kampanyalar (?active=true yalnızca bugün geçerli olanlar) */
catalogRouter.get('/campaigns', (req, res) => {
  const today = new Date().toISOString().slice(0, 10)
  const list =
    req.query.active === 'true'
      ? db.campaigns.filter((c) => c.startsAt <= today && c.endsAt >= today)
      : db.campaigns
  sendOk(res, list)
})

/** GET /api/campaigns/:slug — kampanya detayı (ürünleri: /api/products?campaign=slug) */
catalogRouter.get('/campaigns/:slug', (req, res) => {
  const campaign = db.campaigns.find((c) => c.slug === req.params.slug)
  if (!campaign) throw new HttpError(404, `Kampanya bulunamadı: ${req.params.slug}`)
  sendOk(res, campaign)
})

/** GET /api/banners — ana sayfa slider görselleri */
catalogRouter.get('/banners', (_req, res) => {
  sendOk(res, [...db.banners].sort((a, b) => a.order - b.order))
})

/** GET /api/home — ana sayfa ürün şeritleri (ürünleriyle birlikte, tek istekte) */
catalogRouter.get('/home', (_req, res) => {
  const sections: HomeSectionWithProducts[] = db.homeSections.map((s) => ({
    id: s.id,
    title: s.title,
    products: productsByIds(s.productIds),
  }))
  sendOk(res, sections)
})
