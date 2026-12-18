<script setup lang="ts">
// ORGANISM: bilgilendirme sayfaları yan menüsü (Hakkımızda, SSS, KVKK...). Mobilde yatay sekme.
import type { NavLink } from '~/types'

const LINKS: NavLink[] = [
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'Sık Sorulan Sorular', to: '/sss' },
  { label: 'İletişim', to: '/iletisim' },
  { label: 'Teslimat Koşulları', to: '/teslimat-kosullari' },
  { label: 'İade ve Değişim', to: '/iade-ve-degisim' },
  { label: 'Satış Sözleşmesi', to: '/satis-sozlesmesi' },
  { label: 'Kişisel Verilerin Korunması', to: '/kvkk' },
  { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
  { label: 'Bayi Başvuru', to: '/bayi-basvuru' },
]
</script>

<template>
  <nav class="info-nav" aria-label="Bilgilendirme sayfaları">
    <ul class="info-nav__list">
      <li v-for="l in LINKS" :key="l.to">
        <NuxtLink :to="l.to" class="info-nav__link" active-class="is-active">{{ l.label }}</NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.info-nav__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border: 1px solid var(--c-border); border-radius: var(--radius-md); overflow: hidden; }
.info-nav__link { display: block; padding: 12px var(--space-4); font-size: var(--fs-sm); font-weight: 600; border-bottom: 1px solid var(--c-border); }
.info-nav__list li:last-child .info-nav__link { border-bottom: none; }
.info-nav__link:hover { background: var(--c-bg-soft); }
.info-nav__link.is-active { background: var(--c-black); color: #fff; }
@media (max-width: 1023px) {
  .info-nav__list { flex-direction: row; overflow-x: auto; border-radius: 0; border-width: 0 0 1px; scrollbar-width: none; }
  .info-nav__link { white-space: nowrap; border-bottom: none; }
}
</style>
