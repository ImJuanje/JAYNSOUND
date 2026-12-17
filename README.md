# JAYN SOUND — Web oficial

Landing de una sola página: **HTML5 + CSS3 + JavaScript vanilla**. Sin build, sin dependencias, sin backend.
Se despliega tal cual en Netlify.

## Probar en local
```bash
cd jaynsound
python3 -m http.server 8080      # o: npx serve .
# abre http://localhost:8080
```
> El formulario **no envía** en local (Netlify Forms solo existe en Netlify). La web lo indica con un
> mensaje claro y no simula ningún envío. Para probarlo de verdad: `npx netlify dev` (puerto 8888).

## Publicar en Netlify
1. Sube la carpeta a GitHub.
2. En Netlify: *Add new site → Import from Git*. Build command: vacío. Publish directory: `.`
3. Netlify detecta el formulario `booking` en el primer despliegue (Site → Forms).
   Configura ahí las notificaciones por email (Forms → Form notifications).
4. Ejecuta `./tools/set-domain.sh https://tu-dominio.com` antes de publicar (canonical, OG, sitemap, robots).

## Estructura
```
index.html            Estructura y textos
css/styles.css        Estilos (índice numerado en la cabecera del archivo)
js/config.js          ★ TODOS los datos editables (redes, email, sesiones, fotos, presskit)
js/main.js            Menú, animaciones, render de config, formulario
assets/fonts          Space Grotesk, Manrope y JetBrains Mono autoalojadas (sin peticiones externas)
assets/logos          Logo provisional en SVG (principal y alternativo) + icono
assets/icons          Favicon, apple-touch-icon
assets/images         og-image.png y, en el futuro, tus fotos
assets/presskit       Aquí irá el PDF y recursos descargables
tools/                set-domain.sh y og.html (fuente de la imagen para redes)
```

## QUÉ DEBES SUSTITUIR (todo está en `js/config.js` salvo lo indicado)
| Pendiente | Dónde | Hasta entonces |
|---|---|---|
| Correo de booking y teléfono | `contact` | Se oculta el contacto directo; el formulario sigue funcionando |
| Instagram, TikTok, SoundCloud | `social` | Enlaces desactivados con etiqueta "Próximamente" |
| URLs de sesiones SoundCloud | `sessions[].soundcloudUrl` | Tarjeta "Próximamente" + aviso; sin reproductores falsos |
| DJ edits / mashups | `edits` | Espacio reservado |
| Foto hero | `images.hero` | Composición ambiental abstracta (SVG), no representa a nadie |
| Foto "Sobre JAYN" | `images.about` | Ilustración provisional marcada "Imagen provisional" |
| Galería (6 huecos) | `gallery` | Placeholders marcados como tales |
| Presskit PDF y recursos | `presskit` | Botón desactivado "Próximamente" |
| Privacidad / cookies / aviso legal | `legal` | Desactivados hasta que existan las páginas |
| Dominio real | `tools/set-domain.sh` | Marcador `TU-DOMINIO.com` |
| Logotipo oficial | `index.html` (`<symbol id="jayn-logo">`) y `assets/logos/` | Versión tipográfica/geométrica provisional |
| `sameAs` (redes) en datos estructurados | JSON-LD de `index.html` | Se omite para no inventar |

## Imágenes
No se ha incluido ninguna fotografía de terceros: no hay imágenes externas ni de stock. Todo lo visual
provisional es generado (SVG/CSS) y no representa a ninguna persona. Cuando añadas fotos propias:
WebP/AVIF, hero ≈1920×1080 (<250 KB), resto ≈1600 px de ancho, y rellena las rutas en `config.js`.

## Notas
- Respeta `prefers-reduced-motion`. Navegación por teclado con foco visible y enlace "Saltar al contenido".
- Antispam: honeypot `bot-field` (Netlify). Puedes añadir reCAPTCHA desde Netlify si lo necesitas.
- No hay cookies ni analítica; si añades analítica, prepara el aviso de cookies.
