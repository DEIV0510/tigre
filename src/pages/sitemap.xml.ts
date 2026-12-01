import type { APIRoute } from 'astro';

// Una sola página pública. Sin dominio configurado (SITE_URL / Vercel) el sitemap queda vacío
// en vez de llevar URLs relativas, que no son válidas.
export const GET: APIRoute = ({ site }) => {
  const hoy = new Date().toISOString().slice(0, 10);
  const urls = site ? [`  <url><loc>${new URL('/', site).href}</loc><lastmod>${hoy}</lastmod></url>`] : [];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
