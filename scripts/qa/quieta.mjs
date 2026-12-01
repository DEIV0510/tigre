// Página quieta: cuántos recálculos de estilo y de diseño hace por segundo sin tocar nada.
// Sirve para cazar animaciones o bucles que gastan CPU en segundo plano.
// Uso: node scripts/qa/quieta.mjs [url]
import { chromium } from 'playwright-core';
const URL_BASE = process.argv[2] || 'http://localhost:5741/';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
for (const [nombre, vp, y] of [['escritorio arriba', { width: 1440, height: 900 }, 0], ['escritorio medio', { width: 1440, height: 900 }, 2600], ['móvil arriba', { width: 390, height: 844 }, 0]]) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  await page.addInitScript(() => sessionStorage.setItem('tigre-intro', '1'));
  await page.goto(URL_BASE);
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(3500);
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Performance.enable');
  const m = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]));
  const a = await m();
  await page.waitForTimeout(3000);
  const b = await m();
  const d = (k) => ((b[k] - a[k]) / 3).toFixed(1);
  console.log(nombre.padEnd(18), `estilo/s ${d('RecalcStyleCount')}  diseño/s ${d('LayoutCount')}  ms estilo/s ${(((b.RecalcStyleDuration - a.RecalcStyleDuration) / 3) * 1000).toFixed(1)}  ms script/s ${(((b.ScriptDuration - a.ScriptDuration) / 3) * 1000).toFixed(1)}`);
  await ctx.close();
}
await browser.close();
