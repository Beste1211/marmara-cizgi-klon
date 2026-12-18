// Katalog ana verisi: kategoriler ve markalar. Header menüsü, footer ve filtre paneli kullanır.
// app.vue içinde callOnce ile SSR sırasında bir kez yüklenir; durum istemciye payload ile aktarılır.
import type { Brand, Category } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const loaded = ref(false)
  const error = ref<string | null>(null)

  // Hedef sitedeki ana menü sırası
  const NAV_ORDER = ['ozel-urunler', 'cizgi-roman', 'manga-ve-manhwa', 'setler']
  const rootCategories = computed(() =>
    categories.value
      .filter((c) => c.parentId === null)
      .sort((a, b) => NAV_ORDER.indexOf(a.slug) - NAV_ORDER.indexOf(b.slug)),
  )

  function childrenOf(parentId: string): Category[] {
    return categories.value.filter((c) => c.parentId === parentId)
  }

  function categoryById(id: string): Category | undefined {
    return categories.value.find((c) => c.id === id)
  }

  function brandById(id: string): Brand | undefined {
    return brands.value.find((b) => b.id === id)
  }

  async function fetchBase(): Promise<void> {
    if (loaded.value) return
    const api = useApi()
    try {
      const [cats, brs] = await Promise.all([api.get<Category[]>('/categories'), api.get<Brand[]>('/brands')])
      categories.value = cats
      brands.value = brs
      loaded.value = true
      error.value = null
    } catch (e: unknown) {
      error.value = apiErrorMessage(e)
    }
  }

  return { categories, brands, loaded, error, rootCategories, childrenOf, categoryById, brandById, fetchBase }
})
