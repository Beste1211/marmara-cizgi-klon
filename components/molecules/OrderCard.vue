<script setup lang="ts">
// MOLECULE: sipariş listesindeki satır (numara, tarih, durum, ürün sayısı, toplam).
import type { Order } from '~/types'

const props = defineProps<{ order: Order }>()

const count = computed(() => props.order.items.reduce((sum, i) => sum + i.quantity, 0))
const names = computed(() => props.order.items.map((i) => i.title).join(', '))
</script>

<template>
  <article class="order-card">
    <div class="order-card__main">
      <p class="order-card__head">
        <strong>{{ order.orderNumber }}</strong>
        <BaseBadge :variant="ORDER_STATUS[order.status].badge">{{ ORDER_STATUS[order.status].label }}</BaseBadge>
      </p>
      <p class="order-card__meta">{{ formatDate(order.createdAt) }} · {{ count }} ürün</p>
      <p class="order-card__names">{{ names }}</p>
    </div>
    <div class="order-card__side">
      <BasePrice :amount="order.totals.total" />
      <BaseLink :to="`/hesabim/siparislerim/${order.id}`" variant="underline">Detay<span class="visually-hidden"> ({{ order.orderNumber }})</span></BaseLink>
    </div>
  </article>
</template>

<style scoped>
.order-card { display: flex; justify-content: space-between; gap: var(--space-4); padding: var(--space-4); border: 1px solid var(--c-border); border-radius: var(--radius-md); }
.order-card__main { min-width: 0; }
.order-card p { margin: 0; }
.order-card__head { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); }
.order-card__meta { margin-top: 4px !important; font-size: var(--fs-sm); color: var(--c-muted); }
.order-card__names { margin-top: 4px !important; font-size: var(--fs-sm); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.order-card__side { display: flex; flex-direction: column; align-items: flex-end; justify-content: space-between; gap: var(--space-2); white-space: nowrap; font-size: var(--fs-sm); }
</style>
