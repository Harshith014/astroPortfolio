// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://harshith014.github.io',
  base: '/astroPortfolio',
  output: 'static',
  vite: {
    // @tailwindcss/vite resolves hoisted vite@8 types while Astro 5 uses vite@6
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
