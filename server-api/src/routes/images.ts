// Yer tutucu görseller: hedef sitenin fotoğrafları kullanılmadığı için
// kapak, banner, marka ve kategori görselleri burada SVG olarak üretilir.
import { Router } from 'express'
import { db } from '../data'
import { HttpError } from '../utils/http'

export const imagesRouter = Router()

const PALETTES: readonly [string, string, string][] = [
  ['#d62828', '#f77f00', '#fcbf49'],
  ['#1d3557', '#457b9d', '#e63946'],
  ['#2b2d42', '#8d99ae', '#ef233c'],
  ['#3a0ca3', '#7209b7', '#f72585'],
  ['#006d77', '#83c5be', '#ffddd2'],
  ['#283618', '#606c38', '#dda15e'],
  ['#14213d', '#fca311', '#e5e5e5'],
  ['#5f0f40', '#9a031e', '#fb8b24'],
  ['#0b090a', '#660708', '#e5383b'],
  ['#264653', '#2a9d8f', '#e9c46a'],
]

function hash(text: string): number {
  let h = 0
  for (let i = 0; i < text.length; i++) h = (Math.imul(31, h) + text.charCodeAt(i)) | 0
  return Math.abs(h)
}

function palette(key: string): [string, string, string] {
  return PALETTES[hash(key) % PALETTES.length] ?? ['#000', '#444', '#fff']
}

function esc(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

/** Metni satırlara böler (SVG'de otomatik satır kaydırma yoktur) */
function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > maxChars && line) {
      lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  }
  if (line) lines.push(line)
  return lines.slice(0, 5)
}

