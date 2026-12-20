<script setup lang="ts">
// ORGANISM: site altbilgisi — e-bülten bandı, bağlantı sütunları, iletişim, sosyal medya.
// İletişim bilgileri ÖRNEKTİR; hedef sitenin gerçek adres/telefonu kullanılmaz.
import type { IconName, NavLink } from '~/types'

const toast = useToast()

const INFO_LINKS: NavLink[] = [
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'Gizlilik ve KVKK', to: '/kvkk' },
  { label: 'Teslimat Koşulları', to: '/teslimat-kosullari' },
  { label: 'Satış Sözleşmesi', to: '/satis-sozlesmesi' },
  { label: 'Sipariş Takibi', to: '/siparis-takip' },
  { label: 'İade ve Değişim', to: '/iade-ve-degisim' },
  { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
]
const QUICK_LINKS: NavLink[] = [
  { label: 'Kampanyalar', to: '/kampanyalar' },
  { label: 'Yeni Ürünler', to: '/yeni-urunler' },
  { label: 'Kategoriler', to: '/kategoriler' },
  { label: 'Markalar', to: '/markalar' },
  { label: 'Sık Sorulan Sorular', to: '/sss' },
  { label: 'Bayi Başvuru Sayfası', to: '/bayi-basvuru' },
  { label: 'İletişim', to: '/iletisim' },
]
const SOCIAL: { icon: IconName; label: string }[] = [
  { icon: 'instagram', label: 'Instagram' },
  { icon: 'youtube', label: 'YouTube' },
  { icon: 'facebook', label: 'Facebook' },
]

function subscribe(email: string): void {
  // Simülasyon: gerçek bir bülten servisine gönderilmez
  toast.success(`${email} adresi e-bültene kaydedildi.`)
}

const year = 2026

// Telefonda (767px ve altı) hedefteki gibi Bilgi / Hızlı Erişim açılır-kapanır başlıktır
const openInfo = ref(false)
const openQuick = ref(false)
</script>

<template>
  <footer class="footer">
    <section class="footer__newsletter">
      <div class="container footer__newsletter-inner">
        <h2 class="footer__newsletter-title">E-Bülten Aboneliği</h2>
        <p class="footer__newsletter-text">Yeniliklerden ve kampanyalardan ilk senin haberin olsun</p>
        <NewsletterForm @subscribe="subscribe" />
      </div>
    </section>

    <div class="container footer__grid">
      <nav aria-labelledby="f-info">
        <h3 id="f-info" class="footer__heading">
          <button type="button" class="footer__toggle" :aria-expanded="openInfo" @click="openInfo = !openInfo">
            Bilgi<BaseIcon :name="openInfo ? 'minus' : 'plus'" :size="16" class="footer__toggle-icon" />
          </button>
        </h3>
        <ul class="footer__list" :class="{ 'is-collapsed': !openInfo }">
          <li v-for="l in INFO_LINKS" :key="l.to"><BaseLink :to="l.to" variant="muted">{{ l.label }}</BaseLink></li>
        </ul>
      </nav>
      <nav aria-labelledby="f-quick">
        <h3 id="f-quick" class="footer__heading">
          <button type="button" class="footer__toggle" :aria-expanded="openQuick" @click="openQuick = !openQuick">
            Hızlı Erişim<BaseIcon :name="openQuick ? 'minus' : 'plus'" :size="16" class="footer__toggle-icon" />
          </button>
        </h3>
        <ul class="footer__list" :class="{ 'is-collapsed': !openQuick }">
          <li v-for="l in QUICK_LINKS" :key="l.to"><BaseLink :to="l.to" variant="muted">{{ l.label }}</BaseLink></li>
        </ul>
      </nav>
      <section aria-labelledby="f-contact">
        <h3 id="f-contact" class="footer__heading">Adres &amp; İletişim</h3>
        <address class="footer__address">
          <p><BaseIcon name="map-pin" :size="18" /> Örnek Mah. Klon Sok. No:1, Ataşehir / İstanbul</p>
          <p><BaseIcon name="phone" :size="18" /> +90 (000) 000 00 00</p>
          <p><BaseIcon name="mail" :size="18" /> destek@ornek-dukkan.test</p>
        </address>
      </section>
      <section aria-labelledby="f-social">
        <h3 id="f-social" class="footer__heading">Sosyal Medya</h3>
        <div class="footer__social">
          <BaseLink v-for="s in SOCIAL" :key="s.icon" to="/iletisim" class="footer__social-link">
            <BaseIcon :name="s.icon" :label="`${s.label} (örnek bağlantı)`" />
          </BaseLink>
        </div>
        <BaseLink to="/iletisim" class="footer__btn footer__btn--whatsapp"><BaseIcon name="message" :size="16" /> Whatsapp Destek</BaseLink>
        <BaseLink to="/iletisim" class="footer__btn footer__btn--outline"><BaseIcon name="phone" :size="16" /> Müşteri Temsilcisi</BaseLink>
      </section>
    </div>

    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <p>© {{ year }} Marmara Çizgi Dükkan ön yüz klonu — yalnızca eğitim amaçlıdır, ticari değildir.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { margin-top: var(--space-8); background: var(--c-bg-softer); }
