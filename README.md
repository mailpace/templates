<div align="center">
  <p>
    <a href="https://mailpace.com" target="_blank">
      <img src="https://docs.mailpace.com/img/logo.png" width="88" alt="MailPace">
    </a>
  </p>
  <h1>Transactional email templates</h1>
  <p>Modern, responsive, dark-mode-ready emails built with Maizzle and Tailwind CSS.</p>

  [![License][license-shield]][license]
  [![Maizzle][maizzle-shield]][maizzle]
  [![Tailwind CSS][tailwind-shield]][tailwind]
</div>

---

## About

A set of production-ready transactional email templates for the moments that
matter: welcoming new users, confirming an address, resetting a password,
sending a receipt, flagging a new sign-in, and closing an account.

Every template is:

- **Responsive** down to small phones, with a 600px desktop layout.
- **Dark-mode ready**, using `prefers-color-scheme` compatible styles.
- **Built for real inboxes**, with Outlook (MSO) fallbacks handled by Maizzle's
  render-tested components.
- **Accessible**, with semantic headings, descriptive link text, image alt text,
  and an email `role="article"` landmark.
- **Written as Vue single-file components**, so data, conditionals and loops are
  plain JavaScript instead of fragile string templating.
- **Shipped with plaintext versions** for the text part of multipart emails.

Yes, they are completely free to use anywhere. If you need a brilliant
transactional email provider, we would of course love you to try
[MailPace](https://mailpace.com).

![Screenshot of the MailPace transactional email templates](screenshot.png)

## Templates

| Template | What it does | Preview |
| --- | --- | --- |
| **Welcome** | Onboard a new user with a clear next step | [Live preview](https://htmlpreview.github.io/?https://github.com/mailpace/templates/blob/main/dist/welcome.html) |
| **Email confirmation** | Confirm a new email address | [Live preview](https://htmlpreview.github.io/?https://github.com/mailpace/templates/blob/main/dist/confirmation.html) |
| **Password reset** | Help a user choose a new password | [Live preview](https://htmlpreview.github.io/?https://github.com/mailpace/templates/blob/main/dist/password_reset.html) |
| **Receipt** | Send an itemised order receipt | [Live preview](https://htmlpreview.github.io/?https://github.com/mailpace/templates/blob/main/dist/receipt.html) |
| **Security alert** | Confirm a new sign-in | [Live preview](https://htmlpreview.github.io/?https://github.com/mailpace/templates/blob/main/dist/security_alert.html) |
| **Account deleted** | Confirm an account has been closed | [Live preview](https://htmlpreview.github.io/?https://github.com/mailpace/templates/blob/main/dist/account_deleted.html) |

## Using the templates

Compiled templates live in [`dist`](./dist). Each email is available as both
`.html` and `.txt`:

```text
dist/
├── account_deleted.html
├── account_deleted.txt
├── confirmation.html
├── confirmation.txt
├── password_reset.html
├── password_reset.txt
├── receipt.html
├── receipt.txt
├── security_alert.html
├── security_alert.txt
├── welcome.html
└── welcome.txt
```

Copy the files you need into your application or pass them to your sending
software. Replace the example URLs, copy and data with your own.

You can also integrate Maizzle's [`render()`](https://maizzle.com/docs/api/utilities#render)
function into Node.js applications and frameworks such as Rails or Laravel.

## Customising

Templates are Vue components. Sample data lives at the top of each file in a
`<script setup>` block, so it is easy to see what to replace:

```vue
<script setup>
const firstName = 'Alex'
</script>

<template>
  <EmailLayout ...>
    <Heading>Welcome, {{ firstName }}.</Heading>
  </EmailLayout>
</template>
```

Use `v-if` for conditional sections and `v-for` for lists such as order items or
sign-in details.

### Shared components

The look and feel is defined once, in [`components`](./components):

| Component | Purpose |
| --- | --- |
| `EmailLayout.vue` | Document shell, card, spacing, title and preheader |
| `BrandHeader.vue` | Masthead with logo and eyebrow text |
| `EmailFooter.vue` | Footer links and plaintext fallback |
| `Callout.vue` | Neutral, info, warning, success and danger callouts |
| `DetailRow.vue` | Two-column label/value rows |
| `OrderItem.vue` | Receipt line item |
| `StatusBadge.vue` | Small status pills such as “Paid” |

Change the palette, typography or spacing in these components and every template
follows.

## Development

Requires Node.js 20 or newer.

```sh
git clone https://github.com/mailpace/templates.git
cd templates
npm install
npm run dev
```

The dev server gives you live previews at `http://localhost:3000`.

### Build

```sh
npm run build
```

This writes minified HTML and plaintext files to `dist/`. To inspect readable,
pretty-printed HTML instead:

```sh
npm run build:pretty
```

### Project structure

```text
.
├── components/          # Shared Vue email components
├── emails/              # One .vue file per template
├── dist/                # Generated HTML and plaintext
├── maizzle.config.ts    # Build configuration
├── tailwind.css         # Tailwind / MailPace email preset
└── package.json
```

## A few technical notes

- Built with **Maizzle 6**, **Vue 3** and **Tailwind CSS 4**.
- CSS is inlined and purged, class names are made email-safe, and colors are
  converted to six-digit hex for compatibility.
- Buttons use Maizzle's `<Button>` component, which handles Outlook padding
  without VML.
- Images use the `<Img>` component and are served from
  `https://docs.mailpace.com/img/`. Update `url.base` in `maizzle.config.ts` to
  use your own asset host.
- The build runs in GitHub Actions, and fails if any template or plaintext
  output is missing.

## More documentation

- [Maizzle documentation](https://maizzle.com/docs)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [MailPace documentation](https://docs.mailpace.com)

## Issues and pull requests

Found a problem or have a template idea? Open an issue or pull request on
[GitHub](https://github.com/mailpace/templates), or email
[support@mailpace.com](mailto:support@mailpace.com).

## Want to send transactional email through an independent, privacy-focused and eco-friendly provider?

Sign up for an account at [MailPace](https://mailpace.com).

## License

This code is open-source software licensed under the [MIT license](https://opensource.org/licenses/MIT).

[license]: ./LICENSE
[license-shield]: https://img.shields.io/github/license/mailpace/templates.svg?style=flat-square&color=0e9f6e
[maizzle]: https://maizzle.com
[maizzle-shield]: https://img.shields.io/badge/Maizzle-6-0e9f6e.svg?style=flat-square
[tailwind]: https://tailwindcss.com
[tailwind-shield]: https://img.shields.io/badge/Tailwind_CSS-4-38bdf8.svg?style=flat-square
