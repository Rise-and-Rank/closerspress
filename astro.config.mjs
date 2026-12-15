import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
// Astro 5: pages are prerendered by default; routes that opt out
// (export const prerender = false) run on the Cloudflare Worker.
export default defineConfig({
  integrations: [tailwind()],
  adapter: cloudflare(),
});
