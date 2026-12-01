// Mide la pantalla de carga desde dentro de la página (rAF): cuándo se ve el logo, cuándo se va,
// y que no aparezca en la segunda visita. Escenarios: normal, movimiento reducido y celular lento
// (4G lenta + CPU ×4). Uso: node scripts/qa/intro.mjs [url]
import { chromium } from 'playwright-core';
const URL_BASE = process.argv[2] || 'http://localhost:5741/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });

const sonda = () => {
  const t = { logo: null, sale: null, fuera: null, lcp: null, vioIntro: false };
  window.__intro = t;
  new PerformanceObserver((l) => { for (const e of l.getEntries()) t.lcp = Math.round(e.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true });
  (function mirar() {
    const d = document.documentElement;
    if (!d) return requestAnimationFrame(mirar);
    const now = Math.round(performance.now());
    if (document.getElementById('intro') && d.classList.contains('con-intro')) t.vioIntro = true;
    const img = document.getElementById('intro-logo');
    if (t.logo === null && img && d.classList.contains('intro-logo') && parseFloat(getComputedStyle(img).opacity) > 0.5) t.logo = now;
    if (t.sale === null && d.classList.contains('intro-sale')) t.sale = now;
    if (t.fuera === null && d.classList.contains('listo') && !document.getElementById('intro')) t.fuera = now;
    if (t.fuera === null || t.lcp === null) requestAnimationFrame(mirar);
  })();
};

async function escenario(nombre, opciones, lento) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ...opciones });
  const page = await ctx.newPage();
  if (lento) {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  }
  await page.addInitScript(sonda);
  await page.goto(URL_BASE);
  await page.waitForTimeout(lento ? 9000 : 5000);
  const primera = await page.evaluate(() => ({ ...window.__intro }));
  await page.reload();
  await page.waitForTimeout(2500);
  const segunda = await page.evaluate(() => ({ introEnDom: !!document.getElementById('intro'), listo: document.documentElement.classList.contains('listo') }));
  console.log(nombre.padEnd(22), JSON.stringify(primera), '| 2.ª visita:', JSON.stringify(segunda));
  await ctx.close();
}
await escenario('normal', { reducedMotion: 'no-preference' });
await escenario('movimiento reducido', { reducedMotion: 'reduce' });
await escenario('celular lento', { reducedMotion: 'no-preference' }, true);

// Un toque cierra la pantalla de carga al instante.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.addInitScript(sonda);
  await page.goto(URL_BASE);
  await page.waitForTimeout(500);
  const t0 = await page.evaluate(() => performance.now());
  await page.mouse.click(200, 400);
  await page.waitForTimeout(1200);
  const r = await page.evaluate(() => window.__intro);
  console.log('toque a los 0,5 s'.padEnd(22), `sale ${r.sale} (toque ~${Math.round(t0)})`);
  await ctx.close();
}
await browser.close();
