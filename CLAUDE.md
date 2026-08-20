# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> **Antes de empezar, leer [`PENDIENTES.md`](PENDIENTES.md).** Sin bloqueantes activos: Cloudflare Pages ya está reconectado a `goviedodev/docs` y cada push a `main` despliega.

## Qué es este repo

Sitio de documentación personal ("Engineering Ledger" de Gonzalo Oviedo) construido con **Astro 6 + Starlight 0.38** y el tema `starlight-theme-black`. El contenido está **en español** — títulos, descripciones, prosa y mensajes de commit siguen esa convención.

Despliegue: **Cloudflare Pages** (Node pinneado en `.nvmrc` a 22.22.0; `engines.node >= 22.12.0`).

## Comandos

```bash
npm run dev        # dev server en localhost:4321 — OJO: no sirve functions/
npm run build      # build de producción a ./dist/ (incluye índice Pagefind)
npm run preview    # previsualizar el build (tampoco sirve functions/)
npm run preview:cf # build + wrangler pages dev: la única forma de probar /api/*
npx astro check    # type-check de Astro/TS (@astrojs/check está instalado)
```

`preview:cf` usa `npx wrangler` para no sumar una dependencia pesada al repo. Si querés fijar la versión: `npm i -D wrangler`.

No hay suite de tests, linter ni formateador configurados. La verificación real es `npm run build` + revisión visual en `npm run dev`.

## Arquitectura y convenciones no obvias

### Agregar o mover una página toca 2–3 archivos

El sidebar **no** usa `autogenerate`: está escrito a mano en `astro.config.mjs`. Crear un `.mdx` no lo hace aparecer en la navegación.

1. Crear `src/content/docs/<ruta>/<pagina>.mdx`
2. Agregar la entrada en el array `sidebar` de `astro.config.mjs` — usar `link:` (no `href:`) **con trailing slash**: `/lenguajes/elixir/mi-pagina/`
3. Si el artículo va a destacados de la portada, agregarlo también al array `featured` hardcodeado en `src/components/KnowledgeGrid.astro`

### El loader de contenido solo acepta `.mdx`

`src/content.config.ts` usa `glob({ pattern: '**/*.mdx' })`. Un archivo `.md` en `src/content/docs/` es ignorado silenciosamente — no genera ruta ni error. Todo el contenido debe ser `.mdx`.

### Redirects para contenido consolidado

`astro.config.mjs` abre con un bloque `redirects` que mapea URLs históricas a las páginas curadas actuales (ej. `/ai/aider` → `/ai/radar-herramientas`). Al fusionar o borrar una página, **agregar su redirect ahí** en lugar de dejar el 404.

### Páginas HTML crudas en `public/`

Varios documentos tienen una versión "bonita" en HTML standalone (`public/filosofia-elixir-otp.html`, `public/circuit-breaker-book.html`) enlazada desde el `.mdx` correspondiente. Astro sirve `public/` tal cual:

- Desde MDX o sidebar: `/archivo.html` — **sin** trailing slash (es un archivo, no una ruta Starlight).
- Las imágenes referenciadas desde MDX con `![](/foo.jpg)` también viven en `public/`.

### Mermaid: integración + modal de zoom

