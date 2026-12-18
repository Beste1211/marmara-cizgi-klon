<script setup lang="ts">
// PAGE (SSG): KVKK aydınlatma metni — eğitim amaçlı ÖRNEK. Projede gerçekte işlenen verileri doğru anlatır.
definePageMeta({ layout: 'info' })

useSeoMeta({
  title: 'Kişisel Verilerin Korunması',
  description: 'Kişisel verilerin korunması aydınlatma metni örneği (eğitim amaçlı).',
  ogTitle: 'Kişisel Verilerin Korunması | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Eğitim amaçlı KVKK aydınlatma metni örneği.',
})
</script>

<template>
  <div>
    <h1>Kişisel Verilerin Korunması</h1>
    <BaseNotice variant="warning">
      <p>
        Bu metin <strong>eğitim amaçlı örnektir</strong>; gerçek bir veri sorumlusunun onaylı aydınlatma metni değildir
        ve hukuki geçerliliği yoktur.
      </p>
    </BaseNotice>

    <h2>Bu projede hangi veriler, nerede tutulur?</h2>
    <ul>
      <li><strong>Sepet ve favoriler:</strong> giriş yapmadan yalnızca kendi tarayıcınızda (localStorage) tutulur.</li>
      <li><strong>Üyelik:</strong> e-posta ve şifreniz Firebase Authentication tarafından işlenir; şifreniz bu uygulamaya açık metin olarak ulaşmaz.</li>
      <li><strong>Adres, sipariş, favori ve yorumlar:</strong> giriş yaptığınızda yalnızca size ait Firestore belgelerinde saklanır; güvenlik kuralları başka kullanıcıların bu verileri okumasını engeller.</li>
      <li><strong>İletişim ve bayi formları:</strong> gönderim simüle edilir; girdiğiniz bilgiler hiçbir yere iletilmez ve saklanmaz.</li>
    </ul>

    <h2>İşleme amaçları</h2>
    <p>Veriler yalnızca sipariş akışını göstermek, hesabınızı yönetmek ve yorumlarınızı ürün sayfasında yayımlamak amacıyla kullanılır. Pazarlama veya üçüncü kişilerle paylaşım yoktur.</p>

    <h2>Haklarınız</h2>
    <p>Gerçek bir hizmette ilgili kişi; verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme gibi haklara sahiptir. Bu projede hesabınızı ve verilerinizi "Hesabım" sayfasından yönetebilirsiniz.</p>

    <p class="legal-date">Son güncelleme (örnek): 18 Aralık 2026</p>
  </div>
</template>

<style scoped>
.legal-date { margin-top: var(--space-6); font-size: var(--fs-xs); color: var(--c-muted); }
</style>
