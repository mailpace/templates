<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    required: true,
  },
  tone: {
    type: String,
    default: 'neutral',
    validator: value => ['neutral', 'success', 'warning', 'danger'].includes(value),
  },
})

const tones = {
  neutral: 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300',
  success: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  warning: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  danger: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300',
}

const toneClass = computed(() => tones[props.tone] || tones.neutral)
</script>

<template>
  <span
    :class="['inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider', toneClass]"
  >
    {{ label }}
  </span>
</template>
