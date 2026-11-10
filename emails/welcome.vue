<script setup>
// Replace with the recipient's first name.
const firstName = 'Alex'

const steps = [
  {
    title: 'Set up your sending domain',
    body: 'Add your domain in the dashboard and publish the DNS records we generate. Most people are done in five minutes.',
  },
  {
    title: 'Send a test email',
    body: 'Use the dashboard or API to send your first message and confirm everything is wired up correctly.',
  },
  {
    title: 'Go live',
    body: 'Switch from test mode to live and start sending. We take care of delivery, retries and bounces.',
  },
]
</script>

<template>
  <EmailLayout
    title="Welcome to MailPace"
    preheader="Your account is ready. Here is how to send your first email."
    eyebrow="Welcome aboard"
  >
    <Text
      as="span"
      class="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400"
    >
      Welcome aboard
    </Text>

    <Heading
      class="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-2xl dark:text-white"
    >
      Welcome, {{ firstName }}.
    </Heading>

    <Text class="mt-4 text-base leading-7 text-stone-600 dark:text-stone-300">
      Your MailPace account is ready. You now have a fast, private way to send
      transactional email &mdash; no tracking pixels, no noise, just delivery.
    </Text>

    <div class="mt-7">
      <Button
        href="https://app.mailpace.com"
        class="rounded-lg bg-orange-500 px-6 py-4 text-sm font-semibold leading-none text-stone-950 hover:bg-orange-400"
      >
        Open your dashboard
      </Button>
    </div>

    <Hr class="my-8 bg-stone-200 dark:bg-stone-800" />

    <Text
      as="span"
      class="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400 dark:text-stone-500"
    >
      What happens next
    </Text>

    <table class="mt-4 w-full" width="100%">
      <tr v-for="(step, index) in steps" :key="step.title">
        <td class="w-8 pb-4 align-top">
          <span
            class="inline-block h-6 w-6 rounded-full bg-stone-100 text-center text-xs font-semibold leading-6 text-stone-700 dark:bg-stone-800 dark:text-stone-200"
          >
            {{ index + 1 }}
          </span>
        </td>
        <td class="pb-4 align-top">
          <Text class="m-0 text-sm font-semibold text-stone-900 dark:text-stone-100">
            {{ step.title }}
          </Text>
          <Text class="m-0 mt-1 text-sm leading-6 text-stone-500 dark:text-stone-400">
            {{ step.body }}
          </Text>
        </td>
      </tr>
    </table>

    <Callout tone="neutral" title="Need a hand?" class="mt-6">
      Reply to this email or contact
      <a href="mailto:support@mailpace.com" class="font-medium text-current underline">support@mailpace.com</a>
      &mdash; a real engineer will get back to you.
    </Callout>
  </EmailLayout>
</template>
