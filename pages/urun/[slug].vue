<script setup lang="ts">
// PAGE (SSR): ürün detayı — solda galeri, sağ sütunda satın alma kutusu ve hedef sitedeki gibi 5 açılır bölüm
// (Ürün Açıklaması · Ödeme Seçenekleri · Yorumlar · Tavsiye Et · Teslimat Koşulları), altta Benzer Ürünler.
// Ürün bulunamazsa gerçek 404; benzer ürünler / yorumlar hata verirse sayfa yine açılır, ilgili bölüm hata gösterir.
import type { BreadcrumbItem, PaginatedResponse, Product, Review } from '~/types'

const route = useRoute()
const slug = String(route.params.slug)
const api = useApi()
const imageUrl = useImageUrl()
const catalog = useCatalogStore()

const {
  data: product,
  error: productError,
  refresh: refreshProduct,
} = await useAsyncData(`urun-${slug}`, () => api.get<Product>(`/products/${slug}`))

if (productError.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı', fatal: true })
} else if (productError.value && import.meta.server) {
  // API'ye ulaşılamadı: sayfa hata kutusunu gösterir; arama motorları bunu geçici hata (503) olarak görsün
  const event = useRequestEvent()
  if (event) setResponseStatus(event, 503)
}

const [related, reviews] = await Promise.all([
  useAsyncData(`urun-benzer-${slug}`, () => api.get<Product[]>(`/products/${slug}/related`)),
  useAsyncData(`urun-yorum-${slug}`, () =>
    api.getPage<Review>(`/products/${slug}/reviews`, { sort: 'yeni', page: 1, limit: 5 }),
  ),
])

/** "Tekrar Dene": ürünle birlikte ilk yüklemede düşmüş olabilecek her şeyi yeniden çeker */
async function retryAll(): Promise<void> {
  await Promise.all([refreshProduct(), related.refresh(), reviews.refresh(), catalog.fetchBase()])
}

const brand = computed(() => (product.value ? (catalog.brandById(product.value.brandId) ?? null) : null))
const category = computed(() => (product.value ? catalog.categoryById(product.value.categoryId) : undefined))
const parentCategory = computed(() => (category.value?.parentId ? catalog.categoryById(category.value.parentId) : undefined))

const breadcrumb = computed<BreadcrumbItem[]>(() => {
  const items: BreadcrumbItem[] = []
  if (parentCategory.value) items.push({ label: parentCategory.value.name, to: `/kategori/${parentCategory.value.slug}` })
  if (category.value) items.push({ label: category.value.name, to: `/kategori/${category.value.slug}` })
  if (product.value) items.push({ label: product.value.title })
  return items
})

const specs = computed(() => {
  const p = product.value
  if (!p) return []
  return [
    { label: 'Marka / Yayınevi', value: brand.value?.name ?? '—' },
    { label: 'Seri', value: p.seriesName ?? '—' },
    { label: 'Yazar', value: p.author },
    { label: 'Çizer', value: p.illustrator },
    { label: 'Sayfa Sayısı', value: String(p.pageCount) },
    { label: 'ISBN', value: p.isbn },
    { label: 'Yayın Tarihi', value: formatDate(p.publishedAt) },
    ...(p.variants.length ? [{ label: 'Kapak Seçenekleri', value: p.variants.map((v) => v.name).join(', ') }] : []),
  ]
})

/** ProductInfo'daki seçili kapak türüne göre güncel birim fiyat (taksit tablosu için) */
const selectedPrice = ref<number | undefined>(product.value?.price)

/** Açık bölüm (aynı anda bir tane; "Ürün Açıklaması" açık başlar) */
const openSection = ref<string | null>('aciklama')
const sectionTitles = computed(() => ({
  aciklama: 'Ürün Açıklaması',
  odeme: 'Ödeme Seçenekleri',
  yorumlar: `Yorumlar (${product.value?.reviewCount ?? 0})`,
  tavsiye: 'Tavsiye Et',
  teslimat: 'Teslimat Koşulları',
}))
function setSection(id: string, open: boolean): void {
  openSection.value = open ? id : openSection.value === id ? null : openSection.value
}

const sectionsEl = ref<HTMLElement | null>(null)
function showSection(id: string): void {
  openSection.value = id
  sectionsEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

useSeoMeta({
  title: () => product.value?.title ?? 'Ürün',
  description: () => product.value?.description.slice(0, 155) ?? 'Ürün detayı',
  ogTitle: () => `${product.value?.title ?? 'Ürün'} | Marmara Çizgi Dükkan (Klon)`,
  ogDescription: () => product.value?.description.slice(0, 155) ?? 'Ürün detayı',
  ogImage: () => (product.value?.images[0] ? imageUrl(product.value.images[0]) : undefined),
})

// Arama motorları için yapılandırılmış veri (schema.org/Product)
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () =>
        product.value
          ? JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: product.value.title,
              image: product.value.images.map(imageUrl),
              description: product.value.description,
              sku: product.value.id,
              brand: brand.value ? { '@type': 'Brand', name: brand.value.name } : undefined,
              aggregateRating: product.value.reviewCount
                ? { '@type': 'AggregateRating', ratingValue: product.value.rating, reviewCount: product.value.reviewCount }
                : undefined,
              offers: {
                '@type': 'Offer',
                priceCurrency: 'TRY',
                price: product.value.price,
                availability: product.value.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
              },
            })
          : '',
    },
  ],
})
</script>

