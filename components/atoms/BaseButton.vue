<script setup lang="ts">
// ATOM: düğme. Yükleniyor durumunda kendi CSS dönen göstergesini çizer (başka atom import etmez).
import type { ButtonVariant, Size } from '~/types'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: Size
    type?: 'button' | 'submit' | 'reset'
    block?: boolean
    loading?: boolean
    disabled?: boolean
    iconOnly?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button', block: false, loading: false, disabled: false, iconOnly: false },
)
</script>

<template>
  <button
    :type="type"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--block': block, 'btn--icon': iconOnly, 'is-loading': loading }]"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
  >
    <span v-if="loading" class="btn__spinner" aria-hidden="true" />
    <span class="btn__content"><slot /></span>
  </button>
</template>

<style scoped>
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border: 1px solid transparent;
  border-radius: 0;
  font-weight: 600;
  text-transform: uppercase; /* hedef sitedeki düğmeler: köşeli, büyük harf */
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s, opacity 0.15s;
  white-space: nowrap;
  line-height: 1.2;
}
.btn:focus-visible {
  outline: 2px solid var(--c-black);
  outline-offset: 2px;
}
.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.btn--sm { padding: 6px 12px; font-size: var(--fs-xs); }
.btn--md { padding: 10px 18px; font-size: var(--fs-sm); }
.btn--lg { padding: 14px 24px; font-size: var(--fs-md); }
.btn--block { width: 100%; }
.btn--icon { padding: 8px; border-radius: var(--radius-pill); }

/* Hedef sitede ana eylem düğmeleri siyahtır (SEPETE EKLE, GİRİŞ YAP, KAYIT OL) */
.btn--primary { background: #000; color: #fff; }
.btn--primary:hover:not(:disabled) { background: #333; }
.btn--secondary { background: var(--c-black); color: #fff; }
.btn--accent { background: var(--c-accent); color: #fff; }
.btn--accent:hover:not(:disabled) { background: var(--c-accent-dark); }
.btn--secondary:hover:not(:disabled) { background: #333; }
.btn--outline { background: #fff; color: var(--c-text); border-color: var(--c-text); }
.btn--outline:hover:not(:disabled) { border-color: var(--c-black); }
.btn--ghost { background: transparent; color: var(--c-text); }
.btn--ghost:hover:not(:disabled) { background: var(--c-bg-soft); }
.btn--danger { background: var(--c-danger); color: #fff; }

.is-loading .btn__content { visibility: hidden; }
.btn__spinner {
  position: absolute;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: btn-spin 0.7s linear infinite;
}
.btn__content { display: inline-flex; align-items: center; gap: var(--space-2); }
@keyframes btn-spin { to { transform: rotate(360deg); } }
</style>
