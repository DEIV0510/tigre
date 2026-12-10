// Fotos de tatuajes y piercings con la persona en blanco y negro y el tatuaje o la joya a color
// (pedido del cliente, 2026-12-10). Se hornea en la imagen: el sitio la muestra sin filtro.
//
// Parte de las fotos limpias de src/assets/fotos/{carpeta}/{id}.jpg (las deja npm run imagenes)
// y escribe src/assets/fotos/acento/{id}.jpg. Siempre sale de la limpia: se puede repetir sin
// que el efecto se acumule.
//
// Cómo queda natural (probado contra elipses duras y contra color que sigue la tinta):
//   · La luminancia es la misma en el gris y en el color; solo cambia el croma. Así la zona de
//     color no «brilla» ni deja halo.
//   · El borde es muy suave y el resto de la foto conserva un poco de color (BASE), para que el
//     paso de gris a color no se lea como una mancha.
//   · Nada de pintar el dibujo por dentro: un tatuaje negro no debe parecer de color.
//
// Zonas en fracciones de la foto (0–1), medidas sobre una cuadrícula al 10 %:
//   e: [cx, cy, rx, ry, giro°]  elipse (rx en fracción del ancho, ry del alto)
//   p: [[x, y], …]               polígono
//   r: [x, y, ancho, alto, radio] rectángulo (radio en fracción del ancho)
// «suave»: difuminado del borde (sigma, en fracción del ancho). «croma»: color en la zona (1 =
// el original); se baja donde la luz del estudio dejó la piel muy naranja.
// Uso: npm run acento
import fs from 'node:fs';
import sharp from 'sharp';

