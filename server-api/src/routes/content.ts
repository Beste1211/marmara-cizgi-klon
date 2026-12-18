import { Router } from 'express'
import { db } from '../data'
import { sendOk } from '../utils/http'

export const contentRouter = Router()

/** GET /api/health — sunucu ayakta mı? */
contentRouter.get('/health', (_req, res) => {
  sendOk(res, { status: 'ok', products: db.products.length, time: new Date().toISOString() })
})

/** GET /api/shipping-methods — ödeme adımındaki kargo seçenekleri (simülasyon) */
contentRouter.get('/shipping-methods', (_req, res) => {
  sendOk(res, db.shippingMethods)
})

/** GET /api/faq — SSS maddeleri (?group=Kargo ile gruba göre süzülebilir) */
contentRouter.get('/faq', (req, res) => {
  const group = typeof req.query.group === 'string' ? req.query.group : undefined
  sendOk(res, group ? db.faq.filter((f) => f.group === group) : db.faq)
})
