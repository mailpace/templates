<template>
  <EmailLayout
    title="Confirm your email address"
    preheader="One quick step to activate your MailPace account."
    eyebrow="One quick step"
  >
    <Text
      as="span"
      class="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400"
    >
      One quick step
    </Text>

    <Heading
      class="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-2xl dark:text-white"
    >
      Confirm your email address
    </Heading>

    <Text class="mt-4 text-base leading-7 text-stone-600 dark:text-stone-300">
      Click the button below to confirm this address and finish setting up your
      MailPace account. The link is valid for the next 24 hours.
    </Text>

    <div class="mt-7">
      <Button
        href="https://example.com/confirm?token=example-token"
        class="rounded-lg bg-orange-500 px-6 py-4 text-sm font-semibold leading-none text-stone-950 hover:bg-orange-400"
      >
        Confirm email address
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
            href="https://example.com/confirm?token=example-token"
            class="text-stone-600 underline dark:text-stone-300"
          >
            https://example.com/confirm?token=example-token
          </a>
        </Text>
      </div>
    </NotPlaintext>

    <Text class="mt-8 text-sm leading-6 text-stone-500 dark:text-stone-400">
      If you did not create a MailPace account, you can safely ignore this
      email &mdash; nothing will happen until the address is confirmed.
    </Text>
  </EmailLayout>
</template>
