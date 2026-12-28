// Prepara las imágenes del sitio a partir del material original (carpeta _material, fuera de git):
//   · Logo oficial: se rasteriza el PDF de CorelDRAW con fondo transparente (pdftocairo -transp),
//     se recorta a su caja y se guarda tal cual (sin redibujar ni cambiar colores).
//   · Íconos (favicon, apple-touch, manifest) e imagen para redes (og.jpg) con ese logo.
//   · Fotos reales del Instagram @tigretattoosupply: se corrige la orientación, se quitan los
//     metadatos y se dejan a 1600 px de ancho máximo en src/assets/fotos. Astro genera luego
//     las versiones AVIF/WebP por ancho al compilar.
// Uso: npm run imagenes
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const MATERIAL = '_material';
const NEGRO = { r: 10, g: 10, b: 10, alpha: 1 };
const POPPLER = process.env.POPPLER_BIN || 'C:/Users/Lenovo/AppData/Local/poppler/poppler-24.08.0/Library/bin';

fs.mkdirSync('src/assets/marca', { recursive: true });
fs.mkdirSync('src/assets/fotos', { recursive: true });

// ---------- Logo ----------
const logoPng = path.join(MATERIAL, 'logo-recorte.png');
if (!fs.existsSync(logoPng)) {
  const base = path.join(MATERIAL, 'logo-300-transp');
  execFileSync(path.join(POPPLER, 'pdftocairo'), ['-png', '-transp', '-r', '300', '-singlefile', path.join(MATERIAL, 'logo-tigre.pdf'), base]);
  const { info } = await sharp(`${base}.png`).trim({ threshold: 0 }).toFile(logoPng);
  console.log('logo recortado', info.width, info.height);
}
const logo = sharp(logoPng);
const { width: LW } = await logo.metadata();

// Fuente para Astro (genera tamaños con hash al compilar).
await sharp(logoPng).resize(1200).webp({ quality: 92, alphaQuality: 100, effort: 6 }).toFile('src/assets/marca/logo-tigre.webp');

