import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Always the public domain. Never derive this from VERCEL_* variables: they resolve
// to the *.vercel.app host, which makes Google index the site under "Vercel".
const siteUrl = 'https://www.masterlankatravels.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  integrations: [sitemap()],
  trailingSlash: 'always',
  devToolbar: {
    enabled: false,
  },
});
