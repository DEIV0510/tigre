// Verificación de la página compilada (dist/):
//   1. Anclas internas (#...) apuntan a un id que existe.
//   2. Enlaces de WhatsApp: número oficial y mensaje decodificado (se listan).
//   3. Enlaces externos: responden (redes, Maps).
//   4. Enlaces target=_blank llevan rel="noopener noreferrer".
//   5. No hay secretos en dist/ ni en el código (claves, tokens, contraseñas).
//   6. Cabeceras de seguridad del servidor local (que replica producción), si está corriendo.
// Uso: node scripts/verificar.mjs [url-local]
import fs from 'node:fs';
import path from 'node:path';

const URL_LOCAL = process.argv[2] || 'http://localhost:5741/';
const WA = '573022390333';
let fallos = 0;
const ok = (m) => console.log(`  ✓ ${m}`);
const mal = (m) => { fallos++; console.log(`  ✗ ${m}`); };

const html = fs.readFileSync('dist/index.html', 'utf8');
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const enlaces = [...html.matchAll(/<a\b([^>]*)>/g)].map((m) => {
  const a = m[1];
  return { href: (a.match(/href="([^"]*)"/) || [])[1] || '', blank: /target="_blank"/.test(a), rel: (a.match(/rel="([^"]*)"/) || [])[1] || '' };
});

console.log('\n1. Anclas internas');
for (const e of enlaces.filter((e) => e.href.startsWith('#'))) {
  if (e.href === '#') mal('enlace vacío «#»');
  else if (!ids.has(e.href.slice(1))) mal(`${e.href} no existe`);
}
ok(`${enlaces.filter((e) => e.href.startsWith('#')).length} anclas revisadas`);

console.log('\n2. WhatsApp');
const mensajes = new Map();
for (const e of enlaces.filter((e) => e.href.includes('wa.me'))) {
  const u = new URL(e.href.replace(/&amp;/g, '&'));
  if (u.pathname !== `/${WA}`) mal(`número distinto: ${u.pathname}`);
  const t = u.searchParams.get('text') || '';
  mensajes.set(t, (mensajes.get(t) || 0) + 1);
}
for (const [t, n] of mensajes) ok(`(${n}×) «${t}»`);

console.log('\n3. target=_blank con rel seguro');
const inseguros = enlaces.filter((e) => e.blank && !/noopener/.test(e.rel));
inseguros.length ? inseguros.forEach((e) => mal(`sin noopener: ${e.href}`)) : ok(`${enlaces.filter((e) => e.blank).length} enlaces externos con noopener`);

console.log('\n4. Enlaces externos responden');
const externos = [...new Set(enlaces.map((e) => e.href.replace(/&amp;/g, '&')).filter((h) => /^https?:/.test(h) && !h.includes('wa.me')))];
externos.push(`https://wa.me/${WA}`);
for (const h of externos) {
  try {
    const r = await fetch(h, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (verificador de enlaces)' } });
    (r.status < 400 ? ok : mal)(`${r.status} ${h.slice(0, 110)}`);
  } catch (e) {
    mal(`sin respuesta: ${h} (${e.message})`);
  }
}

console.log('\n5. Secretos');
const patrones = [/sk_(live|test)_[0-9a-zA-Z]{10,}/, /AIza[0-9A-Za-z_-]{30,}/, /ghp_[0-9A-Za-z]{30,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /(api[_-]?key|secret|password|contraseña|token)\s*[:=]\s*['"][^'"]{8,}/i];
const revisar = [];
(function rec(dir) {
  for (const f of fs.readdirSync(dir)) {
    if (['node_modules', '.git', '_material', 'qa-salida', '.astro'].includes(f)) continue;
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) rec(p);
    else if (/\.(html|js|mjs|ts|astro|json|css|txt|xml|md|webmanifest)$/.test(f) && st.size < 2e6) revisar.push(p);
  }
})('.');
let hallados = 0;
for (const p of revisar) {
  const s = fs.readFileSync(p, 'utf8');
  for (const re of patrones) if (re.test(s)) { hallados++; mal(`posible secreto en ${p} (${re})`); }
}
if (!hallados) ok(`${revisar.length} archivos sin claves ni tokens`);
if (fs.existsSync('.env')) mal('.env existe (no debe subirse)');

console.log('\n6. Cabeceras del servidor local');
try {
  const r = await fetch(URL_LOCAL);
  const req = ['strict-transport-security', 'x-content-type-options', 'x-frame-options', 'content-security-policy', 'referrer-policy', 'permissions-policy', 'cross-origin-resource-policy'];
  for (const h of req) (r.headers.get(h) ? ok : mal)(`${h}: ${(r.headers.get(h) || 'FALTA').slice(0, 90)}`);
  const cuerpo = await r.text();
  (cuerpo.includes('http-equiv="Content-Security-Policy"') ? ok : mal)('CSP con huellas en <meta>');
  const r404 = await fetch(new URL('/no-existe', URL_LOCAL));
  (r404.status === 404 ? ok : mal)(`ruta inexistente → ${r404.status}`);
  const rDir = await fetch(new URL('/_astro/', URL_LOCAL));
  (rDir.status === 404 ? ok : mal)(`listado de carpetas /_astro/ → ${rDir.status}`);
  const rSalir = await fetch(new URL('/..%2fpackage.json', URL_LOCAL));
  (rSalir.status >= 400 ? ok : mal)(`salir de dist (../package.json) → ${rSalir.status}`);
} catch {
  console.log('  (servidor local apagado: npm run preview)');
}

console.log(fallos ? `\n${fallos} problema(s).` : '\nTodo en orden.');
process.exit(fallos ? 1 : 0);
