<script setup>
import { computed } from 'vue'

const props = defineProps({
  tone: {
    type: String,
    default: 'neutral',
    validator: value => ['neutral', 'info', 'warning', 'success', 'danger'].includes(value),
  },
  title: {
    type: String,
    default: '',
  },
})

const tones = {
  neutral: 'border-stone-200 bg-stone-50 text-stone-600 dark:border-stone-800 dark:bg-stone-800 dark:text-stone-300',
  info: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-200',
  warning: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200',
  danger: 'border-red-200 bg-red-50 text-red-900 dark:border-red-900 dark:bg-red-950 dark:text-red-200',
}

const toneClass = computed(() => tones[props.tone] || tones.neutral)
</script>

<template>
  <div :class="['rounded-xl border px-4 py-3.5 text-sm leading-6', toneClass]">
    <Text
      v-if="title"
      as="span"
      class="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em]"
    >
      {{ title }}
    </Text>
    <slot />
  </div>
</template>
