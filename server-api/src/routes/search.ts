import { Router } from 'express'
import type { SearchSuggestion } from '../../../types'
import { db } from '../data'
import { HttpError, sendOk, sendPage } from '../utils/http'
import { applyProductQuery, matchesSearch, parseProductQuery } from '../utils/product-query'
import { normalizeForSearch } from '../utils/slugify'

export const searchRouter = Router()

/**
 * GET /api/search?q=... — arama sonuçları.
 * /api/products ile aynı filtre, sıralama ve sayfalama parametrelerini destekler.
 */
searchRouter.get('/search', (req, res) => {
  const query = parseProductQuery(req.query)
  if (!query.q || query.q.length < 2) throw new HttpError(400, 'Arama için en az 2 karakter girin (q)')
  const { items, meta, facets } = applyProductQuery(query)
  sendPage(res, items, meta, facets)
})

/** GET /api/search/suggestions?q=... — arama kutusu için en fazla 8 öneri */
searchRouter.get('/search/suggestions', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''
  if (q.length < 2) {
    sendOk(res, [])
    return
  }
  const needle = normalizeForSearch(q)
  const suggestions: SearchSuggestion[] = [
    ...db.categories
      .filter((c) => normalizeForSearch(c.name).includes(needle))
      .map((c): SearchSuggestion => ({ type: 'category', label: c.name, slug: c.slug })),
    ...db.brands
      .filter((b) => normalizeForSearch(b.name).includes(needle))
      .map((b): SearchSuggestion => ({ type: 'brand', label: b.name, slug: b.slug })),
    ...db.products
      .filter((p) => matchesSearch(p, q))
      .map((p): SearchSuggestion => ({ type: 'product', label: p.title, slug: p.slug })),
  ]
  sendOk(res, suggestions.slice(0, 8))
})
