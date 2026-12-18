<script setup lang="ts">
// PAGE (SSG): İade ve Değişim — eğitim amaçlı örnek metin.
definePageMeta({ layout: 'info' })

useSeoMeta({
  title: 'İade ve Değişim',
  description: 'İade ve değişim koşulları, süreleri ve adımları (eğitim amaçlı örnek metin).',
  ogTitle: 'İade ve Değişim | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'İade ve değişim koşulları ve adımları.',
})
</script>

<template>
  <div>
    <h1>İade ve Değişim</h1>
    <BaseNotice variant="warning">
      <p>Bu metin <strong>eğitim amaçlı örnektir</strong>; gerçek bir şirketin onaylı iade politikası değildir ve hukuki geçerliliği yoktur.</p>
    </BaseNotice>

    <h2>İade süresi</h2>
    <p>Ürünü teslim aldığınız tarihten itibaren 14 gün içinde, sebep belirtmeden iade talebinde bulunabilirsiniz.</p>

    <h2>İade koşulları</h2>
    <ul>
      <li>Ürün okunmamış, kapağı ve sayfaları hasarsız, varsa ambalajı açılmamış olmalıdır.</li>
      <li>İmzalı, limitli ve numaralı baskılar yalnızca hasarlı veya hatalı gönderimde iade alınır.</li>
      <li>Set olarak satılan ürünler setin tamamı ile iade edilir.</li>
    </ul>

    <h2>Adım adım iade</h2>
    <ol>
      <li>"Hesabım &gt; Siparişlerim" sayfasından ilgili siparişi seçip iade talebi oluşturun.</li>
      <li>Size verilen iade koduyla ürünü anlaşmalı kargoya ücretsiz teslim edin.</li>
      <li>Ürün depoya ulaşıp kontrol edildikten sonra ücret, ödeme yönteminize 3–10 iş günü içinde iade edilir.</li>
    </ol>

    <h2>Değişim</h2>
    <p>Kapak türü değişimi stok durumuna bağlıdır. Değişim için iade talebi oluşturup yeni ürünü ayrıca sipariş etmenizi öneririz.</p>

    <h2>Hasarlı veya hatalı ürün</h2>
    <p>
      Hasarlı ya da yanlış gönderilen ürünler için fotoğraf ile birlikte <BaseLink to="/iletisim" variant="underline">iletişim formundan</BaseLink>
      bize ulaşın; kargo ücreti tarafımızca karşılanır.
    </p>
  </div>
</template>
