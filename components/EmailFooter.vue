<template>
  <NotPlaintext>
    <Section class="px-1 pb-2 pt-8 text-center">
      <Text class="m-0 text-xs leading-5 text-stone-500 dark:text-stone-400">
        Powered by
        <a
          href="https://mailpace.com"
          class="font-semibold text-stone-700 underline dark:text-stone-200"
        >
          MailPace
        </a>
        &mdash; fast, private transactional email.
      </Text>

      <Text class="m-0 mt-2 text-xs leading-5 text-stone-400 dark:text-stone-500">
        <a href="https://docs.mailpace.com" class="text-stone-500 no-underline hover:underline dark:text-stone-400">Docs</a>
        <span class="px-1.5 text-stone-300 dark:text-stone-700">&middot;</span>
        <a href="https://github.com/mailpace" class="text-stone-500 no-underline hover:underline dark:text-stone-400">GitHub</a>
        <span class="px-1.5 text-stone-300 dark:text-stone-700">&middot;</span>
        <a href="https://status.mailpace.com" class="text-stone-500 no-underline hover:underline dark:text-stone-400">Status</a>
        <span class="px-1.5 text-stone-300 dark:text-stone-700">&middot;</span>
        <a href="https://x.com/mailpace" class="text-stone-500 no-underline hover:underline dark:text-stone-400">X</a>
      </Text>

      <Text class="m-0 mt-4 text-[11px] leading-5 text-stone-400 dark:text-stone-600">
        You are receiving this transactional message because you have an account with us.
        <br />
        &copy; {{ new Date().getFullYear() }} MailPace. Made in the UK.
      </Text>
    </Section>
  </NotPlaintext>

  <Plaintext>
    --
    Powered by MailPace &mdash; fast, private transactional email.
    You are receiving this transactional message because you have an account with us.
    &copy; {{ new Date().getFullYear() }} MailPace. Made in the UK.
  </Plaintext>
</template>
