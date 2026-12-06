import { defineConfig } from 'astro/config';
import { nordLight } from './src/styles/nord-light.ts';

export default defineConfig({
  site: 'https://michaellan.dev',
  markdown: {
    shikiConfig: {
      theme: nordLight,
      wrap: false,
    },
  },
});
