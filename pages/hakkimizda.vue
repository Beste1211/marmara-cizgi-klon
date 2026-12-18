<script setup lang="ts">
// PAGE (SSG): Hakkımızda — metin bu proje için yazılmıştır, hedef siteden kopyalanmamıştır.
definePageMeta({ layout: 'info' })

useSeoMeta({
  title: 'Hakkımızda',
  description: 'Marmara Çizgi Dükkan klonu hakkında: çizgi roman, manga ve özel baskıları bir araya getiren eğitim amaçlı örnek mağaza.',
  ogTitle: 'Hakkımızda | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Çizgi roman, manga ve özel baskıları bir araya getiren eğitim amaçlı örnek mağaza.',
})

const VALUES = [
  { icon: 'package', title: 'Özenli paketleme', text: 'Kitaplar köşe korumalı kutularda, kapakları ezilmeden gönderilir.' },
  { icon: 'star', title: 'Koleksiyon odaklı', text: 'Varyant kapaklar, imzalı ve limitli baskılar ayrı etiketlerle listelenir.' },
  { icon: 'truck', title: 'Hızlı gönderim', text: 'Stoktaki ürünler 1–3 iş günü içinde kargoya verilir.' },
] as const
</script>

<template>
  <div>
    <h1>Hakkımızda</h1>
    <BaseNotice>
      <p>Bu site bir <strong>Web Programlama dersi projesidir</strong>: gerçek bir mağaza değildir, satış yapmaz. Metinler proje için örnek olarak yazılmıştır.</p>
    </BaseNotice>

    <p>
      Marmara Çizgi Dükkan klonu; yerli ve çeviri çizgi romanları, manga ve manhwa serilerini, setleri ve koleksiyonluk
      özel baskıları tek bir yerde toplayan örnek bir çevrimiçi mağaza olarak tasarlandı. Amacımız okurun aradığı seriyi
      kategori, marka ve kampanya üzerinden hızlıca bulabildiği, ürün detayında kapak seçeneklerini ve yorumları
      karşılaştırabildiği bir alışveriş deneyimini modern web teknolojileriyle yeniden kurmak.
    </p>

    <h2>Neler sunuyoruz?</h2>
    <ul class="values">
      <li v-for="v in VALUES" :key="v.title" class="values__item">
        <BaseIcon :name="v.icon" :size="28" />
        <strong>{{ v.title }}</strong>
        <span>{{ v.text }}</span>
      </li>
    </ul>

    <h2>Projenin teknik yapısı</h2>
    <p>
      Ön yüz Nuxt 3, Vue 3 ve TypeScript ile; ürün kataloğu kendi yazdığımız Express API'si ile sunulur. Ürün görselleri
      yer tutucudur, ürün ve yorum verileri örnek olarak üretilmiştir. Ödeme, kargo ve stok adımları simüle edilir.
    </p>

    <p>
      Soru ve önerileriniz için <BaseLink to="/iletisim" variant="underline">İletişim</BaseLink> sayfasını,
      işletmeniz için <BaseLink to="/bayi-basvuru" variant="underline">Bayi Başvuru</BaseLink> sayfasını kullanabilirsiniz.
    </p>
  </div>
</template>

<style scoped>
.values { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); }
.values__item { display: flex; flex-direction: column; gap: var(--space-2); padding: var(--space-4); border: 1px solid var(--c-border); border-radius: var(--radius-md); }
.values__item span { font-size: var(--fs-sm); color: var(--c-muted); line-height: 1.5; }
@media (max-width: 767px) { .values { grid-template-columns: 1fr; } }
</style>
