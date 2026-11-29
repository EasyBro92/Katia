# Katia — app de reservas para peluquería

Primer boceto funcional de una web para móvil donde las clientas eligen un peinado o servicio, ven el precio y piden día y hora.

Idiomas: **ruso (principal)**, español, inglés y catalán. Se elige al entrar, se recuerda en el dispositivo y se cambia desde la bandera de arriba.

## Cómo probarla

Descarga el repositorio y abre `index.html` en el navegador. No hace falta instalar nada. La tipografía se carga de Google Fonts.

## Instalarla en el móvil

La portada tiene un botón para **Android** y otro para **iPhone / iPad**. En Android se abre el aviso de instalación del teléfono cuando el navegador lo permite; si no, y siempre en iPhone, se muestran los pasos. Funciona desde la dirección publicada (https), no abriendo el archivo.

## Qué hay en cada carpeta

| Ruta | Contenido |
| --- | --- |
| `index.html` | Página de la app |
| `css/styles.css` | Colores y diseño |
| `js/data.js` | Nombre del salón, precios, traducciones, horarios, peinados y banderas |
| `js/app.js` | Pantallas y funcionamiento |
| `manifest.webmanifest`, `sw.js`, `icons/` | Lo necesario para instalarla como app |
| `docs/lista-de-precios.md` | La lista original en ruso con su traducción |
| `diseno/` | Archivos del boceto visual (solo se ven en el lienzo de diseño de Claude, no abriéndolos directamente) |

## Todavía no hace

- **No guarda ni envía reservas.** Falta un servidor o servicio de agenda.
- Los horarios son de ejemplo y los días son los 6 siguientes sin contar domingos.
- Las fotos son provisionales, de Pexels, y se cargan desde internet (lista en `docs/fotos.md`). Antes de abrirla a clientas, sustitúyelas por fotos propias (con permiso) en `PHOTOS` (`js/data.js`). Donde la página no permite imágenes externas se ven dibujos.

## Pendiente de decidir

- Nombre del salón (`SALON` en `js/data.js`), dirección, teléfono y horario (`addr` y `hrs` en cada idioma).
- «+ утюжок – 30 €»: ahora figura como 30 € en total; confirmar si se suma al peinado.
- Duración de cada servicio y cuántas personas atienden.
- Revisar las traducciones, sobre todo catalán y ruso.

## Privacidad

No subas al repositorio fotos de la libreta ni datos de clientas o de acceso a organismos.
