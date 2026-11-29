# Assets

## Fotos reemplazables

Pisá estos archivos con los mismos nombres. No hace falta tocar `index.html`.

| Archivo | Medidas sugeridas | Formato | Dónde aparece |
| --- | --- | --- | --- |
| `foto-chica.png` | 900 × 1200 px | PNG o JPG, blanco y negro | Tira izquierda |
| `foto-1.jpg` | 1200 × 1200 px | JPG, fondo blanco liso | Recorte central con sombra |
| `foto-2.jpg` | 1000 × 1250 px | JPG, blanco y negro | Polaroid abajo |

El CSS aplica `grayscale(1) contrast(1.3)`, así que no hace falta convertirlas a blanco y negro a mano.

## Globos 23 (opcional)

Hoy el "23" se dibuja con un SVG inline con gradientes dorados. Si querés usar tu propia imagen:

1. Guardá `globos-23.png` acá (sugerido: **1200 × 1000 px**, fondo transparente).
2. En `index.html`, descomentá la línea:

```html
<img class="globos__png" src="assets/globos-23.png" alt="23 en globos dorados">
```

Está justo debajo del botón `#num23`. Si usás el PNG, conviene ocultar el botón SVG para que no se superpongan.

## Placeholders

Los `placeholder-*.svg` se muestran solo mientras faltan las fotos. No hace falta abrirlos ni editarlos.

## WhatsApp

El RSVP usa `https://wa.me/?text=...`: el invitado elige el contacto y aprieta enviar. No hay número hardcodeado ni backend.
