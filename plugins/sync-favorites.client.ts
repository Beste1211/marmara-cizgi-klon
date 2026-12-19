// Favorileri giriş yapan üyenin users/{uid}/favorites koleksiyonuyla eşitler.
//  - İlk giriş: misafirken eklenen favoriler hesaptakilerle birleşir.
//  - Aynı üye sayfayı yenilerse hesap esas alınır (başka cihazda silinen favori geri gelmez).
//  - Çıkış: ortak bilgisayarda başkası görmesin diye yerel liste temizlenir.
import { collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore'
import type { FavoriteItem } from '~/types'

const OWNER_KEY = 'mc-favorites-owner'

export default defineNuxtPlugin({
  name: 'favorites-sync',
  setup() {
    const firebase = useFirebase()
    if (!firebase) return

    const { db } = firebase
    const auth = useAuthStore()
    const favorites = useFavoritesStore()
    const toast = useToast()

    /** Eşitlenen üye; null iken değişiklikler yalnızca yereldir */
    let syncedUid: string | null = null
    /** Hesapta olduğu bilinen ürün kimlikleri */
    let remote = new Set<string>()

    async function onUserChange(uid: string | null): Promise<void> {
      syncedUid = null
      const owner = localStorage.getItem(OWNER_KEY)
      if (owner && owner !== uid) {
        favorites.replaceAll([])
        localStorage.removeItem(OWNER_KEY)
      }
      if (!uid) return

      try {
        const snap = await getDocs(collection(db, 'users', uid, 'favorites'))
        if (auth.user?.uid !== uid) return
        const saved = snap.docs.map((d) => d.data() as FavoriteItem)
        remote = new Set(saved.map((i) => i.productId))
        const guestItems = owner === uid ? [] : favorites.items.filter((i) => !remote.has(i.productId))
        const merged = [...saved, ...guestItems].sort((a, b) => b.addedAt.localeCompare(a.addedAt))
        localStorage.setItem(OWNER_KEY, uid)
        syncedUid = uid
        favorites.replaceAll(merged)
      } catch (e: unknown) {
        toast.error(`Favorileriniz yüklenemedi. ${firebaseErrorMessage(e)}`)
      }
    }

    async function pushChanges(): Promise<void> {
      const uid = syncedUid
      if (!uid) return
      const current = new Map(favorites.items.map((i) => [i.productId, i]))
      const added = [...current.values()].filter((i) => !remote.has(i.productId))
      const removed = [...remote].filter((id) => !current.has(id))
      if (!added.length && !removed.length) return
      remote = new Set(current.keys())
      try {
        await Promise.all([
          ...added.map((i) => setDoc(doc(db, 'users', uid, 'favorites', i.productId), { ...i })),
          ...removed.map((id) => deleteDoc(doc(db, 'users', uid, 'favorites', id))),
        ])
      } catch (e: unknown) {
        toast.error(`Favori hesabınıza kaydedilemedi. ${firebaseErrorMessage(e)}`)
      }
    }

    watch(
      () => (auth.ready && favorites.restored ? (auth.user?.uid ?? null) : undefined),
      (uid) => {
        if (uid !== undefined) onUserChange(uid)
      },
    )
    watch(() => favorites.items, pushChanges, { deep: true })
  },
})
