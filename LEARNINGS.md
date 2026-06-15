# Learnings

## Servir HTML crudo en Astro + Starlight

Para servir una página HTML independiente (sin procesamiento de Starlight):

1. Colocar el archivo `.html` en `public/` — Astro lo sirve tal cual en la ruta `/filename.html`
2. Para enlazarlo desde un MDX, usar un link normal `<a href="/filename.html">texto</a>`
3. Para enlazarlo desde el sidebar de Starlight (`astro.config.mjs`), usar `link: '/filename.html'` (sin trailing slash, porque es un archivo, no una ruta Starlight)

### Agregar una página MDX nueva al sidebar

1. Crear el archivo MDX en `src/content/docs/<ruta>/`
2. Agregar entrada en `astro.config.mjs` → `sidebar`, usando `link` (NO `href`) con trailing slash (`/categoria/pagina/`)

### Nota

- En MDX se puede usar HTML inline con estilo inline (`style="..."`)
- No es necesario crear componentes Astro para avisos simples
