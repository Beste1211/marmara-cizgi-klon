<script setup lang="ts">
// ATOM: projenin kendi logosu. Hedef sitenin logosu telif nedeniyle KULLANILMAZ;
// yalnızca "siyah kutu + beyaz harf" fikri tipografiyle yeniden yorumlandı.
withDefaults(defineProps<{ size?: 'sm' | 'md' }>(), { size: 'md' })
</script>

<template>
  <span class="logo" :class="`logo--${size}`">
    <span class="logo__box" aria-hidden="true">MÇ</span>
    <span class="logo__text">
      <strong>Marmara Çizgi</strong>
      <small>DÜKKAN · KLON</small>
    </span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: var(--space-2); color: var(--c-black); }
.logo__box {
  display: grid;
  place-items: center;
  background: var(--c-black);
  color: #fff;
  font-weight: 900;
  letter-spacing: -0.02em;
  border: 2px solid var(--c-black);
  outline: 2px solid #fff;
  outline-offset: -5px;
}
.logo__text { display: flex; flex-direction: column; line-height: 1.05; }
.logo__text strong { font-weight: 900; text-transform: uppercase; letter-spacing: 0.01em; }
.logo__text small { font-weight: 700; color: var(--c-muted); letter-spacing: 0.12em; }
.logo--md .logo__box { width: 56px; height: 56px; font-size: 22px; }
.logo--md .logo__text strong { font-size: 16px; }
.logo--md .logo__text small { font-size: 10px; }
.logo--sm .logo__box { width: 40px; height: 40px; font-size: 16px; }
.logo--sm .logo__text strong { font-size: 13px; }
.logo--sm .logo__text small { font-size: 9px; }
</style>
