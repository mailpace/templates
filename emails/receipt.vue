<script setup>
// Replace these values with data from your application.
const order = {
  number: 'MP-10482',
  date: '10 November 2026',
  payment: 'Visa ending 4242',
}

const items = [
  {
    name: 'Stark Graphic T',
    description: 'Black / Medium',
    quantity: 1,
    price: '£24.00',
  },
  {
    name: 'Everyday Tote',
    description: 'Natural canvas',
    quantity: 2,
    price: '£12.00',
  },
  {
    name: 'Enamel Pin Set',
    description: 'Set of three',
    quantity: 1,
    price: '£6.00',
  },
]

const summary = [
  { label: 'Subtotal', value: '£42.00' },
  { label: 'Shipping', value: '£4.00' },
  { label: 'VAT (20%)', value: '£9.20' },
]
</script>

<template>
  <EmailLayout
    title="Your MailPace receipt"
    preheader="Thanks for your order. Your receipt is inside."
    :eyebrow="`Order ${order.number}`"
  >
    <Text
      as="span"
      class="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-600 dark:text-orange-400"
    >
      Order confirmed
    </Text>

    <Heading
      class="mt-3 text-3xl font-semibold tracking-tight text-stone-900 sm:text-2xl dark:text-white"
    >
      Thanks for your order
    </Heading>

    <Text class="mt-4 text-base leading-7 text-stone-600 dark:text-stone-300">
      We have received your payment and your order is being prepared. This
      email is your receipt &mdash; no further payment is needed.
    </Text>

    <Row class="mt-6">
      <Column class="w-1/2 align-middle">
        <StatusBadge label="Paid" tone="success" />
      </Column>
      <Column class="w-1/2 align-middle text-right">
        <Text as="span" class="text-xs font-medium text-stone-400 dark:text-stone-500">
          {{ order.date }}
        </Text>
      </Column>
    </Row>

    <Hr class="my-6 bg-stone-200 dark:bg-stone-800" />

    <OrderItem
      v-for="item in items"
      :key="item.name"
      :name="item.name"
      :description="item.description"
      :quantity="item.quantity"
      :price="item.price"
    />

    <Hr class="my-4 bg-stone-200 dark:bg-stone-800" />

    <Row v-for="line in summary" :key="line.label" class="py-1">
      <Column class="w-1/2">
        <Text as="span" class="text-sm text-stone-500 dark:text-stone-400">{{ line.label }}</Text>
      </Column>
      <Column class="w-1/2 text-right">
        <Text as="span" class="text-sm font-medium text-stone-800 dark:text-stone-200">
          {{ line.value }}
        </Text>
      </Column>
    </Row>

    <Row class="mt-3 border-t border-stone-200 pt-4 dark:border-stone-800">
      <Column class="w-1/2">
        <Text as="span" class="text-base font-semibold text-stone-900 dark:text-white">Total</Text>
      </Column>
      <Column class="w-1/2 text-right">
        <Text as="span" class="text-base font-semibold text-stone-900 dark:text-white">£55.20</Text>
      </Column>
    </Row>

    <div class="mt-7">
      <Button
        href="https://example.com/orders/MP-10482"
        class="rounded-lg bg-orange-500 px-6 py-4 text-sm font-semibold leading-none text-stone-950 hover:bg-orange-400"
      >
        View order details
      </Button>
    </div>

    <Hr class="my-8 bg-stone-200 dark:bg-stone-800" />

    <table class="w-full" width="100%">
      <tr>
        <td class="align-top">
          <Text as="span" class="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">Payment</Text>
          <Text class="m-0 mt-1 text-sm text-stone-600 dark:text-stone-300">{{ order.payment }}</Text>
        </td>
        <td class="align-top text-right">
          <Text as="span" class="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-400 dark:text-stone-500">Order</Text>
          <Text class="m-0 mt-1 text-sm text-stone-600 dark:text-stone-300">{{ order.number }}</Text>
        </td>
      </tr>
    </table>

    <Text class="mt-6 text-sm leading-6 text-stone-500 dark:text-stone-400">
      Need a full VAT invoice?
      <a href="https://example.com/invoices/MP-10482.pdf" class="font-medium text-current underline">Download the PDF</a>.
      This order will appear as &ldquo;MAILPACE LTD&rdquo; on your statement.
    </Text>
  </EmailLayout>
</template>
