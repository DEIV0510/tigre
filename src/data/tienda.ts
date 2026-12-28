// Productos con foto que mandó el cliente el 2026-12-03 (fotos en src/assets/fotos/tienda,
// preparadas con scripts/imagenes.mjs). El nombre es el de la etiqueta o lo que se ve en la foto;
// sin precios ni referencias inventadas: cada tarjeta abre WhatsApp preguntando por ese producto.
export type Producto = { id: string; nombre: string; detalle?: string; alt: string; tipo?: string };

export const INSUMOS: Producto[] = [
  { id: 'vice-colors', nombre: 'Tintas Vice Colors', detalle: 'Frascos de 8,5 oz', alt: 'Tres frascos de tinta Vice Colors sobre una repisa de madera.' },
  { id: 'cartuchos', nombre: 'Cartuchos', alt: 'Caja de cartuchos y un blíster con cinco cartuchos.' },
  { id: 'agujas-punteras', nombre: 'Agujas y punteras', alt: 'Agujas en empaque individual y punteras verdes, delante de su caja.' },
  { id: 'impresora-yilong', nombre: 'Impresora de stencil', detalle: 'Yilong ATS886', alt: 'Impresora de stencil Yilong ATS886 junto a su caja.' },
  { id: 'papel-spirit', nombre: 'Papel de stencil', detalle: 'Spirit', alt: 'Paquete de papel de stencil Spirit con una hoja al frente.' },
  { id: 'stencil-royal-three', nombre: 'Gel de stencil', detalle: 'Royal Three', alt: 'Dos tubos de gel para stencil Royal Three.' },
  { id: 'proton-gel', nombre: 'Protón', detalle: 'Gel de stencil', alt: 'Tres frascos azules de gel de stencil Protón.' },
  { id: 'guantes-nitrilo', nombre: 'Guantes de nitrilo', detalle: 'Cajas de 100', alt: 'Dos cajas de guantes de nitrilo de 100 unidades.' },
  { id: 'dermalplus', nombre: 'Dermalplus+', detalle: 'Film protector', alt: 'Sobre de film protector Dermalplus+ con una lámina al frente.' },
  { id: 'piel-sintetica', nombre: 'Piel sintética', detalle: 'Para practicar', alt: 'Láminas de piel sintética para practicar; una tiene un retrato tatuado.' },
  { id: 'tktx-tattoonumb', nombre: 'TKTX Tattoonumb', detalle: 'Uso externo', alt: 'Caja de TKTX Tattoonumb.' },
  { id: 'bactine-max', nombre: 'Bactine Max', detalle: 'Spray limpiador', alt: 'Frasco de Bactine Max en spray.' },
  { id: 'skum', nombre: 'Skum #1', detalle: 'Royal Three', alt: 'Dos envases de espuma limpiadora Skum #1 de Royal Three.' },
  { id: 'ixoye-foam', nombre: 'Ixoye Foam', detalle: 'Espuma', alt: 'Envase verde de Ixoye Foam.' },
  { id: 'orange-soap', nombre: 'Orange Soap', detalle: 'Royal Three', alt: 'Dos frascos de Orange Soap de Royal Three, jabón antibacterial.' },
  { id: 'locion-rck', nombre: 'Loción tónica RCK', detalle: 'Para tatuadores', alt: 'Dos frascos de loción tónica RCK para tatuadores.' },
  { id: 'aloe-ink', nombre: 'Aloe Ink #1', detalle: 'Royal Three', alt: 'Dos frascos de Aloe Ink #1 de Royal Three, de 70 y 350 ml.' },
  { id: 'cocoa-cream', nombre: 'Cocoa Cream', detalle: 'Royal Three', alt: 'Tres potes de Cocoa Cream de Royal Three.' },
  { id: 'tropical-cream', nombre: 'Tropical Cream', detalle: 'Crema para el tatuaje', alt: 'Pote de Tropical Cream, crema para el tatuaje.' },
  { id: 'a-d', nombre: 'A&D', detalle: 'Caja de sobres', alt: 'Caja negra de sobres A&D con un sobre al frente.' },
  { id: 'mixer-perpetual', nombre: 'Mixer', detalle: 'Perpetual Artistic Ink', alt: 'Tres frascos de Mixer de Perpetual Artistic Ink.' },
  { id: 'proton-cristal-blue', nombre: 'Protón Cristal Blue', detalle: 'Mixer multipropósito', alt: 'Frasco de Protón Cristal Blue, mixer multipropósito.' },
  { id: 'k10-superficies', nombre: 'K10 Superficies', detalle: 'Royal Three · 500 ml', alt: 'Botella de K10 Superficies de Royal Three, de 500 ml.' },
  { id: 'frascos-lavadores', nombre: 'Frascos lavadores', alt: 'Dos frascos lavadores de pico curvo, uno rosado y otro blanco.' },
  { id: 'panos-scott', nombre: 'Paños Scott Duramax', detalle: 'Reutilizables', alt: 'Rollo de paños reutilizables Scott Duramax.' },
  { id: 'gafas-clip-polarizado', nombre: 'Gafas con clip polarizado', alt: 'Gafas de marco negro con un clip de lentes polarizados.' },
  { id: 'filtro-polarizador', nombre: 'Filtro polarizador con clip', detalle: 'Para celular', alt: 'Filtro redondo con clip para la cámara del celular.' },
];

