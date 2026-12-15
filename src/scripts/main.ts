// Interacciones de la página. Sin librerías. Nada de innerHTML (la CSP exige Trusted Types).

const html = document.documentElement;
const reducido = window.matchMedia('(prefers-reduced-motion: reduce)');
const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
const equipoModesto = (nav.hardwareConcurrency ?? 8) <= 4 && (nav.deviceMemory ?? 8) <= 4;
const ahorroDatos = !!nav.connection?.saveData;

/* ---------- Cabecera: fondo al bajar ---------- */
const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
let ultimoY = -1;
function cabeceraSegunScroll() {
  const y = window.scrollY;
  if (y === ultimoY) return;
  ultimoY = y;
  cabecera?.classList.toggle('con-fondo', y > 24);
}

/* ---------- Saltos internos exactos ----------
   Las secciones usan content-visibility con un alto estimado, medido a 1440, 768 y 390 px. En
   anchos intermedios (1280, 360) la sección real es más baja y el salto quedaba corrido, con el
   título bajo la cabecera. Antes de seguir un enlace interno se calculan todas con su alto real
   (una sola vez; la carga inicial sigue igual de liviana). */
document.addEventListener(
  'click',
  (e) => {
    if ((e.target as Element | null)?.closest?.('a[href^="#"]')) html.classList.add('secciones-reales');
  },
  { capture: true },
);

/* ---------- Menú móvil ---------- */
const boton =document.querySelector<HTMLButtonElement>('[data-hamburguesa]');
const botonTxt = document.querySelector<HTMLElement>('[data-hamburguesa-txt]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
const fuera = Array.from(document.querySelectorAll<HTMLElement>('main, footer, [data-wa-flotante]'));

function abrirMenu(abrir: boolean) {
  if (!menu || !boton) return;
  menu.hidden = false;
  menu.classList.toggle('abierto', abrir);
  html.classList.toggle('menu-abierto', abrir);
  boton.setAttribute('aria-expanded', String(abrir));
  if (botonTxt) botonTxt.textContent = abrir ? 'Cerrar menú' : 'Abrir menú';
  fuera.forEach((el) => (el.inert = abrir));
  document.body.style.overflow = abrir ? 'hidden' : '';
  cabecera?.classList.toggle('con-fondo', abrir || window.scrollY > 24);
  if (abrir) menu.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
}
if (menu && boton) {
  menu.hidden = false; // se oculta con visibility/clip-path; el atributo solo cubre el caso sin JS
  boton.addEventListener('click', () => abrirMenu(boton.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) abrirMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
      abrirMenu(false);
      boton.focus();
    }
  });
  window.matchMedia('(min-width: 1200px)').addEventListener('change', (m) => m.matches && abrirMenu(false));
}

/* ---------- Aparición al entrar en pantalla ---------- */
const revelables = Array.from(document.querySelectorAll<HTMLElement>('[data-revelar]'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );
  // Escalona los elementos que entran juntos en un mismo bloque.
  revelables.forEach((el) => {
    const hermanos = el.parentElement ? Array.from(el.parentElement.children).filter((h) => h.hasAttribute('data-revelar')) : [];
    const i = hermanos.indexOf(el);
    if (i > 0) el.style.setProperty('--retraso', `${Math.min(i, 5) * 0.08}s`);
    io.observe(el);
  });
} else {
  revelables.forEach((el) => el.classList.add('visible'));
}

/* ---------- Enlace activo del menú según la sección visible ---------- */
const enlacesNav = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
const secciones = enlacesNav
  .map((a) => document.querySelector<HTMLElement>(a.getAttribute('href') || ''))
  .filter((s): s is HTMLElement => !!s);
