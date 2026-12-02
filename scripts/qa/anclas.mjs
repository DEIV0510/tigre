// Desde arriba, pulsa cada enlace del menú y mide dónde queda la sección (debe quedar bajo la cabecera).
import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
for (const [vp, movil] of [[{ width: 1440, height: 900 }, false], [{ width: 390, height: 844 }, true]]) {
  const ctx = await b.newContext({ viewport: vp, isMobile: movil, hasTouch: movil, reducedMotion: 'no-preference' });
  const p = await ctx.newPage();
  await p.addInitScript(() => sessionStorage.setItem('tigre-intro', '1'));
  const res = [];
  for (const id of ['tatuajes', 'piercings', 'perfumes', 'insumos', 'accesorios', 'contacto']) {
    await p.goto('http://localhost:5741/');
    await p.waitForTimeout(500);
    if (movil) { await p.click('[data-hamburguesa]'); await p.waitForTimeout(700); await p.click(`[data-menu-enlace][href="#${id}"]`); }
    else await p.click(`.nav a[href="#${id}"]`);
    await p.waitForTimeout(2200);
    const top = await p.evaluate((id) => Math.round(document.getElementById(id).getBoundingClientRect().top), id);
    const cab = await p.evaluate(() => Math.round(document.querySelector('[data-cabecera]').getBoundingClientRect().height));
    res.push(`${id}:${top}(cab ${cab})`);
  }
  console.log(movil ? 'móvil     ' : 'escritorio', res.join('  '));
  await ctx.close();
}
await b.close();
