/**
 * Örnek katalog verisi üreteci.
 * Çalıştırma: npm run api:seed  ->  server-api/data/*.json dosyalarını yeniden yazar.
 *
 * - Tüm seri, marka ve ürün adları KURGUSALDIR; hedef sitenin metinleri kopyalanmaz.
 * - Sabit tohumlu (seed) rastgele sayı üreteci kullanılır: her çalıştırmada aynı veri çıkar.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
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
  ProductTag,
  ProductVariant,
  Review,
  ShippingMethod,
} from '../../types'
import { slugify } from '../src/utils/slugify'

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'data')

// ---------- Sabit tohumlu rastgele sayı üreteci (mulberry32) ----------
let seed = 20261218
function rand(): number {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
function int(min: number, max: number): number {
  return Math.floor(rand() * (max - min + 1)) + min
}
function pick<T>(arr: readonly T[]): T {
  const item = arr[Math.floor(rand() * arr.length)]
  if (item === undefined) throw new Error('pick: boş dizi')
  return item
}
const round2 = (n: number): number => Math.round(n * 100) / 100

// ---------- Kategoriler (4 ana + 18 alt = 22) ----------
// Hedef sitenin yapısı izlenir: çizgi romanlar yayınevine, mangalar seriye göre ayrılır.
// Yayınevi ve seri adları kurgusaldır.
const categories: Category[] = [
  { id: 'c01', slug: 'cizgi-roman', name: 'Çizgi Romanlar', parentId: null, description: 'Süper kahramandan korkuya tüm çizgi romanlar.' },
  { id: 'c02', slug: 'manga-ve-manhwa', name: 'Manga ve Manhwa', parentId: null, description: 'Japon mangası ve Kore manhwası.' },
  { id: 'c03', slug: 'setler', name: 'Setler', parentId: null, description: 'Serilerin tüm ciltleri bir arada, indirimli.' },
  { id: 'c04', slug: 'ozel-urunler', name: 'Özel Ürünler', parentId: null, description: 'İmzalı kitaplar ve dükkana özel varyant kapaklar.' },
  // Çizgi Romanlar > yayınevleri
  { id: 'c05', slug: 'atlas-kahramanlar-cizgi-roman', name: 'Atlas Kahramanlar', parentId: 'c01', description: 'Kahramanlık destanlarının evi.' },
  { id: 'c06', slug: 'kuzey-yildizi-comics-cizgi-roman', name: 'Kuzey Yıldızı Comics', parentId: 'c01', description: 'Modern süper kahraman hikayeleri.' },
  { id: 'c07', slug: 'yildiz-tozu-cizgi-roman', name: 'Yıldız Tozu', parentId: 'c01', description: 'Uzay, gelecek ve teknoloji hikayeleri.' },
  { id: 'c08', slug: 'golge-yayinlari-cizgi-roman', name: 'Gölge Yayınları', parentId: 'c01', description: 'Korku ve gerilim çizgi romanları.' },
  { id: 'c09', slug: 'efsane-atolyesi-cizgi-roman', name: 'Efsane Atölyesi', parentId: 'c01', description: 'Ejderhalar, büyücüler ve kayıp krallıklar.' },
  { id: 'c10', slug: 'bagimsiz', name: 'Bağımsız', parentId: 'c01', description: 'Tek ciltlik, edebi grafik romanlar.' },
  { id: 'c16', slug: 'avrupa', name: 'Avrupa', parentId: 'c01', description: 'Avrupa çizgi roman geleneğinden albümler.' },
  { id: 'c17', slug: 'yerli-yazar-cizer', name: 'Yerli Yazar/Çizer', parentId: 'c01', description: 'Türk yazar ve çizerlerin eserleri.' },
  // Manga ve Manhwa > seriler
  { id: 'c11', slug: 'celik-yaprak', name: 'Çelik Yaprak', parentId: 'c02', description: 'Kılıç ustası olmak isteyen bir köylü çocuğun hikayesi.' },
  { id: 'c18', slug: 'ruh-avcisi-ren', name: 'Ruh Avcısı Ren', parentId: 'c02', description: 'Huzursuz ruhları yakalayan bir lise öğrencisi.' },
  { id: 'c19', slug: 'gokyuzu-kilici', name: 'Gökyüzü Kılıcı', parentId: 'c02', description: 'Yüzen adalar arasında bir turnuva.' },
  { id: 'c20', slug: 'kedi-kafe-gunlukleri', name: 'Kedi Kafe Günlükleri', parentId: 'c02', description: 'Küçük bir kedi kafesinde geçen sıcacık günler.' },
  { id: 'c12', slug: 'golge-lonca', name: 'Gölge Lonca', parentId: 'c02', description: 'En zayıf avcının gölgelerden bir ordu kurması.' },
  { id: 'c21', slug: 'seviye-sifir', name: 'Seviye Sıfır', parentId: 'c02', description: 'Seviyesi hiç artmayan bir oyuncunun gizli yeteneği.' },
  { id: 'c22', slug: 'ay-sarayi', name: 'Ay Sarayı', parentId: 'c02', description: 'Joseon döneminde geçen romantik bir saray entrikası.' },
  // Setler ve Özel Ürünler
  { id: 'c13', slug: 'kutulu-setler', name: 'Kutulu Setler', parentId: 'c03', description: 'Özel kutusuyla gelen seri setleri.' },
  { id: 'c14', slug: 'imzali-kitaplar', name: 'İmzalı Kitaplar', parentId: 'c04', description: 'Yazar ve çizer imzalı sınırlı kopyalar.' },
  { id: 'c15', slug: 'varyant-kapaklar', name: 'Varyant Kapaklar', parentId: 'c04', description: 'Dükkana özel, limitli varyant kapaklar.' },
].map((c) => ({ ...c, image: `/images/category/${c.id}`, productCount: 0 }))

// ---------- Markalar / yayın etiketleri (10) — hepsi kurgusal ----------
const brands: Brand[] = [
  { id: 'b01', name: 'Marmara Klasik', description: 'Yerli çizgi romanın klasikleşmiş serileri.' },
  { id: 'b02', name: 'Kuzey Yıldızı Comics', description: 'Modern süper kahraman hikayeleri.' },
  { id: 'b03', name: 'Atlas Kahramanlar', description: 'Kahramanlık destanlarının evi.' },
  { id: 'b04', name: 'Neon Manga', description: 'Seçkin manga serileri.' },
  { id: 'b05', name: 'Hanbit Manhwa', description: 'Popüler Kore çizgi romanları.' },
  { id: 'b06', name: 'Gölge Yayınları', description: 'Korku ve gerilim çizgi romanları.' },
  { id: 'b07', name: 'Yıldız Tozu', description: 'Bilim kurgu çizgi romanları.' },
  { id: 'b08', name: 'Efsane Atölyesi', description: 'Fantastik dünyalar.' },
  { id: 'b09', name: 'Dükkan Özel', description: 'Sadece bu dükkanda bulunan özel baskılar.' },
  { id: 'b10', name: 'Grafik Atölye', description: 'Bağımsız grafik romanlar.' },
].map((b) => ({ ...b, slug: slugify(b.name), logo: `/images/brand/${b.id}` }))

// ---------- Seriler (kurgusal) ----------
interface Series {
  name: string
  brandId: string
  categoryId: string
  author: string
  illustrator: string
  volumes: number
  basePrice: number
  synopsis: string
}

const series: Series[] = [
  { name: 'Demir Kanat', brandId: 'b03', categoryId: 'c05', author: 'Kerem Aydın', illustrator: 'Selin Oral', volumes: 6, basePrice: 450, synopsis: 'Zırhlı bir mucidin şehri korumak için kanatlarını açtığı aksiyon dolu bir seri.' },
  { name: 'Kızıl Pençe', brandId: 'b03', categoryId: 'c05', author: 'Deniz Yalçın', illustrator: 'Mert Ekinci', volumes: 5, basePrice: 380, synopsis: 'Ormanın koruyucusu Kızıl Pençe, kaçak avcılara karşı savaşıyor.' },
  { name: 'Şimşek Muhafızı', brandId: 'b02', categoryId: 'c06', author: 'Ahmet Karaca', illustrator: 'Ece Tuna', volumes: 6, basePrice: 300, synopsis: 'Yıldırım çarpan genç bir kuryenin süper hızla tanışması.' },
  { name: 'Gece Bekçisi', brandId: 'b02', categoryId: 'c06', author: 'Zeynep Arslan', illustrator: 'Burak Şen', volumes: 5, basePrice: 360, synopsis: 'Gündüz kütüphaneci, gece şehrin sessiz bekçisi.' },
  { name: 'Yörünge 9', brandId: 'b07', categoryId: 'c07', author: 'Can Özdemir', illustrator: 'İrem Koç', volumes: 5, basePrice: 340, synopsis: 'Terk edilmiş bir uzay istasyonunda hayatta kalma mücadelesi.' },
  { name: 'Kayıp Koloni', brandId: 'b07', categoryId: 'c07', author: 'Elif Demir', illustrator: 'Onur Kaya', volumes: 4, basePrice: 320, synopsis: 'Mars kolonisinden gelen son sinyalin peşinde.' },
  { name: 'Sisli Konak', brandId: 'b06', categoryId: 'c08', author: 'Tolga Er', illustrator: 'Pelin Çakır', volumes: 5, basePrice: 220, synopsis: 'Boğaz kıyısındaki terk edilmiş konakta tuhaf olaylar.' },
  { name: 'Karanlık Kuyu', brandId: 'b06', categoryId: 'c08', author: 'Gizem Tan', illustrator: 'Emre Doğan', volumes: 4, basePrice: 200, synopsis: 'Bir köyün dibi görünmeyen kuyusu ve fısıltıları.' },
  { name: 'Galata Dedektifi', brandId: 'b01', categoryId: 'c17', author: 'Murat Bilgin', illustrator: 'Aslı Yurt', volumes: 6, basePrice: 250, synopsis: '1920lerin İstanbul\'unda bir dedektifin sıra dışı vakaları.' },
  { name: 'Akıncı Tolga', brandId: 'b01', categoryId: 'c17', author: 'Hakan Uçar', illustrator: 'Derya Ak', volumes: 5, basePrice: 230, synopsis: 'Anadolu bozkırlarında geçen tarihi bir macera.' },
  { name: 'Boğaziçi Bekçileri', brandId: 'b01', categoryId: 'c17', author: 'Seda Kılıç', illustrator: 'Yusuf Aksoy', volumes: 4, basePrice: 240, synopsis: 'Boğaz\'ın altındaki gizli şehri koruyan ekip.' },
  { name: 'Son Tren', brandId: 'b10', categoryId: 'c10', author: 'Nil Güneş', illustrator: 'Kaan Polat', volumes: 3, basePrice: 420, synopsis: 'Son seferini yapan bir trende kesişen hayatlar.' },
  { name: 'Kâğıt Şehir', brandId: 'b10', categoryId: 'c10', author: 'Ozan Kurt', illustrator: 'Melis Ay', volumes: 3, basePrice: 400, synopsis: 'Kâğıttan yapılmış bir şehirde yağmur yağarsa ne olur?' },
  { name: 'Ejderha Vadisi', brandId: 'b08', categoryId: 'c09', author: 'Berk Şahin', illustrator: 'Duru Taş', volumes: 5, basePrice: 350, synopsis: 'Son ejderha yumurtasını taşıyan genç bir çobanın yolculuğu.' },
  { name: 'Rün Taşı', brandId: 'b08', categoryId: 'c09', author: 'Ceren Avcı', illustrator: 'Arda Yıldız', volumes: 4, basePrice: 330, synopsis: 'Kadim rünleri okuyabilen tek kişi bir fırıncı çırağıdır.' },
  { name: 'Çelik Yaprak', brandId: 'b04', categoryId: 'c11', author: 'Haruto Mori', illustrator: 'Haruto Mori', volumes: 8, basePrice: 150, synopsis: 'Kılıç ustası olmak isteyen bir köylü çocuğun hikayesi.' },
  { name: 'Ruh Avcısı Ren', brandId: 'b04', categoryId: 'c18', author: 'Aoi Tanaka', illustrator: 'Aoi Tanaka', volumes: 7, basePrice: 145, synopsis: 'Tokyo sokaklarında huzursuz ruhları yakalayan bir lise öğrencisi.' },
  { name: 'Gökyüzü Kılıcı', brandId: 'b04', categoryId: 'c19', author: 'Ren Kobayashi', illustrator: 'Yui Sato', volumes: 6, basePrice: 150, synopsis: 'Bulutların üzerinde yüzen adalar arasında bir turnuva.' },
  { name: 'Kedi Kafe Günlükleri', brandId: 'b04', categoryId: 'c20', author: 'Mei Hayashi', illustrator: 'Mei Hayashi', volumes: 4, basePrice: 140, synopsis: 'Küçük bir kedi kafesinde geçen sıcacık günler.' },
  { name: 'Gölge Lonca', brandId: 'b05', categoryId: 'c12', author: 'Ji-ho Park', illustrator: 'Min-seo Kim', volumes: 6, basePrice: 220, synopsis: 'En zayıf avcının gölgelerden bir ordu kurması.' },
  { name: 'Seviye Sıfır', brandId: 'b05', categoryId: 'c21', author: 'Seo-yeon Lee', illustrator: 'Do-yun Choi', volumes: 5, basePrice: 210, synopsis: 'Seviyesi hiç artmayan bir oyuncunun gizli yeteneği.' },
  { name: 'Ay Sarayı', brandId: 'b05', categoryId: 'c22', author: 'Ha-eun Jung', illustrator: 'Ha-eun Jung', volumes: 5, basePrice: 200, synopsis: 'Joseon döneminde geçen romantik bir saray entrikası.' },
]

// ---------- Ürün üretimi ----------
const products: Product[] = []
let counter = 0

interface ProductInput {
  title: string
  /** Bağlantı (slug) için kullanılan ad; verilmezse title */
  slugTitle?: string
  categoryId: string
  brandId: string
  seriesName: string | null
  author: string
  illustrator: string
  basePrice: number
  description: string
  extraTags?: ProductTag[]
  discountRate?: number
  withVariants?: boolean
}

