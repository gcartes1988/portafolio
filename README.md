# Portafolio · Gustavo Cartes Escobar

Diseñador gráfico integral en Concepción, Chile. Diseño + código.

Sitio estático (HTML, CSS y JavaScript sin dependencias) publicado en Netlify. El formulario de contacto usa Netlify Forms.

## Estructura

- `index.html` · página principal (encabezado, trabajo, seis servicios, cómo trabajo, IA en el proceso, sobre mí, contacto)
- `proyectos.js` · datos de cada proyecto (para agregar uno, se suma un objeto al arreglo `PROYECTOS`)
- `servicios.js` · contenido de las páginas de servicio y las 8 etapas de la IA en el proceso
- `build.js` · genera las páginas estáticas a partir de esos datos
- `script.js` · interacción del inicio: filtros, fichas, series con ediciones, tema claro/oscuro, formulario
- `pagina.js` · tema claro/oscuro en las páginas interiores
- `styles.css` · estilos (escala tipográfica y espaciado en múltiplos de 4)
- `gracias.html` · página tras enviar el formulario
- `img/` · imágenes de cada proyecto (`portada.jpg`, `portada-800.jpg`, `01.jpg`…), cada una con su versión `.webp`

### Archivos generados (no editar a mano)

`node build.js` crea o actualiza:

- `proyectos/index.html` y `proyectos/<proyecto>/index.html`
- `servicios/index.html` y `servicios/<servicio>/index.html`
- `404.html` y `sitemap.xml`
- el bloque de las 8 etapas de la IA dentro de `index.html`

Después de editar `proyectos.js` o `servicios.js`, ejecuta `node build.js` y sube los cambios. Netlify publica la carpeta tal cual, sin paso de compilación.

### Imágenes nuevas

El sitio muestra la versión `.webp` de cada JPG. Al agregar una imagen, crea también su `.webp` (por ejemplo con `cwebp -q 80 01.jpg -o 01.webp`).

## SEO

- `robots.txt` apunta a `sitemap.xml`.
- Cada página tiene su título, descripción, URL canónica, Open Graph y datos estructurados (JSON-LD: Person, WebSite, CreativeWork, Service, BreadcrumbList).
- `_redirects` mantiene las direcciones antiguas (301), por ejemplo la ex página de servicio de IA.
- Si se configura un dominio propio, hay que cambiar `BASE` en `build.js`, la URL canónica y Open Graph de `index.html` y `robots.txt`, y agregar una redirección 301 desde netlify.app.

Las capturas de herramientas internas tienen cifras, nombres y RUT cambiados.

Tipografías: Bricolage Grotesque y Martian Mono (Google Fonts, licencia OFL).
