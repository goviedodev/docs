# Pendientes — retomar desde acá

Estado al **2026-08-20**. Todo lo marcado como hecho está verificado contra producción o contra GitHub.

---

## ✅ Resuelto: Pages reconectado al repo nuevo

**Resuelto el 2026-08-20.** Cloudflare Pages estaba conectado a `goviedo/docs` mientras el repo pasó a ser `goviedodev/docs`, así que los push no desplegaban nada ni daban error. Se desconectó el repo viejo y se reconectó autorizando la cuenta de GitHub `goviedodev` dentro de la misma cuenta de Cloudflare (`goviedo.sevenit@gmail.com`).

Verificado contra producción tras un deploy forzado (`011369c`):

- [x] Push a `main` dispara build y actualiza producción
- [x] `curl https://goviedo.sevenit.cl/api/hits` → `{"count":8}` — el binding KV `HITS` sobrevivió a la reconexión
- [x] `POST` con `Origin: https://evil.com` → `403`
- [x] `curl .../ai/n8n/ | grep -cE 'sk-proj-|eyJhbGciOi'` → `0`
- [x] Custom domain `goviedo.sevenit.cl` sigue activo

> Recordatorio para futuras reconexiones: la GitHub App se instala del lado de GitHub usando la sesión abierta en el navegador. Hay que estar logueado como `goviedodev` (ventana privada) o se reinstala sobre la cuenta equivocada.

---

## Datos de infraestructura (no están en el repo, a propósito)

| Qué | Valor |
|---|---|
| Cuenta Cloudflare | `goviedo.sevenit@gmail.com` · `8104517ae40a5b99a7eca78a248b1534` |
| Proyecto Pages | `docs` → `docs-8qr.pages.dev`, `goviedo.sevenit.cl` |
| KV namespace | `HITS` = `b532889d38d646bb911eeed742ae532d` |
| Cuenta GitHub del repo | `goviedodev` (SSH ya autenticado en esta máquina) |

Ojo: `gonzalo.oviedo.dev@gmail.com` es el correo de **contacto público** del sitio, no el de la infraestructura. Antes de cualquier comando de `wrangler`, verificar con `npx wrangler whoami`.

---

## Higiene pendiente

- [ ] **Revocar el token `ghp_…`** en *GitHub → Settings → Developer settings → Personal access tokens*. Ya no se usa (el remote pasó a SSH y salió de `.git/config`), pero sigue vivo con scope `repo` sobre toda la cuenta `goviedo`.
- [ ] **Clones en otras máquinas**: la reescritura de historial cambió todos los SHA. Cualquier clon viejo quedó divergente — hay que **reclonar**, no hacer `pull`.
- [ ] **Decidir qué hacer con `goviedo/docs`** (el repo privado viejo). Conserva el historial **anterior** a la limpieza, con las credenciales adentro. Sirve como respaldo, pero es también el último lugar donde esas claves siguen escritas. No borrarlo hasta estar conforme con el repo nuevo.
- [ ] Rotar la anon key de Supabase del proyecto `cqgxxwdgejwghfmwewit` si te importa; la de OpenAI ya está muerta (verificada 401).

---

## Deuda menor del repo

- [ ] `@astrojs/sitemap` no genera nada: falta `site:` en `astro.config.mjs`.
- [ ] `docs/ARQUITECTURA_PROFESIONAL.md` duplica casi textualmente `src/content/docs/lenguajes/flutter/arquitectura-profesional.mdx`. El `.mdx` es el publicado.
- [ ] `AGENTS.md` mezcla notas del stack (ya cubiertas por `CLAUDE.md`) con contenido de artículo. Candidato a reducirse a un puntero.
- [ ] Residuos: `src/content/docs/src/env.d.ts`, `src/content/docs/linux/leftwm/.leftwm.mdx.swp`.
- [ ] Los `.html` de `public/` se sirven vía `308` a la ruta sin extensión (`/foo.html` → `/foo`). Funciona, pero la URL canónica es la corta.

---

## Ya hecho (para no repetirlo)

- Artículo `chadwm-rs` + su HTML íntegro en `public/`, con entrada de sidebar y tarjeta en Destacados.
- Contador de visitas propio: `functions/api/hits.ts` (Pages Function + KV), `VisitTracker` en el footer de todas las páginas, `VisitCounter` en la portada. Deduplicado por día vía `localStorage`, sin cookies. Probado en local y en producción.
- Página `n8n` eliminada por completo, con redirect `/ai/n8n` → `/ai/radar-herramientas`.
- Credenciales fuera del árbol **y del historial** (`git filter-repo`, 71 → 0 ocurrencias, árbol de HEAD idéntico al previo).
- Remote migrado a `git@github.com:goviedodev/docs.git`; token fuera de `.git/config`.
