# Pendientes — Tigre Tattoo Supply

Datos que la página NO inventa y que conviene confirmar con el cliente:

- **Facebook:** el PDF dice @tigretattoosupply, pero `facebook.com/tigretattoosupply` responde «Este contenido no está disponible» (2026-12-01). Cuando el cliente confirme el enlace, descomentar la línea en `src/data/negocio.ts` (`REDES`).
- **Fotos de productos:** no hay fotos de insumos, joyería, gorras, camisas ni accesorios. Las secciones de tienda funcionan sin ellas (consulta por WhatsApp). Si llegan, se agregan en `src/assets/fotos/` y en el componente correspondiente.
- **Fotos de trabajos:** se usaron 6 publicaciones del Instagram del negocio (aprobado por el usuario el 2026-12-01). Originales en `_material/instagram/` (fuera de git).
- **Ciudad:** el PDF no la dice; la ficha de Google Maps del negocio (mismo teléfono) está en **Cali**. El brief pedía SEO para Medellín: se usó Cali porque es la ubicación real.
- **Horario:** tomado de Google Maps (lun–sáb 9:30 a. m.–7:30 p. m., dom cerrado); el usuario aprobó publicarlo. Festivos sin confirmar.
- **Dominio:** sin dominio definitivo. En Vercel se usa solo el dominio de producción del proyecto (`VERCEL_PROJECT_PRODUCTION_URL`) para canonical, Open Graph y sitemap. Con dominio propio, definir `SITE_URL=https://dominio` en las variables del proyecto.
