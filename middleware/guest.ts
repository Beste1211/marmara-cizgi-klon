// Giriş / kayıt / şifre sıfırlama sayfaları: zaten giriş yapmış üyeyi hesabına (ya da geldiği sayfaya) yollar.
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const store = useAuthStore()
  await useAuthReady()
  if (store.isLoggedIn) return navigateTo(safeRedirect(to.query.redirect))
})
