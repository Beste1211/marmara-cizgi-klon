<script setup lang="ts">
// PAGE (SSG): Sık Sorulan Sorular — veriler build sırasında GET /api/faq'tan çekilip HTML'e gömülür.
// Konu sekmesi + metin araması istemcide çalışır (statik sayfada da).
import type { FaqItem } from '~/types'

definePageMeta({ layout: 'info' })

const api = useApi()
const { data: faq, pending, error, refresh } = await useAsyncData('sss', () => api.get<FaqItem[]>('/faq'))

const ALL = 'Tümü'
const group = ref(ALL)
const query = ref('')
const openId = ref<string | null>(null)

const groups = computed(() => [ALL, ...new Set((faq.value ?? []).map((f) => f.group))])

const normalize = (s: string): string => s.toLocaleLowerCase('tr-TR')
const filtered = computed(() => {
  const q = normalize(query.value.trim())
  return (faq.value ?? []).filter(
    (f) =>
      (group.value === ALL || f.group === group.value) &&
      (q === '' || normalize(f.question).includes(q) || normalize(f.answer).includes(q)),
  )
})

function clear(): void {
  query.value = ''
  group.value = ALL
}

useSeoMeta({
  title: 'Sık Sorulan Sorular',
  description: 'Sipariş, kargo, iade, ödeme ve üyelik hakkında sık sorulan sorular ve yanıtları.',
  ogTitle: 'Sık Sorulan Sorular | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Sipariş, kargo, iade, ödeme ve üyelik hakkında sık sorulan sorular.',
})
</script>

<template>
  <div>
    <h1>Sık Sorulan Sorular</h1>

    <div class="faq-tools">
      <BaseInput v-model="query" type="search" placeholder="Sorularda ara…" aria-label="Sorularda ara" />
      <div class="faq-groups" role="group" aria-label="Konu">
        <button
          v-for="g in groups"
          :key="g"
          type="button"
          class="faq-groups__btn"
          :class="{ 'is-active': group === g }"
          :aria-pressed="group === g"
          @click="group = g"
        >
          {{ g }}
        </button>
      </div>
    </div>

    <ErrorState v-if="error" message="Sorular yüklenemedi." @retry="refresh()" />
    <div v-else-if="pending" class="faq-loading">
      <BaseSkeleton v-for="i in 6" :key="i" height="52px" />
    </div>
    <EmptyState
      v-else-if="filtered.length === 0"
      icon="search"
      title="Sonuç bulunamadı"
      :description="faq?.length ? 'Aramanızla eşleşen soru yok. Sorunuzu bize iletebilirsiniz.' : 'Henüz soru eklenmemiş.'"
    >
      <BaseButton v-if="faq?.length" variant="outline" @click="clear">Aramayı Temizle</BaseButton>
    </EmptyState>
    <div v-else class="faq-list">
      <AccordionItem
        v-for="f in filtered"
        :key="f.id"
        :open="openId === f.id"
        :title="f.question"
        @update:open="openId = $event ? f.id : null"
      >
        <p>{{ f.answer }}</p>
      </AccordionItem>
    </div>

    <p class="faq-more">
      Aradığınız yanıtı bulamadınız mı? <BaseLink to="/iletisim" variant="underline">Bize yazın</BaseLink>.
    </p>
  </div>
</template>

<style scoped>
.faq-tools { display: flex; flex-direction: column; gap: var(--space-3); margin-bottom: var(--space-4); }
.faq-groups { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.faq-groups__btn {
  padding: 6px 14px;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-pill);
  background: #fff;
  font: inherit;
  font-size: var(--fs-sm);
  font-weight: 700;
  cursor: pointer;
}
.faq-groups__btn.is-active { background: var(--c-black); border-color: var(--c-black); color: #fff; }
.faq-loading { display: flex; flex-direction: column; gap: var(--space-2); }
.faq-list p { margin: 0; }
.faq-more { margin-top: var(--space-6); font-size: var(--fs-sm); }
</style>
