<script setup lang="ts">
// PAGE (CSR, giriş gerektirir): üyenin yazdığı yorumlar.
import type { Review } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Yorumlarım', robots: 'noindex' })

const auth = useAuthStore()
const toast = useToast()
const reviews = useReviews()
const { data, error, refresh } = useAsyncData('yorumlarim', () => reviews.listByUser(auth.user?.uid ?? ''), { lazy: true })

const deleting = ref<Review | null>(null)
const busy = ref(false)

async function remove(): Promise<void> {
  if (!deleting.value) return
  busy.value = true
  try {
    await reviews.remove(deleting.value.id)
    deleting.value = null
    toast.success('Yorumunuz silindi.')
    await refresh()
  } catch (e: unknown) {
    toast.error(firebaseErrorMessage(e))
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div>
    <header class="page-head"><h1 class="page-head__title">Yorumlarım</h1></header>
    <ErrorState v-if="error" :message="error.message" @retry="refresh()" />
    <div v-else-if="!data" class="account-list"><BaseSkeleton v-for="i in 3" :key="i" height="80px" /></div>
    <EmptyState v-else-if="!data.length" icon="star" title="Henüz yorum yazmadınız" description="Ürün sayfalarındaki Yorumlar sekmesinden yorum yazabilirsiniz." />
    <div v-else><ReviewItem v-for="r in data" :key="r.id" :review="r" show-product deletable @delete="deleting = r" /></div>
    <ConfirmDialog :open="deleting !== null" title="Yorumu sil" :loading="busy" @close="deleting = null" @confirm="remove">
      <strong>{{ deleting?.productTitle }}</strong> için yazdığınız yorum kalıcı olarak silinecek.
    </ConfirmDialog>
  </div>
</template>
