import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { headingIds } from './src/plugins/heading-ids.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://alkiory.com',

  // Forzar output deterministico: cada pagina se emite como
  // dist/<lang>/<path>/index.html (terminado en /). Esto es crítico
  // porque nginx decide qué servir segun la URL exacta y sin
  // trailingSlash el output puede variar entre builds.
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: true,
      strategy: 'pathname',
    },
  },

  // Las colecciones (blog, work) se declaran en
  // `src/content.config.ts` con el Content Layer API (loaders).
  // En Astro 6 ya no se usa la opción `collections` en astro.config.

  // Astro no agrega `id` a los encabezados Markdown, y el índice de
  // la bitácora necesita anclas profundas. El plugin usa el mismo
  // slugger que `src/lib/toc.ts`, así que los enlaces del rail y los
  // `id` renderizados siempre coinciden.
  markdown: {
    rehypePlugins: [headingIds],
  },

  integrations: [
    sitemap({
      // Tag pages are navigational and often thin; keep them out of the
      // sitemap. The root URL is a redirect to /en/.
      filter: (page) =>
        page !== 'https://alkiory.com/' && !page.includes('/blog/tag/'),
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
        },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