export const JOYERIA: Producto[] = [
  { id: 'clicker-filigrana', nombre: 'Clicker filigrana', detalle: 'Dorado con circonias', alt: 'Clicker dorado de filigrana con circonias, sostenido con pinzas.' },
  { id: 'clicker-abanico', nombre: 'Clicker abanico', detalle: 'Dorado con circonias', alt: 'Clicker dorado con circonias en forma de abanico, sostenido con pinzas.' },
  { id: 'barra-dorada', nombre: 'Barra recta', detalle: 'Dorada con circonias', alt: 'Barra recta con terminales dorados de circonias, sostenida con pinzas.' },
  { id: 'nostril-dorado', nombre: 'Nostril', detalle: 'Dorado', alt: 'Nostril dorado sobre un exhibidor.' },
  { id: 'herraduras', nombre: 'Herraduras', detalle: 'Turquesa y blanca', alt: 'Dos herraduras, una con bolitas turquesa y otra con bolitas blancas.' },
  { id: 'argollas', nombre: 'Argollas', detalle: 'Plateadas y doradas', alt: 'Argollas plateadas y doradas en un exhibidor de madera.' },
  { id: 'barras-curvas', nombre: 'Barras curvas', detalle: 'Estrella y flor', alt: 'Dos barras curvas, una dorada con estrella y otra plateada con flor.' },
  { id: 'barra-flores', nombre: 'Barra recta', detalle: 'Plateada con flores', alt: 'Barra recta con terminales plateados en forma de flor, sostenida con pinzas.' },
  { id: 'clicker-dorado', nombre: 'Clicker dorado', alt: 'Clicker dorado sostenido con pinzas; atrás, más joyas en el exhibidor.' },
];

export const GORRAS: Producto[] = [
  { id: 'gorras-visera-plana', nombre: 'Gorras de visera plana', alt: 'Gorras de visera plana de los Yankees y los Mets bajo el letrero de Tigre Tattoo Supply.' },
  { id: 'gorras-47', nombre: 'Gorras ’47', detalle: 'Visera curva', alt: 'Cuatro gorras ’47 de visera curva con logos de NY, LA y P.' },
  { id: 'gorras-monastery', nombre: 'Gorras Monastery', alt: 'Gorras negras y blancas de Monastery.' },
  { id: 'gorras-monograma', nombre: 'Gorras con monograma', alt: 'Dos gorras con estampado de monograma, una clara y otra color camel.' },
];

