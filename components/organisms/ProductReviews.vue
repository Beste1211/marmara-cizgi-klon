<script setup lang="ts">
// ORGANISM: ürün detayı "Yorumlar" sekmesi — puan özeti + sıralanabilir, sayfalı yorum listesi.
// İlk sayfa sayfa tarafından SSR'de çekilip `initial` olarak verilir; sıralama/sayfa değişince istemcide API'den çekilir.
// Kullanıcı yorumu yazma Firebase (Firestore `reviews`) ile bağlanacak; şimdilik giriş penceresini açar.
import type { PaginatedResponse, Product, Review } from '~/types'

type ReviewSort = 'yeni' | 'puan-yuksek' | 'puan-dusuk'

const props = defineProps<{ product: Product; initial: PaginatedResponse<Review> | null }>()

const api = useApi()
const ui = useUiStore()
const auth = useAuthStore()

const page = ref<PaginatedResponse<Review> | null>(props.initial)
const sort = ref<ReviewSort>('yeni')
const loading = ref(false)
const error = ref<string | null>(props.initial ? null : 'Yorumlar yüklenemedi.')

const SORT_OPTIONS: Array<{ label: string; value: ReviewSort }> = [
  { label: 'En yeni', value: 'yeni' },
  { label: 'En yüksek puan', value: 'puan-yuksek' },
  { label: 'En düşük puan', value: 'puan-dusuk' },
]
const sortProxy = computed<string>({
  get: () => sort.value,
  set: (v) => {
    const found = SORT_OPTIONS.find((o) => o.value === v)
    if (found) sort.value = found.value
  },
})

async function load(p: number): Promise<void> {
  loading.value = true
  error.value = null
  try {
    page.value = await api.getPage<Review>(`/products/${props.product.slug}/reviews`, { sort: sort.value, page: p, limit: 5 })
  } catch (e: unknown) {
    error.value = apiErrorMessage(e)
  } finally {
    loading.value = false
  }
}

watch(sort, () => load(1))

// Sayfa ilk yorumları yeniden çektiyse (ör. "Tekrar Dene") onları kullan
watch(
  () => props.initial,
  (v) => {
    if (!v) return
    page.value = v
    sort.value = 'yeni'
    error.value = null
  },
)

function writeReview(): void {
  if (!auth.isLoggedIn) ui.openModal('login')
}
</script>

<template>
  <section class="reviews" aria-label="Müşteri yorumları">
    <div class="reviews__summary">
      <div class="reviews__score">
        <strong>{{ product.reviewCount ? product.rating.toLocaleString('tr-TR') : '–' }}</strong>
        <BaseRating :value="product.rating" :size="20" />
        <span>{{ product.reviewCount }} değerlendirme</span>
      </div>
      <div class="reviews__write">
        <p>Bu ürünü kullandınız mı? Deneyiminizi paylaşın.</p>
        <BaseButton variant="outline" @click="writeReview">
          <BaseIcon name="edit" :size="16" /> Yorum Yaz
        </BaseButton>
        <p v-if="!auth.isLoggedIn" class="reviews__hint">Yorum yazmak için giriş yapmalısınız.</p>
      </div>
    </div>

    <ErrorState v-if="error" :message="error" @retry="load(page?.meta.page ?? 1)" />
    <EmptyState
      v-else-if="page && page.meta.total === 0"
      icon="star"
      title="Henüz yorum yapılmamış"
      description="Bu ürünü ilk değerlendiren siz olun."
    />
    <template v-else-if="page">
      <div class="reviews__toolbar">
        <label :for="`review-sort-${product.id}`" class="reviews__label">Sırala:</label>
        <BaseSelect :id="`review-sort-${product.id}`" v-model="sortProxy" :options="SORT_OPTIONS" />
      </div>
      <div class="reviews__list" :aria-busy="loading" :class="{ 'is-loading': loading }">
        <ReviewItem v-for="r in page.data" :key="r.id" :review="r" />
      </div>
      <Pagination :page="page.meta.page" :total-pages="page.meta.totalPages" @change="load" />
    </template>
  </section>
</template>

<style scoped>
.reviews__summary {
  display: flex;
  gap: var(--space-8);
  align-items: center;
  padding: var(--space-4);
  margin-bottom: var(--space-6);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-md);
}
.reviews__score { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 140px; }
.reviews__score strong { font-size: 40px; line-height: 1; }
.reviews__score span { font-size: var(--fs-xs); color: var(--c-muted); }
.reviews__write { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-2); }
.reviews__write p { margin: 0; font-size: var(--fs-sm); }
.reviews__hint { color: var(--c-muted); font-size: var(--fs-xs) !important; }
.reviews__toolbar { display: flex; align-items: center; justify-content: flex-end; gap: var(--space-2); margin-bottom: var(--space-3); }
.reviews__label { font-size: var(--fs-sm); font-weight: 700; }
.reviews__list { display: flex; flex-direction: column; transition: opacity 0.15s; }
.reviews__list.is-loading { opacity: 0.5; }
@media (max-width: 767px) {
  .reviews__summary { flex-direction: column; align-items: stretch; gap: var(--space-4); }
}
</style>
