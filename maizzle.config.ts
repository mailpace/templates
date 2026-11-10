import { defineConfig } from '@maizzle/framework'

/**
 * Maizzle configuration.
 *
 * The production defaults (CSS inlining, purging, safe class names,
 * shorthand and HTML formatting) are already enabled. The `build`
 * script adds `--minify` on top for the smallest possible output.
 */
export default defineConfig({
  content: ['emails/**/*.vue'],
  output: {
    path: 'dist',
  },
  plaintext: true,
  url: {
    base: {
      url: 'https://docs.mailpace.com/img/',
      tags: ['img'],
    },
  },
})
