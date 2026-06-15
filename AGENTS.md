---
title: Agentes de IA
description: Documentación de agentes y herramientas de inteligencia artificial
---

# Agentes de IA

## Stack Tecnológico del Sitio

Este sitio usa **Astro 6.1 + Starlight 0.38** con el tema **starlight-theme-black** (inspirado en shadcn).

### Versiones Actuales

| Paquete | Versión |
|---------|---------|
| astro | 6.1.9 |
| @astrojs/starlight | 0.38.4 |
| starlight-theme-black | 0.6.0 |
| sharp | 0.34.x |
| @fontsource/geist-sans | latest |
| @fontsource/geist-mono | latest |

> ⚠️ Se eliminó `@astrojs/tailwind` — Starlight + tema Black manejan todo el CSS vía variables y cascade layers.

### Referencias de Framework

- **Astro**: [https://docs.astro.build/](https://docs.astro.build/) — Framework principal
- **Astro 6 Migration**: [https://docs.astro.build/en/guides/upgrade-to/v6/](https://docs.astro.build/en/guides/upgrade-to/v6/) — Guía de migración
- **Starlight**: [https://starlight.astro.build/](https://starlight.astro.build/) — Generador de docs
- **Starlight Sidebar**: [https://starlight.astro.build/guides/sidebar/](https://starlight.astro.build/guides/sidebar/) — Config de sidebar con `link` (NO `href`)
- **Starlight CSS**: [https://starlight.astro.build/guides/css-and-tailwind/](https://starlight.astro.build/guides/css-and-tailwind/) — Custom CSS y Tailwind
- **Starlight Overrides**: [https://starlight.astro.build/reference/overrides/](https://starlight.astro.build/reference/overrides/) — Componentes override
- **Starlight Themes**: [https://starlight.astro.build/resources/themes/](https://starlight.astro.build/resources/themes/) — Temas comunitarios
- **starlight-theme-black**: [https://starlight-theme-black.vercel.app/](https://starlight-theme-black.vercel.app/) — Tema actual (shadcn-style)

### Estructura del Proyecto

```
src/
├── components/              # Componentes Astro personalizados
│   └── KnowledgeGrid.astro   # Grid de categorías en homepage
├── content/
│   └── docs/                 # Contenido MDX (Starlight)
│       ├── index.mdx         # Homepage (template: splash)
│       ├── ai/               # 9 documentos
│       ├── linux/            # 12 documentos (dwm, bash, fonts, leftwm, proyectos, tips)
│       ├── lenguajes/        # 11 documentos (flutter, general, google-maps, javascript, java, elixir, comparativas)
│       ├── arquitectura/     # 1 documento
│       ├── docker/           # 2 documentos
│       └── instalaciones/    # 1 documento
├── content.config.ts         # Config de colecciones (Astro 6+)
└── (NO crear pages/)         # Starlight genera las páginas automáticamente
```

### Learnings de Sesiones Anteriores

Ver `LEARNINGS.md` en la raíz del proyecto — contiene patrones descubiertos en sesiones previas (ej: cómo servir HTML crudo, cómo agregar páginas al sidebar).

### Reglas Importantes

1. **NO crear `src/pages/index.astro`** — Rompe el routing de Starlight (elimina sidebar, nav, search, theming)
2. **Homepage** → Editar `src/content/docs/index.mdx` con `template: splash`
3. **Componentes custom** → Importar en MDX con `import Component from '../../components/...'`
4. **CSS custom** → Usar `customCss` en `astro.config.mjs` o scoped `<style>` en componentes Astro
5. **Tailwind eliminado** — `@astrojs/tailwind` no es compatible con Astro 6. El tema Black usa Geist fonts + CSS variables
6. **Content config** → Astro 6 usa `src/content.config.ts` con `loader: glob()` (NO `src/content/config.ts` legacy)
7. **Sidebar items** → Usar `link` (NO `href`). Starlight 0.33+ cambió la sintaxis
8. **Social links** → Array de objetos `{ icon, label, href }` (NO objeto plano como antes)
9. **starlight-theme-black** → Requiere objeto config, aunque sea vacío `{}`
10. **Archivos MDX** → Usar trailing slash en links (`/ai/agent-zero/` no `/ai/agent-zero`)
11. **`programacion/`** → Eliminado. `javascript.mdx` movido a `lenguajes/javascript/javascript.mdx`

### Sidebar (Jerarquía Actual)

```
├── AI
│   ├── Agent Zero, Agents Docker, Aider, Fabric
│   ├── Herramientas, Llama3 RAG, n8n
│   └── Podcast AI, Canvas
├── Linux
│   ├── DWM → Configuración, chadwm, Picom, Crash Youtube
│   ├── LeftWM, Bash Herramientas, Fuentes
│   ├── Proyectos → SSH Config, Crear Clave SSH, Canvas Image Sync
│   └── Tips → SSH sin clave, Super → Caps
├── Lenguajes
│   ├── Flutter → Apuntes, Arquitectura Profesional, Transbank
│   ├── Elixir → Token Cache, Dockerización, LiveView Google Maps
│   ├── Java → Circuit Breaker (Resilience4j)
│   ├── General, Google Maps, Javascript
├── Arquitectura → Caso DoorDash
├── Docker → BookStack, Affine
└── Instalaciones → Android
```

### Variables CSS de Starlight (usadas en componentes custom)

```css
:root {
  --sl-color-white / --sl-color-black
  --sl-color-gray-1..6     /* escalas de grises */
  --sl-color-accent        /* color primario */
  --sl-color-accent-low/high
  --sl-font                /* Geist Sans (via tema Black) */
  --sl-font-mono           /* Geist Mono (via tema Black) */
  --sl-text-xs..6xl
  --sl-content-width: 50rem;
}
```

Ver todas las variables en: `node_modules/@astrojs/starlight/style/props.css`

---

Documentación de los agentes y herramientas de inteligencia artificial configurados en este proyecto.

## Índice

- [Agent Zero](#agent-zero)
- [Aider](#aider)
- [Fabric](#fabric)
- [n8n](#n8n)
- [Ollama](#ollama)
- [Herramientas](#herramientas)
  - [Tellevo Canvas](#tellevo-canvas)

---

## Agent Zero

Agente de IA que funciona mediante prompts y ejecuciones de tareas con Python. Logra generar resultados como PDFs, JPGs, programas, etc.

### Características

- Ejecución de tareas mediante prompts
- Generación de archivos (PDF, JPG, programas)
- Se puede instalar como Docker para evitar descargas no deseadas

### Links

- [Video de David Ondrej entrevistando al creador](https://www.youtube.com/watch?v=_Pionjv4hGc)
- [GitHub Repository](https://github.com/frdel/agent-zero)
- [Docker Hub](https://hub.docker.com/r/frdel/agent-zero-exe)
- [Video de Explicación y Ejemplos](https://www.youtube.com/watch?v=gCd0Hz1DSHw)

---

## Aider

Herramienta de pair programming con LLMs para editar código en repositorios git locales.

### Características

- Pair programming con LLMs
- Trabajo con repositorios git existentes o nuevos
- Compatible con GPT-4o y Claude 3.5 Sonnet
- Se conecta a casi cualquier LLM

### Links

- [Aider GitHub](https://github.com/paul-gauthier/aider)
- [Aider Docs and Installation](https://aider.chat/docs/install.html)

---

## Fabric

Aplicación de consola basada en patrones para inteligencia artificial.

### Características

- Funciona con comandos, patrones y pipes
- Permite aplicar patrones predefinidos a texto
- Los patrones pueden ser creados por el usuario

### Links

- [Explicación de Fabric por NetworkChuck](https://www.youtube.com/watch?v=UbDyjIIGaxQ&t=303s)
- [Uso de Fabric por Pelao Nerd](https://www.youtube.com/watch?v=mZQDPPDPyT4&ab_channel=PeladoNerd)

---

## n8n

Plataforma de automatización de flujos de trabajo con IA.

### Configuración

- **URL**: localhost:5678
- **Usuario**: goviedo.sevenit@gmail.com

### Componentes

#### Escenarios

Se componen de:
- Input
- Tarea
- Output

#### Triggers

Inician los escenarios:

- **On App Event**: Cuando algo sucede en una aplicación externa
- **On a Schedule**: Cada X tiempo se inicia una acción

#### Acciones

- Genera acciones dentro de herramientas
- Subir datos a Excel/Google
- Generar Texto con IA
- Enviar un correo

#### Condiciones

- Si pasa X haz Y
- Espera que ocurra Z
- Filtra según condición

### Integraciones

#### OpenAI API Key

```
***CREDENCIAL-REMOVIDA***
```

#### Ollama

Docker para AMD GPU:

```bash
docker run -d --device /dev/kfd --device /dev/dri -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama:rocm
```

Ejecutar con un modelo:

```bash
docker exec -it ollama ollama run llama3
```

#### Supabase

- **URL**: https://cqgxxwdgejwghfmwewit.supabase.co
- **API Key**: ***CREDENCIAL-REMOVIDA***

### Links

- [Tutorial Completo 2024](https://www.youtube.com/watch?v=zoWgOUQQLuk&t=30s&ab_channel=NicoCMW)
- [Sistema Multiagente](https://www.youtube.com/watch?v=UgI6GWTfhZQ&ab_channel=FranciscoCadile%7CInteligenciaArtificial)
- [Tutorial Paso a Paso](https://www.youtube.com/watch?v=CRqvumWx2as&ab_channel=AxelRivero%7CChatbotsIA%26Automatizaciones)

---

## Ollama

Plataforma para ejecutar modelos de lenguaje locally (RAG).

### Uso con Docker (AMD GPU)

```bash
docker run -d --device /dev/kfd --device /dev/dri -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama:rocm
```

### Ejecutar modelo

```bash
docker exec -it ollama ollama run llama3
```

### Links

- [Ollama por Pelao Nerd](https://www.youtube.com/watch?v=OmLKfDoAfyM&ab_channel=PeladoNerd)
- [Video RAG con Llama3](https://www.youtube.com/watch?v=u5Vcrwpzoz8)

---

## Herramientas

### Tellevo Canvas

Proyecto rápido para generar canvas de imágenes de las últimas tendencias de IA.

- **URL**: https://canvas.tellevoapp.cl/
- **Documentación**: [src/content/docs/ai/tellevo-canvas.mdx](src/content/docs/ai/tellevo-canvas.mdx)

### LMSYS Benchmarking

Permite comparar LLMs y sus respuestas para ver cuál se comporta mejor.

- [Link al Comparador de LLMs and VLMs](https://chat.lmsys.org/)

### NotebookLM

Herramienta de Google para generar podcast de textos.

- Permite tomar un texto y generar una discusión simulando a 2 personas
- **URL**: https://notebooklm.google.com/notebook/7c08f2a2-62d3-432c-bc21-c5225dbd6b0b

---

## Recursos Adicionales

### Videos

- [15 posibilidades con Claude Sonnet](https://www.youtube.com/watch?v=wBJZQt23J7M)