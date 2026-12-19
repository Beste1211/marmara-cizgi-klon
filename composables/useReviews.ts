// Üye yorumları: reviews/{productId_uid} — her üye bir ürüne tek yorum yazar.
import { collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, setDoc, where, type QueryFieldFilterConstraint } from 'firebase/firestore'
import type { Product, Review } from '~/types'

export function useReviews() {
  const firebase = useFirebase()
  const auth = useAuthStore()

  async function fetchWhere(filter: QueryFieldFilterConstraint): Promise<Review[]> {
    try {
      const { db } = requireFirebase(firebase)
      const snap = await getDocs(query(collection(db, 'reviews'), filter, orderBy('createdAt', 'desc')))
      return snap.docs.map((d) => {
        const data = d.data() as Omit<Review, 'id' | 'createdAt'> & { createdAt: unknown }
        return { ...data, id: d.id, createdAt: toIso(data.createdAt) }
      })
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  const listByProduct = (productId: string): Promise<Review[]> => fetchWhere(where('productId', '==', productId))
  const listByUser = (uid: string): Promise<Review[]> => fetchWhere(where('userId', '==', uid))

  async function create(product: Pick<Product, 'id' | 'title'>, input: Pick<Review, 'rating' | 'comment'>): Promise<void> {
    try {
      const { db } = requireFirebase(firebase)
      const user = auth.user
      if (!user) throw new Error('Yorum yazmak için giriş yapmalısınız.')
      if (!user.firstName || !user.lastName) throw new Error('Yorum yazmadan önce profil sayfanızdan adınızı ve soyadınızı girin.')
      await setDoc(doc(db, 'reviews', `${product.id}_${user.uid}`), {
        productId: product.id,
        productTitle: product.title,
        userId: user.uid,
        userName: publicName(user),
        rating: input.rating,
        comment: input.comment.trim(),
        createdAt: serverTimestamp(),
      })
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  async function remove(id: string): Promise<void> {
    try {
      await deleteDoc(doc(requireFirebase(firebase).db, 'reviews', id))
    } catch (e: unknown) {
      throw new Error(firebaseErrorMessage(e))
    }
  }

  return { enabled: firebase !== null, listByProduct, listByUser, create, remove }
}