// Accesorios 420 (fotos del cliente, 2026-12-28: «Cueros y blones, Candelas, Armadores y bongs»).
// El nombre es el que se lee en el empaque o lo que se ve en la foto; sin precios ni tamaños
// inventados. De una misma foto con varios productos salen varias tarjetas (un recorte por producto).
export const TIPOS_ACC = [
  { id: 'cueros', nombre: 'Cueros y blones' },
  { id: 'candelas', nombre: 'Candelas' },
  { id: 'armadores', nombre: 'Armadores y bongs' },
] as const;

export const ACCESORIOS: Producto[] = [
  // Cueros y blones
  { id: 'cueros-tusi-mango', tipo: 'cueros', nombre: 'Cueros Tusi y Mango', detalle: 'Cajas exhibidoras', alt: 'Dos cajas exhibidoras de cueros, una rosada con la palabra Tusi y otra de colores con la palabra Mango.' },
  { id: 'cueros-ocb-organico', tipo: 'cueros', nombre: 'Cueros OCB Organic Hemp', detalle: '1 1/4 · Con filtros', alt: 'Paquete crema de cueros OCB Organic Hemp 1 1/4 con filtros.' },
  { id: 'cueros-ocb-premium-filtros', tipo: 'cueros', nombre: 'Cueros OCB Premium', detalle: '1 1/4 · Con filtros', alt: 'Paquete negro de cueros OCB Premium 1 1/4 con filtros.' },
  { id: 'cueros-ocb-premium', tipo: 'cueros', nombre: 'Cueros OCB Premium', detalle: '1 1/4', alt: 'Paquete negro de cueros OCB Premium 1 1/4.' },
  { id: 'cueros-ocb-canamo', tipo: 'cueros', nombre: 'Cueros OCB Cáñamo Orgánico', detalle: '1 1/4', alt: 'Paquete color kraft de cueros OCB de cáñamo orgánico 1 1/4.' },
  { id: 'cueros-raw-black', tipo: 'cueros', nombre: 'Cueros RAW Black', detalle: 'Classic · Single Wide', alt: 'Paquete negro de cueros RAW Black Classic Single Wide, atado con un hilo.' },
  { id: 'cueros-raw-classic', tipo: 'cueros', nombre: 'Cueros RAW Classic', detalle: 'Single Wide', alt: 'Paquete color kraft de cueros RAW Classic Single Wide, en su envoltorio de plástico.' },
  { id: 'cueros-gorilla-lila', tipo: 'cueros', nombre: 'Cueros Gorilla Rolling Stars', detalle: 'Lila · 50 hojas', alt: 'Paquete lila de cueros Gorilla Rolling Stars con un gorila en la tapa.' },
  { id: 'cueros-gorilla-fucsia', tipo: 'cueros', nombre: 'Cueros Gorilla Rolling Stars', detalle: 'Fucsia · 50 hojas', alt: 'Paquete fucsia de cueros Gorilla Rolling Stars con un gorila con gafas.' },
  { id: 'cueros-gorilla-verde', tipo: 'cueros', nombre: 'Cueros Gorilla Rolling Stars', detalle: 'Verde · 50 hojas', alt: 'Paquete verde de cueros Gorilla Rolling Stars con un gorila de gafas rojas.' },
  { id: 'blones-salpicon', tipo: 'cueros', nombre: 'Blones Papers Salpicón', detalle: 'Mix Fruits · 1 1/4', alt: 'Caja alta de Blones Papers, sabor Salpicón Mix Fruits, con frutas estampadas.' },
  { id: 'blunt-wrap-platinum', tipo: 'cueros', nombre: 'Blunt Wrap Double Platinum', detalle: 'Chocolate y Bubble Gum', alt: 'Dos cajas de Blunt Wrap Double Platinum, una de chocolate y otra de bubble gum.' },
  // Candelas
  { id: 'candelas-clipper', tipo: 'candelas', nombre: 'Candelas Clipper', detalle: 'Reutilizables', alt: 'Exhibidor amarillo con cuatro encendedores Clipper reutilizables de distintos diseños.' },
  { id: 'candela-revolver', tipo: 'candelas', nombre: 'Candela revólver', detalle: 'Metálica', alt: 'Encendedor metálico con forma de revólver y empuñadura negra, sobre una funda de cuero.' },
  { id: 'candela-dorada', tipo: 'candelas', nombre: 'Candela dorada', detalle: 'Metálica · Con relieve', alt: 'Encendedor metálico dorado con una figura femenina en relieve.' },
  { id: 'candela-renault', tipo: 'candelas', nombre: 'Candela Renault', detalle: 'Metálica · Con relieve', alt: 'Encendedor metálico abierto con un auto de carreras Renault en relieve.' },
  { id: 'candela-iron-man', tipo: 'candelas', nombre: 'Candela Iron Man', detalle: 'Metálica · Negra', alt: 'Encendedor metálico negro con la máscara de Iron Man.' },
  // Armadores y bongs
  { id: 'armadores', tipo: 'armadores', nombre: 'Armadores', detalle: 'Tres modelos', alt: 'Tres armadores sobre una superficie negra: uno blanco con base de aluminio, uno negro y uno rosado.' },
  { id: 'bong-mario', tipo: 'armadores', nombre: 'Bong Mario', detalle: 'Figura', alt: 'Bong con forma de Mario, con gorra roja, que sostiene una cazoleta verde.' },
  { id: 'bong-kuromi', tipo: 'armadores', nombre: 'Bong Kuromi', detalle: 'Figura', alt: 'Bong morado con forma de Kuromi, con cuernos y un tubo de vidrio.' },
  { id: 'bong-calavera', tipo: 'armadores', nombre: 'Bong calavera', detalle: 'Vidrio', alt: 'Bong de vidrio con la base en forma de calavera.' },
];

