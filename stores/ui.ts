// Arayüz durumu: açık modal, açık çekmece ve bildirimler (toast).
// Aynı anda yalnızca bir modal ve bir çekmece açık olabilir.
import type { AddedToCartInfo, DrawerName, ModalName, Toast, ToastType } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const activeModal = ref<ModalName>(null)
  const activeDrawer = ref<DrawerName>(null)
  const quickViewSlug = ref<string | null>(null)
  const addedToCart = ref<AddedToCartInfo | null>(null)
  const toasts = ref<Toast[]>([])
  let nextToastId = 1

  function openModal(name: Exclude<ModalName, null>): void {
    activeDrawer.value = null
    activeModal.value = name
  }

  function closeModal(): void {
    activeModal.value = null
    quickViewSlug.value = null
  }

  function openQuickView(slug: string): void {
    quickViewSlug.value = slug
    openModal('quick-view')
  }

  /** Hedef sitedeki gibi ortada "Ürün Başarıyla Sepete Eklendi" kutusunu açar */
  function showAddedToCart(info: AddedToCartInfo): void {
    addedToCart.value = info
    openModal('added-to-cart')
  }

  function openDrawer(name: Exclude<DrawerName, null>): void {
    activeModal.value = null
    activeDrawer.value = name
  }

  function closeDrawer(): void {
    activeDrawer.value = null
  }

  function removeToast(id: number): void {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  function addToast(type: ToastType, message: string, duration = 3500): void {
    const id = nextToastId++
    toasts.value.push({ id, type, message, duration })
    if (import.meta.client) setTimeout(() => removeToast(id), duration)
  }

  return {
    activeModal,
    activeDrawer,
    quickViewSlug,
    addedToCart,
    toasts,
    openModal,
    closeModal,
    openQuickView,
    showAddedToCart,
    openDrawer,
    closeDrawer,
    addToast,
    removeToast,
  }
})