// Logo sobre negro, cuadrado y con aire: íconos.
async function iconoCuadrado(lado, margen, salida) {
  const interior = Math.round(lado * (1 - margen * 2));
  const capa = await sharp(logoPng).resize(interior).png().toBuffer();
  await sharp({ create: { width: lado, height: lado, channels: 4, background: NEGRO } })
    .composite([{ input: capa, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(salida);
}
await iconoCuadrado(180, 0.06, 'public/apple-touch-icon.png');
await iconoCuadrado(192, 0.1, 'public/icon-192.png');
await iconoCuadrado(512, 0.1, 'public/icon-512.png');

// Favicon: el logo redondo completo con fondo transparente (sin recortar ni redibujar). Lanczos y
// un enfoque leve: a 16–48 px el logo es muy detallado y sin enfoque queda como una mancha.
const favicon = (lado) => sharp(logoPng).resize(lado, lado, { kernel: 'lanczos3' }).sharpen({ sigma: 0.6, m1: 0.6, m2: 1.2 }).png({ compressionLevel: 9 }).toBuffer();
const [fav16, fav32, fav48] = await Promise.all([16, 32, 48].map(favicon));
fs.writeFileSync('public/favicon-32.png', fav32);
// favicon.ico con PNG incrustados (formato ICO estándar), para quien lo pida por defecto.
function ico(pngs) {
  const cab = Buffer.alloc(6);
  cab.writeUInt16LE(0, 0);
  cab.writeUInt16LE(1, 2);
  cab.writeUInt16LE(pngs.length, 4);
  const entradas = [];
  let offset = 6 + 16 * pngs.length;
  for (const { lado, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(lado >= 256 ? 0 : lado, 0);
    e.writeUInt8(lado >= 256 ? 0 : lado, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    entradas.push(e);
  }
  return Buffer.concat([cab, ...entradas, ...pngs.map((p) => p.buf)]);
}
fs.writeFileSync('public/favicon.ico', ico([{ lado: 16, buf: fav16 }, { lado: 32, buf: fav32 }, { lado: 48, buf: fav48 }]));

// ---------- Fotos reales (Instagram del negocio) ----------
// Se descartaron las que muestran nombre y fecha de un cliente (lettering «Sebastián 20-09-2026»).
const FOTOS = [
  { id: 'media-manga', src: 'instagram/DTn7tUOGOGp-1.jpg' },
  { id: 'ornamental-flores', src: 'instagram/DgX1f7UFCOI-2.jpg' },
  { id: 'piercing-ombligo', src: 'instagram/DfmzgDRAYwe-1.jpg' },
  { id: 'retrato-mascota', src: 'instagram/DUey2ZxjhMh-1.jpg' },
  { id: 'lettering-mano', src: 'instagram/DfLCq3fGNc9-2.jpg' },
  { id: 'alas-antebrazo', src: 'instagram/DfmzEyJlGD--2.jpg' },
].map((f) => ({ ...f, carpeta: f.id.startsWith('piercing') ? 'piercings' : 'tatuajes' }));

// Fotos que mandó el cliente por WhatsApp (2026-12-02), en _material/whatsapp/wa-NN.jpg.
// Las de piercing de pezón (wa-05, 10, 19) y la del tatuaje con nombre y fecha (wa-23) se
// publican con la zona tapada (más abajo, TAPADAS). Fuera: wa-04 y wa-09 (el mismo piercing que
// wa-05 y wa-10, desde otro ángulo) y repetidas o menos claras (wa-06, 26, 29, 33).
const WA = [
  // Tatuajes
  ['tatuajes', 'lettering-columna', 7],
  ['tatuajes', 'fine-line-pareja', 12],
  ['tatuajes', 'mariposas-costillas', 13],
  ['tatuajes', 'cerezo-cuello', 18],
  ['tatuajes', 'lettering-blessed', 20],
  ['tatuajes', 'fine-line-planetas', 21],
  ['tatuajes', 'flores-costado', 27],
  ['tatuajes', 'cuello-palomas', 32],
  // Micro dermal (lo más pedido según el cliente)
  ['piercings', 'dermal-espalda-baja', 3],
  ['piercings', 'dermal-pomulo', 31],
  ['piercings', 'dermal-pomulo-hombre', 28],
  // Otras perforaciones
  ['piercings', 'nostril-estrella', 2],
  ['piercings', 'nostril-aro', 25],
  ['piercings', 'septum-medusa', 17],
  ['piercings', 'ceja-labret', 16],
  ['piercings', 'labret', 30],
  ['piercings', 'lengua', 22],
  ['piercings', 'industrial', 11],
  ['piercings', 'ombligo', 24],
  // Perfumes
  ['perfumes', 'perfume-dolce-gabbana', 1],
  ['perfumes', 'perfume-game-of-spades', 8],
  ['perfumes', 'perfume-la-vie-est-belle', 14],
  ['perfumes', 'perfume-hawas', 15],
];
for (const [carpeta, id, n] of WA) FOTOS.push({ carpeta, id, src: `whatsapp/wa-${String(n).padStart(2, '0')}.jpg` });

for (const f of FOTOS) {
  fs.mkdirSync(`src/assets/fotos/${f.carpeta}`, { recursive: true });
  const salida = `src/assets/fotos/${f.carpeta}/${f.id}.jpg`;
  const info = await sharp(path.join(MATERIAL, f.src))
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(salida);
  console.log(`${salida}: ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}

// ---------- Fotos con una zona tapada (pedido del cliente, 2026-12-02) ----------
// · Piercing de pezón: una elipse negra tapa el pezón; la joya queda a la vista.
// · Tatuaje con nombre y fecha de una persona: una franja negra tapa el texto.
// Relleno opaco, no desenfoque (no se puede revertir), y se aplica sobre el original antes de
// guardar: lo tapado no llega al repositorio. Medidas en píxeles del original (720×1280).
const TAPADAS = [
  { carpeta: 'piercings', id: 'pezon-barra', n: 5, elipses: [[394, 565, 33, 36]] },
  { carpeta: 'piercings', id: 'pezon-corazones', n: 10, elipses: [[351, 547, 35, 37]] },
  { carpeta: 'piercings', id: 'pezon-ombligo', n: 19, elipses: [[363, 575, 27, 30]] },
  { carpeta: 'tatuajes', id: 'manos-fine-line', n: 23, rects: [[281, 566, 149, 80]] },
];
for (const t of TAPADAS) {
  const src = path.join(MATERIAL, `whatsapp/wa-${String(t.n).padStart(2, '0')}.jpg`);
  const base = sharp(src).rotate();
  const { width, height } = await base.metadata();
  const formas = [
    ...(t.elipses || []).map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`),
    ...(t.rects || []).map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`),
  ].join('');
  const capa = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><g fill="#0A0A0A">${formas}</g></svg>`);
  const tapada = await base.composite([{ input: capa, left: 0, top: 0 }]).png().toBuffer();
  fs.mkdirSync(`src/assets/fotos/${t.carpeta}`, { recursive: true });
  const salida = `src/assets/fotos/${t.carpeta}/${t.id}.jpg`;
  const info = await sharp(tapada)
    .resize({ width: 1600, withoutEnlargement: true })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(salida);
  console.log(`${salida} (tapada): ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}

// ---------- Tienda: fotos de producto que mandó el cliente (2026-12-03) ----------
// En _material/dic03/d-NN.jpg (copias de Desktop/tigre). Se recortan a 3:4 (el formato de las
// tarjetas) con el punto de interés en [x, y] (0–1) y se dejan a 1200 px de ancho máximo.
// d-01 a d-14: joyería y gorras (d-03 es copia exacta de d-02). d-15 a d-41: insumos.
const TIENDA = [
  // Insumos para tatuadores
  ['vice-colors', 15], ['cartuchos', 16], ['agujas-punteras', 17], ['impresora-yilong', 28],
  ['papel-spirit', 38], ['stencil-royal-three', 30], ['proton-gel', 18], ['guantes-nitrilo', 25],
  ['dermalplus', 23], ['piel-sintetica', 24], ['tktx-tattoonumb', 26], ['bactine-max', 27],
  ['skum', 41], ['ixoye-foam', 22], ['orange-soap', 39], ['locion-rck', 32], ['aloe-ink', 19],
  ['cocoa-cream', 37], ['tropical-cream', 36], ['a-d', 33], ['mixer-perpetual', 35],
  ['proton-cristal-blue', 40], ['k10-superficies', 31], ['frascos-lavadores', 29], ['panos-scott', 34],
  ['gafas-clip-polarizado', 20], ['filtro-polarizador', 21],
  // Joyería para piercing
  ['clicker-filigrana', 1, 0.5, 0.5], ['clicker-abanico', 2, 0.5, 0.5], ['clicker-dorado', 11, 0.5, 0.7],
  ['barra-dorada', 4, 0.5, 0], ['barra-flores', 14, 0.5, 0.34], ['nostril-dorado', 5, 0.5, 0.17],
  ['barras-curvas', 6, 0.5, 0.74], ['herraduras', 7, 0.5, 0.3], ['argollas', 8, 0.5, 0.3],
  // Gorras
  ['gorras-visera-plana', 9, 0.5, 0.25], ['gorras-47', 10, 0.5, 0.78], ['gorras-monastery', 12, 0.5, 0.5],
  ['gorras-monograma', 13, 0.5, 0.95],
];
// ---------- Ropa: camisetas, buzos y buzos con capucha (cliente, 2026-12-14) ----------
// En _material/dic15/r-NN.jpg (copias de Desktop/tigre, en el orden en que llegaron por WhatsApp).
// Fotos verticales 9:16 sobre una alfombra gris; la prenda queda en el centro. Se recorta a 3:4 con
// el punto de interés en [x, y] (0–1; y desplaza la caja hacia arriba o abajo).
const ROPA = [
  // Camisetas
  ['camiseta-angel', 1, 0.5, 0.42], ['camiseta-saints', 2, 0.5, 0.56], ['camiseta-never-abandon', 3, 0.5, 0.5],
  ['camiseta-angel-demonio', 4, 0.5, 0.36], ['camiseta-freedom', 5, 0.5, 0.62], ['camiseta-blessed', 6, 0.5, 0.46],
  ['camiseta-trust-the-journey', 7, 0.5, 0.56],
  // Buzos
  ['buzo-faith', 8, 0.5, 0.2], ['buzo-rojo-cruz', 9, 0.5, 0.48], ['buzo-rojo-letras', 10, 0.5, 0.4],
  // Buzos con capucha
  ['capucha-oppression', 11, 0.5, 0.4], ['capucha-mystic', 12, 0.5, 0.7], ['capucha-blessed-by-chaos', 13, 0.5, 0.14],
  ['capucha-angels', 14, 0.5, 0.14], ['capucha-monja', 15, 0.5, 0.06],
];
const fuentesTienda = [
  ...TIENDA.map(([id, n, px, py]) => [id, path.join(MATERIAL, `dic03/d-${String(n).padStart(2, '0')}.jpg`), px, py]),
  ...ROPA.map(([id, n, px, py]) => [id, path.join(MATERIAL, `dic15/r-${String(n).padStart(2, '0')}.jpg`), px, py]),
];
fs.mkdirSync('src/assets/fotos/tienda', { recursive: true });
for (const [id, src, px = 0.5, py = 0.5] of fuentesTienda) {
  const girada = await sharp(src).rotate().toBuffer();
  const { width: W, height: H } = await sharp(girada).metadata();
  // Caja 3:4 lo más grande posible dentro de la foto, desplazada según [px, py].
  const w = Math.min(W, Math.round((H * 3) / 4));
  const h = Math.min(H, Math.round((w * 4) / 3));
  const left = Math.round((W - w) * px);
  const top = Math.round((H - h) * py);
  const salida = `src/assets/fotos/tienda/${id}.jpg`;
  const info = await sharp(girada)
    .extract({ left, top, width: w, height: h })
    .resize({ width: 1200, withoutEnlargement: true })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(salida);
  console.log(`${salida}: ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}

// ---------- Accesorios 420: cueros y blones, candelas, armadores y bongs (cliente, 2026-12-28) ----------
// En _material/dic28/a-NN.jpg (copias de Desktop/tigre, en el orden de llegada). Hay fotos
// horizontales (1280×720) con 2 o 3 productos: de cada una salen tantas tarjetas como productos, con
// un recorte 3:4 centrado en cada uno. [id, foto, cx, cy, escala]: cx y cy = centro del recorte (0–1
// de la foto) y escala = tamaño de la caja respecto a la más grande que cabe (1 = toda).
const ACC = [
  // Cueros y blones
  ['cueros-tusi-mango', 2, 0.5, 0.43, 0.85],
  ['cueros-ocb-organico', 3, 0.27, 0.5, 1], ['cueros-ocb-premium-filtros', 3, 0.685, 0.5, 1],
  ['cueros-raw-black', 4, 0.29, 0.5, 1], ['cueros-raw-classic', 7, 0.5, 0.46, 1],
  ['cueros-gorilla-lila', 5, 0.221, 0.52, 0.75], ['cueros-gorilla-fucsia', 5, 0.521, 0.52, 0.75],
  ['cueros-gorilla-verde', 5, 0.8125, 0.52, 0.75],
  ['cueros-ocb-premium', 9, 0.275, 0.5, 1], ['cueros-ocb-canamo', 9, 0.685, 0.5, 1],
  ['blones-salpicon', 6, 0.5, 0.43, 1], ['blunt-wrap-platinum', 8, 0.5, 0.41, 1],
  // Candelas
  ['candelas-clipper', 10, 0.5, 0.49, 1], ['candela-revolver', 11, 0.47, 0.45, 0.9],
  ['candela-dorada', 12, 0.211, 0.5, 0.72], ['candela-renault', 12, 0.49, 0.5, 0.8],
  ['candela-iron-man', 12, 0.795, 0.5, 0.72],
  // Armadores y bongs
  ['armadores', 13, 0.5, 0.47, 1], ['bong-mario', 14, 0.5, 0.42, 1], ['bong-kuromi', 15, 0.5, 0.485, 1],
  ['bong-calavera', 16, 0.5, 0.39, 1],
  // Vapes (a-01: cinco cajas en fila; un recorte por caja, de izquierda a derecha)
  ['vape-ulit', 1, 0.273, 0.445, 0.62], ['vape-nexa', 1, 0.422, 0.46, 0.62], ['vape-flavor-beast', 1, 0.551, 0.48, 0.62],
  ['vape-pacha-mama', 1, 0.695, 0.5, 0.62], ['vape-dojo', 1, 0.852, 0.543, 0.62],
];
for (const [id, n, cx, cy, escala] of ACC) {
  const src = path.join(MATERIAL, `dic28/a-${String(n).padStart(2, '0')}.jpg`);
  const girada = await sharp(src).rotate().toBuffer();
  const { width: W, height: H } = await sharp(girada).metadata();
  const w0 = Math.min(W, Math.round((H * 3) / 4));
  const w = Math.round(w0 * escala);
  const h = Math.round((w * 4) / 3);
  const left = Math.max(0, Math.min(W - w, Math.round(cx * W - w / 2)));
  const top = Math.max(0, Math.min(H - h, Math.round(cy * H - h / 2)));
  const salida = `src/assets/fotos/tienda/${id}.jpg`;
  const info = await sharp(girada)
    .extract({ left, top, width: w, height: h })
    .resize({ width: 1200, withoutEnlargement: true })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(salida);
  console.log(`${salida}: ${info.width}×${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}

// ---------- Imagen para redes (Open Graph 1200×630) ----------
// Izquierda: la media manga en blanco y negro. Derecha: el logo sobre negro. Sin texto añadido:
// el logo ya trae el nombre.
{
  const W = 1200;
  const H = 630;
  const fotoW = 520;
  const foto = await sharp('src/assets/fotos/tatuajes/media-manga.jpg')
    .resize(fotoW, H, { fit: 'cover', position: 'attention' })
    .grayscale()
    .linear(1.12, -14)
    .toBuffer();
  const logoOg = await sharp(logoPng).resize(470).png().toBuffer();
  const linea = await sharp({ create: { width: 4, height: H, channels: 4, background: { r: 255, g: 204, b: 0, alpha: 1 } } }).png().toBuffer();
  await sharp({ create: { width: W, height: H, channels: 4, background: NEGRO } })
    .composite([
      { input: foto, left: 0, top: 0 },
      { input: linea, left: fotoW, top: 0 },
      { input: logoOg, left: fotoW + Math.round((W - fotoW - 470) / 2), top: Math.round((H - 470) / 2) },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile('public/og.jpg');
  console.log('public/og.jpg');
}

// ---------- Grano (textura sutil del fondo) ----------
// Ruido de un canal con 8 niveles: pesa pocos KB y se usa con opacidad muy baja.
{
  const L = 128;
  const px = Buffer.alloc(L * L);
  for (let i = 0; i < L * L; i++) px[i] = Math.floor(Math.random() * 8) * 36;
  fs.mkdirSync('public/img', { recursive: true });
  await sharp(px, { raw: { width: L, height: L, channels: 1 } }).png({ compressionLevel: 9, palette: true, colours: 8 }).toFile('public/img/grano.png');
}

console.log(`logo fuente ${LW}px → listo`);
