<script setup lang="ts">
// ORGANISM: sipariş dökümü — durum, ürünler, adresler, tutarlar ve iptal.
// Sipariş onayı, sipariş detayı ve sipariş takip sayfaları kullanır.
import type { Order } from '~/types'

const props = withDefaults(defineProps<{ order: Order; cancellable?: boolean }>(), { cancellable: false })
const emit = defineEmits<{ cancelled: [] }>()

const { cancel } = useOrders()
const toast = useToast()
const imageUrl = useImageUrl()

const confirming = ref(false)
const busy = ref(false)

const addresses = computed(() => [
  { label: 'Teslimat adresi', value: props.order.shippingAddress },
  { label: 'Fatura adresi', value: props.order.billingAddress },
])

async function onCancel(): Promise<void> {
  busy.value = true
  try {
    await cancel(props.order.id)
    confirming.value = false
    toast.success('Siparişiniz iptal edildi.')
    emit('cancelled')
  } catch (e: unknown) {
    toast.error(firebaseErrorMessage(e))
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="order">
    <OrderTimeline :status="order.status" :tracking-code="order.trackingCode" />

    <section class="order__box">
      <h2 class="order__title">Ürünler</h2>
      <ul class="order__items">
        <li v-for="i in order.items" :key="`${i.productId}-${i.variantId}`" class="order__item">
          <BaseImage :src="imageUrl(i.image)" :alt="i.title" class="order__thumb" />
          <div>
            <BaseLink :to="`/urun/${i.slug}`">{{ i.title }}</BaseLink>
            <p class="order__meta">{{ i.quantity }} adet<template v-if="i.variantName"> · {{ i.variantName }}</template></p>
          </div>
          <BasePrice :amount="i.unitPrice * i.quantity" />
        </li>
      </ul>
    </section>

    <div class="order__cols">
      <section v-for="a in addresses" :key="a.label" class="order__box">
        <h2 class="order__title">{{ a.label }}</h2>
        <p>
          {{ a.value.firstName }} {{ a.value.lastName }}<br />
          {{ a.value.addressLine }}, {{ a.value.neighborhood }}<br />
          {{ a.value.district }} / {{ a.value.city }} {{ a.value.postalCode }}<br />
          {{ a.value.phone }}
        </p>
      </section>
    </div>

    <section class="order__box">
      <h2 class="order__title">Ödeme</h2>
      <p class="order__meta">
        {{ PAYMENT_LABELS[order.paymentMethod] }}<template v-if="order.installments > 1"> · {{ order.installments }} taksit</template>
        · {{ SHIPPING_LABELS[order.shippingMethod] }}
      </p>
      <PriceRow label="Ürünler" :amount="order.totals.subtotal" />
      <PriceRow v-if="order.totals.discount > 0" label="İndirim" :amount="order.totals.discount" variant="discount" />
      <PriceRow label="Kargo" :amount="order.totals.shipping" free-label="Ücretsiz" />
      <PriceRow v-if="order.totals.surcharge" label="Vade farkı" :amount="order.totals.surcharge" />
      <PriceRow label="Toplam" :amount="order.totals.total" variant="total" />
    </section>

    <template v-if="cancellable && order.status === 'hazirlaniyor'">
      <BaseButton variant="outline" class="order__cancel" @click="confirming = true">Siparişi İptal Et</BaseButton>
      <ConfirmDialog :open="confirming" title="Siparişi iptal et" confirm-label="İptal Et" :loading="busy" @close="confirming = false" @confirm="onCancel">
        <strong>{{ order.orderNumber }}</strong> numaralı sipariş iptal edilecek. Bu işlem geri alınamaz.
      </ConfirmDialog>
    </template>
  </div>
</template>

<style scoped>
.order { display: flex; flex-direction: column; gap: var(--space-4); }
.order__box { padding: var(--space-4); border: 1px solid var(--c-border); border-radius: var(--radius-md); background: #fff; }
.order__box p { margin: 0; font-size: var(--fs-sm); }
.order__title { margin: 0 0 var(--space-3); font-size: var(--fs-md); font-weight: 800; }
.order__items { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: var(--space-3); }
.order__item { display: grid; grid-template-columns: 52px minmax(0, 1fr) auto; gap: var(--space-3); align-items: center; font-size: var(--fs-sm); }
.order__meta { color: var(--c-muted); }
.order__cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4); }
.order__cancel { align-self: flex-start; }
@media (max-width: 767px) { .order__cols { grid-template-columns: minmax(0, 1fr); } }
</style>