// Vapes (foto del cliente, 2026-12-28: cinco cajas en fila; un recorte por caja). El nombre y los
// puffs son los que se leen en cada caja; sin precios. Llevan nicotina: la sección avisa que la
// venta es solo para mayores de edad.
export const VAPES: Producto[] = [
  { id: 'vape-ulit', nombre: 'Vape ULIT Shellet Plus', detalle: '60K puffs · Durazno mentolado', alt: 'Caja azul del vape desechable ULIT Shellet Plus, de 60K puffs, con banco de carga.' },
  { id: 'vape-nexa', nombre: 'Vape NEXA PIX', detalle: '35000 puffs · Miami Mint', alt: 'Caja del vape NEXA PIX de 35000 puffs, sabor Miami Mint.' },
  { id: 'vape-flavor-beast', nombre: 'Vape Flavor Beast', detalle: '50K puffs · Baja Green Dew', alt: 'Caja verde azulada del vape Flavor Beast Soda Series de 50K puffs, sabor Baja Green Dew.' },
  { id: 'vape-pacha-mama', nombre: 'Vape Pacha Mama', detalle: '25K puffs · Juicy Mango', alt: 'Caja naranja del vape Pacha Mama de 25K puffs, sabor Juicy Mango.' },
  { id: 'vape-dojo', nombre: 'Vape Dojo Sphere S', detalle: '40K puffs · Georgia Peach', alt: 'Caja rosada del vape Dojo Sphere S de 40K puffs, sabor Georgia Peach.' },
];

// Ropa (fotos del cliente, 2026-12-14: «Camiseta, buzo, buzo con capucha»). El nombre es lo que se
// lee en el estampado y el detalle el color y el corte que se ven en la foto: sin tallas, marcas ni
// precios inventados. Por confirmar con el cliente (ver docs/PENDIENTES.md).
export const TIPOS_ROPA = [
  { id: 'camisetas', nombre: 'Camisetas' },
  { id: 'buzos', nombre: 'Buzos' },
  { id: 'capucha', nombre: 'Buzos con capucha' },
] as const;

