import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import vercel from '@astrojs/vercel';
import { readFileSync, readdirSync } from 'node:fs';

// Blog yazılarının sitemap'teki lastmod tarihi: varsa güncelleme, yoksa yayın tarihi.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const lastmod = Object.fromEntries(
  readdirSync(blogDir).filter((f) => f.endsWith('.mdx')).map((f) => {
    const md = readFileSync(new URL(f, blogDir), 'utf8');
    const d = (md.match(/^updated: ['"]?(\d{4}-\d\d-\d\d)/m) ?? md.match(/^date: ['"]?(\d{4}-\d\d-\d\d)/m))?.[1];
    return [`/blog/${f.replace('.mdx', '')}`, d];
  }),
);

export default defineConfig({
  site: 'https://lupusveteriner.com',
  trailingSlash: 'never',
  build: { format: 'directory' },
  // Sayfalar statik üretilir; yalnızca /keystatic yönetim paneli sunucuda çalışır.
  adapter: vercel(),
  integrations: [
    mdx(),
    react(),
    keystatic(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/keystatic'),
      serialize: (item) => {
        const d = lastmod[new URL(item.url).pathname.replace(/\/$/, '')];
        return d ? { ...item, lastmod: d } : item;
      },
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
