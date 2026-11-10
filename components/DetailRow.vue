<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  },
  mono: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <Row class="border-b border-stone-100 dark:border-stone-800">
    <Column class="w-1/2 align-top">
      <div class="py-3 pr-4">
        <Text
          as="span"
          class="text-[11px] font-medium uppercase tracking-[0.12em] text-stone-400 dark:text-stone-500"
        >
          {{ label }}
        </Text>
      </div>
    </Column>
    <Column class="w-1/2 text-right align-top">
      <div class="py-3">
        <Text
          as="span"
          :class="mono ? 'font-mono text-xs' : 'text-sm font-medium'"
          class="text-stone-800 dark:text-stone-200"
        >
          {{ value }}
        </Text>
      </div>
    </Column>
  </Row>
</template>
