# Pendientes — retomar desde acá

Estado al **2026-08-08**. Todo lo marcado como hecho está verificado contra producción o contra GitHub.

---

## ⛔ Bloqueante: el sitio ya no se despliega solo

**Cloudflare Pages sigue conectado a `goviedo/docs`, pero el repo ahora es `goviedodev/docs`.**
Los push nuevos **no despliegan nada y no dan error visible**. Producción quedó congelada en el commit `41fa8f8` (equivalente al actual `966a068`), que ya incluye el sitio completo y sin credenciales — o sea que lo publicado está bien, simplemente no se va a actualizar.

Cloudflare no deja cambiar el repo de origen de un proyecto existente. Hay que reconectar:

- [ ] *Pages → **docs** → Settings → Builds & deployments → Git repository → **Disconnect***
- [ ] *Connect to Git* → autorizar la cuenta **`goviedodev`** → elegir `goviedodev/docs`
- [ ] Confirmar: rama `main` · build `npm run build` · directorio de salida `dist`
- [ ] **Revisar que sobrevivan los dos ajustes que no viven en el repo:**
  - *Settings → Functions → KV namespace bindings* → `HITS` = `b532889d38d646bb911eeed742ae532d`
  - *Custom domains* → `goviedo.sevenit.cl`

> El binding de KV es el punto frágil. Si se pierde, `/api/hits` responde 503, el bloque de visitas desaparece de la portada **en silencio** y el sitio se ve normal. No hay alerta.

### Verificación después de reconectar

```bash
# 1. forzar un deploy
git commit --allow-empty -m "chore: verificar reconexion de Pages" && git push

# 2. contador vivo (503 = binding perdido)
curl -s https://goviedo.sevenit.cl/api/hits          # espera {"count":N}

# 3. filtro de origen del POST
curl -s -o /dev/null -w '%{http_code}\n' -X POST \
  -H 'Origin: https://evil.com' https://goviedo.sevenit.cl/api/hits   # espera 403

# 4. sin credenciales en lo publicado
curl -s https://goviedo.sevenit.cl/ai/n8n/ | grep -cE 'sk-proj-|eyJhbGciOi'   # espera 0
```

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
