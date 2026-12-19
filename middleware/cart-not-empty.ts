// Ödeme sayfaları: sepet boşsa sepete yollar. (Sepet ve ödeme sayfaları 6. adımda eklenecek.)
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  const cart = useCartStore()
  const toast = useToast()
  cart.restore()
  if (cart.count > 0) return
  toast.info('Ödemeye geçmek için sepetinize ürün ekleyin.')
  return navigateTo('/sepet')
})
