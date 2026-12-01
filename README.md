# Tigre Tattoo Supply — landing

Página de una sola pantalla para **Tigre Tattoo Supply** (tatuajes, piercings e insumos para tatuadores) —
Cra. 39 #39-90, Antonio Nariño, Cali. Estática (Astro), ventas y consultas por WhatsApp.

## Uso

```
npm install
npm run dev          # desarrollo en http://localhost:5740
npm run build        # compila a dist/ y escribe la CSP con huellas
npm run preview      # sirve dist/ con las cabeceras de producción en http://localhost:5741
npm run verificar    # enlaces, mensajes de WhatsApp, secretos y cabeceras
```

Otros scripts: `npm run imagenes` (logo del PDF, íconos, og.jpg y fotos desde `_material/`),
`npm run fuentes` (Archivo autoalojada y recortada), `npm run encabezados` (regenera `vercel.json`).
QA: `node scripts/qa/capturas.mjs`, `node scripts/qa/intro.mjs`, `node scripts/qa/quieta.mjs`.

## Dónde se cambia cada cosa

- **Datos del negocio** (WhatsApp, mensajes por categoría, redes, dirección, horario): `src/data/negocio.ts`.
- **Secciones:** `src/components/` (Intro, Cabecera, Hero, Banda, Servicios, Experiencia, Supply, Contacto, Pie).
- **Estilos base:** `src/styles/global.css` · **JS:** `src/scripts/main.ts`.
- **Seguridad:** `docs/SEGURIDAD.md` · **Pendientes del cliente:** `docs/PENDIENTES.md`.

## Origen del contenido

Todo sale del PDF del negocio, su logo oficial (PDF de CorelDRAW, rasterizado sin cambios), la ficha
de Google Maps y su Instagram (biografía y 6 fotos de trabajos). No hay precios, promociones ni
productos inventados.
