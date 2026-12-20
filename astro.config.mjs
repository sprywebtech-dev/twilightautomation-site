// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import fs from 'node:fs';

// Redirects from the WordPress site (WordPress itself redirected the short service URLs used in its menu).
const redirects = {
  '/electrical-engineering/': '/services/electrical-engineering/',
  '/plc-hmi-programming/': '/services/plc-hmi-programming/',
  '/troubleshooting-support/': '/services/troubleshooting-support/',
  '/cad-services/': '/services/cad-services/',
  '/category/electrical-engineering-automation/': '/articles/electrical-engineering-automation/',
  '/blog/': '/articles/',
  // Unpublished draft post: send visitors to the articles list until it is published.
  '/making-the-business-case-for-automation-how-to-calculate-roi-for-your-next-project/': '/articles/',
};

/**
 * Writes every entry of `redirects` into dist/_redirects as a real 301 for Cloudflare, after the
 * hand-written rules copied from public/_redirects. Astro's own redirect pages (meta refresh)
 * stay as a fallback and keep the redirects working in `astro dev`.
 */
function cloudflareRedirects() {
  return {
    name: 'cloudflare-redirects',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const file = new URL('_redirects', dir);
        const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trimEnd() : '';
        const lines = ['', '# Generated at build time from `redirects` in astro.config.mjs'];
        for (const [from, to] of Object.entries(redirects)) {
          lines.push(`${from}  ${to}  301`);
          if (from.endsWith('/')) lines.push(`${from.slice(0, -1)}  ${to}  301`);
        }
        fs.writeFileSync(file, `${existing}\n${lines.join('\n')}\n`);
      },
    },
  };
}

// Pages that should stay out of search.
const NOINDEX = ['/thank-you/', '/404'];

export default defineConfig({
  site: 'https://twilightautomation.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects,
  integrations: [
    mdx(),
    cloudflareRedirects(),
    sitemap({
      filter: (page) => !NOINDEX.some((p) => page.includes(p)) && !Object.keys(redirects).some((r) => page.endsWith(r)),
    }),
  ],
});
