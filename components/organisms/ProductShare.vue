<script setup lang="ts">
// ORGANISM: ürün detayı "Tavsiye Et" sekmesi — ürünü arkadaşına önermek için gerçek çalışan yollar:
//  - Bağlantıyı kopyala (Clipboard API)
//  - E-posta ile gönder (mailto: — kullanıcının kendi e-posta uygulaması açılır; site e-posta göndermez)
//  - Cihazın paylaş menüsü (Web Share API, destekleyen tarayıcılarda)
const props = defineProps<{ title: string; path: string }>()
const toast = useToast()

const url = computed(() => `${useRequestURL().origin}${props.path}`)
const mailto = computed(
  () =>
    `mailto:?subject=${encodeURIComponent(`Bu kitaba göz at: ${props.title}`)}` +
    `&body=${encodeURIComponent(`Merhaba,\n\n"${props.title}" ilgini çekebilir:\n${url.value}\n`)}`,
)

// navigator yalnızca istemcide var; SSR/hidrasyon farkı olmasın diye onMounted'da kontrol edilir
const canNativeShare = ref(false)
onMounted(() => {
  canNativeShare.value = typeof navigator.share === 'function'
})

async function copyLink(): Promise<void> {
  try {
    await navigator.clipboard.writeText(url.value)
    toast.success('Ürün bağlantısı kopyalandı.')
  } catch {
    toast.error('Bağlantı kopyalanamadı; adres çubuğundan kopyalayabilirsiniz.')
  }
}

async function nativeShare(): Promise<void> {
  try {
    await navigator.share({ title: props.title, url: url.value })
  } catch {
    // Kullanıcı paylaşımı iptal etti — bildirim gerekmez
  }
}
</script>

<template>
  <div class="share">
    <p class="share__lead">Bu ürünü beğeneceğini düşündüğün bir arkadaşına öner.</p>
    <div class="share__field">
      <BaseInput :model-value="url" readonly aria-label="Ürün bağlantısı" />
      <BaseButton variant="secondary" @click="copyLink">Bağlantıyı Kopyala</BaseButton>
    </div>
    <div class="share__actions">
      <a :href="mailto" class="share__mail">
        <BaseIcon name="mail" :size="18" /> E-posta ile Gönder
      </a>
      <BaseButton v-if="canNativeShare" variant="outline" @click="nativeShare">Paylaş…</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.share { display: flex; flex-direction: column; gap: var(--space-4); max-width: 560px; }
.share__lead { margin: 0; }
.share__field { display: flex; gap: var(--space-2); }
.share__field :deep(.base-input) { flex: 1; }
.share__actions { display: flex; gap: var(--space-3); align-items: center; flex-wrap: wrap; }
.share__mail { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; color: inherit; text-decoration: underline; }
@media (max-width: 767px) { .share__field { flex-direction: column; } }
</style>