<template>
  <div class="container">
    <ErrorState
      v-if="productError"
      message="Ürün yüklenemedi. Katalog API'si çalışıyor mu? (npm run api)"
      @retry="retryAll()"
    />
    <template v-else-if="product">
      <Breadcrumb :items="breadcrumb" />

      <div class="pdp">
        <ProductGallery :images="product.images.map(imageUrl)" :alt="product.title" class="pdp__gallery" />
        <div class="pdp__side">
          <ProductInfo
            v-model:price="selectedPrice"
            :product="product"
            :brand="brand"
            @show-reviews="showSection('yorumlar')"
            @show-share="showSection('tavsiye')"
          />

          <div ref="sectionsEl" class="pdp__sections">
            <AccordionItem :title="sectionTitles.aciklama" :open="openSection === 'aciklama'" @update:open="(v: boolean) => setSection('aciklama', v)">
              <div class="desc">
                <p class="desc__text">{{ product.description }}</p>
                <dl class="desc__specs">
                  <div v-for="s in specs" :key="s.label">
                    <dt>{{ s.label }}:</dt>
                    <dd>{{ s.value }}</dd>
                  </div>
                </dl>
              </div>
            </AccordionItem>

            <AccordionItem :title="sectionTitles.odeme" :open="openSection === 'odeme'" @update:open="(v: boolean) => setSection('odeme', v)">
              <InstallmentTable :price="selectedPrice ?? product.price" />
            </AccordionItem>

            <AccordionItem :title="sectionTitles.yorumlar" :open="openSection === 'yorumlar'" @update:open="(v: boolean) => setSection('yorumlar', v)">
              <ProductReviews :product="product" :initial="reviews.data.value ?? null" />
            </AccordionItem>

            <AccordionItem :title="sectionTitles.tavsiye" :open="openSection === 'tavsiye'" @update:open="(v: boolean) => setSection('tavsiye', v)">
              <ProductShare :title="product.title" :path="route.path" />
            </AccordionItem>

            <AccordionItem :title="sectionTitles.teslimat" :open="openSection === 'teslimat'" @update:open="(v: boolean) => setSection('teslimat', v)">
              <div class="delivery">
                <ul>
                  <li>Siparişler 1–3 iş günü içinde kargoya verilir; ön sipariş ürünleri çıkış tarihinde gönderilir.</li>
                  <li>{{ formatPrice(FREE_SHIPPING_THRESHOLD) }} ve üzeri siparişlerde ve "Kargo Sıfırlayan Ürün" içeren sepetlerde kargo ücretsizdir; aksi halde {{ formatPrice(STANDARD_SHIPPING_PRICE) }}.</li>
                  <li>Teslim aldığınız ürünü 14 gün içinde iade edebilirsiniz (imzalı ve limitli ürünlerde yalnızca hasar/hata durumunda).</li>
                </ul>
                <p class="delivery__links">
                  Ayrıntılar: <BaseLink to="/teslimat-kosullari" variant="underline">Teslimat Koşulları</BaseLink> ·
                  <BaseLink to="/iade-ve-degisim" variant="underline">İade ve Değişim</BaseLink>
                </p>
                <p class="delivery__note">Bu proje eğitim amaçlıdır; gerçek kargo gönderimi yapılmaz.</p>
              </div>
            </AccordionItem>
          </div>
        </div>
      </div>

      <ErrorState v-if="related.error.value" message="Benzer ürünler yüklenemedi." @retry="related.refresh()" />
      <ProductCarousel
        v-else-if="related.data.value?.length"
        title="Benzer Ürünler"
        :products="related.data.value"
      />
    </template>
  </div>
</template>

<style scoped>
.pdp {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 370px;
  gap: 48px;
  align-items: start;
  padding-bottom: var(--space-8);
}
.pdp__sections { margin-top: 18px; scroll-margin-top: 120px; display: flex; flex-direction: column; gap: 8px; }
/* Hedef sitedeki çerçeveli açılır kutular */
.pdp__sections :deep(.accordion) { border: 1px solid var(--c-border); padding: 0 14px; }
.pdp__sections :deep(.accordion__head) { padding: 12px 0; font-size: 13px; font-weight: 600; }
.pdp__sections :deep(.accordion__body) { color: var(--c-text); font-size: 12px; }
.desc { text-align: center; }
.desc__text { margin: 0 0 14px; line-height: 1.7; }
.desc__specs { margin: 0; display: flex; flex-direction: column; gap: 2px; }
.desc__specs div { display: flex; justify-content: center; gap: 4px; }
.desc__specs dt { font-weight: 700; }
.desc__specs dd { margin: 0; }
.delivery ul { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: var(--space-2); line-height: 1.6; }
.delivery__links { margin: var(--space-4) 0 0; }
.delivery__note { margin: var(--space-2) 0 0; color: var(--c-muted); }
@media (max-width: 1023px) {
  .pdp { grid-template-columns: minmax(0, 1fr) 320px; gap: var(--space-6); }
}
@media (max-width: 767px) {
  .pdp { grid-template-columns: minmax(0, 1fr); gap: var(--space-4); }
}
</style>
