import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

export default defineConfig({
  site: process.env.SITE_URL || 'https://inocuar-blond.vercel.app/',
  integrations: [sitemap()],
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
