<template>
  <EmailLayout
    title="Your MailPace account has been deleted"
    preheader="Your account and associated data have been scheduled for deletion."
    eyebrow="Account deleted"
  >
    <Text
      as="span"
      class="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400"
    >
      Account closed
    </Text>

    <Heading
      class="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-2xl dark:text-white"
    >
      Your account has been deleted
    </Heading>

    <Text class="mt-4 text-base leading-7 text-stone-600 dark:text-stone-300">
      This confirms that your MailPace account has been closed and you will not
      receive any further email from us. Thank you for spending time with us.
    </Text>

    <Hr class="my-8 bg-stone-200 dark:bg-stone-800" />

    <Text
      as="span"
      class="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-400 dark:text-stone-500"
    >
      What happens now
    </Text>

    <table class="mt-4 w-full" width="100%">
      <tr>
        <td class="w-4 pb-3 align-top">
          <span class="mt-2 block h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true">&nbsp;</span>
        </td>
        <td class="pb-3 align-top">
          <Text class="m-0 text-sm leading-6 text-stone-600 dark:text-stone-300">
            Your account and API tokens have been disabled immediately.
          </Text>
        </td>
      </tr>
      <tr>
        <td class="w-4 pb-3 align-top">
          <span class="mt-2 block h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true">&nbsp;</span>
        </td>
        <td class="pb-3 align-top">
          <Text class="m-0 text-sm leading-6 text-stone-600 dark:text-stone-300">
            Any remaining personal data will be permanently removed within 30 days.
          </Text>
        </td>
      </tr>
      <tr>
        <td class="w-4 pb-3 align-top">
          <span class="mt-2 block h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true">&nbsp;</span>
        </td>
        <td class="pb-3 align-top">
          <Text class="m-0 text-sm leading-6 text-stone-600 dark:text-stone-300">
            This action cannot be undone, but we are always happy to welcome you back.
          </Text>
        </td>
      </tr>
    </table>

    <div class="mt-7">
      <Button
        href="mailto:support@mailpace.com"
        variant="outline"
        class="rounded-lg border-stone-300 px-6 py-4 text-sm font-semibold leading-none text-stone-800 hover:border-stone-400 dark:border-stone-700 dark:text-stone-200"
      >
        Contact support
      </Button>
    </div>

    <Callout tone="neutral" title="Deleted by mistake?" class="mt-8">
      Reply to this email and we will do our best to help. If your data has
      already been purged, we may not be able to restore everything.
    </Callout>
  </EmailLayout>
</template>
