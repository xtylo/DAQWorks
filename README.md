# DAQWorks

Sitio web responsivo para DAQ Arquitectura (Hermosillo, Sonora).

## Estructura

- `docs/` — el sitio publicado en https://daqworks.mx (GitHub Pages: rama principal, carpeta `/docs`).
  - `index.html` — página de inicio: la propuesta C (generada por `build.js`, no editar a mano).
  - `CNAME` — dominio propio para GitHub Pages (`daqworks.mx`).
  - `propuestas/` — las tres propuestas de diseño originales y su índice (`propuestas/index.html`, marcado `noindex`).
    - `a-obra-negra.html` — oscuro, fiel al portafolio.
    - `b-plano.html` — claro, técnico.
    - `c-en-sitio.html` — industrial, alto contraste. **Elegida por el cliente.**
  - `assets/img/` — logo, favicons y fotos extraídas del portafolio (baja resolución; reemplazar por originales).
  - `assets/img/clientes/` — logos de clientes en blanco, recortados del portafolio.
  - `assets/js/contacto.js` — envía el formulario de contacto por WhatsApp. El número destino está en `data-whatsapp` del formulario, en `canvas/Sitio.dc.html` (formato `52` + 10 dígitos, sin `+`).
- `canvas/` — fuente de diseño (`*.dc.html`, `canvas.json`) y `build.js`. Después de cualquier cambio en la fuente, correr `node canvas/build.js` desde la raíz: regenera `docs/index.html` y `docs/propuestas/*.html`.
- `PORTAFOLIO DAQ.pdf` — portafolio de servicios del cliente (fuente del contenido). No se publica en el sitio, pero sí es visible en el repositorio si este es público.

## Pendientes con el cliente

- Fotos originales en alta resolución.
- Nombres y ubicaciones reales de los proyectos.
- Logos de clientes y permiso de uso; confirmar "Gobierno de Sonora".
- ~~Elegir dirección de diseño~~ → propuesta C.
- Número definitivo de WhatsApp (actualmente el temporal 521234567890).
- Nombres de los clientes con logo de árbol (`arbol.png`) y logo "T" (`t-logo.png`), para el texto alternativo.
- Logos de clientes en buena calidad (los actuales vienen del PDF).
