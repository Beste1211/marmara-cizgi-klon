<script setup lang="ts">
// PAGE (SSG): Teslimat Koşulları — kargo seçenekleri tablosu build sırasında GET /api/shipping-methods'tan gelir
// (ödeme adımı da aynı veriyi kullanır, iki yer tutarsız olamaz).
import type { ShippingMethod } from '~/types'

definePageMeta({ layout: 'info' })

const api = useApi()
const { data: methods, pending, error, refresh } = await useAsyncData('teslimat-yontemleri', () =>
  api.get<ShippingMethod[]>('/shipping-methods'),
)

useSeoMeta({
  title: 'Teslimat Koşulları',
  description: 'Kargo seçenekleri, ücretleri, teslim süreleri ve ücretsiz kargo koşulları.',
  ogTitle: 'Teslimat Koşulları | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Kargo seçenekleri, ücretleri ve teslim süreleri.',
})
</script>

<template>
  <div>
    <h1>Teslimat Koşulları</h1>
    <BaseNotice variant="warning">
      <p>Bu metin <strong>eğitim amaçlı örnektir</strong>; gerçek bir şirketin teslimat taahhüdü değildir. Bu projede gerçek kargo gönderimi yapılmaz.</p>
    </BaseNotice>

    <h2>Kargo seçenekleri</h2>
    <ErrorState v-if="error" message="Kargo seçenekleri yüklenemedi." @retry="refresh()" />
    <BaseSkeleton v-else-if="pending" height="160px" />
    <EmptyState v-else-if="!methods?.length" title="Tanımlı kargo seçeneği yok" />
    <div v-else class="table-wrap">
      <table class="ship-table">
        <thead>
          <tr><th scope="col">Yöntem</th><th scope="col">Süre</th><th scope="col">Ücret</th><th scope="col">Açıklama</th></tr>
        </thead>
        <tbody>
          <tr v-for="m in methods" :key="m.id">
            <th scope="row">{{ m.name }}</th>
            <td>{{ m.estimatedDays }}</td>
            <td>{{ m.price === 0 ? 'Ücretsiz' : formatPrice(m.price) }}</td>
            <td>{{ m.description }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>Ücretsiz kargo</h2>
    <ul>
      <li>{{ formatPrice(FREE_SHIPPING_THRESHOLD) }} ve üzeri siparişlerde standart kargo ücretsizdir.</li>
      <li>Sepetinizde "Kargo Sıfırlayan Ürün" etiketli bir ürün varsa siparişin tamamı ücretsiz gönderilir.</li>
    </ul>

    <h2>Hazırlık ve gönderim</h2>
    <ul>
      <li>Stoktaki ürünler ödeme onayından sonra 1–3 iş günü içinde kargoya verilir.</li>
      <li>Ön sipariş ürünleri yayın tarihinde, siparişteki diğer ürünlerle birlikte gönderilir.</li>
      <li>Kargoya verilen siparişin takip numarası "Hesabım &gt; Siparişlerim" sayfasında görünür.</li>
    </ul>

    <h2>Hasarlı teslimat</h2>
    <p>
      Paket hasarlı ulaştıysa kargo görevlisine tutanak tutturmanızı ve 3 gün içinde bize bildirmenizi öneririz.
      Ayrıntılar için <BaseLink to="/iade-ve-degisim" variant="underline">İade ve Değişim</BaseLink> sayfasına bakın.
    </p>
  </div>
</template>

<style scoped>
.table-wrap { overflow-x: auto; }
.ship-table { width: 100%; min-width: 520px; border-collapse: collapse; font-size: var(--fs-sm); }
.ship-table th,
.ship-table td { padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--c-border); text-align: left; }
.ship-table thead th { background: var(--c-bg-soft); }
</style>
