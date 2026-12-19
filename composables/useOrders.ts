// Siparişler: orders/{id}. Ödeme ve kargo SİMÜLE edilir; sipariş yalnızca kayıt olarak saklanır.
// Sunucu tarafı olmadığı için tutarlar istemciden gelir; gerçek bir mağazada sunucuda hesaplanmalıdır.
import { FirebaseError } from 'firebase/app'
import { addDoc, collection, doc, getDoc, getDocs, orderBy, query, serverTimestamp, updateDoc, where } from 'firebase/firestore'
import type { Order } from '~/types'

export type NewOrder = Pick<Order, 'items' | 'totals' | 'shippingAddress' | 'billingAddress' | 'shippingMethod' | 'paymentMethod' | 'installments'>

function toOrder(id: string, data: Record<string, unknown>): Order {
  return { ...(data as unknown as Order), id, createdAt: toIso(data.createdAt) }
}

export function useOrders() {
  const firebase = useFirebase()
  const auth = useAuthStore()

  function context() {
    const { db } = requireFirebase(firebase)
    if (!auth.user) throw new Error('Siparişleriniz için giriş yapmalısınız.')
    return { col: collection(db, 'orders'), uid: auth.user.uid }
  }

  /** Siparişi kaydeder ve belge kimliğini döndürür */
  async function create(order: NewOrder): Promise<string> {
    try {
      const { col, uid } = context()
      const ref = await addDoc(col, {
        ...order,
        orderNumber: `MC${String(Math.floor(Math.random() * 1_000_000)).padStart(6, '0')}`,
        userId: uid,
        status: 'hazirlaniyor',
        trackingCode: null,
        createdAt: serverTimestamp(),
      })
      return ref.id
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  async function list(): Promise<Order[]> {
    try {
      const { col, uid } = context()
      const snap = await getDocs(query(col, where('userId', '==', uid), orderBy('createdAt', 'desc')))
      return snap.docs.map((d) => toOrder(d.id, d.data()))
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  /** Sipariş yoksa ya da başkasına aitse null (ikisi ayırt edilmez: kural ikisini de reddeder) */
  async function get(id: string): Promise<Order | null> {
    try {
      const snap = await getDoc(doc(context().col, id))
      return snap.exists() ? toOrder(snap.id, snap.data()) : null
    } catch (e: unknown) {
      if (e instanceof FirebaseError && e.code === 'permission-denied') return null
      throw new Error(firebaseErrorMessage(e))
    }
  }

  /** Sipariş numarasıyla arar (yalnızca üyenin kendi siparişleri içinde) */
  async function findByNumber(orderNumber: string): Promise<Order | null> {
    try {
      const { col, uid } = context()
      const snap = await getDocs(query(col, where('userId', '==', uid), where('orderNumber', '==', orderNumber)))
      const found = snap.docs[0]
      return found ? toOrder(found.id, found.data()) : null
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  /** Yalnızca "hazırlanıyor" durumundaki sipariş iptal edilebilir (kural da bunu zorunlu kılar) */
  async function cancel(id: string): Promise<void> {
    try {
      await updateDoc(doc(context().col, id), { status: 'iptal' })
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  return { create, list, get, findByNumber, cancel }
}
