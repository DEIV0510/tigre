// Datos del negocio: única fuente para textos, enlaces y datos estructurados.
// Origen de cada dato (no se inventa nada):
//   · PDF «Información Tigre Tattoo Supply» (carpeta del cliente): nombre, dirección, WhatsApp,
//     redes, colores, servicios y productos.
//   · Ficha de Google Maps del negocio (mismo teléfono): ciudad Cali, coordenadas, place_id y
//     horario (lun–sáb 9:30–19:30, dom cerrado; el usuario aprobó publicarlo el 2026-12-01).
//   · Biografía del Instagram @tigretattoosupply: «Tinta, arte y calidad en un solo lugar»,
//     «Supply PRO + Estudio de Tattoo & Piercings», «Todo para tatuar».
//   · Pies de foto de las publicaciones (títulos de los trabajos y el artista @bboygabreak).
//   · El usuario (2026-12-02): también venden perfumes (destacado «Perfumes» en su Instagram) y
//     lo más pedido en piercing es el micro dermal de pómulo y de espalda baja. Fotos por WhatsApp.

export const NEGOCIO = {
  nombre: 'Tigre Tattoo Supply',
  lema: 'Tinta, arte y calidad en un solo lugar',
  whatsapp: '573022390333',
  whatsappVisible: '302 239 0333',
  telefonoIntl: '+57 302 239 0333',
  direccion: 'Cra. 39 #39-90',
  barrio: 'Antonio Nariño',
  ciudad: 'Cali',
  departamento: 'Valle del Cauca',
  pais: 'CO',
  geo: { lat: 3.4171166, lng: -76.5060622 },
  placeId: 'ChIJX4fPSNGnMI4RyOJeyiNp0Y8',
  horario: [
    { dias: 'Lunes a sábado', horas: '9:30 a. m. – 7:30 p. m.' },
    { dias: 'Domingo', horas: 'Cerrado' },
  ],
  // schema.org
  horarioSchema: [{ dias: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], abre: '09:30', cierra: '19:30' }],
} as const;

export const REDES = [
  { id: 'instagram', nombre: 'Instagram', usuario: '@tigretattoosupply', url: 'https://www.instagram.com/tigretattoosupply/' },
  { id: 'tiktok', nombre: 'TikTok', usuario: '@tigretattoosupply', url: 'https://www.tiktok.com/@tigretattoosupply' },
  // Facebook: el PDF dice @tigretattoosupply, pero facebook.com/tigretattoosupply responde
  // «Este contenido no está disponible» (2026-12-01). Se activa cuando el cliente confirme el enlace.
  // { id: 'facebook', nombre: 'Facebook', usuario: '@tigretattoosupply', url: 'https://www.facebook.com/tigretattoosupply' },
] as const;

export const MENSAJES = {
  general: 'Hola, vengo de la página web de Tigre Tattoo Supply y quiero hacer una consulta.',
  tatuajes: 'Hola, quiero información sobre tatuajes.',
  reservar: 'Hola, quiero reservar una cita para un tatuaje.',
  disponibilidad: 'Hola, quiero consultar disponibilidad para un tatuaje.',
  piercings: 'Hola, quiero consultar por piercings.',
  dermal: 'Hola, quiero agendar un micro dermal.',
  perfumes: 'Hola, quiero consultar los perfumes disponibles.',
  insumos: 'Hola, estoy interesado en insumos para tatuadores.',
  joyeria: 'Hola, quiero consultar la joyería para piercing disponible.',
  ropa: 'Hola, quiero consultar la ropa disponible: camisetas y buzos.',
  gorras: 'Hola, quiero consultar las gorras disponibles.',
  vapes: 'Hola, quiero consultar los vapes disponibles.',
  accesorios: 'Hola, quiero conocer los accesorios 420 disponibles.',
  catalogo: 'Hola, quiero ver el catálogo de insumos y accesorios.',
} as const;

export type Mensaje = keyof typeof MENSAJES;

export const wa = (m: Mensaje = 'general') => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(MENSAJES[m])}`;
// Mensaje libre (p. ej. un perfume concreto).
export const waTexto = (texto: string) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(texto)}`;

const destino = `${NEGOCIO.nombre}, ${NEGOCIO.direccion}, ${NEGOCIO.barrio}, ${NEGOCIO.ciudad}`;
export const MAPS = {
  comoLlegar: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}&destination_place_id=${NEGOCIO.placeId}`,
  ficha: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destino)}&query_place_id=${NEGOCIO.placeId}`,
  embed: `https://www.google.com/maps?q=${encodeURIComponent(destino)}&z=17&output=embed`,
};

export const NAV = [
  { href: '#inicio', texto: 'Inicio' },
  { href: '#tatuajes', texto: 'Tatuajes', sub: 'tatuajes' },
  { href: '#piercings', texto: 'Piercings', sub: 'piercings' },
  { href: '#perfumes', texto: 'Perfumes' },
  { href: '#insumos', texto: 'Insumos' },
  { href: '#ropa', texto: 'Ropa', sub: 'ropa' },
  { href: '#accesorios', texto: 'Accesorios', sub: 'accesorios' },
  { href: '#contacto', texto: 'Contacto' },
] as const;