function randomDate(): string {
  // 2024-01-01 ile 2026-12-15 arası
  const start = Date.UTC(2024, 0, 1)
  const end = Date.UTC(2026, 11, 15)
  return new Date(start + rand() * (end - start)).toISOString().slice(0, 10)
}

function makeVariants(id: string): ProductVariant[] {
  return [
    { id: `${id}-std`, name: 'Standart Kapak', coverType: 'standart', priceDiff: 0, stock: int(5, 60) },
    { id: `${id}-var`, name: 'Varyant Kapak', coverType: 'varyant', priceDiff: 60, stock: int(0, 15) },
    { id: `${id}-bos`, name: 'Boş Kapak', coverType: 'bos-kapak', priceDiff: 40, stock: int(0, 20) },
  ]
}

function makeProduct(input: ProductInput): Product {
  counter += 1
  const id = `p${String(counter).padStart(3, '0')}`
  const discountRate = input.discountRate ?? pick([0, 0, 0, 20, 33, 33, 35])
  const price = round2(input.basePrice * (1 - discountRate / 100))
  const publishedAt = randomDate()
  const tags: ProductTag[] = [...(input.extraTags ?? [])]
  // Son ~6 ayda çıkanlar "Yeni" (ana sayfa şeridi ve /yeni-urunler aynı listeyi kullanır)
  if (publishedAt >= '2026-07-01') tags.push('yeni')
  if (rand() < 0.12) tags.push('kargo-bedava')
  const withVariants = input.withVariants ?? rand() < 0.25
  const variants = withVariants ? makeVariants(id) : []
  const stock = rand() < 0.1 ? 0 : int(3, 80)

  const product: Product = {
    id,
    slug: `${slugify(input.slugTitle ?? input.title)}-${id}`,
    title: input.title,
    description: input.description,
    price,
    oldPrice: discountRate > 0 ? input.basePrice : null,
    discountRate,
    images: [`/images/cover/${id}`, `/images/cover/${id}?v=2`, `/images/cover/${id}?v=3`],
    categoryId: input.categoryId,
    brandId: input.brandId,
    seriesName: input.seriesName,
    author: input.author,
    illustrator: input.illustrator,
    pageCount: int(48, 320),
    isbn: `978-605-${int(10, 99)}-${int(1000, 9999)}-${int(0, 9)}`,
    publishedAt,
    stock,
    tags,
    variants,
    rating: round2(3.5 + rand() * 1.5),
    reviewCount: int(0, 140),
  }
  products.push(product)
  return product
}