function coverSvg(title: string, subtitle: string, key: string): string {
  const [bg, mid, accent] = palette(key)
  const lines = wrap(title.toLocaleUpperCase('tr'), 14)
  const text = lines
    .map((l, i) => `<text x="200" y="${330 + i * 40}" font-size="32" font-weight="900" fill="#fff" text-anchor="middle" stroke="#000" stroke-width="1.5">${esc(l)}</text>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
<defs><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="3" fill="${mid}" opacity="0.55"/></pattern></defs>
<rect width="400" height="600" fill="${bg}"/><rect width="400" height="600" fill="url(#dots)"/>
<polygon points="0,420 400,180 400,600 0,600" fill="${accent}" opacity="0.35"/>
<circle cx="200" cy="190" r="110" fill="${accent}" opacity="0.9"/><circle cx="200" cy="190" r="70" fill="${bg}"/>
<g font-family="Arial Black, Arial, sans-serif">${text}</g>
<text x="200" y="520" font-size="12" fill="#fff" text-anchor="middle" font-family="Arial, sans-serif" opacity="0.8">YER TUTUCU KAPAK — EĞİTİM AMAÇLI</text>
<rect x="0" y="544" width="400" height="56" fill="#000"/>
<text x="20" y="580" font-size="20" font-weight="700" fill="#fff" font-family="Arial, sans-serif">${esc(subtitle.toLocaleUpperCase('tr'))}</text>
<rect x="326" y="552" width="62" height="40" fill="#fff"/><text x="357" y="579" font-size="18" font-weight="900" text-anchor="middle" font-family="Arial, sans-serif">MÇ</text>
</svg>`
}

function bannerSvg(title: string, key: string, mobile: boolean): string {
  const [bg, mid, accent] = palette(key)
  // Hedef sitedeki tanıtım görseli oranları: masaüstü ≈ 2,35:1, telefon ≈ 0,71:1
  const w = mobile ? 750 : 1600
  const h = mobile ? 1060 : 680
  const size = mobile ? 64 : 72
  const lines = wrap(title.toLocaleUpperCase('tr'), mobile ? 14 : 26)
  const startY = h * 0.45 - ((lines.length - 1) * size * 1.1) / 2
  const titleSvg = lines
    .map((l, i) => `<text x="${w * 0.09}" y="${startY + i * size * 1.1}" font-size="${size}" font-weight="900" fill="#fff" font-family="Arial Black, Arial, sans-serif" stroke="#000" stroke-width="2">${esc(l)}</text>`)
    .join('')
  const ctaY = startY + (lines.length - 1) * size * 1.1 + 64
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<defs><pattern id="d" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="4" fill="${mid}" opacity="0.5"/></pattern></defs>
<rect width="${w}" height="${h}" fill="${bg}"/><rect width="${w}" height="${h}" fill="url(#d)"/>
<polygon points="${w * 0.55},0 ${w},0 ${w},${h} ${w * 0.35},${h}" fill="${accent}" opacity="0.85"/>
${titleSvg}
<text x="${w * 0.09}" y="${ctaY}" font-size="28" fill="#fff" font-family="Arial, sans-serif">Hemen keşfet →</text>
</svg>`
}

function labelSvg(label: string, key: string, w: number, h: number): string {
  const [bg, , accent] = palette(key)
  // Kalın yazıda karakter genişliği ≈ 0.78 × yazı boyutu; çerçeveye sığacak şekilde satırlara böl
  let size = Math.round(h / 7)
  let lines = wrap(label.toLocaleUpperCase('tr'), Math.max(4, Math.floor((w - 48) / (size * 0.78))))
  if (lines.length > 2) {
    size = Math.round(size * 0.75)
    lines = wrap(label.toLocaleUpperCase('tr'), Math.max(4, Math.floor((w - 48) / (size * 0.78))))
  }
  const lineH = size * 1.15
  const firstY = h / 2 + size * 0.35 - ((lines.length - 1) * lineH) / 2
  const text = lines
    .map((l, i) => `<text x="${w / 2}" y="${firstY + i * lineH}" font-size="${size}" font-weight="900" fill="#fff" text-anchor="middle" font-family="Arial Black, Arial, sans-serif">${esc(l)}</text>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<rect width="${w}" height="${h}" fill="${bg}"/><rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="none" stroke="${accent}" stroke-width="4"/>
${text}
</svg>`
}

/** GET /api/images/:kind/:id — kind: cover | banner | brand | category */
imagesRouter.get('/images/:kind/:id', (req, res) => {
  const { kind, id } = req.params
  const variant = typeof req.query.v === 'string' ? req.query.v : '1'
  let svg: string

  if (kind === 'cover') {
    const p = db.products.find((x) => x.id === id)
    if (!p) throw new HttpError(404, `Görsel bulunamadı: ${id}`)
    const brand = db.brands.find((b) => b.id === p.brandId)
    svg = coverSvg(p.title, brand?.name ?? 'Marmara Çizgi', `${p.seriesName ?? p.id}-${variant}`)
  } else if (kind === 'banner') {
    const b = db.banners.find((x) => x.id === id)
    const c = db.campaigns.find((x) => x.id === id)
    const title = b?.title ?? c?.title
    if (!title) throw new HttpError(404, `Görsel bulunamadı: ${id}`)
    svg = bannerSvg(title, id, req.query.m === '1')
  } else if (kind === 'brand') {
    const b = db.brands.find((x) => x.id === id)
    if (!b) throw new HttpError(404, `Görsel bulunamadı: ${id}`)
    svg = labelSvg(b.name, id, 300, 150)
  } else if (kind === 'category') {
    const c = db.categories.find((x) => x.id === id)
    if (!c) throw new HttpError(404, `Görsel bulunamadı: ${id}`)
    svg = labelSvg(c.name, id, 400, 300)
  } else {
    throw new HttpError(404, `Bilinmeyen görsel türü: ${kind}`)
  }

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8')
  // Üretimde 1 gün önbellek; geliştirmede her istekte yeniden doğrula
  res.setHeader('Cache-Control', process.env.NODE_ENV === 'production' ? 'public, max-age=86400' : 'no-cache')
  res.send(svg)
})
