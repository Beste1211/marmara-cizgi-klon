// Katalog tipleri — Express API (server-api) tarafından döndürülen herkese açık veri.
// Express sunucusu da aynı tipleri kullanır, böylece istemci ve sunucu uçtan uca uyumlu kalır.

/** Ürün etiketleri — hedef sitedeki kart rozetleri */
export type ProductTag = 'yeni' | 'imzali' | 'kargo-bedava' | 'dukkan-ozel' | 'limitli'

/** Kapak türü — ürün detayındaki varyant seçimi */
export type CoverType = 'standart' | 'varyant' | 'bos-kapak' | 'imzali'

export interface ProductVariant {
  id: string
  name: string
  coverType: CoverType
  priceDiff: number // ana fiyata eklenen fark (TL)
  stock: number
}

export interface Product {
  id: string
  slug: string
  title: string
  description: string
  price: number // güncel satış fiyatı (TL)
  oldPrice: number | null // indirim öncesi fiyat; yoksa null
  discountRate: number // yüzde, ör. 33
  images: string[]
  categoryId: string
  brandId: string
  seriesName: string | null
  author: string
  illustrator: string
  pageCount: number
  isbn: string
  publishedAt: string // ISO tarih
  stock: number
  tags: ProductTag[]
  variants: ProductVariant[]
  rating: number // 0–5 ortalama
  reviewCount: number
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  parentId: string | null
  image: string
  productCount: number
  /** Yalnızca yayınevi kategorilerinde: açılır menüde gösterilen seri adları */
  seriesNames?: string[]
  /** Masaüstü açılır menüde seri listesi olmayan kategorinin görselli mi yazılı mı gösterileceği */
  menuStyle?: 'image' | 'text'
}

export interface Brand {
  id: string
  slug: string
  name: string
  logo: string
  description: string
}

export interface Campaign {
  id: string
  slug: string
  title: string
  description: string
  banner: string
  discountRate: number
  productIds: string[]
  startsAt: string
  endsAt: string
}

export interface Banner {
  id: string
  title: string
  image: string
  mobileImage: string
  link: string
  order: number
}

/** Ana sayfadaki ürün şeritleri: "Yeni Ürünler", "İndirimli Setler" vb. */
export interface HomeSection {
  id: string
  title: string
  productIds: string[]
}

/** GET /api/categories/:slug — kategori + üst ve alt kategoriler (breadcrumb ve yan menü için) */
export interface CategoryDetail {
  category: Category
  parent: Category | null
  children: Category[]
}

/** SSS sayfası maddeleri */
export interface FaqItem {
  id: string
  group: string // "Sipariş", "Kargo", "İade" ...
  question: string
  answer: string
}

/** Ana sayfa vitrini: şerit + ürünleri birlikte (GET /api/home) */
export interface HomeSectionWithProducts {
  id: string
  title: string
  products: Product[]
}

/** Arama kutusu öneri listesi */
export interface SearchSuggestion {
  type: 'product' | 'category' | 'brand'
  label: string
  slug: string
}
