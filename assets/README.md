# Reemplazar las fotos

Pisá estos archivos con los mismos nombres. No hace falta tocar `index.html`.

| Archivo | Medidas sugeridas | Formato | Dónde aparece |
| --- | --- | --- | --- |
| `foto-chica.png` | 900 × 1200 px | PNG con fondo transparente | Tira tipo cabina, arriba a la izquierda |
| `foto-1.jpg` | 1200 × 1200 px | JPG, blanco y negro, fondo blanco liso | Recorte silueteado con sombra |
| `foto-2.jpg` | 1000 × 1250 px | JPG, blanco y negro | Polaroid pegada con cinta, abajo |

Recomendaciones:

- Blanco y negro de **alto contraste** (el CSS ya aplica `grayscale(1) contrast(1.28)`; si la foto ya viene en B&W, se ve mejor todavía).
- Para `foto-1.jpg`, si el fondo no es blanco liso, el efecto de recorte se pierde. Si podés, exportala como PNG con fondo transparente y cambiá la extensión en `index.html`.
- Peso por imagen: hasta ~300 KB para que cargue rápido en celular. Podés pasarlas por `squoosh.app`.
- Los SVG `placeholder-*.svg` son los que se ven mientras no estén las fotos reales. Si las subís, no se muestran nunca.
- Si querés cambiar el mensaje de WhatsApp, editá `RSVP_TEXT` en `script.js`; tu número va en `WHATSAPP_NUMBER` del mismo archivo.
