<script setup lang="ts">
// MOLECULE: "Ödeme Seçenekleri" sekmesi — fiyata göre taksit tablosu.
// TEMSİLÎDİR: gerçek banka/kart programı ve vade oranı içermez; ödeme bu projede simüle edilir.
const props = defineProps<{ price: number }>()

const rows = computed(() => installmentOptions(props.price))
</script>

<template>
  <div class="installments">
    <table class="installments__table">
      <caption class="visually-hidden">Taksit seçenekleri</caption>
      <thead>
        <tr>
          <th scope="col">Taksit</th>
          <th scope="col">Aylık Ödeme</th>
          <th scope="col">Toplam</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.count">
          <th scope="row">
            {{ r.count === 1 ? 'Tek Çekim' : `${r.count} Taksit` }}
            <span v-if="r.count > 1 && r.rate === 0" class="installments__free">Vade farksız</span>
          </th>
          <td>{{ formatPrice(r.monthly) }}</td>
          <td>{{ formatPrice(r.total) }}</td>
        </tr>
      </tbody>
    </table>
    <p class="installments__note">
      Tablo örnek amaçlıdır; gerçek banka kampanyası veya vade oranı içermez. Bu projede ödeme adımı simüle edilir.
    </p>
  </div>
</template>

<style scoped>
.installments__table { width: 100%; max-width: 560px; border-collapse: collapse; font-size: var(--fs-sm); }
.installments__table th,
.installments__table td { padding: var(--space-2) var(--space-3); border-bottom: 1px solid var(--c-border); text-align: left; }
.installments__table thead th { background: var(--c-bg-soft); font-weight: 800; }
.installments__table tbody th { font-weight: 700; }
.installments__free {
  margin-left: 6px;
  padding: 2px 6px;
  border-radius: var(--radius-pill);
  background: var(--c-accent);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
}
.installments__note { margin: var(--space-3) 0 0; font-size: var(--fs-xs); color: var(--c-muted); }
</style>