`astro-mermaid` (con `autoTheme: true`) renderiza los bloques ```mermaid. Encima de eso, el override `components.Footer` → `src/components/FooterOverride.astro` existe **solo** para inyectar `MermaidModal.astro` en todas las páginas (click-to-zoom sobre los SVG, que se detectan vía `MutationObserver` porque Mermaid renderiza async). Si tocas el Footer, conserva el `<MermaidModal />` o el zoom desaparece del sitio entero.

### Contador de visitas: la única pieza con backend

El sitio es estático salvo por esto. `functions/api/hits.ts` es una **Cloudflare Pages Function** (directorio `functions/` en la raíz, no en `src/`; Pages lo detecta solo y lo despliega junto al `dist/`). Guarda un único registro en KV bajo la clave `site:total`.

Está partido en dos componentes a propósito:

| Componente | Dónde corre | Qué hace |
|---|---|---|
| `VisitTracker.astro` | inyectado en `FooterOverride.astro` → **todas** las páginas | hace el ping y escribe el total en cualquier `[data-visit-count]` |
| `VisitCounter.astro` | solo `index.mdx` | pinta el bloque; no hace peticiones |

El motivo del corte: el número dice "total del sitio", así que quien entra directo a un artículo tiene que contar; pero mostrarlo solo tiene sentido en la portada.

Detalles que importan al tocarlo:

- **Deduplicación en el cliente**, no en el servidor: `localStorage['ledger:last-visit']` guarda `YYYY-MM-DD`. Primera visita del día → `POST`; el resto → `GET`. Sin cookies. Si `localStorage` está bloqueado se hace solo `GET` (mejor subcontar que inflar).
- **KV no tiene incremento atómico.** Es un read-modify-write: dos visitas exactamente simultáneas pueden contarse como una, y KV admite una escritura por segundo y clave. Con la deduplicación diaria las escrituras ≈ visitantes únicos/día, muy por debajo de las 1.000/día del plan gratis. Si algún día hace falta conteo exacto, la pieza a cambiar es la Function (D1 o un Durable Object).
- **El `POST` exige cabecera `Origin` igual al host que sirvió la petición.** No es seguridad (se falsifica con un `curl -H`), solo frena bots que gastarían la cuota. Funciona con dominio propio y previews sin listarlos.
- **`npm run dev` no sirve `functions/`**: `/api/hits` da 404, el fetch falla y el bloque se queda `hidden`. Es el comportamiento buscado — nunca se muestra un contador roto. Para probarlo de verdad: `npm run preview:cf` (build + `wrangler pages dev dist --kv HITS`, con KV local en `.wrangler/`).

**Configuración en Cloudflare** (una sola vez, no vive en el repo):

> ⚠️ **La cuenta importa y no es la obvia.** Todo lo de Cloudflare de este proyecto va en **`goviedo.sevenit@gmail.com`**. Ojo con `gonzalo.oviedo.dev@gmail.com`, que es el correo de contacto público del sitio (`astro.config.mjs`) y suele ser el que queda autenticado en `wrangler`. Crear el namespace en la cuenta equivocada **no da error**: se crea igual, y después el binding simplemente no aparece en el proyecto de Pages. Verificar siempre antes:

```bash
npx wrangler whoami          # debe decir goviedo.sevenit@gmail.com
npx wrangler logout && npx wrangler login   # si no, cambiar de cuenta
npx wrangler kv namespace create HITS
```

Después, en el dashboard: *Pages → el proyecto → Settings → Functions → KV namespace bindings*, nombre de variable `HITS` apuntando al namespace recién creado. El binding es deliberadamente opcional en el código (`env.HITS?`): si falta, la API responde 503 y el sitio sigue funcionando igual.

> No agregar `wrangler.jsonc` a la ligera: en Pages, la aparición de un archivo de configuración hace que se ignoren los ajustes del dashboard, lo que puede romper el deploy actual.

### Homepage

`src/content/docs/index.mdx` con `template: splash`. **Nunca crear `src/pages/`** — rompe el routing de Starlight (sidebar, búsqueda, theming). Los componentes custom se importan directamente dentro del MDX (`KnowledgeGrid`, `ContactBlock`).

### Estilos

Sin Tailwind (`@astrojs/tailwind` no es compatible con Astro 6). El estilo se hace con las variables CSS de Starlight (`--sl-color-accent`, `--sl-color-gray-1..6`, `--sl-font`, `--sl-text-*`) usadas inline en MDX o en `<style>` scoped en componentes. El único CSS global custom es `src/styles/sidebar-indent.css`, cargado vía `customCss`.

Referencia completa de variables: `node_modules/@astrojs/starlight/style/props.css`.

## Estado conocido / deuda

- El sitemap no se genera. Starlight inyecta `@astrojs/sitemap` por su cuenta, pero falta `site:` en `astro.config.mjs`, así que el build avisa `Sitemap integration requires the 'site' astro.config option. Skipping.`
- `docs/ARQUITECTURA_PROFESIONAL.md` es un duplicado casi idéntico de `src/content/docs/lenguajes/flutter/arquitectura-profesional.mdx`. El `.mdx` es la fuente publicada.
- `AGENTS.md` (raíz) mezcla notas del stack del sitio con contenido de artículo sobre herramientas de IA, y contiene credenciales pegadas en texto plano. Es documentación heredada; `LEARNINGS.md` recoge los mismos aprendizajes de forma más breve.
- Archivos residuales sin propósito: `src/content/docs/src/env.d.ts`, `src/content/docs/linux/leftwm/.leftwm.mdx.swp`.