.footer__newsletter { padding: 36px 0 28px; }
.footer__newsletter-inner { display: flex; flex-direction: column; align-items: center; text-align: center; }
.footer__newsletter-title { margin: 0; font-size: 20px; font-weight: 700; }
.footer__newsletter-text { margin: 4px 0 14px; font-size: 12px; color: var(--c-muted); }
/* Hedef: 768px ve üzerinde 4 sütun yan yana; başlık 18px/700, bağlantılar 15px */
.footer__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 30px;
  padding: var(--space-8) var(--space-4) 40px;
}
.footer__heading { margin: 0 0 18px; font-size: 18px; font-weight: 700; }
.footer__toggle { all: unset; display: flex; align-items: center; justify-content: space-between; width: 100%; cursor: default; }
.footer__toggle-icon { display: none; }
.footer__list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 18px; font-size: 15px; }
.footer__address { font-style: normal; font-size: 15px; color: var(--c-text); }
.footer__address p { display: flex; gap: var(--space-2); margin: 0 0 16px; line-height: 1.5; }
.footer__social { display: flex; gap: 8px; margin-bottom: 14px; }
.footer__social-link {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #000;
  color: #fff;
}
.footer__btn { display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; min-height: 44px; padding: 4px 8px; margin-bottom: 10px; font-size: 14px; font-weight: 600; text-align: center; }
.footer__btn--whatsapp { background: #16cf5b; color: #fff; }
.footer__btn--outline { border: 1px solid var(--c-text); background: #fff; }
.footer__bottom { background: var(--c-bg-soft); font-size: 11px; color: var(--c-muted); }
.footer__bottom-inner { display: flex; justify-content: center; text-align: center; padding-top: 12px; padding-bottom: 12px; }
.footer__bottom-inner p { margin: 0; }

@media (max-width: 1023px) {
  .footer__grid { gap: 20px; }
}
/* Telefon: tek sütun; Bilgi ve Hızlı Erişim kapalı başlık, + ile açılır */
@media (max-width: 767px) {
  .footer__grid { grid-template-columns: 1fr; gap: 0; padding-top: var(--space-6); }
  .footer__heading { margin-bottom: 14px; font-size: 15px; }
  .footer__toggle { cursor: pointer; }
  .footer__toggle-icon { display: block; }
  .footer__list { gap: 14px; margin-bottom: 18px; font-size: 13px; }
  .footer__list.is-collapsed { display: none; }
  .footer__address { font-size: 13px; }
  .footer__grid > section { margin-bottom: 14px; }
}
</style>
