// QA visual con Chrome real (playwright-core): capturas por tamaño de pantalla, errores de
// consola, imágenes rotas, desbordes horizontales y alto de cada sección.
// Uso: node scripts/qa/capturas.mjs [url] [movimiento: no-preference|reduce]
// Salida: qa-salida/ (fuera de git)
import fs from 'node:fs';
import { chromium } from 'playwright-core';

const URL_BASE = process.argv[2] || 'http://localhost:5741/';
const MOV = process.argv[3] || 'no-preference';
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const OUT = 'qa-salida';
fs.mkdirSync(OUT, { recursive: true });

const TAMANOS = [
  { id: 'escritorio', width: 1440, height: 900 },
  { id: 'laptop', width: 1366, height: 768 },
  { id: 'tablet', width: 768, height: 1024, movil: true },
  { id: 'movil', width: 390, height: 844, movil: true },
  { id: 'movil-chico', width: 360, height: 740, movil: true },
];
const solo = process.env.SOLO ? process.env.SOLO.split(',') : null;

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const informe = {};
for (const t of TAMANOS) {
  if (solo && !solo.includes(t.id)) continue;
  const ctx = await browser.newContext({
    viewport: { width: t.width, height: t.height },
    deviceScaleFactor: 1,
    isMobile: !!t.movil,
    hasTouch: !!t.movil,
    reducedMotion: MOV,
  });
  const page = await ctx.newPage();
  const errores = [];
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && errores.push(`${m.type()}: ${m.text().slice(0, 240)}`));
  page.on('pageerror', (e) => errores.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => errores.push(`fallo red: ${r.url()} ${r.failure()?.errorText}`));
  page.on('response', (r) => r.status() >= 400 && errores.push(`HTTP ${r.status()}: ${r.url()}`));
  await page.goto(URL_BASE, { waitUntil: 'load' });
  await page.waitForTimeout(3800);
  await page.screenshot({ path: `${OUT}/${t.id}-1-inicio.png` });
  // Recorre la página para disparar las apariciones y la carga diferida.
  const alto = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < alto; y += Math.round(t.height * 0.6)) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(140);
  }
  await page.waitForTimeout(1300);
  const datos = await page.evaluate(() => {
    const rotas = [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
    const anchoDoc = document.documentElement.scrollWidth;
    const desbordes = [...document.querySelectorAll('body *')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.right > window.innerWidth + 1 && getComputedStyle(el).position !== 'fixed' && !el.closest('.banda, .galeria, .otras__lista, .zonas__lista, .pie__gigante, .menu-movil, .intro');
      })
      .slice(0, 8)
      .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')} → ${Math.round(el.getBoundingClientRect().right)}`);
    const secciones = [...document.querySelectorAll('main > section, main > div.banda, footer')].map((s) => `${s.id || s.className.split(' ')[0]}: ${Math.round(s.getBoundingClientRect().height)}`);
    const sinAlt = [...document.images].filter((i) => !i.hasAttribute('alt')).length;
    return { alto: document.documentElement.scrollHeight, anchoDoc, rotas, desbordes, secciones, sinAlt };
  });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/${t.id}-2-completa.png`, fullPage: true });
  informe[t.id] = { ...datos, errores: [...new Set(errores)] };
  await ctx.close();
}
await browser.close();
fs.writeFileSync(`${OUT}/informe.json`, JSON.stringify(informe, null, 2));
console.log(JSON.stringify(informe, null, 2));
