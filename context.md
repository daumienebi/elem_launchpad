Crea un proyecto web estático y muy sencillo llamado "Launchpad — Erhun Empire". 
Es un panel de accesos rápidos para la tablet de 11 pulgadas del dueño de una tienda física (perfil no técnico), desde donde accederá con un solo toque a distintas pantallas de Odoo Online y al portal de envíos GLS.

### Requisitos técnicos y de estructura (MUY IMPORTANTE)
No uses frameworks complejos ni backend. Usa solo HTML, CSS y JavaScript puro, listo para subir directamente a Cloudflare Pages. Separa todo en estos 4 archivos para que sea facilísimo de editar en el futuro:

1. `config.js`: 
   - Debe contener un único objeto de configuración (`APP_CONFIG`) con:
     - Nombre de la tienda (`"Erhun Empire"`), subtítulo (`"Panel de gestión rápida"`) y un texto de ayuda al pie (`"¿Te has perdido? Cierra la pestaña y vuelve a abrir este panel."`).
     - Un array `buttons` donde cada botón tenga: `title` (título), `description` (subtítulo corto), `icon` (un emoji o icono SVG limpio), `url` (URL de ejemplo/placeholder), `openInNewTab` (booleano) y `accentColor` (opcional, por si queremos destacar un botón).
   - Incluye estos 5 botones de ejemplo:
     1. "Pedidos pendientes" (Entregas listas para preparar en Odoo)
     2. "Actualizar stock" (Inventario físico en Odoo)
     3. "Portal GLS" (Crear envíos y sacar etiquetas)
     4. "Catálogo de productos" (Ver o editar productos en Odoo)
     5. "Ventas e informes" (Resumen de ventas en Odoo)

2. `styles.css`:
   - Define TODAS las variables de diseño en `:root` al principio del archivo (color de fondo, color de tarjetas, color de texto principal, texto secundario, color de acento de marca, bordes, radios y tamaños de fuente) con comentarios claros en español para cambiar los colores en segundos.
   - Diseño limpio, moderno, con mucho contraste y optimizado para pantalla táctil de tablet (11 pulgadas en horizontal y vertical): cuadrícula de botones grandes (2 o 3 columnas en tablet, 1 en móvil), buen espaciado y feedback visual claro al pulsar.

3. `index.html`:
   - Estructura mínima y limpia que renderiza el título, la cuadrícula de botones y el pie de página leyendo dinámicamente desde `config.js`.
   - Incluye obligatoriamente en el `<head>`: `<meta name="robots" content="noindex, nofollow">` para que no aparezca en buscadores.
   - Añade también etiquetas básicas de PWA/Web App (`apple-mobile-web-app-capable`, `theme-color`) para que al fijarlo en el escritorio de la tablet Android se vea como una app limpia.

4. `robots.txt`:
   - Configurado con `User-agent: *` y `Disallow: /` para bloquear cualquier rastreo.

### Reglas adicionales
- Código limpio, sin dependencias externas pesadas (ni librerías CDN innecesarias) para que cargue al instante.
- No incluyas contraseñas ni lógica de login (las sesiones se guardan en el navegador de la tablet).
- Añade un `README.md` muy breve explicando en 3 líneas cómo cambiar un botón en `config.js` y un color en `styles.css`.