# Pendientes — Tigre Tattoo Supply

Datos que la página NO inventa y que conviene confirmar con el cliente:

- **Facebook:** el PDF dice @tigretattoosupply, pero `facebook.com/tigretattoosupply` responde «Este contenido no está disponible» (2026-12-01). Cuando el cliente confirme el enlace, descomentar la línea en `src/data/negocio.ts` (`REDES`).
- **Fotos de productos (2026-12-03):** el cliente mandó 41 fotos a `Desktop/tigre` (copias en `_material/dic03/d-NN.jpg`): 27 insumos, 9 joyas y 4 de gorras (d-03 es copia de d-02). Están en la tienda (`src/data/tienda.ts`, fotos en `src/assets/fotos/tienda/`, recorte 3:4 en `scripts/imagenes.mjs`, lista TIENDA). Nombres tomados de las etiquetas; sin precios. Cada tarjeta abre WhatsApp con el nombre del producto.
- **Por confirmar con el cliente:** el nombre de d-21 («Filtro polarizador con clip · para celular», deducido de la foto) y si las gafas con clip polarizado (d-20) van en insumos. Faltan fotos de camisas y de accesorios 420 (la sección los nombra y manda a WhatsApp).
- **«Accesorios para fumadores» → «Accesorios 420»** (pedido del cliente por audio, 2026-12-03).
- **Fotos de trabajos:** 6 del Instagram del negocio (aprobado el 2026-12-01) y 27 de las 33 que mandó el cliente por WhatsApp (2026-12-02), organizadas en `src/assets/fotos/{tatuajes,piercings,perfumes}/`. Originales en `_material/` (fuera de git).
- **Fotos con una zona tapada (pedido del cliente, 2026-12-02):** 3 de piercing de pezón (wa-05, 10, 19) con el pezón tapado por una elipse negra (la joya queda a la vista) y el tatuaje de manos (wa-23) con el nombre y la fecha tapados por una franja negra. Relleno opaco aplicado en `scripts/imagenes.mjs` (TAPADAS) antes de guardar: lo tapado no está en el repositorio. Medidas en píxeles del original por si hay que ajustar.
- **Fotos que NO se publicaron:** wa-04 y wa-09 (el mismo piercing de pezón que wa-05 y wa-10, desde otro ángulo) y 4 repetidas o menos claras (wa-06, 26, 29, 33).
- **Perfumes:** se muestran con el nombre de la caja, sin precios ni la palabra «original» (no hay datos de eso). Cada tarjeta abre WhatsApp preguntando por ese perfume.
- **Ciudad:** el PDF no la dice; la ficha de Google Maps del negocio (mismo teléfono) está en **Cali**. El brief pedía SEO para Medellín: se usó Cali porque es la ubicación real.
- **Horario:** tomado de Google Maps (lun–sáb 9:30 a. m.–7:30 p. m., dom cerrado); el usuario aprobó publicarlo. Festivos sin confirmar.
- **Dominio:** sin dominio definitivo. En Vercel se usa solo el dominio de producción del proyecto (`VERCEL_PROJECT_PRODUCTION_URL`) para canonical, Open Graph y sitemap. Con dominio propio, definir `SITE_URL=https://dominio` en las variables del proyecto.