if ('IntersectionObserver' in window && secciones.length) {
  const visibles = new Map<Element, number>();
  const ioNav = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => visibles.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
      let mejor: Element | null = null;
      let max = 0;
      visibles.forEach((r, s) => {
        if (r > max) {
          max = r;
          mejor = s;
        }
      });
      enlacesNav.forEach((a) => a.setAttribute('aria-current', String(!!mejor && a.getAttribute('href') === `#${(mejor as Element).id}`)));
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.01, 0.2, 0.5, 1] },
  );
  secciones.forEach((s) => ioNav.observe(s));
}

/* ---------- WhatsApp flotante: aparece al salir del inicio ---------- */
const waFlotante = document.querySelector<HTMLElement>('[data-wa-flotante]');
const inicio = document.getElementById('inicio');
if (waFlotante && inicio && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => waFlotante.classList.toggle('visible', !e.isIntersecting), { threshold: 0, rootMargin: '-40% 0px 0px 0px' }).observe(inicio);
} else {
  waFlotante?.classList.add('visible');
}

/* ---------- Parallax muy sutil (solo transform; se apaga con movimiento reducido o equipos modestos) ---------- */
const capas = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
let parallaxActivo = false;
let centros = new Map<HTMLElement, number>();
function medirCapas() {
  // Lecturas primero (sin transform aplicado), escrituras después.
  capas.forEach((c) => (c.style.transform = ''));
  const y = window.scrollY;
  centros = new Map(capas.map((c) => {
    const r = c.getBoundingClientRect();
    return [c, r.top + y + r.height / 2];
  }));
}
function pintarParallax() {
  const y = window.scrollY;
  const mitad = window.innerHeight / 2;
  capas.forEach((c) => {
    const centro = centros.get(c);
    if (centro === undefined) return;
    const dist = y + mitad - centro;
    if (Math.abs(dist) > window.innerHeight * 1.5) return;
    const f = parseFloat(c.dataset.parallax || '0');
    c.style.transform = `translate3d(0, ${(dist * f).toFixed(1)}px, 0)`;
  });
}
function configurarParallax() {
  const debe = !reducido.matches && !equipoModesto && !ahorroDatos && window.matchMedia('(min-width: 768px)').matches;
  parallaxActivo = debe && capas.length > 0;
  if (parallaxActivo) {
    medirCapas();
    pintarParallax();
  } else capas.forEach((c) => (c.style.transform = ''));
}

/* ---------- Bucle de scroll (un solo rAF por fotograma) ---------- */
let pendiente = false;
function alHacerScroll() {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => {
    pendiente = false;
    cabeceraSegunScroll();
    if (parallaxActivo) pintarParallax();
  });
}
window.addEventListener('scroll', alHacerScroll, { passive: true });
let temporizador = 0;
window.addEventListener('resize', () => {
  clearTimeout(temporizador);
  temporizador = window.setTimeout(configurarParallax, 150);
});
reducido.addEventListener('change', configurarParallax);
cabeceraSegunScroll();
// El parallax arranca cuando todo cargó (no compite con la carga inicial).
if (document.readyState === 'complete') configurarParallax();
else window.addEventListener('load', configurarParallax, { once: true });

/* ---------- Mapa: Google solo se carga si la persona lo pide ---------- */
const mapa = document.querySelector<HTMLElement>('[data-mapa]');
mapa?.querySelector('[data-mapa-cargar]')?.addEventListener('click', () => {
  const src = mapa.dataset.src;
  if (!src) return;
  const iframe = document.createElement('iframe');
  iframe.src = src;
  iframe.title = 'Mapa de Tigre Tattoo Supply en Google Maps';
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  iframe.setAttribute('allowfullscreen', '');
  mapa.querySelector('[data-mapa-fachada]')?.remove();
  mapa.prepend(iframe);
});

/* ---------- Cierre de una cuadrícula: la última tarjeta (Instagram, «¿Buscas otra perforación?»)
   ocupa las columnas que quedan libres en la última fila ---------- */
