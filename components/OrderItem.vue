<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  quantity: {
    type: [String, Number],
    default: null,
  },
  price: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <Row class="py-3">
    <Column class="w-3/4 align-top">
      <div class="pr-4">
        <Text class="m-0 text-sm font-semibold text-stone-900 dark:text-stone-100">
          {{ name }}
        </Text>
        <Text class="m-0 mt-1 text-xs leading-5 text-stone-500 dark:text-stone-400">
          {{ description }}<template v-if="quantity"> &middot; Qty {{ quantity }}</template>
        </Text>
      </div>
    </Column>
    <Column class="w-1/4 text-right align-top">
      <Text class="m-0 text-sm font-medium text-stone-900 dark:text-stone-100">
        {{ price }}
      </Text>
    </Column>
  </Row>
</template>
