// Desde arriba, pulsa cada enlace del menú y mide dónde queda la sección (debe quedar bajo la cabecera).
import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
// Varios anchos: los altos estimados de content-visibility se miden a 1440 / 768 / 390 y entre
// medio la sección real puede ser más baja o más alta.
const TAMANOS = [[1920, 1080, false], [1440, 900, false], [1366, 768, false], [1280, 800, false], [1024, 768, false], [768, 1024, true], [390, 844, true], [360, 740, true]];
for (const [ancho, alto, movil] of TAMANOS) {
  const vp = { width: ancho, height: alto };
  const hamburguesa = ancho < 1200;
  const ctx = await b.newContext({ viewport: vp, isMobile: movil, hasTouch: movil, reducedMotion: 'no-preference' });
  const p = await ctx.newPage();
  await p.addInitScript(() => sessionStorage.setItem('tigre-intro', '1'));
  const res = [];
  for (const id of ['tatuajes', 'piercings', 'perfumes', 'insumos', 'ropa', 'gorras', 'accesorios', 'vapes', 'contacto']) {
    await p.goto('http://localhost:5741/');
    await p.waitForTimeout(500);
    // «gorras» (submenú de Ropa) y «vapes» (submenú de Accesorios) no están en el primer nivel.
    const padre = { gorras: 'ropa', vapes: 'accesorios' }[id];
    const enSub = !!padre;
    if (hamburguesa) {
      await p.click('[data-hamburguesa]'); await p.waitForTimeout(700);
      if (enSub) { await p.click(`[data-desp-movil][aria-controls="movil-${padre}"]`); await p.waitForTimeout(300); await p.click(`#movil-${padre} a[href="#${id}"]`); }
      else await p.click(`[data-menu-enlace][href="#${id}"]`);
    } else if (enSub) { await p.hover(`.nav a[href="#${padre}"]`); await p.waitForTimeout(300); await p.click(`#desp-${padre} a[href="#${id}"]`); }
    else await p.click(`.nav a[href="#${id}"]`);
    await p.waitForTimeout(2200);
    const top = await p.evaluate((id) => Math.round(document.getElementById(id).getBoundingClientRect().top), id);
    const cab = await p.evaluate(() => Math.round(document.querySelector('[data-cabecera]').getBoundingClientRect().height));
    res.push(`${id}:${top}(cab ${cab})`);
  }
  console.log(String(ancho).padEnd(5), res.join('  '));
  await ctx.close();
}
await b.close();