const BASE = 0.18;
const TOPE_BASE = 0.035;
// Croma que se busca en la piel de la zona (mediana). Con la luz cálida del estudio la piel de
// algunas fotos llega a 0,35 y se ve como una mancha naranja; se escala hasta un tono natural.
// En piercings más bajo aún: piel muy cálida alrededor de la joya parece irritación.
const OBJETIVO = { tatuajes: 0.1, piercings: 0.095 };
// Lo que es bastante más saturado que la piel (tinta de color, gemas, corazones) conserva su
// color aunque la piel se baje: entre 1,6× y 3× la mediana de la piel pasa de un factor al otro.
const suave01 = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const ACENTOS = [
  // ---------- Tatuajes ----------
  { carpeta: 'tatuajes', id: 'media-manga', suave: 0.015, soloPiel: true, zonas: [
    { p: [[0.42, 0.1], [0.55, 0.08], [0.68, 0.13], [0.73, 0.24], [0.725, 0.42], [0.66, 0.6], [0.6, 0.76], [0.6, 1], [0.35, 1], [0.36, 0.8], [0.41, 0.6], [0.43, 0.44], [0.42, 0.26]] },
  ] },
  { carpeta: 'tatuajes', id: 'ornamental-flores', suave: 0.05, croma: 0.8, zonas: [
    { p: [[0.48, 0.15], [0.6, 0.14], [0.7, 0.3], [0.75, 0.45], [0.72, 0.58], [0.6, 0.65], [0.45, 0.64], [0.42, 0.52], [0.46, 0.38], [0.49, 0.26]] },
  ] },
  { carpeta: 'tatuajes', id: 'retrato-mascota', zonas: [{ e: [0.433, 0.434, 0.18, 0.135] }] },
  { carpeta: 'tatuajes', id: 'cerezo-cuello', suave: 0.05, zonas: [{ e: [0.48, 0.45, 0.17, 0.12] }] },
  { carpeta: 'tatuajes', id: 'lettering-columna', suave: 0.05, zonas: [{ r: [0.45, 0.27, 0.15, 0.5, 0.07] }] },
  { carpeta: 'tatuajes', id: 'mariposas-costillas', zonas: [{ e: [0.475, 0.51, 0.16, 0.12] }] },
  { carpeta: 'tatuajes', id: 'alas-antebrazo', suave: 0.07, zonas: [{ e: [0.565, 0.41, 0.2, 0.11] }] },
  { carpeta: 'tatuajes', id: 'flores-costado', croma: 0.7, zonas: [{ e: [0.47, 0.44, 0.27, 0.25] }] },
  { carpeta: 'tatuajes', id: 'lettering-mano', suave: 0.05, zonas: [{ e: [0.456, 0.452, 0.17, 0.05] }] },
  { carpeta: 'tatuajes', id: 'cuello-palomas', suave: 0.05, zonas: [{ e: [0.51, 0.44, 0.15, 0.16] }] },
  { carpeta: 'tatuajes', id: 'fine-line-planetas', suave: 0.05, zonas: [{ e: [0.53, 0.42, 0.2, 0.07] }] },
  { carpeta: 'tatuajes', id: 'fine-line-pareja', suave: 0.04, zonas: [{ e: [0.415, 0.455, 0.055, 0.09] }, { e: [0.625, 0.51, 0.055, 0.07] }] },
  { carpeta: 'tatuajes', id: 'lettering-blessed', suave: 0.045, zonas: [{ e: [0.453, 0.428, 0.19, 0.04, -4] }] },
  { carpeta: 'tatuajes', id: 'manos-fine-line', suave: 0.045, zonas: [{ e: [0.5, 0.4, 0.15, 0.08] }] },
  // ---------- Piercings (la joya y lo que la rodea) ----------
  { carpeta: 'piercings', id: 'piercing-ombligo', suave: 0.035, zonas: [{ e: [0.487, 0.495, 0.05, 0.05] }] },
  { carpeta: 'piercings', id: 'dermal-pomulo', suave: 0.04, zonas: [{ e: [0.449, 0.401, 0.06, 0.035] }] },
  { carpeta: 'piercings', id: 'dermal-espalda-baja', suave: 0.035, zonas: [{ e: [0.325, 0.517, 0.05, 0.028] }, { e: [0.699, 0.517, 0.05, 0.028] }] },
  { carpeta: 'piercings', id: 'dermal-pomulo-hombre', suave: 0.04, zonas: [{ e: [0.533, 0.397, 0.06, 0.035] }] },
  { carpeta: 'piercings', id: 'septum-medusa', suave: 0.035, zonas: [{ e: [0.815, 0.247, 0.05, 0.028] }, { e: [0.56, 0.43, 0.11, 0.055] }, { e: [0.29, 0.585, 0.05, 0.035] }] },
  { carpeta: 'piercings', id: 'nostril-estrella', suave: 0.04, zonas: [{ e: [0.509, 0.399, 0.05, 0.03] }] },
  { carpeta: 'piercings', id: 'industrial', suave: 0.035, zonas: [{ e: [0.42, 0.395, 0.14, 0.06, -15] }] },
  { carpeta: 'piercings', id: 'ceja-labret', suave: 0.04, zonas: [{ e: [0.152, 0.19, 0.05, 0.03] }, { e: [0.56, 0.615, 0.07, 0.04] }] },
  { carpeta: 'piercings', id: 'nostril-aro', suave: 0.04, zonas: [{ e: [0.64, 0.31, 0.08, 0.055] }] },
  { carpeta: 'piercings', id: 'lengua', suave: 0.035, zonas: [{ e: [0.49, 0.455, 0.13, 0.04] }] },
  { carpeta: 'piercings', id: 'labret', suave: 0.035, zonas: [{ e: [0.393, 0.452, 0.055, 0.032] }] },
  { carpeta: 'piercings', id: 'ombligo', suave: 0.035, zonas: [{ e: [0.498, 0.525, 0.05, 0.028] }] },
  // Pezón: solo los extremos de la joya, no la areola (la foto ya va con el pezón tapado).
  { carpeta: 'piercings', id: 'pezon-barra', suave: 0.02, zonas: [{ e: [0.484, 0.441, 0.03, 0.017] }, { e: [0.624, 0.441, 0.03, 0.017] }] },
  { carpeta: 'piercings', id: 'pezon-corazones', suave: 0.02, gemas: true, zonas: [{ e: [0.409, 0.43, 0.045, 0.025] }, { e: [0.568, 0.43, 0.045, 0.025] }] },
  { carpeta: 'piercings', id: 'pezon-ombligo', suave: 0.02, zonas: [{ e: [0.43, 0.449, 0.03, 0.017] }, { e: [0.575, 0.449, 0.03, 0.017] }, { e: [0.939, 0.796, 0.06, 0.035] }] },
];

// Tono del gris igual al que tenían las fotos en CSS: grayscale(1) contrast(1.08) brightness(0.9).
const gris = (l) => ((l - 0.5) * 1.08 + 0.5) * 0.9;
const lim = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