// Cilt alt başlıkları (kurgusal). Hedef sitedeki "SERİ CİLT 3 - ALT BAŞLIK" yazım düzeni izlenir.
const VOLUME_SUBTITLES = [
  'İlk Kıvılcım', 'Gölgeler Arasında', 'Kırık Yemin', 'Fırtına Öncesi', 'Son Kale', 'Yeniden Doğuş',
  'Kayıp Harita', 'Sessiz Tanık', 'Demir Yasa', 'Uzak Sinyal', 'Kül ve Duman', 'Eski Dostlar',
  'Geceyarısı Treni', 'Kırmızı Alarm', 'Sınırın Ötesi', 'Dönüş Yolu', 'Kara Liste', 'Son Perde',
] as const
const MANGA_PARENT = 'c02'
function volumeTitle(s: Series, v: number, seriesIndex: number): string {
  const base = `${s.name} Cilt ${v}`
  if (categories.find((c) => c.id === s.categoryId)?.parentId === MANGA_PARENT) return base
  const sub = VOLUME_SUBTITLES[(seriesIndex * 5 + v * 7) % VOLUME_SUBTITLES.length]
  return `${base} - ${sub}`
}

// 1) Serilerin ciltleri
const seriesProducts = new Map<string, Product[]>()
for (const [seriesIndex, s] of series.entries()) {
  const list: Product[] = []
  for (let v = 1; v <= s.volumes; v++) {
    list.push(
      makeProduct({
        title: volumeTitle(s, v, seriesIndex),
        slugTitle: `${s.name} Cilt ${v}`,
        categoryId: s.categoryId,
        brandId: s.brandId,
        seriesName: s.name,
        author: s.author,
        illustrator: s.illustrator,
        basePrice: s.basePrice + int(-2, 4) * 10,
        description: `${s.synopsis} Serinin ${v}. cildi. Yazar: ${s.author}, çizer: ${s.illustrator}.`,
      }),
    )
  }
  seriesProducts.set(s.name, list)
}

