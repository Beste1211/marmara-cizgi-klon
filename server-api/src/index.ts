// Marmara Çizgi Dükkan klonu — katalog API'si (Express + yerel JSON)
// Çalıştırma: npm run api  ->  http://localhost:3001/api
import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'
import { db } from './data'
import { catalogRouter } from './routes/catalog'
import { contentRouter } from './routes/content'
import { imagesRouter } from './routes/images'
import { productsRouter } from './routes/products'
import { searchRouter } from './routes/search'
import { errorHandler, notFoundHandler } from './utils/http'

// .env varsa yükle (Node yerleşik); yoksa varsayılanlar kullanılır.
try {
  process.loadEnvFile()
} catch {
  /* .env yok — sorun değil */
}

const PORT = Number(process.env.API_PORT ?? 3001)
const ORIGINS = (process.env.CORS_ORIGIN ?? 'http://localhost:3000').split(',')
// Yükleme ekranlarını (skeleton) test etmek için yapay gecikme: API_DELAY_MS=800
const DELAY_MS = Number(process.env.API_DELAY_MS ?? 0)

const app = express()
app.disable('x-powered-by')
app.use(cors({ origin: ORIGINS, methods: ['GET'] }))
app.use(express.json())

// Basit istek günlüğü
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = Date.now()
  res.on('finish', () => console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start} ms)`))
  next()
})

if (DELAY_MS > 0) {
  app.use((_req: Request, _res: Response, next: NextFunction) => {
    setTimeout(next, DELAY_MS)
  })
}

const api = express.Router()
api.use(productsRouter)
api.use(catalogRouter)
api.use(searchRouter)
api.use(contentRouter)
api.use(imagesRouter)
app.use('/api', api)

app.use(notFoundHandler)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`Katalog API hazır: http://localhost:${PORT}/api  (${db.products.length} ürün)`)
})
