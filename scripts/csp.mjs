// Política de seguridad de contenido (CSP) de cada página, escrita al compilar.
// Calcula el SHA-256 de cada <script> y <style> en línea y pone un
// <meta http-equiv="Content-Security-Policy"> justo después del <meta charset>.
// Así solo corre el código propio: ni scripts inyectados, ni de otros dominios, ni eval,
// ni estilos en línea que no estén en la página publicada.
// Los <script type="application/ld+json"> son datos, no se ejecutan: no llevan hash.
// Uso: node scripts/csp.mjs   (después de astro build; lo llama npm run build)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const DIST = 'dist';
const sha = (s) => `'sha256-${crypto.createHash('sha256').update(s, 'utf8').digest('base64')}'`;

export const FRAME_SRC = ['https://www.google.com', 'https://maps.google.com'];

const paginas = [];
(function recorrer(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) recorrer(p);
    else if (f.endsWith('.html')) paginas.push(p);
  }
})(DIST);

for (const archivo of paginas) {
  let html = fs.readFileSync(archivo, 'utf8');
  if (html.includes('http-equiv="Content-Security-Policy"')) throw new Error(`${archivo} ya tiene CSP`);
  if (/\sstyle="/i.test(html)) throw new Error(`${archivo}: hay atributos style="" (la CSP los bloquearía)`);
  const scripts = [];
  for (const [, attrs, cuerpo] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attrs)) continue;
    if (/type="?application\/(ld\+)?json/.test(attrs)) continue;
    scripts.push(sha(cuerpo));
  }
  const estilos = [];
  for (const [, cuerpo] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) estilos.push(sha(cuerpo));

  const politica = [
    "default-src 'self'",
    `script-src 'self' ${scripts.join(' ')}`.trim(),
    `style-src 'self' ${estilos.join(' ')}`.trim(),
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "media-src 'none'",
    `frame-src ${FRAME_SRC.join(' ')}`,
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    // El JS del sitio no escribe HTML como texto: cualquier innerHTML/eval queda bloqueado.
    "require-trusted-types-for 'script'",
    "trusted-types 'none'",
  ].join('; ');
  const meta = `<meta http-equiv="Content-Security-Policy" content="${politica}">`;
  html = html.replace(/<meta charset="utf-8"\s*\/?>/i, (m) => m + meta);
  if (!html.includes(meta)) throw new Error(`${archivo}: no se encontró <meta charset>`);
  fs.writeFileSync(archivo, html);
  console.log(`CSP → ${path.relative(DIST, archivo)} (${scripts.length} scripts, ${estilos.length} estilos en línea)`);
}
