# Almacén Bonito de Andrea

Catálogo web de Almacén Bonito de Andrea: galletas y regalos de Navidad, joyería, sacos y pijamas.
Los visitantes arman un carrito sin iniciar sesión y cotizan la disponibilidad por WhatsApp
(+57 311 496 6970) con un mensaje que ya trae los productos elegidos.

Sitio: https://montenegroc597-web.github.io/almacen-bonito-de-andrea/

## Cómo actualizar productos

Todo el catálogo vive en `js/products.js`:

- `price`: precio en COP como número (`65000`). `null` muestra "Consultar".
- `imgs`: hasta 2 fotos, guardadas en `img/`.
- `soldOut: true`: muestra el producto como "Agotado" y desactiva el botón.
- `code`: código de la hoja de inventario (`PROD-XXX`), cuando exista.

Sitio estático (HTML, CSS y JavaScript), sin dependencias ni paso de compilación.

Al publicar cambios, sube el número `?v=` de `css/styles.css`, `js/products.js` y `js/app.js` en `index.html`
para que los navegadores descarguen la versión nueva.
