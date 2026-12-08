import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.youvngprcuts.com',
  // Pages stay static. Only /api/google-reviews runs on demand (as a Vercel function).
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/api/') })],
  env: {
    schema: {
      // Set these in Vercel → Project → Settings → Environment Variables (and in .env for local dev)
      GOOGLE_PLACES_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      GOOGLE_PLACE_ID:       envField.string({ context: 'server', access: 'secret', optional: true }),
      // Local dev only: set to "1" to return sample reviews without calling Google
      GOOGLE_REVIEWS_MOCK:   envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
