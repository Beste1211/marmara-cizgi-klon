<script setup lang="ts">
// ORGANISM: ürün detayı "Yorumlar" sekmesi — puan özeti + sıralanabilir, sayfalı yorum listesi.
// İlk sayfa sayfa tarafından SSR'de çekilip `initial` olarak verilir; sıralama/sayfa değişince istemcide API'den çekilir.
// Üye yorumları Firestore `reviews` koleksiyonundan istemcide gelir ve örnek yorumların üstünde gösterilir.
import type { PaginatedResponse, Product, Review } from '~/types'

type ReviewSort = 'yeni' | 'puan-yuksek' | 'puan-dusuk'

const props = defineProps<{ product: Product; initial: PaginatedResponse<Review> | null }>()

const api = useApi()
const ui = useUiStore()
const auth = useAuthStore()
const toast = useToast()
const memberApi = useReviews()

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

// ---- Üye yorumları (Firestore) ----
const memberReviews = ref<Review[]>([])
const memberLoading = ref(false)
const memberError = ref<string | null>(null)
const removing = ref(false)
/** "Yorum Yaz"a basıldı mı? Misafir önce giriş yapar, ardından form açılır. */
const wantsToWrite = ref(false)

const ownReview = computed(() => memberReviews.value.find((r) => r.userId === auth.user?.uid) ?? null)
const showForm = computed(() => wantsToWrite.value && auth.isLoggedIn && !ownReview.value)

async function loadMemberReviews(): Promise<void> {
  if (!memberApi.enabled) return
  memberLoading.value = true
  memberError.value = null
  try {
    memberReviews.value = await memberApi.listByProduct(props.product.id)
  } catch (e: unknown) {
    memberError.value = firebaseErrorMessage(e)
  } finally {
    memberLoading.value = false
  }
}
onMounted(loadMemberReviews)

function writeReview(): void {
  wantsToWrite.value = true
  if (!auth.isLoggedIn) ui.openModal('login')
}

async function onCreated(): Promise<void> {
  wantsToWrite.value = false
  await loadMemberReviews()
}

async function removeOwn(id: string): Promise<void> {
  if (removing.value) return
  removing.value = true
  try {
    await memberApi.remove(id)
    toast.success('Yorumunuz silindi.')
    await loadMemberReviews()
  } catch (e: unknown) {
    toast.error(firebaseErrorMessage(e))
  } finally {
    removing.value = false
  }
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
        <p>{{ ownReview ? 'Bu ürüne yorum yazdınız. Yeniden yazmak için önce yorumunuzu silin.' : 'Bu ürünü kullandınız mı? Deneyiminizi paylaşın.' }}</p>
        <BaseButton v-if="!ownReview" variant="outline" @click="writeReview">
          <BaseIcon name="edit" :size="16" /> Yorum Yaz
        </BaseButton>
        <p v-if="!auth.isLoggedIn" class="reviews__hint">Yorum yazmak için giriş yapmalısınız.</p>
      </div>
    </div>

    <ReviewForm v-if="showForm" :product="product" class="reviews__form" @created="onCreated" @cancel="wantsToWrite = false" />

    <section v-if="memberLoading || memberError || memberReviews.length" class="reviews__members" aria-label="Üye yorumları">
      <h3 class="reviews__subtitle">Üye yorumları<template v-if="memberReviews.length"> ({{ memberReviews.length }})</template></h3>
      <ErrorState v-if="memberError" :message="memberError" @retry="loadMemberReviews" />
      <BaseSkeleton v-else-if="memberLoading && !memberReviews.length" height="72px" />
      <ReviewItem
        v-for="r in memberReviews"
        v-else
        :key="r.id"
        :review="r"
        :deletable="r.userId === auth.user?.uid"
        @delete="removeOwn(r.id)"
      />
    </section>

    <ErrorState v-if="error" :message="error" @retry="load(page?.meta.page ?? 1)" />
    <EmptyState
      v-else-if="page && page.meta.total === 0"
      icon="star"
      title="Henüz yorum yapılmamış"
      description="Bu ürünü ilk değerlendiren siz olun."
    />
    <template v-else-if="page">
      <h3 v-if="memberReviews.length" class="reviews__subtitle">Örnek yorumlar</h3>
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
.reviews__form, .reviews__members { margin-bottom: var(--space-6); }
.reviews__subtitle { margin: 0 0 var(--space-3); font-size: var(--fs-md); font-weight: 800; }
@media (max-width: 767px) {
  .reviews__summary { flex-direction: column; align-items: stretch; gap: var(--space-4); }
}
</style>
