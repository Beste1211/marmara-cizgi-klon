// Favoriler. localStorage'da tutulur; giriş yapılınca plugins/sync-favorites.client.ts
// Firestore users/{uid}/favorites ile eşitler.
import type { FavoriteItem, Product } from '~/types'

const STORAGE_KEY = 'mc-favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<FavoriteItem[]>([])
  const restored = ref(false)

  const count = computed(() => items.value.length)
  const ids = computed(() => new Set(items.value.map((i) => i.productId)))

  function has(productId: string): boolean {
    return ids.value.has(productId)
  }

  /** Favoriye ekler/çıkarır; yeni durumu (favoride mi) döndürür */
  function toggle(product: Product): boolean {
    if (has(product.id)) {
      remove(product.id)
      return false
    }
    items.value.unshift({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      image: product.images[0] ?? '',
      price: product.price,
      oldPrice: product.oldPrice,
      addedAt: new Date().toISOString(),
    })
    return true
  }

  function remove(productId: string): void {
    items.value = items.value.filter((i) => i.productId !== productId)
  }

  function replaceAll(next: FavoriteItem[]): void {
    items.value = next
  }

  function restore(): void {
    if (!import.meta.client || restored.value) return
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      if (Array.isArray(raw)) items.value = raw as FavoriteItem[]
    } catch {
      items.value = []
    }
    restored.value = true
  }

  watch(
    items,
    (value) => {
      if (import.meta.client && restored.value) localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true },
  )

  return { items, restored, count, has, toggle, remove, replaceAll, restore }
})
