// Zonas del cuerpo para ordenar los trabajos (pedido del cliente, 2026-12-10: «un menú donde se
// desplieguen las opciones… manga completa, media manga… piercing ombligo, nariz…»).
// Solo zonas con fotos reales. Cuando el cliente mande más fotos (manga completa, más piercings),
// se agregan aquí y en el trabajo correspondiente (Experiencia.astro / Piercings.astro).

export type Zona = { id: string; nombre: string };

export const ZONAS_TATUAJE = [
  { id: 'mangas', nombre: 'Mangas' },
  { id: 'brazos', nombre: 'Brazos' },
  { id: 'manos', nombre: 'Manos' },
  { id: 'cuello', nombre: 'Cuello' },
  { id: 'espalda', nombre: 'Espalda y costado' },
] as const satisfies readonly Zona[];

export const ZONAS_PIERCING = [
  { id: 'nariz', nombre: 'Nariz' },
  { id: 'oreja', nombre: 'Oreja' },
  { id: 'boca', nombre: 'Boca y lengua' },
  { id: 'ceja', nombre: 'Ceja' },
  { id: 'ombligo', nombre: 'Ombligo' },
  { id: 'pezon', nombre: 'Pezón' },
] as const satisfies readonly Zona[];

export type ZonaTatuaje = (typeof ZONAS_TATUAJE)[number]['id'];
export type ZonaPiercing = (typeof ZONAS_PIERCING)[number]['id'];

// Submenús de la cabecera. «ir» = id de la lista + zona (vacía = todos); sin JS el enlace lleva
// a la sección.
export const SUBMENUS = {
  tatuajes: [
    { texto: 'Todos los trabajos', href: '#tatuajes', ir: 'galeria-tatuajes:' },
    ...ZONAS_TATUAJE.map((z) => ({ texto: z.nombre, href: '#tatuajes', ir: `galeria-tatuajes:${z.id}` })),
  ],
  piercings: [
    { texto: 'Micro dermal', href: '#dermal', ir: '' },
    ...ZONAS_PIERCING.map((z) => ({ texto: z.nombre, href: '#piercings', ir: `lista-piercings:${z.id}` })),
  ],
  // Ropa (cliente, 2026-12-14): los tipos de prenda; la lista es la de la tienda (Vitrina «ropa»).
  ropa: [
    { texto: 'Toda la ropa', href: '#ropa', ir: 'lista-ropa:' },
    { texto: 'Camisetas', href: '#ropa', ir: 'lista-ropa:camisetas' },
    { texto: 'Buzos', href: '#ropa', ir: 'lista-ropa:buzos' },
    { texto: 'Buzos con capucha', href: '#ropa', ir: 'lista-ropa:capucha' },
    { texto: 'Gorras', href: '#gorras', ir: '' },
  ],
  // Accesorios 420 (cliente, 2026-12-28).
  accesorios: [
    { texto: 'Todos los accesorios', href: '#accesorios', ir: 'lista-accesorios:' },
    { texto: 'Cueros y blones', href: '#accesorios', ir: 'lista-accesorios:cueros' },
    { texto: 'Candelas', href: '#accesorios', ir: 'lista-accesorios:candelas' },
    { texto: 'Armadores y bongs', href: '#accesorios', ir: 'lista-accesorios:armadores' },
    { texto: 'Vapes', href: '#vapes', ir: '' },
  ],
} as const;
