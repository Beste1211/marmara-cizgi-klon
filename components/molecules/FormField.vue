<script setup lang="ts">
// MOLECULE: etiket + form kontrolü (slot) + hata/ipucu mesajı.
// Slot, erişilebilirlik için id ve invalid bilgisini alır:
//   <FormField v-slot="{ id, invalid }" label="E-posta" :error="errors.email">
//     <BaseInput :id="id" :invalid="invalid" v-model="form.email" />
//   </FormField>
withDefaults(
  defineProps<{ label: string; error?: string; hint?: string; required?: boolean }>(),
  { error: undefined, hint: undefined, required: false },
)
const id = useId()
</script>

<template>
  <div class="form-field" :class="{ 'has-error': !!error }">
    <label :for="id" class="form-field__label">
      {{ label }}<span v-if="required" class="form-field__req" aria-hidden="true">*</span>
    </label>
    <slot :id="id" :invalid="!!error" :describedby="`${id}-msg`" />
    <p v-if="error" :id="`${id}-msg`" class="form-field__error" role="alert">{{ error }}</p>
    <p v-else-if="hint" :id="`${id}-msg`" class="form-field__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.form-field { display: flex; flex-direction: column; gap: 6px; }
.form-field__label { font-size: var(--fs-sm); font-weight: 700; }
.form-field__req { color: var(--c-danger); margin-left: 2px; }
.form-field__error { margin: 0; font-size: var(--fs-xs); color: var(--c-danger); }
.form-field__hint { margin: 0; font-size: var(--fs-xs); color: var(--c-muted); }
</style>