// 2) Kutulu setler (%35 indirim)
const setSeries = ['Demir Kanat', 'Şimşek Muhafızı', 'Galata Dedektifi', 'Çelik Yaprak', 'Ruh Avcısı Ren', 'Gölge Lonca', 'Ejderha Vadisi', 'Yörünge 9']
for (const name of setSeries) {
  const s = series.find((x) => x.name === name)
  const vols = seriesProducts.get(name)
  if (!s || !vols) continue
  const total = vols.reduce((sum, p) => sum + (p.oldPrice ?? p.price), 0)
  makeProduct({
    title: `${s.name} 1-${s.volumes} Set (Kutulu)`,
    categoryId: 'c13',
    brandId: s.brandId,
    seriesName: s.name,
    author: s.author,
    illustrator: s.illustrator,
    basePrice: round2(total),
    description: `Bu sette ${s.name} serisinin tüm ${s.volumes} cildi özel kutusuyla bir araya getirildi.`,
    discountRate: 35,
    withVariants: false,
  })
}

// 3) İmzalı kitaplar ve dükkan varyantları
const signedSeries = ['Galata Dedektifi', 'Akıncı Tolga', 'Boğaziçi Bekçileri', 'Son Tren', 'Kâğıt Şehir', 'Sisli Konak']
for (const name of signedSeries) {
  const s = series.find((x) => x.name === name)
  if (!s) continue
  makeProduct({
    title: `İmzalı ${s.name} Cilt 1`,
    categoryId: 'c14',
    brandId: 'b09',
    seriesName: s.name,
    author: s.author,
    illustrator: s.illustrator,
    basePrice: s.basePrice + 50,
    description: `Yazar ${s.author} ve çizer ${s.illustrator} tarafından imzalanmış sınırlı sayıda kopya.`,
    extraTags: ['imzali', 'dukkan-ozel'],
    withVariants: false,
  })
}
const variantSeries = ['Demir Kanat', 'Kızıl Pençe', 'Gece Bekçisi', 'Yörünge 9', 'Karanlık Kuyu', 'Rün Taşı']
for (const name of variantSeries) {
  const s = series.find((x) => x.name === name)
  if (!s) continue
  const limit = pick([150, 300, 600])
  makeProduct({
    title: `${s.name} Sayı 1 Dükkan Varyantı (${limit} Limitli)`,
    categoryId: 'c15',
    brandId: 'b09',
    seriesName: s.name,
    author: s.author,
    illustrator: s.illustrator,
    basePrice: 140 + int(0, 14) * 10,
    description: `Yalnızca bu dükkana özel, ${limit} adet basılmış numaralı varyant kapak.`,
    extraTags: ['dukkan-ozel', 'limitli'],
    discountRate: 0,
    withVariants: false,
  })
}

