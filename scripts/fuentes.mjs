// Fuentes autoalojadas (ninguna petición a Google Fonts):
//   · Archivo condensada (ancho 62) 700–900: titulares.
//   · Archivo normal (ancho 100) 300–700: textos, menú y botones.
// Se recorta a los glifos del español que usa el sitio y se guarda con hash en el nombre
// (caché inmutable) en public/fonts/. Escribe src/styles/fuentes.css y src/data/fuentes.json.
// Uso: node scripts/fuentes.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import subsetFont from 'subset-font';

const OUT = 'public/fonts';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

let chars = '';
for (let c = 0x20; c <= 0x7e; c++) chars += String.fromCharCode(c);
for (let c = 0xa0; c <= 0xff; c++) chars += String.fromCharCode(c);
chars += [0x2013, 0x2014, 0x2018, 0x2019, 0x201c, 0x201d, 0x2026, 0x2022, 0x2192, 0x2190, 0x2197, 0x2193, 0x2212, 0x00b7, 0x2116].map((c) => String.fromCharCode(c)).join('');

const SRC = fs.readFileSync('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2');
const hash = (b) => crypto.createHash('md5').update(b).digest('hex').slice(0, 8);

async function build(nombre, ejes) {
  const out = await subsetFont(SRC, chars, { targetFormat: 'woff2', variationAxes: ejes });
  const archivo = `${nombre}.${hash(out)}.woff2`;
  fs.writeFileSync(path.join(OUT, archivo), out);
  console.log(`${archivo}: ${(out.length / 1024).toFixed(1)} KB`);
  return `/fonts/${archivo}`;
}

const display = await build('archivo-condensada', { wdth: 62, wght: { min: 700, max: 900 } });
const texto = await build('archivo', { wdth: 100, wght: { min: 300, max: 700 } });

const css = `/* Generado por scripts/fuentes.mjs — no editar a mano. */
@font-face {
  font-family: 'Archivo Condensada';
  src: url('${display}') format('woff2');
  font-weight: 700 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Archivo';
  src: url('${texto}') format('woff2');
  font-weight: 300 700;
  font-style: normal;
  font-display: swap;
}
/* Respaldos con métricas parecidas mientras llega la fuente (menos salto de texto). */
@font-face {
  font-family: 'Condensada Respaldo';
  src: local('Arial Narrow Bold'), local('ArialNarrow-Bold'), local('Roboto Condensed Bold'), local('Arial Bold');
  font-weight: 700 900;
  size-adjust: 92%;
}
@font-face {
  font-family: 'Texto Respaldo';
  src: local('Arial'), local('Helvetica'), local('Roboto');
  size-adjust: 102%;
}
`;
fs.mkdirSync('src/styles', { recursive: true });
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/styles/fuentes.css', css);
fs.writeFileSync('src/data/fuentes.json', JSON.stringify({ display, texto }, null, 2) + '\n');
