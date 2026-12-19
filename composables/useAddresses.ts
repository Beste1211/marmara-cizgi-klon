// Üyenin adresleri: users/{uid}/addresses. Tek bir adres varsayılandır.
import { collection, doc, getDocs, writeBatch } from 'firebase/firestore'
import type { Address } from '~/types'

export function useAddresses() {
  const firebase = useFirebase()
  const auth = useAuthStore()
  const addresses = ref<Address[]>([])

  function context() {
    const { db } = requireFirebase(firebase)
    if (!auth.user) throw new Error('Adresleriniz için giriş yapmalısınız.')
    return { db, col: collection(db, 'users', auth.user.uid, 'addresses') }
  }

  async function load(): Promise<void> {
    try {
      const snap = await getDocs(context().col)
      addresses.value = snap.docs
        .map((d) => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id }))
        .sort((a, b) => Number(b.isDefault) - Number(a.isDefault) || a.title.localeCompare(b.title, 'tr'))
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  /** Ekler ya da günceller. İlk adres her zaman varsayılan olur; yeni varsayılan eskisinin yerini alır. */
  async function save(address: Address): Promise<void> {
    try {
      const { db, col } = context()
      await load()
      const others = addresses.value.filter((a) => a.id !== address.id)
      const isDefault = address.isDefault || !others.some((a) => a.isDefault)
      const { id, ...data } = address
      const batch = writeBatch(db)
      batch.set(doc(col, id), { ...data, isDefault })
      if (isDefault) for (const o of others) if (o.isDefault) batch.update(doc(col, o.id), { isDefault: false })
      await batch.commit()
      await load()
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  /** Siler; varsayılan silinirse kalan ilk adres varsayılan olur */
  async function remove(id: string): Promise<void> {
    try {
      const { db, col } = context()
      await load()
      const removed = addresses.value.find((a) => a.id === id)
      const next = addresses.value.find((a) => a.id !== id)
      const batch = writeBatch(db)
      batch.delete(doc(col, id))
      if (removed?.isDefault && next) batch.update(doc(col, next.id), { isDefault: true })
      await batch.commit()
      await load()
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  return { addresses, load, save, remove }
}
