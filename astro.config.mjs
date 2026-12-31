import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://www.korporatlygroup.com',
  integrations: [tailwind()],
});
