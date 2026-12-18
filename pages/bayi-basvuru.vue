<script setup lang="ts">
// PAGE (SSG): Bayi Başvuru — doğrulamalı, simüle edilen başvuru formu (hedef sitedeki "Bayi Başvuru Sayfası" karşılığı).
definePageMeta({ layout: 'info' })

useSeoMeta({
  title: 'Bayi Başvuru',
  description: 'Kitapçı ve çizgi roman dükkânları için bayilik başvuru formu (eğitim amaçlı simülasyon).',
  ogTitle: 'Bayi Başvuru | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Kitapçı ve çizgi roman dükkânları için bayilik başvuru formu.',
})
</script>

<template>
  <div>
    <h1>Bayi Başvuru</h1>
    <p>
      Kitapçı, çizgi roman dükkânı veya online mağaza olarak ürünlerimizi satmak istiyorsanız formu doldurun.
      Başvurular toplu alım koşulları ve bölge uygunluğuna göre değerlendirilir.
    </p>
    <BaseNotice>
      <p>Bu bir eğitim projesidir: başvuru <strong>simüle edilir</strong>, girdiğiniz bilgiler hiçbir yere gönderilmez ve saklanmaz.</p>
    </BaseNotice>
    <div class="dealer-page__form">
      <DealerForm />
    </div>
  </div>
</template>

<style scoped>
.dealer-page__form { margin-top: var(--space-6); }
</style>