// «soloPiel»: dentro de la zona solo toman color los tonos de piel y tinta roja (tono 345°–55°);
// la ropa que cae dentro (blusa fucsia, jean azul) sigue en gris. 1 = piel, 0 = otra cosa.
function tonoPiel(r, g, b) {
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (d < 0.02) return 1;
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  const fuera = h >= 345 || h <= 55 ? 0 : Math.min(h - 55, 345 - h);
  return Math.max(0, 1 - fuera / 10);
}

function forma(z, W, H) {
  if (z.e) {
    const [cx, cy, rx, ry, giro = 0] = z.e;
    return `<ellipse cx="${cx * W}" cy="${cy * H}" rx="${rx * W}" ry="${ry * H}" transform="rotate(${giro} ${cx * W} ${cy * H})"/>`;
  }
  if (z.p) return `<polygon points="${z.p.map(([x, y]) => `${x * W},${y * H}`).join(' ')}"/>`;
  if (z.r) {
    const [x, y, w, h, r = 0] = z.r;
    return `<rect x="${x * W}" y="${y * H}" width="${w * W}" height="${h * H}" rx="${r * W}"/>`;
  }
  throw new Error('zona sin forma');
}

fs.mkdirSync('src/assets/fotos/acento', { recursive: true });
for (const a of ACENTOS) {
  const entrada = `src/assets/fotos/${a.carpeta}/${a.id}.jpg`;
  const { data, info } = await sharp(entrada).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#000"/><g fill="#fff">${a.zonas.map((z) => forma(z, W, H)).join('')}</g></svg>`;
  // Ojo: blur sobre un canal devuelve 3 canales; extractChannel(0) lo deja en uno.
  const mascara = await sharp(Buffer.from(svg)).blur((a.suave ?? 0.06) * W).extractChannel(0).raw().toBuffer();
  // Mediana del croma dentro de la zona → factor para dejar la piel en OBJETIVO.
  const cromas = [];
  for (let i = 0, p = 0; i < W * H; i++, p += 3) {
    if (mascara[i] < 153) continue;
    const r = data[p] / 255, g = data[p + 1] / 255, b = data[p + 2] / 255;
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    cromas.push(Math.hypot(r - l, g - l, b - l));
  }
  cromas.sort((x, y) => x - y);
  const mediana = cromas[cromas.length >> 1] || 0.15;
  const tope = a.croma ?? 0.95;
  const croma = Math.min(tope, (a.objetivo ?? OBJETIVO[a.carpeta]) / mediana);

  const salida = Buffer.alloc(W * H * 3);
  for (let i = 0, p = 0; i < W * H; i++, p += 3) {
    const r = data[p] / 255;
    const g = data[p + 1] / 255;
    const b = data[p + 2] / 255;
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const lg = gris(l);
    // Fuera de la zona, el poco color que queda tiene tope: la ropa muy saturada (una blusa
    // fucsia) no compite con el tatuaje.
    const c = Math.hypot(r - l, g - l, b - l);
    const base = c > 0 ? Math.min(BASE, TOPE_BASE / c) : BASE;
    const m = (mascara[i] / 255) * (a.soloPiel ? tonoPiel(r, g, b) : 1);
    // En piercings solo con «gemas»: si no, lo más rojo junto a la joya (piel recién perforada)
    // quedaría resaltado como irritación.
    const vivo = a.carpeta === 'tatuajes' || a.gemas ? suave01(1.6 * mediana, 3 * mediana, c) : 0;
    const kz = croma + (Math.max(croma, tope) - croma) * vivo;
    const k = base + (kz - base) * m;
    salida[p] = Math.round(lim(lg + (r - l) * k) * 255);
    salida[p + 1] = Math.round(lim(lg + (g - l) * k) * 255);
    salida[p + 2] = Math.round(lim(lg + (b - l) * k) * 255);
  }
  const destino = `src/assets/fotos/acento/${a.id}.jpg`;
  const res = await sharp(salida, { raw: { width: W, height: H, channels: 3 } })
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(destino);
  console.log(`${destino}: ${res.width}×${res.height} ${(res.size / 1024).toFixed(0)} KB · croma ${croma.toFixed(2)}`);
}
