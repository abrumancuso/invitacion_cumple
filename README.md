# Abru cumple 23 — Pool Party

Invitación web estática, mobile-first, sin backend ni build. HTML5 + CSS3 + JavaScript vanilla.

## Ponerla online

Subí esta carpeta a GitHub y activá **Settings → Pages → Deploy from a branch → main / root**, o importá el repo en Vercel con:

- Framework Preset: **Other**
- Build Command: vacío
- Output Directory: `.`

## Antes de compartir

1. **Fotos:** pisá `assets/foto-chica.png`, `assets/foto-1.jpg` y `assets/foto-2.jpg`. Mirá `assets/README.md`.
2. **Globos 23:** por defecto son paths SVG dorados inline (sin fuentes ni `<use>`). Si querés tu PNG, agregá `assets/globos-23.png` y descomentá el `<img>` en `index.html`.
3. **Confirmación:** el botón abre WhatsApp con el mensaje precargado usando `https://wa.me/?text=...`. El invitado elige el contacto y envía. Sin número hardcodeado.

## Estructura

- `index.html` — marca, metatags OG, stickers SVG globos/estrellas/besos/banderines y comentarios de assets.
- `styles.css` — paleta azul `#2391FF`, amarillo `#FFF83F`, dorado `#FFCD54`, fucsia `#F70063` sobre papel `#F5F1E8`; tipografía Fredoka (divertida), Montserrat/Playfair (titulares) y Courier Prime (Maps).
- `script.js` — cuenta regresiva, checklist de 3 opciones, confeti y armado del link de WhatsApp.
- `assets/` — fotos, placeholders y README.

Accesibilidad: animaciones desactivadas con `prefers-reduced-motion`, botones reales con `aria-pressed`, foco visible y `noscript` para que el collage no quede invisible.
