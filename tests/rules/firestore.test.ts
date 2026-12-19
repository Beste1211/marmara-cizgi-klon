// Firestore güvenlik kuralları testleri. Çalıştırma: npm run test:rules (emülatörü kendisi açıp kapatır).
import { readFileSync } from 'node:fs'
import { after, before, beforeEach, describe, it } from 'node:test'
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing'
import { collection, deleteDoc, doc, getDoc, getDocs, query, serverTimestamp, setDoc, updateDoc, where, Timestamp } from 'firebase/firestore'

let env: RulesTestEnvironment

const ayse = () => env.authenticatedContext('ayse', { email: 'ayse@example.com' }).firestore()
const mehmet = () => env.authenticatedContext('mehmet', { email: 'mehmet@example.com' }).firestore()
const guest = () => env.unauthenticatedContext().firestore()

const profile = (uid: string, over: Record<string, unknown> = {}) => ({
  uid, email: `${uid}@example.com`, firstName: 'Ayşe', lastName: 'Yılmaz', phone: '', birthDate: null,
  newsletter: false, createdAt: serverTimestamp(), ...over,
})
const address = (over: Record<string, unknown> = {}) => ({
  title: 'Ev', firstName: 'Ayşe', lastName: 'Yılmaz', phone: '05320000000', city: 'İzmir', district: 'Bornova',
  neighborhood: 'Örnek Mah.', addressLine: 'Çizgi Sok. No: 1 Daire 2', postalCode: '35000', isDefault: true, ...over,
})
const favorite = (over: Record<string, unknown> = {}) => ({
  productId: 'p001', slug: 'demir-kanat', title: 'Demir Kanat', image: '/x', price: 100, oldPrice: null,
  addedAt: '2026-12-19T00:00:00.000Z', ...over,
})
const order = (over: Record<string, unknown> = {}) => ({
  orderNumber: 'MC123456', userId: 'ayse', items: [{ productId: 'p001', quantity: 1 }],
  totals: { subtotal: 100, discount: 0, shipping: 89.9, total: 189.9 }, shippingAddress: address(), billingAddress: address(),
  shippingMethod: 'standart', paymentMethod: 'kredi-karti', installments: 1, status: 'hazirlaniyor', trackingCode: null,
  createdAt: serverTimestamp(), ...over,
})
const review = (over: Record<string, unknown> = {}) => ({
  productId: 'p001', productTitle: 'Demir Kanat', userId: 'ayse', userName: 'Ayşe Y.', rating: 5,
  comment: 'Çizimleri çok başarılı.', createdAt: serverTimestamp(), ...over,
})

/** Kuralları atlayarak başlangıç verisi yazar */
const seed = (path: string, data: Record<string, unknown>) =>
  env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), path), data) })

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-marmara-cizgi',
    firestore: { rules: readFileSync('firebase/firestore.rules', 'utf8') },
  })
})
beforeEach(() => env.clearFirestore())
after(() => env.cleanup())

describe('users', () => {
  it('sahibi profilini oluşturur, okur ve günceller', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'users/ayse'), profile('ayse')))
    await assertSucceeds(getDoc(doc(ayse(), 'users/ayse')))
    await assertSucceeds(updateDoc(doc(ayse(), 'users/ayse'), { phone: '05320000000' }))
  })
  it('başkası ve misafir okuyamaz, yazamaz', async () => {
    await seed('users/ayse', profile('ayse', { createdAt: Timestamp.now() }))
    await assertFails(getDoc(doc(mehmet(), 'users/ayse')))
    await assertFails(getDoc(doc(guest(), 'users/ayse')))
    await assertFails(updateDoc(doc(mehmet(), 'users/ayse'), { phone: '1' }))
    await assertFails(getDocs(collection(mehmet(), 'users')))
  })
  it('başka e-posta, fazladan alan ve createdAt değişikliği reddedilir', async () => {
    await assertFails(setDoc(doc(ayse(), 'users/ayse'), profile('ayse', { email: 'baska@example.com' })))
    await assertFails(setDoc(doc(ayse(), 'users/ayse'), profile('ayse', { role: 'admin' })))
    await assertFails(setDoc(doc(ayse(), 'users/ayse'), profile('ayse', { firstName: 'A' })))
    await seed('users/ayse', profile('ayse', { createdAt: Timestamp.fromMillis(1000) }))
    await assertFails(updateDoc(doc(ayse(), 'users/ayse'), { createdAt: serverTimestamp() }))
  })
  it('profil silinemez', async () => {
    await seed('users/ayse', profile('ayse'))
    await assertFails(deleteDoc(doc(ayse(), 'users/ayse')))
  })
})

