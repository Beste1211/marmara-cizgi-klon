<script setup lang="ts">
// PAGE (SSG): gizlilik politikası ve KVKK aydınlatma metni — eğitim amaçlı ÖRNEK. Projede gerçekte işlenen verileri doğru anlatır.
definePageMeta({ layout: 'info' })

useSeoMeta({
  title: 'Gizlilik Politikası ve KVKK',
  description: 'Gizlilik politikası ve kişisel verilerin korunması aydınlatma metni örneği (eğitim amaçlı).',
  ogTitle: 'Gizlilik Politikası ve KVKK | Marmara Çizgi Dükkan (Klon)',
  ogDescription: 'Eğitim amaçlı gizlilik politikası ve KVKK metni örneği.',
})
</script>

<template>
  <div>
    <h1>Gizlilik Politikası ve Kişisel Verilerin Korunması</h1>
    <BaseNotice variant="warning">
      <p>
        Bu metin <strong>eğitim amaçlı örnektir</strong>; gerçek bir veri sorumlusunun onaylı aydınlatma metni değildir
        ve hukuki geçerliliği yoktur.
      </p>
    </BaseNotice>

    <h2>Bu projede hangi veriler, nerede tutulur?</h2>
    <ul>
      <li><strong>Sepet ve favoriler:</strong> giriş yapmadan yalnızca kendi tarayıcınızda (localStorage) tutulur. Giriş yaptığınızda hesabınızda da saklanır, çıkış yaptığınızda bu tarayıcıdan silinir.</li>
      <li><strong>Üyelik:</strong> e-posta ve şifreniz Firebase Authentication tarafından işlenir; şifreniz bu uygulamaya açık metin olarak ulaşmaz.</li>
      <li><strong>Profil, adres, sipariş, sepet ve favoriler:</strong> giriş yaptığınızda yalnızca size ait Firestore belgelerinde saklanır; güvenlik kuralları başka kullanıcıların bu verileri okumasını engeller.</li>
      <li><strong>Yorumlar:</strong> adınız ve soyadınızın ilk harfiyle (ör. "Ayşe Y.") ürün sayfasında <strong>herkese açık</strong> yayımlanır; dilediğinizde silebilirsiniz.</li>
      <li><strong>Kart bilgisi:</strong> ödeme simülasyondur; girilen kart bilgisi hiçbir yere gönderilmez ve saklanmaz.</li>
      <li><strong>İletişim ve bayi formları:</strong> gönderim simüle edilir; girdiğiniz bilgiler hiçbir yere iletilmez ve saklanmaz.</li>
    </ul>

    <h2>Çerezler</h2>
    <p>Reklam veya izleme çerezi kullanılmaz. Oturumunuz Firebase tarafından tarayıcınızın yerel deposunda tutulur.</p>

    <h2>İşleme amaçları</h2>
    <p>Veriler yalnızca sipariş akışını göstermek, hesabınızı yönetmek ve yorumlarınızı ürün sayfasında yayımlamak amacıyla kullanılır. Pazarlama veya üçüncü kişilerle paylaşım yoktur.</p>

    <h2>Haklarınız</h2>
    <p>Gerçek bir hizmette ilgili kişi; verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme gibi haklara sahiptir. Bu projede profil, adres, favori ve yorumlarınızı "Hesabım" sayfasından yönetebilirsiniz; hesabın tamamını silme özelliği yoktur.</p>

    <p class="legal-date">Son güncelleme (örnek): 19 Aralık 2026</p>
  </div>
</template>

<style scoped>
.legal-date { margin-top: var(--space-6); font-size: var(--fs-xs); color: var(--c-muted); }
</style>
