import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Domínio do site: defina SITE_URL (ex.: https://seudominio.com.br) ou deixe o
// Netlify fornecer a variável URL durante o build. Sem domínio, canonical,
// sitemap e robots com Sitemap são omitidos em vez de apontar para um endereço inventado.
const site = process.env.SITE_URL || process.env.URL || undefined;

export default defineConfig({
  site,
  output: 'static',
  compressHTML: true,
  integrations: site ? [sitemap()] : [],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'auto' },
});
