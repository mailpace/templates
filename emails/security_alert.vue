<script setup>
// Replace these values with data from your application.
const session = {
  date: '10 November 2026 at 14:32 (GMT)',
  device: 'MacBook Pro',
  browser: 'Firefox 145',
  location: 'London, United Kingdom',
  ip: '203.0.113.42',
}
</script>

<template>
  <EmailLayout
    title="New sign-in to your MailPace account"
    preheader="We noticed a new sign-in to your account. Please confirm it was you."
    eyebrow="Security alert"
  >
    <Text
      as="span"
      class="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400"
    >
      Security alert
    </Text>

    <Heading
      class="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-2xl dark:text-white"
    >
      New sign-in to your account
    </Heading>

    <Text class="mt-4 text-base leading-7 text-stone-600 dark:text-stone-300">
      We noticed a new sign-in to your MailPace account. If this was you, there
      is nothing else you need to do. If it was not, please secure your account
      right away.
    </Text>

    <div
      class="mt-7 overflow-hidden rounded-xl border border-stone-200 dark:border-stone-800"
    >
      <div class="bg-stone-50 px-4 py-3 dark:bg-stone-800">
        <Text as="span" class="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
          Sign-in details
        </Text>
      </div>
      <div class="px-4">
        <DetailRow label="Date and time" :value="session.date" />
        <DetailRow label="Device" :value="session.device" />
        <DetailRow label="Browser" :value="session.browser" />
        <DetailRow label="Location" :value="session.location" />
        <DetailRow label="IP address" :value="session.ip" mono />
      </div>
    </div>

    <div class="mt-7">
      <Button
        href="https://example.com/security/confirm-session"
        class="rounded-lg bg-orange-500 px-6 py-4 text-sm font-semibold leading-none text-stone-950 hover:bg-orange-400"
      >
        Yes, this was me
      </Button>
    </div>

    <Callout tone="danger" title="Wasn't you?" class="mt-8">
      <a href="https://example.com/reset-password" class="font-semibold text-current underline">Reset your password</a>
      immediately and review the active sessions in your account. If you need
      help, contact
      <a href="mailto:support@mailpace.com" class="font-semibold text-current underline">support@mailpace.com</a>.
    </Callout>
  </EmailLayout>
</template>
