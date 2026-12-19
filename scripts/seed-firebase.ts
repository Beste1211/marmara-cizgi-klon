// Test kullanıcısı ve örnek veriler (profil, adres, favori, sipariş, yorum).
//   npm run seed:emulator   -> .env.emulator (emülatör açık olmalı)
//   npm run seed:firebase   -> .env (gerçek proje; TEST_USER_EMAIL ve TEST_USER_PASSWORD doldurulmalı)
// Güvenlik kurallarından geçen normal istemci işlemleriyle yazar; yönetici anahtarı gerekmez.
// Tekrar çalıştırılabilir: kullanıcı ve siparişler varsa yeniden oluşturulmaz.
import { readFileSync } from 'node:fs'
import { FirebaseError, initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { addDoc, collection, connectFirestoreEmulator, doc, getDoc, getDocs, getFirestore, query, serverTimestamp, setDoc, where } from 'firebase/firestore'
import type { Address, CartItem, OrderStatus, Product } from '../types'

function env(name: string): string {
  const value = process.env[name]
  if (!value) {
    console.error(`${name} boş. .env dosyanızı kontrol edin.`)
    process.exit(1)
  }
  return value
}

const useEmulator = process.env.NUXT_PUBLIC_FIREBASE_USE_EMULATOR === 'true'
const projectId = env('NUXT_PUBLIC_FIREBASE_PROJECT_ID')
const email = env('TEST_USER_EMAIL')
const password = env('TEST_USER_PASSWORD')

const app = initializeApp({
  apiKey: env('NUXT_PUBLIC_FIREBASE_API_KEY'),
  authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId,
  appId: process.env.NUXT_PUBLIC_FIREBASE_APP_ID,
})
const auth = getAuth(app)
const db = getFirestore(app)
if (useEmulator) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}

const products = JSON.parse(readFileSync('server-api/data/products.json', 'utf8')) as Product[]
const samples = products.filter((p) => p.stock > 2 && p.variants.length === 0).slice(0, 4)

const address: Omit<Address, 'id'> = {
  title: 'Ev', firstName: 'Test', lastName: 'Kullanıcı', phone: '05000000000', city: 'İstanbul', district: 'Örnek İlçe',
  neighborhood: 'Örnek Mah.', addressLine: 'Deneme Sokak No: 1 Daire: 2', postalCode: '34000', isDefault: true,
}

async function signIn(): Promise<string> {
  try {
    return (await createUserWithEmailAndPassword(auth, email, password)).user.uid
  } catch (e: unknown) {
    if (e instanceof FirebaseError && e.code === 'auth/email-already-in-use') {
      return (await signInWithEmailAndPassword(auth, email, password)).user.uid
    }
    throw e
  }
}

function toItem(p: Product, quantity: number): CartItem {
  return {
    productId: p.id, slug: p.slug, title: p.title, image: p.images[0] ?? '', unitPrice: p.price, oldPrice: p.oldPrice,
    quantity, variantId: null, variantName: null, maxStock: p.stock, freeShipping: p.tags.includes('kargo-bedava'),
  }
}

/** Kurallar üyenin durumu değiştirmesine izin vermez; yalnızca emülatörde yönetici yetkisiyle ilerletilir */
async function setStatusInEmulator(orderId: string, status: OrderStatus, trackingCode: string): Promise<void> {
  const url = `http://127.0.0.1:8080/v1/projects/${projectId}/databases/(default)/documents/orders/${orderId}?updateMask.fieldPaths=status&updateMask.fieldPaths=trackingCode`
  const res = await fetch(url, {
    method: 'PATCH',
    headers: { Authorization: 'Bearer owner', 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { status: { stringValue: status }, trackingCode: { stringValue: trackingCode } } }),
  })
  if (!res.ok) throw new Error(`Sipariş durumu değiştirilemedi (${res.status}).`)
}

async function createOrder(uid: string, orderNumber: string, items: CartItem[]): Promise<string> {
  const round2 = (n: number): number => Math.round(n * 100) / 100
  const subtotal = round2(items.reduce((sum, i) => sum + (i.oldPrice ?? i.unitPrice) * i.quantity, 0))
  const net = round2(items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0))
  const shipping = 149.9
  const ref = await addDoc(collection(db, 'orders'), {
    orderNumber, userId: uid, items,
    totals: { subtotal, discount: round2(subtotal - net), shipping, total: round2(net + shipping) },
    shippingAddress: { ...address, id: 'ev' }, billingAddress: { ...address, id: 'ev' },
    shippingMethod: 'hizli', paymentMethod: 'havale', installments: 1,
    status: 'hazirlaniyor', trackingCode: null, createdAt: serverTimestamp(),
  })
  return ref.id
}

async function main(): Promise<void> {
  const [first, second, third, fourth] = samples
  if (!first || !second || !third || !fourth) throw new Error('Örnek ürün bulunamadı; npm run api:seed çalıştırın.')

  const uid = await signIn()
  const profile = doc(db, 'users', uid)
  if (!(await getDoc(profile)).exists()) {
    await setDoc(profile, {
      uid, email, firstName: 'Test', lastName: 'Kullanıcı', phone: '', birthDate: null, newsletter: false, createdAt: serverTimestamp(),
    })
  }
  await setDoc(doc(profile, 'addresses', 'ev'), address)
  await setDoc(doc(profile, 'favorites', fourth.id), {
    productId: fourth.id, slug: fourth.slug, title: fourth.title, image: fourth.images[0] ?? '',
    price: fourth.price, oldPrice: fourth.oldPrice, addedAt: new Date().toISOString(),
  })
  const review = doc(db, 'reviews', `${first.id}_${uid}`)
  if (!(await getDoc(review)).exists()) {
    await setDoc(review, {
      productId: first.id, productTitle: first.title, userId: uid, userName: 'Test K.', rating: 5,
      comment: 'Test kullanıcısının örnek yorumu.', createdAt: serverTimestamp(),
    })
  }

  const existing = await getDocs(query(collection(db, 'orders'), where('userId', '==', uid)))
  if (existing.empty) {
    if (useEmulator) {
      await setStatusInEmulator(await createOrder(uid, 'MC100001', [toItem(third, 1)]), 'teslim-edildi', 'TEST0000001')
      await setStatusInEmulator(await createOrder(uid, 'MC100002', [toItem(second, 2)]), 'kargoda', 'TEST0000002')
    }
    await createOrder(uid, 'MC100003', [toItem(first, 1), toItem(second, 1)])
  }
  const orders = await getDocs(query(collection(db, 'orders'), where('userId', '==', uid)))
  console.log(`Hazır: ${email} — ${orders.size} sipariş, 1 adres, 1 favori, 1 yorum (${useEmulator ? 'emülatör' : 'gerçek proje'}).`)
}

main().then(() => process.exit(0), (e: unknown) => {
  console.error(e instanceof Error ? e.message : e)
  process.exit(1)
})
