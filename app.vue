<script setup lang="ts">
// Kök bileşen: layout + sayfa + her sayfada erişilebilen global pencereler
// (mini sepet, mobil menü, giriş modalı, hızlı önizleme, bildirimler).
const catalog = useCatalogStore()
const cart = useCartStore()
const favorites = useFavoritesStore()

// Menü için kategoriler/markalar: SSR sırasında bir kez çekilir, istemciye payload ile aktarılır.
await callOnce('catalog-base', () => catalog.fetchBase())

// localStorage yalnızca hidrasyon tamamlandıktan sonra okunur (SSR/istemci HTML'i aynı kalsın).
onMounted(() => {
  cart.restore()
  favorites.restore()
  // SSR sırasında API'ye ulaşılamadıysa menü verisini istemcide bir kez daha dene
  if (!catalog.loaded) catalog.fetchBase()
})

useSeoMeta({
  ogSiteName: 'Marmara Çizgi Dükkan (Klon)',
  ogType: 'website',
  ogLocale: 'tr_TR',
})
</script>

<template>
  <NuxtLoadingIndicator color="#00d8c1" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <MiniCart />
  <MobileMenu />
  <LoginModal />
  <QuickViewModal />
  <AddedToCartModal />
  <ScrollToTop />
  <ToastContainer />
</template>