// 4) Avrupa albümleri (sonradan eklendi; önceki ürünlerin kimlikleri değişmesin diye en sonda üretilir)
const europeSeries: Series[] = [
  { name: 'Liman Kenti', brandId: 'b10', categoryId: 'c16', author: 'Luc Morel', illustrator: 'Anna Berger', volumes: 3, basePrice: 480, synopsis: 'Kuzey denizinde sisli bir liman kentinde geçen kara bir polisiye.' },
  { name: 'Kuzey Rüzgârı', brandId: 'b10', categoryId: 'c16', author: 'Elsa Lindqvist', illustrator: 'Pieter Vos', volumes: 3, basePrice: 460, synopsis: 'Buzullar arasında kaybolan bir keşif gemisinin günlüğü.' },
]
for (const [i, s] of europeSeries.entries()) {
  series.push(s)
  for (let v = 1; v <= s.volumes; v++) {
    makeProduct({
      title: volumeTitle(s, v, series.length + i),
      slugTitle: `${s.name} Cilt ${v}`,
      categoryId: s.categoryId,
      brandId: s.brandId,
      seriesName: s.name,
      author: s.author,
      illustrator: s.illustrator,
      basePrice: s.basePrice + int(-2, 4) * 10,
      description: `${s.synopsis} Serinin ${v}. albümü. Yazar: ${s.author}, çizer: ${s.illustrator}.`,
    })
  }
}

