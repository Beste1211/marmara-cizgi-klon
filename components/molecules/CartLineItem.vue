<script setup lang="ts">
// MOLECULE: sepet satırı (görsel, ad, varyant, fiyat, sil). Adet kontrolü "quantity" slot'u ile
// dışarıdan verilir; böylece molecule başka bir molecule'ü (QuantitySelector) import etmez.
// (Bileşen adı "CartLineItem": CartItem tipiyle karışmaması için.)
import type { CartItem } from '~/types'

// table: sepet sayfasındaki hedef düzen — Ürün Bilgileri | Miktar | Fiyat | Toplam | Sil sütunları
defineProps<{ item: CartItem; imageSrc: string; compact?: boolean; table?: boolean }>()
const emit = defineEmits<{ remove: [] }>()
</script>

<template>
  <article v-if="table" class="row">
    <div class="row__info">
      <BaseLink :to="`/urun/${item.slug}`" class="row__image"><BaseImage :src="imageSrc" :alt="item.title" ratio="1 / 1" /></BaseLink>
      <div class="row__text">
        <BaseLink :to="`/urun/${item.slug}`" class="row__title">{{ item.title }}</BaseLink>
        <span v-if="item.variantName" class="row__variant">{{ item.variantName }}</span>
        <span v-if="item.freeShipping" class="line__free">Kargo Sıfırlayan Ürün</span>
      </div>
    </div>
    <div class="row__qty"><span class="row__label">Miktar</span><slot name="quantity" /></div>
    <div class="row__price row__price--unit"><span class="row__label">Fiyat</span>{{ formatPrice(item.unitPrice) }}</div>
    <div class="row__price row__price--total"><span class="row__label">Toplam</span>{{ formatPrice(item.unitPrice * item.quantity) }}</div>
    <div class="row__remove">
      <button type="button" class="row__remove-btn" :aria-label="`${item.title} ürününü sepetten çıkar`" @click="emit('remove')">
        <BaseIcon name="trash" :size="18" />
      </button>
    </div>
  </article>
  <article v-else class="line" :class="{ 'line--compact': compact }">
    <BaseLink :to="`/urun/${item.slug}`" class="line__image">
      <BaseImage :src="imageSrc" :alt="item.title" />
    </BaseLink>
    <div class="line__body">
      <BaseLink :to="`/urun/${item.slug}`" class="line__title">{{ item.title }}</BaseLink>
      <span v-if="item.variantName" class="line__variant">{{ item.variantName }}</span>
      <span v-if="item.freeShipping" class="line__free">Kargo Sıfırlayan Ürün</span>
      <div class="line__bottom">
        <slot name="quantity" />
        <div class="line__price">
          <BasePrice v-if="item.oldPrice" :amount="item.oldPrice * item.quantity" variant="old" />
          <BasePrice :amount="item.unitPrice * item.quantity" />
        </div>
      </div>
    </div>
    <button type="button" class="line__remove" :aria-label="`${item.title} ürününü sepetten çıkar`" @click="emit('remove')">
      <BaseIcon name="trash" :size="18" />
    </button>
  </article>
</template>

<style scoped>
.line {
  position: relative;
  display: grid;
  grid-template-columns: 90px 1fr auto;
  gap: var(--space-3);
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--c-border);
}
/* Tablo düzeni (sepet sayfası) */
.row { display: grid; grid-template-columns: minmax(0, 1fr) 120px 96px 96px 72px; align-items: stretch; border-bottom: 1px solid var(--c-border); }
.row > div { display: flex; align-items: center; justify-content: center; padding: 12px 8px; }
.row__info { justify-content: flex-start !important; gap: 14px; }
.row__image { width: 60px; flex-shrink: 0; }
.row__text { display: flex; flex-direction: column; gap: 3px; min-width: 0; font-size: 12px; }
.row__title { font-weight: 700; line-height: 1.3; }
.row__variant { color: var(--c-muted); }
.row__price { font-size: 13px; font-weight: 700; color: var(--c-accent); }
.row__label { display: none; }
.row__remove { padding: 0 !important; }
.row__remove-btn { width: 100%; height: 100%; min-height: 48px; border: 1px solid var(--c-text); background: #fff; cursor: pointer; display: grid; place-items: center; }
.row__remove-btn:hover { color: var(--c-danger); }
/* Hedef: 992px altında tablo yerine kart — solda görsel, sağda ad, fiyat, altında sil + adet */
@media (max-width: 991px) {
  .row {
    grid-template-columns: 70px auto minmax(0, 1fr);
    grid-template-areas:
      "img text text"
      "img total total"
      "img remove qty";
    column-gap: 14px;
    row-gap: 6px;
    padding: 15px;
    margin-bottom: 10px;
    border: 1px solid var(--c-border);
  }
  .row > div { padding: 0; justify-content: flex-start; }
  .row > .row__info { display: contents; }
  .row__image { grid-area: img; width: 70px; }
  .row__text { grid-area: text; font-size: 11px; }
  .row__price--unit { display: none !important; }
  .row__price--total { grid-area: total; font-size: 13px; font-weight: 900; }
  .row__remove { grid-area: remove; }
  .row__remove-btn { width: 28px; min-height: 28px; border: none; }
  .row__qty { grid-area: qty; }
}
.line--compact { grid-template-columns: 64px 1fr auto; padding: var(--space-3) 0; }
.line__image { display: block; border-radius: var(--radius-sm); overflow: hidden; }
.line__body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.line__title { font-weight: 700; font-size: var(--fs-sm); line-height: 1.3; }
.line__variant { font-size: var(--fs-xs); color: var(--c-muted); }
.line__free { font-size: 11px; font-weight: 700; color: var(--c-accent-dark); }
.line__bottom {
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}
.line__price { display: flex; flex-direction: column; align-items: flex-end; line-height: 1.2; }
.line__remove {
  align-self: start;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--c-muted);
  padding: 4px;
}
.line__remove:hover { color: var(--c-danger); }
</style>
