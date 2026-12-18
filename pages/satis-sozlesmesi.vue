<script setup lang="ts">
// PAGE (SSG): Mesafeli Satış Sözleşmesi — eğitim amaçlı ÖRNEK; taraf bilgileri yer tutucudur.
definePageMeta({ layout: 'info' })

useSeoMeta({
  title: 'Mesafeli Satış Sözleşmesi',
  description: 'Mesafeli satış sözleşmesi örneği (eğitim amaçlı, hukuki geçerliliği yoktur).',
  ogTitle: 'Mesafeli Satış Sözleşmesi | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Eğitim amaçlı mesafeli satış sözleşmesi örneği.',
})
</script>

<template>
  <div>
    <h1>Mesafeli Satış Sözleşmesi</h1>
    <BaseNotice variant="warning">
      <p>
        Bu metin bir ders projesi için hazırlanmış <strong>eğitim amaçlı örnektir</strong>. Gerçek bir şirketin onaylı
        sözleşmesi değildir, hukuki geçerliliği yoktur ve hukuki danışmanlık yerine geçmez. Bu sitede gerçek satış yapılmaz.
      </p>
    </BaseNotice>

    <h2>1. Taraflar</h2>
    <p>
      <strong>Satıcı:</strong> [Örnek Satıcı Unvanı] — Örnek Mah. Çizgi Sok. No: 1, İstanbul — destek@ornek-dukkan.test<br />
      <strong>Alıcı:</strong> Sipariş sırasında adı, adresi ve iletişim bilgileri girilen kişi.
    </p>

    <h2>2. Konu</h2>
    <p>
      Bu sözleşmenin konusu, Alıcı'nın Satıcı'ya ait internet sitesinden elektronik ortamda sipariş verdiği ürünlerin
      satışı ve teslimine ilişkin tarafların hak ve yükümlülüklerinin belirlenmesidir.
    </p>

    <h2>3. Ürün, fiyat ve ödeme</h2>
    <p>
      Ürünün türü, adedi, kapak seçeneği, satış fiyatı ve kargo ücreti sipariş özeti ve ödeme sayfasında gösterildiği
      gibidir. Fiyatlara KDV dahildir. Sitedeki ödeme adımı simülasyondur.
    </p>

    <h2>4. Teslimat</h2>
    <p>
      Ürün, Alıcı'nın bildirdiği adrese en geç 30 gün içinde teslim edilir. Teslimat ayrıntıları
      <BaseLink to="/teslimat-kosullari" variant="underline">Teslimat Koşulları</BaseLink> sayfasındadır.
    </p>

    <h2>5. Cayma hakkı</h2>
    <p>
      Alıcı, ürünü teslim aldığı tarihten itibaren 14 gün içinde herhangi bir gerekçe göstermeden cayma hakkını
      kullanabilir. Cayma hakkının kullanımı ve istisnaları için
      <BaseLink to="/iade-ve-degisim" variant="underline">İade ve Değişim</BaseLink> sayfasına bakınız.
    </p>

    <h2>6. Uyuşmazlıklar</h2>
    <p>Bu örnek metinde uyuşmazlık çözüm yolu belirtilmemiştir; gerçek bir sözleşmede ilgili mevzuata göre düzenlenmelidir.</p>

    <p class="legal-date">Son güncelleme (örnek): 18 Aralık 2026</p>
  </div>
</template>

<style scoped>
.legal-date { margin-top: var(--space-6); font-size: var(--fs-xs); color: var(--c-muted); }
</style>