describe('addresses', () => {
  it('sahibi ekler, listeler, siler', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'users/ayse/addresses/a1'), address()))
    await assertSucceeds(getDocs(collection(ayse(), 'users/ayse/addresses')))
    await assertSucceeds(deleteDoc(doc(ayse(), 'users/ayse/addresses/a1')))
  })
  it('başkası erişemez; geçersiz adres reddedilir', async () => {
    await seed('users/ayse/addresses/a1', address())
    await assertFails(getDoc(doc(mehmet(), 'users/ayse/addresses/a1')))
    await assertFails(deleteDoc(doc(mehmet(), 'users/ayse/addresses/a1')))
    await assertFails(setDoc(doc(mehmet(), 'users/ayse/addresses/a2'), address()))
    await assertFails(setDoc(doc(ayse(), 'users/ayse/addresses/a2'), address({ postalCode: '35' })))
  })
})

describe('favorites', () => {
  it('sahibi ekler, okur, siler', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'users/ayse/favorites/p001'), favorite()))
    await assertSucceeds(getDocs(collection(ayse(), 'users/ayse/favorites')))
    await assertSucceeds(deleteDoc(doc(ayse(), 'users/ayse/favorites/p001')))
  })
  it('başkası okuyamaz; belge kimliği ürünle aynı olmalı', async () => {
    await seed('users/ayse/favorites/p001', favorite())
    await assertFails(getDocs(collection(mehmet(), 'users/ayse/favorites')))
    await assertFails(setDoc(doc(ayse(), 'users/ayse/favorites/p002'), favorite()))
  })
})

describe('carts', () => {
  const cart = (over: Record<string, unknown> = {}) => ({ items: [{ productId: 'p001', quantity: 1 }], updatedAt: serverTimestamp(), ...over })
  it('sahibi yazar, okur, boşaltır', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'carts/ayse'), cart()))
    await assertSucceeds(getDoc(doc(ayse(), 'carts/ayse')))
    await assertSucceeds(setDoc(doc(ayse(), 'carts/ayse'), cart({ items: [] })))
  })
  it('başkası erişemez; geçersiz sepet reddedilir', async () => {
    await seed('carts/ayse', cart())
    await assertFails(getDoc(doc(mehmet(), 'carts/ayse')))
    await assertFails(setDoc(doc(mehmet(), 'carts/ayse'), cart()))
    await assertFails(getDoc(doc(guest(), 'carts/ayse')))
    await assertFails(setDoc(doc(ayse(), 'carts/ayse'), cart({ items: Array.from({ length: 51 }, () => ({})) })))
    await assertFails(setDoc(doc(ayse(), 'carts/ayse'), cart({ not: 'x' })))
  })
})

