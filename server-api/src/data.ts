// JSON dosyalarını sunucu açılışında bir kez okur ve tipli olarak dışa aktarır.
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type {
  Banner,
  Brand,
  Campaign,
  Category,
  FaqItem,
  HomeSection,
  Product,
  Review,
  ShippingMethod,
} from '../../types'

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')

function load<T>(file: string): T {
  const raw: unknown = JSON.parse(readFileSync(join(DATA_DIR, file), 'utf8'))
  if (!Array.isArray(raw)) throw new Error(`${file} bir dizi içermiyor`)
  return raw as T
}

export const db = {
  products: load<Product[]>('products.json'),
  categories: load<Category[]>('categories.json'),
  brands: load<Brand[]>('brands.json'),
  campaigns: load<Campaign[]>('campaigns.json'),
  banners: load<Banner[]>('banners.json'),
  homeSections: load<HomeSection[]>('home-sections.json'),
  shippingMethods: load<ShippingMethod[]>('shipping-methods.json'),
  faq: load<FaqItem[]>('faq.json'),
  reviews: load<Review[]>('reviews.json'),
}

export function productsByIds(ids: string[]): Product[] {
  const map = new Map(db.products.map((p) => [p.id, p]))
  return ids.map((id) => map.get(id)).filter((p): p is Product => p !== undefined)
}