function cerrarFila(lista: HTMLElement) {
  const cierre = lista.querySelector<HTMLElement>(':scope > [data-cierre]');
  if (!cierre) return;
  // Si la sección todavía no se pintó (content-visibility), el valor llega como «repeat(4, …)».
  const estilo = getComputedStyle(lista);
  const pistas = estilo.gridTemplateColumns;
  const repetidas = /repeat\((\d+)/.exec(pistas);
  const cols = estilo.display !== 'grid' ? 0 : repetidas ? Number(repetidas[1]) : pistas.split(' ').filter(Boolean).length;
  if (cols < 2) {
    cierre.style.gridColumn = '';
    cierre.classList.remove('en-fila');
    return;
  }
  const n = Array.from(lista.children).filter((el) => el !== cierre && getComputedStyle(el).display !== 'none').length;
  const resto = n % cols ? cols - (n % cols) : 0;
  if (cierre.dataset.cierre === 'tarjeta') {
    // Tarjeta: si la fila está llena, va sola en la siguiente.
    cierre.style.gridColumn = resto > 1 ? `span ${resto}` : '';
    cierre.classList.toggle('en-fila', resto > 1);
  } else {
    // Franja: si la fila está llena, ocupa una fila entera (lo define el CSS); si comparte fila,
    // pasa a tarjeta del alto de la fila.
    cierre.style.gridColumn = resto ? `span ${resto}` : '';
    cierre.classList.toggle('en-fila', resto > 0);
  }
}
const listasConCierre = Array.from(document.querySelectorAll<HTMLElement>('[data-cierre]'))
  .map((c) => c.parentElement)
  .filter((l): l is HTMLElement => !!l);
listasConCierre.forEach(cerrarFila);
let temporizadorCierre = 0;
window.addEventListener('resize', () => {
  clearTimeout(temporizadorCierre);
  temporizadorCierre = window.setTimeout(() => listasConCierre.forEach(cerrarFila), 120);
});

/* ---------- Ver por zona o por tipo (trabajos de tatuajes y piercings, ropa de la tienda) ---------- */
const filtros = new Map<string, (zona: string) => void>();
document.querySelectorAll<HTMLElement>('[data-zonas]').forEach((barra) => {
  const lista = document.getElementById(barra.dataset.zonas || '');
  if (!lista) return;
  const botones = Array.from(barra.querySelectorAll<HTMLButtonElement>('[data-zona]'));
  const items = Array.from(lista.querySelectorAll<HTMLElement>(':scope > [data-zonas-item]'));
  const aviso = barra.querySelector<HTMLElement>('[data-zonas-aviso]');
  const cuenta = document.querySelector<HTMLElement>(`[data-zonas-cuenta="${lista.id}"]`);
  const verMas = document.querySelector<HTMLButtonElement>(`[data-ver-mas][aria-controls="${lista.id}"]`);
  const [uno, varios] = (barra.dataset.unidad || 'trabajo|trabajos').split('|');
  barra.hidden = false;

  function aplicar(zona: string) {
    let n = 0;
    items.forEach((li) => {
      const entra = !zona || (li.dataset.zonasItem || '').split(' ').includes(zona);
      li.hidden = !entra;
      if (entra) n++;
    });
    lista!.classList.toggle('filtrada', !!zona);
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.zona === zona)));
    // «Ver más» solo tiene sentido con todos los trabajos y la lista sin abrir.
    if (verMas) verMas.hidden = !!zona || lista!.classList.contains('abierta');
    const texto = `${n} ${n === 1 ? uno : varios}`;
    if (cuenta) cuenta.textContent = texto;
    const nombre = botones.find((b) => b.dataset.zona === zona)?.firstChild?.textContent?.trim() || '';
    if (aviso) aviso.textContent = `${nombre}: ${texto}`;
    // En el celular la fila se desliza: vuelve al inicio.
    lista!.scrollLeft = 0;
    cerrarFila(lista!);
  }
  botones.forEach((b) => b.addEventListener('click', () => aplicar(b.dataset.zona || '')));
  filtros.set(lista.id, (zona) => {
    aplicar(zona);
    botones.find((b) => b.dataset.zona === zona)?.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
});

