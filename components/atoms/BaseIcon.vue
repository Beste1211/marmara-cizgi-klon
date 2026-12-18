<script setup lang="ts">
// ATOM: SVG ikon. Dekoratifse aria-hidden, anlam taşıyorsa label verilir.
import type { IconName } from '~/types'
import { ICON_PATHS } from '~/utils/icons'

const props = withDefaults(
  defineProps<{
    name: IconName
    size?: number
    filled?: boolean
    label?: string
    strokeWidth?: number
  }>(),
  { size: 22, filled: false, label: undefined, strokeWidth: 1.8 },
)

const paths = computed(() => ICON_PATHS[props.name])
</script>

<template>
  <svg
    class="base-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="filled ? 'currentColor' : 'none'"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
  >
    <path v-for="(d, i) in paths" :key="i" :d="d" />
  </svg>
</template>

<style scoped>
.base-icon {
  flex-shrink: 0;
  display: inline-block;
  vertical-align: middle;
}
</style>
