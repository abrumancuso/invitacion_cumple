# Abru cumple 23 — Pool Party

Invitación web estática, mobile-first, sin backend ni build. HTML5 + CSS3 + JavaScript vanilla.

## Ponerla online

Subí esta carpeta a GitHub y activá **Settings → Pages → Deploy from a branch → main / root**, o importá el repo en Vercel con:

- Framework Preset: **Other**
- Build Command: vacío
- Output Directory: `.`

## Antes de compartir

1. **Fotos:** pisá `assets/foto-chica.png`, `assets/foto-1.jpg` y `assets/foto-2.jpg`. Mirá `assets/README.md`.
2. **23:** por defecto es tipografía editorial con relleno dorado. Si agregás `assets/globos-23.png` (globos reales sin fondo), el JS lo detecta y reemplaza el texto automáticamente.
3. **Confirmación:** el botón abre WhatsApp con el mensaje precargado usando `https://wa.me/?text=...`. El invitado elige el contacto y envía. Sin número hardcodeado.

## Estructura

- `index.html` — marca, metatags OG, póster editorial sin dibujitos SVG, 23 tipográfico y comentarios de assets.
- `styles.css` — paleta `#007DCC`, `#FFB900`, `#D10056`, `#B2054C` sobre papel `#F7F3EC`; Montserrat, Playfair Display y Courier Prime.
- `script.js` — cuenta regresiva, checklist de 3 opciones, confeti y armado del link de WhatsApp.
- `assets/` — fotos, placeholders y README.

Accesibilidad: animaciones desactivadas con `prefers-reduced-motion`, botones reales con `aria-pressed`, foco visible y `noscript` para que el collage no quede invisible.
