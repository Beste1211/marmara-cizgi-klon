<script setup lang="ts">
// PAGE (SSG): Kullanım Koşulları — eğitim amaçlı ÖRNEK metin.
definePageMeta({ layout: 'info' })

useSeoMeta({
  title: 'Kullanım Koşulları',
  description: 'Site kullanım koşulları örneği (eğitim amaçlı, hukuki geçerliliği yoktur).',
  ogTitle: 'Kullanım Koşulları | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Eğitim amaçlı site kullanım koşulları örneği.',
})
</script>

<template>
  <div>
    <h1>Kullanım Koşulları</h1>
    <BaseNotice variant="warning">
      <p>Bu metin <strong>eğitim amaçlı örnektir</strong>; gerçek bir şirketin onaylı kullanım koşulları değildir ve hukuki geçerliliği yoktur.</p>
    </BaseNotice>

    <h2>1. Sitenin niteliği</h2>
    <p>Bu site, bir Web Programlama dersi kapsamında hazırlanmış klon projesidir. Ticari amaç taşımaz, gerçek satış, ödeme veya kargo işlemi yapmaz.</p>

    <h2>2. İçerik</h2>
    <p>Ürün adları, açıklamaları, fiyatları, yorumları ve görselleri örnek olarak üretilmiştir. Gerçek ürünlerle veya kişilerle benzerlik tesadüfidir.</p>

    <h2>3. Üyelik</h2>
    <ul>
      <li>Üyelik için geçerli bir e-posta adresi ve en az 8 karakterli bir şifre gerekir.</li>
      <li>Hesap güvenliğinden kullanıcı sorumludur; şifrenizi başkalarıyla paylaşmayın.</li>
      <li>Yorumlarda hakaret, kişisel veri veya reklam içeren içerikler kaldırılabilir.</li>
    </ul>

    <h2>4. Sorumluluk</h2>
    <p>Site "olduğu gibi" sunulur; kesintisiz veya hatasız çalışacağı garanti edilmez.</p>

    <p class="legal-date">Son güncelleme (örnek): 18 Aralık 2026</p>
  </div>
</template>

<style scoped>
.legal-date { margin-top: var(--space-6); font-size: var(--fs-xs); color: var(--c-muted); }
</style>
