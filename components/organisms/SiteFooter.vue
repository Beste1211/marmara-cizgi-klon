<script setup lang="ts">
// ORGANISM: site altbilgisi — e-bülten bandı, bağlantı sütunları, iletişim, sosyal medya.
// İletişim bilgileri ÖRNEKTİR; hedef sitenin gerçek adres/telefonu kullanılmaz.
import type { IconName, NavLink } from '~/types'

const toast = useToast()

const INFO_LINKS: NavLink[] = [
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'Kişisel Verilerin Korunması', to: '/kvkk' },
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
</script>

<template>
  <footer class="footer">
    <section class="footer__newsletter">
      <div class="container footer__newsletter-inner">
        <div>
          <h2 class="footer__newsletter-title">E-Bülten Aboneliği</h2>
          <p class="footer__newsletter-text">Yeniliklerden ve kampanyalardan ilk senin haberin olsun</p>
        </div>
        <NewsletterForm @subscribe="subscribe" />
      </div>
    </section>

    <div class="container footer__grid">
      <nav aria-labelledby="f-info">
        <h3 id="f-info" class="footer__heading">Bilgi</h3>
        <ul class="footer__list">
          <li v-for="l in INFO_LINKS" :key="l.to"><BaseLink :to="l.to" variant="muted">{{ l.label }}</BaseLink></li>
        </ul>
      </nav>
      <nav aria-labelledby="f-quick">
        <h3 id="f-quick" class="footer__heading">Hızlı Erişim</h3>
        <ul class="footer__list">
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
        <BaseLink to="/iletisim" class="footer__support"><BaseIcon name="message" :size="18" /> Müşteri Temsilcisi</BaseLink>
      </section>
    </div>

    <div class="footer__bottom">
      <div class="container footer__bottom-inner">
        <p>© {{ year }} Marmara Çizgi Dükkan ön yüz klonu — yalnızca eğitim amaçlıdır, ticari değildir.</p>
        <div class="footer__payments" aria-label="Ödeme yöntemleri">
          <span>VISA</span><span>Mastercard</span><span>TROY</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer { margin-top: var(--space-8); background: #fff; border-top: 1px solid var(--c-border); }
.footer__newsletter { background: var(--c-bg-soft); padding: var(--space-8) 0; }
.footer__newsletter-inner { display: flex; justify-content: space-between; align-items: center; gap: var(--space-6); flex-wrap: wrap; }
.footer__newsletter-title { margin: 0; font-size: var(--fs-lg); font-weight: 900; }
.footer__newsletter-text { margin: 4px 0 0; color: var(--c-muted); }
.footer__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-8);
  padding: var(--space-8) var(--space-4);
}
.footer__heading { margin: 0 0 var(--space-3); font-size: var(--fs-md); font-weight: 800; }
.footer__list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; font-size: var(--fs-sm); }
.footer__address { font-style: normal; font-size: var(--fs-sm); color: var(--c-muted); }
.footer__address p { display: flex; gap: var(--space-2); margin: 0 0 10px; line-height: 1.5; }
.footer__social { display: flex; gap: var(--space-3); margin-bottom: var(--space-4); }
.footer__social-link {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--c-bg-soft);
}
.footer__support { display: inline-flex; gap: var(--space-2); align-items: center; font-weight: 700; font-size: var(--fs-sm); }
.footer__bottom { border-top: 1px solid var(--c-border); font-size: var(--fs-xs); color: var(--c-muted); }
.footer__bottom-inner { display: flex; justify-content: space-between; align-items: center; gap: var(--space-4); padding-top: var(--space-4); padding-bottom: var(--space-4); flex-wrap: wrap; }
.footer__bottom-inner p { margin: 0; }
.footer__payments { display: flex; gap: var(--space-2); }
.footer__payments span { padding: 3px 8px; border: 1px solid var(--c-border); border-radius: var(--radius-sm); font-weight: 800; color: var(--c-text); }

@media (max-width: 1023px) {
  .footer__grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 767px) {
  .footer__grid { grid-template-columns: 1fr; gap: var(--space-6); }
}
</style>