describe('orders', () => {
  it('sahibi oluşturur ve yalnızca kendi siparişlerini listeler', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'orders/o1'), order()))
    await assertSucceeds(getDocs(query(collection(ayse(), 'orders'), where('userId', '==', 'ayse'))))
    await assertFails(getDocs(collection(ayse(), 'orders')))
    await assertFails(getDoc(doc(mehmet(), 'orders/o1')))
    await assertFails(getDoc(doc(guest(), 'orders/o1')))
  })
  it('başkası adına, hazır durumla, boş sepetle veya misafir olarak oluşturulamaz', async () => {
    await assertFails(setDoc(doc(mehmet(), 'orders/o1'), order()))
    await assertFails(setDoc(doc(ayse(), 'orders/o1'), order({ status: 'teslim-edildi' })))
    await assertFails(setDoc(doc(ayse(), 'orders/o1'), order({ items: [] })))
    await assertFails(setDoc(doc(guest(), 'orders/o1'), order()))
  })
  it('taksit yalnızca kartla ve tanımlı sayılarla olur; kart bilgisi yazılamaz', async () => {
    const totals = { subtotal: 100, discount: 0, shipping: 89.9, surcharge: 12.34, total: 202.24 }
    await assertSucceeds(setDoc(doc(ayse(), 'orders/o1'), order({ installments: 6, totals })))
    await assertFails(setDoc(doc(ayse(), 'orders/o2'), order({ installments: 5 })))
    await assertFails(setDoc(doc(ayse(), 'orders/o2'), order({ installments: 6, paymentMethod: 'havale' })))
    await assertFails(setDoc(doc(ayse(), 'orders/o2'), order({ cardNumber: '4242424242424242' })))
  })
  it('hazırlanan siparişi sahibi iptal eder', async () => {
    await seed('orders/o1', order())
    await assertSucceeds(updateDoc(doc(ayse(), 'orders/o1'), { status: 'iptal' }))
  })
  it('diğer değişiklikler reddedilir', async () => {
    await seed('orders/o1', order())
    await seed('orders/o2', order({ status: 'kargoda' }))
    await assertFails(updateDoc(doc(mehmet(), 'orders/o1'), { status: 'iptal' }))
    await assertFails(updateDoc(doc(ayse(), 'orders/o1'), { status: 'teslim-edildi' }))
    await assertFails(updateDoc(doc(ayse(), 'orders/o1'), { status: 'iptal', orderNumber: 'MC000000' }))
    await assertFails(updateDoc(doc(ayse(), 'orders/o2'), { status: 'iptal' }))
    await assertFails(deleteDoc(doc(ayse(), 'orders/o1')))
  })
})

describe('reviews', () => {
  beforeEach(async () => {
    await seed('users/ayse', profile('ayse'))
    await seed('users/mehmet', profile('mehmet', { firstName: 'Mehmet', lastName: 'Şahin' }))
  })
  it('üye kendi adıyla yazar, misafir okur, sahibi siler', async () => {
    await assertSucceeds(setDoc(doc(ayse(), 'reviews/p001_ayse'), review()))
    await assertSucceeds(getDocs(query(collection(guest(), 'reviews'), where('productId', '==', 'p001'))))
    await assertSucceeds(deleteDoc(doc(ayse(), 'reviews/p001_ayse')))
  })
  it('Türkçe baş harfli soyadı doğru kısalır', async () => {
    await assertSucceeds(setDoc(doc(mehmet(), 'reviews/p001_mehmet'), review({ userId: 'mehmet', userName: 'Mehmet Ş.' })))
  })
  it('misafir yazamaz, kimse başkası adına yazamaz', async () => {
    await assertFails(setDoc(doc(guest(), 'reviews/p001_ayse'), review()))
    await assertFails(setDoc(doc(mehmet(), 'reviews/p001_ayse'), review()))
    await assertFails(setDoc(doc(mehmet(), 'reviews/p001_mehmet'), review({ userId: 'mehmet' })))
  })
  it('geçersiz puan, kısa/uzun metin ve ikinci yorum reddedilir', async () => {
    for (const bad of [{ rating: 0 }, { rating: 6 }, { rating: 4.5 }, { comment: 'kısa' }, { comment: 'a'.repeat(1001) }]) {
      await assertFails(setDoc(doc(ayse(), 'reviews/p001_ayse'), review(bad)))
    }
    await assertFails(setDoc(doc(ayse(), 'reviews/ikinci-yorum'), review()))
    await assertSucceeds(setDoc(doc(ayse(), 'reviews/p001_ayse'), review()))
    await assertFails(setDoc(doc(ayse(), 'reviews/p001_ayse'), review({ rating: 1 })))
  })
  it('başkası silemez, kimse düzenleyemez', async () => {
    await seed('reviews/p001_ayse', review())
    await assertFails(deleteDoc(doc(mehmet(), 'reviews/p001_ayse')))
    await assertFails(updateDoc(doc(ayse(), 'reviews/p001_ayse'), { rating: 1 }))
  })
})

describe('tanımsız koleksiyonlar', () => {
  it('okunamaz ve yazılamaz', async () => {
    await assertFails(getDoc(doc(ayse(), 'gizli/x')))
    await assertFails(setDoc(doc(ayse(), 'gizli/x'), { a: 1 }))
  })
})
