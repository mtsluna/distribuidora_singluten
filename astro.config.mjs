// @ts-check
import { readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { construirLastmod } from './src/lib/lastmod.mjs';

const SITE = 'https://www.distribuidorasingluten.com.ar';

const slugsDe = carpeta => readdirSync(`./src/content/${carpeta}`)
  .filter(f => f.endsWith('.yaml'))
  .map(f => f.replace(/\.yaml$/, ''));

const lastmod = construirLastmod(slugsDe('categorias'), slugsDe('marcas'), slugsDe('guias'));

// https://astro.build/config
export default defineConfig({
  site: SITE,
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [
    sitemap({
      // /llms.txt y /buscador.json no son páginas del sitio: no van al sitemap.
      filter: url => !/\/(llms\.txt|buscador\.json)$/.test(url),
      serialize(item) {
        const { pathname } = new URL(item.url);
        const fecha = lastmod.get(pathname);
        if (fecha) item.lastmod = fecha.toISOString();
        return item;
      }
    })
  ]
});
