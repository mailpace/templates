<script setup>
const props = defineProps({
  /** Document title, also used as the accessible name for the email. */
  title: {
    type: String,
    required: true,
  },
  /** Inbox preview text. */
  preheader: {
    type: String,
    default: '',
  },
  /** Small label shown on the right side of the masthead. */
  eyebrow: {
    type: String,
    default: 'Transactional email',
  },
})

useHead({ title: props.title })
</script>

<template>
  <Layout :aria-label="title" body-class="bg-stone-100 dark:bg-stone-950">
    <Preheader v-if="preheader">{{ preheader }}</Preheader>

    <Teleport to="head">
      <style embed>
        :root {
          color-scheme: light dark;
          supported-color-schemes: light dark;
        }
      </style>
    </Teleport>

    <Container class="max-w-[600px] py-10 sm:px-4 sm:py-6">
      <NotPlaintext>
        <BrandHeader :label="eyebrow" />
      </NotPlaintext>

      <Section
        class="rounded-2xl border border-t-4 border-stone-200 border-t-orange-500 bg-white px-10 pb-10 pt-9 sm:px-6 sm:pb-8 sm:pt-7 dark:border-stone-800 dark:border-t-orange-500 dark:bg-stone-900"
      >
        <slot />
      </Section>

      <EmailFooter />
    </Container>
  </Layout>
</template>
