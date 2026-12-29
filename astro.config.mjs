import mdx from '@astrojs/mdx'
import svelte from '@astrojs/svelte'
import { defineConfig, fontProviders } from 'astro/config'

const font = (name, cssVariable, weights, fallbacks) => ({
  provider: fontProviders.google(),
  name,
  cssVariable,
  weights,
  styles: ['normal'],
  subsets: ['latin', 'latin-ext'],
  fallbacks,
})

export default defineConfig({
  integrations: [mdx(), svelte()],
  i18n: { locales: ['en', 'tok'], defaultLocale: 'en' },
  fonts: [
    font('Gabarito', '--font-heading', [500, 700], ['sans-serif']),
    font('JetBrains Mono', '--font-mono', [400, 600], ['monospace']),
    font('Nunito Sans', '--font-body', [400, 700], ['sans-serif']),
  ],
})
