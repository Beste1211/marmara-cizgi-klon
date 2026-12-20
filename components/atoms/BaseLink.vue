<script setup lang="ts">
// ATOM: stilli bağlantı. Nuxt'un NuxtLink çerçeve bileşenini sarar (proje bileşeni değildir).
withDefaults(
  defineProps<{
    to: string
    variant?: 'default' | 'muted' | 'underline' | 'nav'
    external?: boolean
  }>(),
  { variant: 'default', external: false },
)
</script>

<template>
  <NuxtLink :to="to" :external="external" class="base-link" :class="`base-link--${variant}`">
    <slot />
  </NuxtLink>
</template>

<style scoped>
.base-link {
  transition: color 0.15s, opacity 0.15s;
}
.base-link:focus-visible {
  outline: 2px solid var(--c-black);
  outline-offset: 2px;
}
.base-link--default:hover { color: var(--c-accent-dark); }
.base-link--muted { color: var(--c-muted); }
.base-link--muted:hover { color: var(--c-text); }
.base-link--underline { text-decoration: underline; text-underline-offset: 3px; }
.base-link--nav {
  font-weight: 600;
  font-size: 14px;
  color: #111;
  text-transform: uppercase;
  letter-spacing: 0.1px;
}
.base-link--nav:hover,
.base-link--nav.router-link-active { color: var(--c-accent-dark); }
</style>
