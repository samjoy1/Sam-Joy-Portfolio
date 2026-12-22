import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://samjoy.co.uk',
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Bagel Fat One',
      cssVariable: '--font-display',
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial Rounded MT Bold', 'Arial Black', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Albert Sans',
      cssVariable: '--font-body',
      weights: [500, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
  ],
});
