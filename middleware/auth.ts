// Giriş gerektiren sayfalar: misafiri /giris'e yollar, girişten sonra geldiği sayfaya döner.
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const store = useAuthStore()
  await useAuthReady()
  if (!store.isLoggedIn) return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
})
