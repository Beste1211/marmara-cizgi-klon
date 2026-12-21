// Tutarlı yanıt zarfları ve hata kodları.
// Başarılı: { success: true, data }  ·  Sayfalı: { success: true, data, meta }
// Hata:     { success: false, error: { code, message } }
import type { NextFunction, Request, Response } from 'express'
import type { ApiError, ApiResponse, ListingFacets, PaginatedResponse, PaginationMeta } from '../../../types'

export class HttpError extends Error {
  readonly status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export function sendOk<T>(res: Response, data: T): void {
  const body: ApiResponse<T> = { success: true, data }
  res.json(body)
}

export function sendPage<T>(res: Response, data: T[], meta: PaginationMeta, facets?: ListingFacets): void {
  const body: PaginatedResponse<T> = facets ? { success: true, data, meta, facets } : { success: true, data, meta }
  res.json(body)
}

function sendError(res: Response, code: number, message: string): void {
  const body: ApiError = { success: false, error: { code, message } }
  res.status(code).json(body)
}

/** Tanımsız rotalar için 404 */
export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, 404, `Uç bulunamadı: ${req.method} ${req.originalUrl}`)
}

/** Express 5 async hataları da buraya düşer */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof HttpError) {
    sendError(res, err.status, err.message)
    return
  }
  console.error('[api] Beklenmeyen hata:', err)
  sendError(res, 500, 'Sunucu hatası')
}
