import { defineConfig } from 'astro/config';

// Dominio público: no se inventa. Sale de SITE_URL (definido al compilar) o del dominio de
// producción que entrega Vercel durante el build. Sin dominio no hay canonical absoluto, og:url
// ni sitemap con URLs (ver docs/PENDIENTES.md).
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL || (vercel ? `https://${vercel}` : undefined);

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'file',
    // CSS en línea: una petición bloqueante menos (la CSP lleva su huella).
    inlineStylesheets: 'always',
  },
  scopedStyleStrategy: 'class',
  compressHTML: true,
  devToolbar: { enabled: false },
  server: { port: 5740, host: true },
  image: {
    // Calidad por defecto para las fotos (AVIF/WebP).
    service: { entrypoint: 'astro/assets/services/sharp', config: { limitInputPixels: false } },
  },
});
