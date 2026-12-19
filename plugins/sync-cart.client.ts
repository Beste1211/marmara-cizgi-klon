// Sepeti giriş yapan üyenin carts/{uid} belgesiyle eşitler (sync-favorites ile aynı ilke):
//  - İlk giriş: misafir sepeti hesaptaki sepetle birleşir (aynı üründe yüksek adet kalır).
//  - Aynı üye sayfayı yenilerse hesap esas alınır.
//  - Çıkış: yerel sepet temizlenir, hesaptaki kalır.
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import type { CartItem } from '~/types'

const OWNER_KEY = 'mc-cart-owner'
const keyOf = (i: CartItem): string => `${i.productId}_${i.variantId ?? ''}`

function merge(saved: CartItem[], guest: CartItem[]): CartItem[] {
  const result = new Map(saved.map((i) => [keyOf(i), { ...i }]))
  for (const item of guest) {
    const same = result.get(keyOf(item))
    // Misafir satırı daha yeni eklendiği için fiyat ve stok bilgisi ondan alınır
    result.set(keyOf(item), { ...item, quantity: Math.min(Math.max(item.quantity, same?.quantity ?? 0), item.maxStock) })
  }
  return [...result.values()]
}

export default defineNuxtPlugin({
  name: 'cart-sync',
  setup() {
    const firebase = useFirebase()
    if (!firebase) return

    const { db } = firebase
    const auth = useAuthStore()
    const cart = useCartStore()
    const toast = useToast()

    /** Eşitlenen üye; null iken değişiklikler yalnızca yereldir */
    let syncedUid: string | null = null
    /** Hesapta olduğu bilinen son hâl; gereksiz yazmayı önler */
    let remote = '[]'

    async function push(): Promise<void> {
      const uid = syncedUid
      const items = cart.items.map((i) => ({ ...i }))
      const next = JSON.stringify(items)
      if (!uid || next === remote) return
      remote = next
      try {
        await setDoc(doc(db, 'carts', uid), { items, updatedAt: serverTimestamp() })
      } catch (e: unknown) {
        toast.error(`Sepetiniz hesabınıza kaydedilemedi. ${firebaseErrorMessage(e)}`)
      }
    }

    async function onUserChange(uid: string | null): Promise<void> {
      syncedUid = null
      const owner = localStorage.getItem(OWNER_KEY)
      if (owner && owner !== uid) {
        cart.clear()
        localStorage.removeItem(OWNER_KEY)
      }
      if (!uid) return
      try {
        const snap = await getDoc(doc(db, 'carts', uid))
        if (auth.user?.uid !== uid) return
        const saved = snap.exists() ? (snap.data().items as CartItem[]) : []
        remote = JSON.stringify(saved)
        localStorage.setItem(OWNER_KEY, uid)
        syncedUid = uid
        cart.replaceAll(owner === uid ? saved : merge(saved, cart.items))
        await push()
      } catch (e: unknown) {
        toast.error(`Sepetiniz yüklenemedi. ${firebaseErrorMessage(e)}`)
      }
    }

    watch(
      () => (auth.ready && cart.restored ? (auth.user?.uid ?? null) : undefined),
      (uid) => {
        if (uid !== undefined) onUserChange(uid)
      },
      { immediate: true },
    )
    watch(() => cart.items, push, { deep: true })
  },
})