/* ---------- Submenús de la cabecera y del menú del celular ---------- */
const desplegables = Array.from(document.querySelectorAll<HTMLElement>('[data-desp]'));
function cerrarDesplegables(excepto?: HTMLElement) {
  desplegables.forEach((d) => {
    if (d === excepto) return;
    d.classList.remove('abierto');
    d.querySelector('[data-desp-boton]')?.setAttribute('aria-expanded', 'false');
  });
}
desplegables.forEach((d) => {
  const btn = d.querySelector<HTMLButtonElement>('[data-desp-boton]');
  btn?.addEventListener('click', () => {
    const abrir = !d.classList.contains('abierto');
    cerrarDesplegables(d);
    d.classList.toggle('abierto', abrir);
    btn.setAttribute('aria-expanded', String(abrir));
  });
  // Al elegir una opción, la lista se esconde aunque el cursor siga encima (vuelve al salir).
  d.querySelectorAll('.nav__sub a').forEach((a) => a.addEventListener('click', () => d.classList.add('elegido')));
  d.addEventListener('mouseleave', () => d.classList.remove('elegido'));
  d.addEventListener('focusout', (e) => {
    if (!d.contains(e.relatedTarget as Node | null)) cerrarDesplegables();
  });
  d.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !d.classList.contains('abierto')) return;
    cerrarDesplegables();
    btn?.focus();
  });
});
document.addEventListener('click', (e) => {
  if (!(e.target as HTMLElement).closest('[data-desp]')) cerrarDesplegables();
});
document.querySelectorAll<HTMLButtonElement>('[data-desp-movil]').forEach((btn) => {
  const sub = document.getElementById(btn.getAttribute('aria-controls') || '');
  btn.addEventListener('click', () => {
    const abrir = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(abrir));
    if (sub) sub.hidden = !abrir;
  });
});
// Un enlace de zona filtra la lista y baja hasta la barra de zonas.
document.querySelectorAll<HTMLAnchorElement>('[data-zona-ir]').forEach((a) => {
  const [listaId, zona = ''] = (a.dataset.zonaIr || '').split(':');
  const filtrar = filtros.get(listaId);
  const barra = document.querySelector<HTMLElement>(`[data-zonas="${listaId}"]`);
  if (!filtrar || !barra) return;
  a.addEventListener('click', (e) => {
    e.preventDefault();
    filtrar(zona);
    cerrarDesplegables();
    (document.activeElement as HTMLElement | null)?.blur();
    // Después de que el menú del celular se cierre (su clic corre a continuación).
    requestAnimationFrame(() => barra.scrollIntoView({ behavior: reducido.matches ? 'auto' : 'smooth', block: 'start' }));
  });
});

/* ---------- «Ver más» (galería de tatuajes y líneas de la tienda) ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-ver-mas]').forEach((boton) => {
  const lista = document.getElementById(boton.getAttribute('aria-controls') || '');
  if (!lista) return;
  boton.hidden = false;
  boton.addEventListener('click', () => {
    // Lo que estaba oculto en este ancho de pantalla (cada lista oculta distinto según el ancho).
    const ocultos = Array.from(lista.children).filter((el): el is HTMLElement => (el as HTMLElement).offsetParent === null);
    lista.classList.add('abierta');
    boton.setAttribute('aria-expanded', 'true');
    boton.hidden = true;
    cerrarFila(lista);
    // El foco pasa a lo primero que aparece, para seguir desde ahí.
    const primero = ocultos[0];
    if (!primero) return;
    const destino = primero.querySelector<HTMLElement>('a[href]') ?? primero;
    if (destino === primero) primero.tabIndex = -1;
    destino.focus({ preventScroll: true });
    primero.scrollIntoView({ behavior: reducido.matches ? 'auto' : 'smooth', block: 'nearest' });
  });
});