export const ROPA: Producto[] = [
  // Camisetas
  { id: 'camiseta-angel', tipo: 'camisetas', nombre: 'Camiseta Ángel', detalle: 'Negra · Sin mangas', alt: 'Camiseta negra sin mangas con un ángel niño de ojos vendados y manos en oración, sobre una alfombra gris.' },
  { id: 'camiseta-saints', tipo: 'camisetas', nombre: 'Camiseta Saints', detalle: 'Negra · Sin mangas', alt: 'Camiseta negra sin mangas con la palabra Saints, una figura encapuchada de alas azules y la frase For only heaven.' },
  { id: 'camiseta-never-abandon', tipo: 'camisetas', nombre: 'Camiseta Never Abandon', detalle: 'Verde · Sin mangas', alt: 'Camiseta verde oscuro sin mangas con un ángel y el texto Never abandon the light.' },
  { id: 'camiseta-angel-demonio', tipo: 'camisetas', nombre: 'Camiseta Ángel y demonio', detalle: 'Negra · Sin mangas', alt: 'Camiseta negra sin mangas con un ángel de alas doradas que sostiene una lanza sobre un demonio rojo.' },
  { id: 'camiseta-freedom', tipo: 'camisetas', nombre: 'Camiseta Freedom', detalle: 'Negra', alt: 'Camiseta negra con la palabra Freedom en letras de grafiti rosado y una mujer rubia con gafas azules.' },
  { id: 'camiseta-blessed', tipo: 'camisetas', nombre: 'Camiseta Blessed', detalle: 'Negra', alt: 'Camiseta negra con la palabra Blessed en grafiti rosado y una mujer encapuchada en oración.' },
  { id: 'camiseta-trust-the-journey', tipo: 'camisetas', nombre: 'Camiseta Trust the Journey', detalle: 'Negra', alt: 'Camiseta negra con una mujer de pelo rosado y alas de plumas rosadas; abajo, Trust the journey.' },
  // Buzos
  { id: 'buzo-faith', tipo: 'buzos', nombre: 'Buzo Faith', detalle: 'Beige', alt: 'Buzo beige con un ángel de alas blancas y la palabra Faith estampados en la espalda.' },
  { id: 'buzo-rojo-cruz', tipo: 'buzos', nombre: 'Buzo con cruz', detalle: 'Rojo', alt: 'Buzo rojo con una cruz de joyas sobre unos labios en blanco y negro y letras blancas en las mangas.' },
  { id: 'buzo-rojo-letras', tipo: 'buzos', nombre: 'Buzo con letras', detalle: 'Rojo · Cuello y mangas', alt: 'Buzo rojo liso con letras góticas blancas alrededor del cuello y a lo largo de las mangas.' },
  // Buzos con capucha
  { id: 'capucha-oppression', tipo: 'capucha', nombre: 'Buzo con capucha Oppression', detalle: 'Negro', alt: 'Buzo negro con capucha y una medusa y una cabeza de estatua estampadas, con la palabra Oppression.' },
  { id: 'capucha-mystic', tipo: 'capucha', nombre: 'Buzo con capucha Mystic', detalle: 'Negro · Estampado en la manga', alt: 'Buzo negro doblado con la palabra Mystic y ramas de cerezo rosadas estampadas en la manga.' },
  { id: 'capucha-blessed-by-chaos', tipo: 'capucha', nombre: 'Buzo con capucha Blessed by Chaos', detalle: 'Negro', alt: 'Buzo negro con capucha y una mujer de colores vivos con la lengua afuera; abajo, Blessed by Chaos.' },
  { id: 'capucha-angels', tipo: 'capucha', nombre: 'Buzo con capucha Angels', detalle: 'Negro', alt: 'Buzo negro con capucha y una mujer con cuernos y halo sobre un círculo rojo, con la palabra Angels.' },
  { id: 'capucha-monja', tipo: 'capucha', nombre: 'Buzo con capucha Monja', detalle: 'Negro · Estampado en la espalda', alt: 'Buzo negro con capucha y una monja tatuada que fuma, rodeada de letras góticas, en la espalda.' },
];

/** Mensaje de WhatsApp para preguntar por un producto de la tienda. */
export const textoProducto = (p: Producto) =>
  `Hola, vi en la página «${p.nombre}${p.detalle ? ` · ${p.detalle}` : ''}» y quiero saber si está disponible.`;
