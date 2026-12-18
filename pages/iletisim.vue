<script setup lang="ts">
// PAGE (SSG): İletişim — örnek iletişim bilgileri + doğrulamalı, simüle edilen iletişim formu.
// Adres/telefon/e-posta UYDURMADIR (.test alan adı, 000'lı numara); hedef firmanın gerçek bilgileri kullanılmaz.
definePageMeta({ layout: 'info' })

useSeoMeta({
  title: 'İletişim',
  description: 'Sipariş, iade ve ürünlerle ilgili sorularınız için iletişim formu ve örnek iletişim bilgileri.',
  ogTitle: 'İletişim | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Sorularınız için iletişim formu ve örnek iletişim bilgileri.',
})

const CONTACTS = [
  { icon: 'map-pin', label: 'Adres', value: 'Örnek Mah. Çizgi Sok. No: 1, 34000 İstanbul' },
  { icon: 'phone', label: 'Telefon', value: '0 (212) 000 00 00' },
  { icon: 'mail', label: 'E-posta', value: 'destek@ornek-dukkan.test' },
  { icon: 'message', label: 'Çalışma saatleri', value: 'Hafta içi 09:00–18:00' },
] as const
</script>

<template>
  <div>
    <h1>İletişim</h1>
    <BaseNotice>
      <p>Aşağıdaki iletişim bilgileri <strong>örnektir</strong> ve gerçek bir firmaya ait değildir. Form gönderimi simüle edilir; mesajınız hiçbir yere iletilmez.</p>
    </BaseNotice>

    <ul class="contact-cards">
      <li v-for="c in CONTACTS" :key="c.label" class="contact-cards__item">
        <BaseIcon :name="c.icon" :size="22" />
        <div>
          <span class="contact-cards__label">{{ c.label }}</span>
          <span>{{ c.value }}</span>
        </div>
      </li>
    </ul>

    <h2>Bize yazın</h2>
    <p>Siparişinizle ilgili yazıyorsanız sipariş numaranızı eklemeniz yanıt süresini kısaltır. Önce <BaseLink to="/sss" variant="underline">Sık Sorulan Sorular</BaseLink>'a göz atmak isteyebilirsiniz.</p>
    <ContactForm />
  </div>
</template>

<style scoped>
.contact-cards { list-style: none; margin: var(--space-6) 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-3); }
.contact-cards__item { display: flex; gap: var(--space-3); align-items: flex-start; padding: var(--space-4); background: var(--c-bg-soft); border-radius: var(--radius-md); }
.contact-cards__item div { display: flex; flex-direction: column; font-size: var(--fs-sm); line-height: 1.4; }
.contact-cards__label { font-weight: 800; }
@media (max-width: 767px) { .contact-cards { grid-template-columns: 1fr; } }
</style>
