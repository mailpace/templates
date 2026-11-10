<script setup>
defineProps({
  label: {
    type: String,
    default: 'Transactional email',
  },
})
</script>

<template>
  <Section class="pb-6">
    <Row>
      <Column class="w-1/2 align-middle">
        <a href="https://mailpace.com" class="inline-block no-underline">
          <Img
            src="logo.png"
            width="30"
            alt="MailPace"
            class="mr-2 inline-block align-middle"
          />
          <span
            class="align-middle text-lg font-semibold tracking-tight text-stone-900 dark:text-white"
          >
            mailpace
          </span>
        </a>
      </Column>
      <Column class="w-1/2 align-middle text-right">
        <Text
          as="span"
          class="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-400 dark:text-stone-500"
        >
          {{ label }}
        </Text>
      </Column>
    </Row>
  </Section>
</template>
