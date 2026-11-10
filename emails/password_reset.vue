<template>
  <EmailLayout
    title="Reset your MailPace password"
    preheader="Choose a new password for your MailPace account. This link expires in 30 minutes."
    eyebrow="Account security"
  >
    <Text
      as="span"
      class="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400"
    >
      Account security
    </Text>

    <Heading
      class="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-2xl dark:text-white"
    >
      Reset your password
    </Heading>

    <Text class="mt-4 text-base leading-7 text-stone-600 dark:text-stone-300">
      We received a request to reset the password for your MailPace account.
      Click the button below to choose a new one. For your security, this link
      expires in 30 minutes.
    </Text>

    <div class="mt-7">
      <Button
        href="https://example.com/reset-password?token=example-token"
        class="rounded-lg bg-orange-500 px-6 py-4 text-sm font-semibold leading-none text-stone-950 hover:bg-orange-400"
      >
        Choose a new password
      </Button>
    </div>

    <NotPlaintext>
      <div
        class="mt-8 rounded-xl border border-stone-200 bg-stone-50 px-4 py-3.5 dark:border-stone-800 dark:bg-stone-800"
      >
        <Text
          as="span"
          class="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500"
        >
          Button not working?
        </Text>
        <Text class="m-0 mt-2 break-all font-mono text-xs leading-5 text-stone-600 dark:text-stone-300">
          <a
            href="https://example.com/reset-password?token=example-token"
            class="text-stone-600 underline dark:text-stone-300"
          >
            https://example.com/reset-password?token=example-token
          </a>
        </Text>
      </div>
    </NotPlaintext>

    <Callout tone="warning" title="Didn't request this?" class="mt-8">
      Your password has not changed. If you are concerned about your account,
      <a href="https://example.com/support" class="font-medium text-current underline">contact support</a>
      and we will help you secure it.
    </Callout>
  </EmailLayout>
</template>
