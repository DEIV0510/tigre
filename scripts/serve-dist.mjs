// Servidor estático mínimo para revisar dist/ tal como quedará publicado:
// - Los mismos encabezados de seguridad y caché que producción (scripts/encabezados.mjs).
// - URLs limpias (/404 → 404.html), sin listado de carpetas, sin salir de dist/.
// - Brotli para texto.
// Uso: node scripts/serve-dist.mjs [puerto]   (por defecto 5741)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { REGLAS } from './encabezados.mjs';

const coincide = (regla, ruta) => (regla === '/*' ? true : regla.endsWith('/*') ? ruta.startsWith(regla.slice(0, -1)) : regla === ruta);
const comprimidos = new Map();
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.argv[2] || process.env.PORT || 5741);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};
http
  .createServer((req, res) => {
    const url = new URL(req.url || '/', 'http://localhost');
    let ruta;
    try { ruta = decodeURIComponent(url.pathname); } catch { res.writeHead(400).end(); return; }
    let file = path.join(root, ruta);
    if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    else if (!fs.existsSync(file) && fs.existsSync(`${file}.html`)) file = `${file}.html`;
    let status = 200;
    if (!fs.existsSync(file)) { file = path.join(root, '404.html'); status = 404; }
    const ext = path.extname(file);
    const body = fs.readFileSync(file);
    const headers = { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache' };
    for (const r of REGLAS) if (coincide(r.ruta, ruta) && (status === 200 || !r.encabezados['Cache-Control'])) Object.assign(headers, r.encabezados);
    if (process.env.SIN_ENCABEZADO) delete headers[process.env.SIN_ENCABEZADO];
    const comprimible = /\.(html|js|css|json|xml|txt|svg|webmanifest)$/.test(ext);
    if (comprimible && /\bbr\b/.test(req.headers['accept-encoding'] || '')) {
      const clave = `${file}:${fs.statSync(file).mtimeMs}`;
      if (!comprimidos.has(clave)) comprimidos.set(clave, zlib.brotliCompressSync(body));
      res.writeHead(status, { ...headers, 'Content-Encoding': 'br', Vary: 'Accept-Encoding' });
      res.end(comprimidos.get(clave));
    } else {
      res.writeHead(status, headers);
      res.end(body);
    }
  })
  .listen(port, () => console.log(`Tigre Tattoo Supply → http://localhost:${port}/`));
