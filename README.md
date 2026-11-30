# Abru cumple 23 — Pool Party

Invitación web estática, mobile-first, sin backend ni build. HTML5 + CSS3 + JavaScript vanilla.

## Ponerla online

Subí esta carpeta completa a un repo de GitHub y activá **Settings → Pages → Deploy from a branch → main / root**. En Vercel podés arrastrar la carpeta directamente. No hay dependencias ni comandos de build.

## Antes de compartir

1. **Fotos:** pisá `assets/foto-chica.png`, `assets/foto-1.jpg` y `assets/foto-2.jpg`. Mirá `assets/README.md` para medidas y formato. Mientras no estén, se ven placeholders SVG.
2. **WhatsApp:** en `script.js`, poné tu número en `WHATSAPP_NUMBER` (ejemplo: `'5491122334455'`, con código de país y área, sin `+` ni espacios) para que el botón abra directamente tu chat. Si lo dejás vacío, abre el compartir de WhatsApp y el invitado elige tu contacto. Sin servidor.
3. **Fecha:** la cuenta regresiva usa `2026-12-19T12:00:00-03:00` (sábado 19 de diciembre, 12 hs hora Argentina). Cambiala en `EVENT_ISO` si hace falta.

## Estructura

- `index.html` — marca, metatags Open Graph, stickers SVG inline y comentario con specs de fotos.
- `styles.css` — dirección de arte scrapbook/Y2K, grano SVG, layout y animaciones.
- `script.js` — cuenta regresiva, checklist, confeti, revelado de notas y link de RSVP.
- `assets/` — fotos y placeholders.

Accesibilidad: animaciones desactivadas con `prefers-reduced-motion`, botones reales con `aria-pressed`, foco visible y `noscript` para que el collage no quede invisible.
