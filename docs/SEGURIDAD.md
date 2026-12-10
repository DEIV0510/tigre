# Seguridad — Tigre Tattoo Supply

La página es **estática**: no tiene servidor propio, base de datos, panel administrativo, inicio de
sesión, formularios ni carga de archivos. Los pedidos y consultas se hacen por WhatsApp. Eso reduce
mucho la superficie de ataque, pero **ninguna configuración hace imposible un ataque**; estas son las
medidas aplicadas y las que dependen del proveedor de hosting.

## Aplicado en el código

| Medida | Cómo |
| --- | --- |
| Content Security Policy restrictiva | `scripts/csp.mjs` escribe al compilar un `<meta http-equiv="Content-Security-Policy">` con la huella SHA-256 de cada script y estilo en línea. Solo corre código propio: sin `unsafe-inline`, sin `eval`, sin dominios externos de scripts. Imágenes, fuentes y conexiones solo del propio sitio. `frame-src` solo Google Maps (el mapa se carga si la persona lo pide). |
| Protección contra XSS | CSP con huellas + `require-trusted-types-for 'script'` y `trusted-types 'none'`: cualquier `innerHTML`/`eval` queda bloqueado por el navegador. El JS del sitio no escribe HTML como texto. No hay entradas de usuario que se pinten en la página. |
| Clickjacking | `X-Frame-Options: DENY` y `frame-ancestors 'none'`. |
| Cabeceras de seguridad | `Strict-Transport-Security` (2 años), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (cámara, micrófono, ubicación, pagos… apagados), `Cross-Origin-Resource-Policy: same-site`, `X-Permitted-Cross-Domain-Policies: none`. Una sola fuente: `scripts/encabezados.mjs` → `vercel.json` y `public/_headers`. |
| Enlaces externos | Todos con `rel="noopener noreferrer"` (lo comprueba `npm run verificar`). |
| Secretos | No hay claves, tokens ni contraseñas en el código ni en el sitio publicado (lo revisa `npm run verificar`). `.env*` está en `.gitignore`. |
| Datos personales | No se recoge ni guarda información de visitantes. Sin cookies, sin analítica, sin píxeles de terceros. Las fotos se publican sin metadatos (EXIF). Se descartaron fotos con nombre y fecha de un cliente. |
| Terceros | Ninguna librería en el navegador. Fuentes autoalojadas (sin Google Fonts). Google Maps solo se conecta si la persona pulsa «Ver mapa aquí». |
| Dependencias | Solo `astro` y `sharp` en producción. `npm audit`: 0 vulnerabilidades (2026-12-10, Astro 7.5.0). `css-what` 7 (avisos moderados, dentro de `svgo`, que Astro usa solo al compilar) se fuerza a 8.1.0 con `overrides` en `package.json`; el sitio compilado salió idéntico. Quitar el override cuando `svgo` lo actualice. Revisar con `npm audit` y `npm outdated` antes de cada cambio grande. |
| Listado de carpetas y rutas | El sitio no expone carpetas (Vercel no lista directorios; el servidor local tampoco). Rutas inexistentes → 404 propia. |

### Lo que NO aplica (y por qué)

- **Inyección SQL, CSRF, rate limiting de endpoints, validación de formularios, carga de archivos, copias de seguridad de BD:** no hay backend, base de datos, formularios ni endpoints. Si en el futuro se agrega alguno, hay que implementarlos (validación en servidor, tokens CSRF, límites por IP, consultas parametrizadas, respaldos).
- **Cross-Origin-Opener-Policy `same-origin`:** se dejó fuera a propósito. Con ella Chrome cambia de proceso al cargar y Lighthouse/PageSpeed no pueden medir (error `NO_NAVSTART`). El sitio no tiene sesión ni datos que aislar.

## Depende del hosting (Vercel)

1. **HTTPS obligatorio y certificado SSL válido:** Vercel emite y renueva el certificado y redirige HTTP → HTTPS automáticamente, también en dominios propios. Al conectar un dominio, comprobar que el certificado quede «Valid» en *Project → Settings → Domains*.
2. **Cabeceras:** se aplican desde `vercel.json` (ya incluido). Comprobar después de publicar: `curl -I https://<dominio>/`.
3. **HSTS preload** (opcional): solo cuando el dominio definitivo y todos sus subdominios sirvan HTTPS.
4. **Cuenta:** activar verificación en dos pasos en GitHub y Vercel; el repositorio es la llave del sitio.
5. **Dominio:** bloquear transferencias en el registrador y activar 2FA allí también.

## Comprobar

```
npm run build
npm run preview      # servidor local con las mismas cabeceras que producción (puerto 5741)
npm run verificar    # enlaces, WhatsApp, secretos y cabeceras
```
