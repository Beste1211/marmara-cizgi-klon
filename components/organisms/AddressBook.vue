<script setup lang="ts">
// ORGANISM: üyenin adresleri — listeleme, ekleme, düzenleme, silme (Firestore).
// Adreslerim sayfasında yönetim, ödemenin ilk adımında (selectable) seçim için kullanılır.
import type { Address } from '~/types'

const props = withDefaults(defineProps<{ selectable?: boolean }>(), { selectable: false })
const selected = defineModel<Address | null>('selected', { default: null })
const emit = defineEmits<{ loaded: [addresses: Address[]] }>()

const { addresses, load, save, remove } = useAddresses()
const toast = useToast()

const loading = ref(true)
const error = ref('')
const busy = ref(false)
const formOpen = ref(false)
const editing = ref<Address | null>(null)
const deleting = ref<Address | null>(null)

/** Liste değişince seçimi güncel kayda bağla; seçim yoksa varsayılan adres seçilir */
function sync(preferId?: string): void {
  if (props.selectable) {
    const id = preferId ?? selected.value?.id
    selected.value = addresses.value.find((a) => a.id === id) ?? addresses.value[0] ?? null
  }
  emit('loaded', addresses.value)
}

async function refresh(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    await load()
    sync()
  } catch (e: unknown) {
    error.value = firebaseErrorMessage(e)
  } finally {
    loading.value = false
  }
}
onMounted(refresh)

function openForm(address: Address | null): void {
  editing.value = address
  formOpen.value = true
}

async function onSave(address: Address): Promise<void> {
  busy.value = true
  try {
    await save(address)
    sync(address.id)
    formOpen.value = false
    toast.success('Adres kaydedildi.')
  } catch (e: unknown) {
    toast.error(firebaseErrorMessage(e))
  } finally {
    busy.value = false
  }
}

async function onDelete(): Promise<void> {
  if (!deleting.value) return
  busy.value = true
  try {
    await remove(deleting.value.id)
    sync()
    deleting.value = null
    toast.success('Adres silindi.')
  } catch (e: unknown) {
    toast.error(firebaseErrorMessage(e))
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div>
    <div v-if="loading" class="book__grid">
      <BaseSkeleton v-for="i in 2" :key="i" height="150px" />
    </div>
    <ErrorState v-else-if="error" :message="error" @retry="refresh" />
    <EmptyState v-else-if="!addresses.length" icon="map-pin" title="Kayıtlı adresiniz yok" description="Sipariş verebilmek için bir adres ekleyin.">
      <BaseButton @click="openForm(null)">Adres Ekle</BaseButton>
    </EmptyState>
    <template v-else>
      <div class="book__grid" :role="selectable ? 'radiogroup' : undefined" :aria-label="selectable ? 'Teslimat adresi' : undefined">
        <AddressCard
          v-for="a in addresses"
          :key="a.id"
          :address="a"
          :selectable="selectable"
          :selected="selectable && selected?.id === a.id"
          @select="selected = a"
          @edit="openForm(a)"
          @remove="deleting = a"
        />
      </div>
      <BaseButton variant="outline" class="book__add" @click="openForm(null)"><BaseIcon name="plus" :size="16" /> Yeni Adres Ekle</BaseButton>
    </template>

    <AddressFormModal :open="formOpen" :address="editing" :saving="busy" @close="formOpen = false" @save="onSave" />
    <ConfirmDialog :open="deleting !== null" title="Adresi sil" :loading="busy" @close="deleting = null" @confirm="onDelete">
      <strong>{{ deleting?.title }}</strong> adresi kalıcı olarak silinecek.
    </ConfirmDialog>
  </div>
</template>

<style scoped>
.book__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4); }
.book__add { margin-top: var(--space-4); }
@media (max-width: 767px) { .book__grid { grid-template-columns: minmax(0, 1fr); } }
</style>