// ---------- Örnek ürün yorumları ----------
// Ayrı tohumlu üreteç: ürün verisinin rastgele dizisini değiştirmez.
// Ürünün puanı ve yorum sayısı üretilen yorumlardan hesaplanır (tutarlılık).
let reviewSeed = 777
function rRand(): number {
  reviewSeed = (reviewSeed + 0x6d2b79f5) | 0
  let t = Math.imul(reviewSeed ^ (reviewSeed >>> 15), 1 | reviewSeed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const rInt = (min: number, max: number): number => Math.floor(rRand() * (max - min + 1)) + min
function rPick<T>(arr: readonly T[]): T {
  const item = arr[Math.floor(rRand() * arr.length)]
  if (item === undefined) throw new Error('rPick: boş dizi')
  return item
}
const REVIEW_NAMES = ['Ayşe K.', 'Mert D.', 'Zeynep A.', 'Can Y.', 'Elif S.', 'Burak T.', 'Deniz Ö.', 'Ece B.', 'Kerem Ç.', 'Selin U.', 'Onur G.', 'İrem P.']
const REVIEW_TEXT: Record<number, readonly string[]> = {
  5: ['Baskı kalitesi harika, kağıt kalın ve renkler canlı.', 'Seriyi bitirmek için sabırsızlanıyorum, kesinlikle tavsiye ederim.', 'Paketleme çok özenliydi, kitap kusursuz geldi.', 'Çizimler muazzam, hikâye ilk sayfadan sarıyor.'],
  4: ['Hikâye güzel, sadece çeviride birkaç küçük hata var.', 'Kargo biraz gecikti ama ürün sorunsuz.', 'Çizimler çok iyi, kapak biraz ince olabilirdi.'],
  3: ['Ortalama bir cilt, önceki sayılar daha iyiydi.', 'Fiyatına göre idare eder.'],
  2: ['Köşesi hafif ezik geldi, içerik fena değil.'],
  1: ['Beklediğim gibi çıkmadı.'],
}
const reviews: Review[] = []
for (const p of products) {
  const n = Math.min(p.reviewCount, rInt(2, 14))
  let sum = 0
  for (let i = 0; i < n; i++) {
    const rating = rPick([5, 5, 5, 4, 4, 4, 3, 2, 1])
    sum += rating
    const day = Date.UTC(2025, 0, 1) + rRand() * (Date.UTC(2026, 11, 15) - Date.UTC(2025, 0, 1))
    reviews.push({
      id: `r-${p.id}-${i + 1}`,
      productId: p.id,
      productTitle: p.title,
      userId: `ornek-kullanici-${rInt(1, 40)}`,
      userName: rPick(REVIEW_NAMES),
      rating,
      comment: rPick(REVIEW_TEXT[rating] ?? REVIEW_TEXT[5] ?? []),
      createdAt: new Date(day).toISOString(),
    })
  }
  p.reviewCount = n
  p.rating = n > 0 ? round2(sum / n) : 0
}

// ---------- Kategori ürün sayıları (ana kategoriler alt kategorileri kapsar) ----------
for (const c of categories) {
  const childIds = categories.filter((x) => x.parentId === c.id).map((x) => x.id)
  const ids = new Set([c.id, ...childIds])
  c.productCount = products.filter((p) => ids.has(p.categoryId)).length
  // Masaüstü açılır menüde yayınevi başlığının altında listelenen seriler
  const names = [...new Set(products.filter((p) => p.categoryId === c.id && p.seriesName).map((p) => p.seriesName as string))]
  if (c.parentId === 'c01' && names.length) c.seriesNames = names
}

// ---------- Kampanyalar ----------
const byTag = (tag: ProductTag): string[] => products.filter((p) => p.tags.includes(tag)).map((p) => p.id)
const campaigns: Campaign[] = [
  {
    id: 'k01',
    slug: 'yilbasi-indirimi',
    title: 'Yılbaşı İndirimi',
    description: 'Seçili çizgi romanlarda %33 indirim.',
    banner: '/images/banner/k01',
    discountRate: 33,
    productIds: products.filter((p) => p.discountRate === 33).map((p) => p.id),
    startsAt: '2026-12-01',
    endsAt: '2027-01-07',
  },
  {
    id: 'k02',
    slug: 'set-firsatlari',
    title: 'Set Fırsatları',
    description: 'Kutulu setlerde %35 indirim.',
    banner: '/images/banner/k02',
    discountRate: 35,
    productIds: products.filter((p) => p.categoryId === 'c13').map((p) => p.id),
    startsAt: '2026-11-15',
    endsAt: '2027-01-31',
  },
  {
    id: 'k03',
    slug: 'kargo-sifirlayan-urunler',
    title: 'Kargo Sıfırlayan Ürünler',
    description: 'Sepetinize eklediğinizde kargo ücreti sıfırlanır.',
    banner: '/images/banner/k03',
    discountRate: 0,
    productIds: byTag('kargo-bedava'),
    startsAt: '2026-10-01',
    endsAt: '2027-03-01',
  },
  {
    id: 'k04',
    slug: 'manga-haftasi',
    title: 'Manga Haftası',
    description: 'Manga ve manhwa serilerinde haftanın fırsatları.',
    banner: '/images/banner/k04',
    discountRate: 20,
    // Yalnızca en az kampanya oranında (%20) indirimli manga/manhwa — kampanya sayfası yanıltıcı olmasın
    productIds: products
      .filter((p) => categories.find((c) => c.id === p.categoryId)?.parentId === 'c02' && p.discountRate >= 20)
      .map((p) => p.id),
    startsAt: '2026-12-10',
    endsAt: '2026-12-24',
  },
]

// ---------- Banner'lar (ana sayfa slider) ----------
const banners: Banner[] = [
  { id: 'bn1', title: 'Demir Kanat Cilt 6 Çıktı', image: '/images/banner/bn1', mobileImage: '/images/banner/bn1?m=1', link: '/marka/atlas-kahramanlar', order: 1 },
  { id: 'bn2', title: 'Yılbaşı İndirimi Başladı', image: '/images/banner/bn2', mobileImage: '/images/banner/bn2?m=1', link: '/kampanya/yilbasi-indirimi', order: 2 },
  { id: 'bn3', title: 'Kutulu Setlerde %35', image: '/images/banner/bn3', mobileImage: '/images/banner/bn3?m=1', link: '/kampanya/set-firsatlari', order: 3 },
  { id: 'bn4', title: 'Manga Haftası', image: '/images/banner/bn4', mobileImage: '/images/banner/bn4?m=1', link: '/kampanya/manga-haftasi', order: 4 },
]

// ---------- Ana sayfa şeritleri ----------
const newest = [...products].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
const homeSections: HomeSection[] = [
  { id: 'yeni-urunler', title: 'Yeni Ürünler', productIds: newest.filter((p) => p.tags.includes('yeni')).slice(0, 12).map((p) => p.id) },
  { id: 'dukkan-ozel', title: 'Marmara Dükkan Özel', productIds: byTag('dukkan-ozel').slice(0, 12) },
  { id: 'indirimli-setler', title: 'İndirimli Setler', productIds: products.filter((p) => p.categoryId === 'c13').map((p) => p.id) },
  { id: 'sizin-icin', title: 'Sizin İçin Seçtiklerimiz', productIds: [...products].sort((a, b) => b.rating - a.rating).slice(0, 12).map((p) => p.id) },
  { id: 'kargo-sifirlayan', title: 'Kargo Sıfırlayan Ürünler', productIds: byTag('kargo-bedava').slice(0, 12) },
]

// ---------- Kargo seçenekleri (simülasyon) ----------
const shippingMethods: ShippingMethod[] = [
  { id: 'standart', name: 'Standart Kargo', description: '2000 TL ve üzeri alışverişlerde ücretsiz.', price: 89.9, estimatedDays: '2-4 iş günü' },
  { id: 'hizli', name: 'Hızlı Kargo', description: 'Ertesi gün teslimat (büyükşehirler).', price: 149.9, estimatedDays: '1 iş günü' },
  { id: 'magazadan-teslim', name: 'Mağazadan Teslim Al', description: 'Ataşehir mağazamızdan teslim alın.', price: 0, estimatedDays: '1-2 iş günü' },
]

// ---------- SSS ----------
const faq: FaqItem[] = [
  { id: 'f1', group: 'Sipariş', question: 'Siparişimi nasıl takip edebilirim?', answer: 'Hesabım > Siparişlerim sayfasından veya Kargo Takip sayfasından sipariş numaranızla takip edebilirsiniz.' },
  { id: 'f2', group: 'Sipariş', question: 'Siparişimi iptal edebilir miyim?', answer: 'Siparişiniz kargoya verilmeden önce Hesabım > Siparişlerim sayfasından iptal talebi oluşturabilirsiniz.' },
  { id: 'f3', group: 'Sipariş', question: 'Ön sipariş ürünleri ne zaman gönderilir?', answer: 'Ön sipariş ürünleri ürün sayfasında belirtilen çıkış tarihinde kargoya verilir.' },
  { id: 'f4', group: 'Kargo', question: 'Kargo ücreti ne kadar?', answer: 'Standart kargo 89,90 TL\'dir; 2000 TL ve üzeri alışverişlerde ücretsizdir.' },
  { id: 'f5', group: 'Kargo', question: 'Siparişim kaç günde elime ulaşır?', answer: 'Standart kargo ile 2-4 iş günü, hızlı kargo ile 1 iş günü içinde teslim edilir.' },
  { id: 'f6', group: 'Kargo', question: 'Kargo Sıfırlayan Ürün nedir?', answer: 'Bu etiketi taşıyan bir ürünü sepete eklediğinizde tüm siparişinizin kargo ücreti sıfırlanır.' },
  { id: 'f7', group: 'İade', question: 'İade süresi kaç gündür?', answer: 'Teslimattan itibaren 14 gün içinde, ambalajı açılmamış ürünleri iade edebilirsiniz.' },
  { id: 'f8', group: 'İade', question: 'İmzalı ve limitli ürünler iade edilebilir mi?', answer: 'Kişiye özel ve limitli ürünlerde yalnızca hasarlı/hatalı ürün durumunda iade kabul edilir.' },
  { id: 'f9', group: 'Ödeme', question: 'Hangi ödeme yöntemleri var?', answer: 'Kredi kartı, banka kartı, havale/EFT ve kapıda ödeme seçenekleri bulunur (bu projede simülasyondur).' },
  { id: 'f10', group: 'Ödeme', question: 'Taksit yapılıyor mu?', answer: 'Anlaşmalı kredi kartlarına 2, 3 ve 6 taksit seçenekleri sunulur.' },
  { id: 'f11', group: 'Üyelik', question: 'Şifremi unuttum, ne yapmalıyım?', answer: 'Giriş sayfasındaki "Şifremi Unuttum" bağlantısından e-posta adresinize sıfırlama bağlantısı gönderebilirsiniz.' },
  { id: 'f12', group: 'Üyelik', question: 'Üye olmadan sipariş verebilir miyim?', answer: 'Sipariş verebilmek için üye girişi yapmanız gerekmektedir.' },
]

// ---------- Dosyaları yaz ----------
mkdirSync(DATA_DIR, { recursive: true })
const files: Record<string, unknown> = {
  'products.json': products,
  'categories.json': categories,
  'brands.json': brands,
  'campaigns.json': campaigns,
  'banners.json': banners,
  'home-sections.json': homeSections,
  'shipping-methods.json': shippingMethods,
  'faq.json': faq,
  'reviews.json': reviews,
}
for (const [name, data] of Object.entries(files)) {
  writeFileSync(join(DATA_DIR, name), JSON.stringify(data, null, 2) + '\n', 'utf8')
}
console.log(
  `Veri üretildi: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka, ` +
    `${campaigns.length} kampanya, ${banners.length} banner, ${faq.length} SSS, ${reviews.length} yorum.`,
)
