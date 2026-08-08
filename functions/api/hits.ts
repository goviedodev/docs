/**
 * Contador de visitas del sitio — Cloudflare Pages Function.
 *
 *   GET  /api/hits  → { count }            lee el total
 *   POST /api/hits  → { count }            suma una visita y devuelve el total
 *
 * El estado vive en un único registro de KV. La deduplicación (una visita por
 * navegador y por día) la hace el cliente en VisitTracker.astro, así que aquí
 * llega, en la práctica, una escritura por visitante único al día.
 *
 * Límite conocido: KV no tiene incremento atómico. Esto es un read-modify-write,
 * de modo que dos visitas estrictamente simultáneas pueden contarse como una.
 * Con el tráfico de un sitio personal es despreciable; si algún día importa,
 * la pieza a cambiar es esta (D1 o un Durable Object dan conteo exacto).
 */

interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  /** Opcional a propósito: si falta el binding respondemos 503 en vez de romper. */
  HITS?: KVNamespace;
}

interface RequestContext {
  request: Request;
  env: Env;
}

const KEY = 'site:total';

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

async function readTotal(kv: KVNamespace): Promise<number> {
  const raw = await kv.get(KEY);
  const parsed = Number.parseInt(raw ?? '0', 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

export const onRequestGet = async ({ env }: RequestContext): Promise<Response> => {
  if (!env.HITS) return json({ error: 'kv-unbound' }, 503);

  try {
    return json({ count: await readTotal(env.HITS) });
  } catch {
    return json({ error: 'kv-read-failed' }, 502);
  }
};

export const onRequestPost = async ({ request, env }: RequestContext): Promise<Response> => {
  if (!env.HITS) return json({ error: 'kv-unbound' }, 503);

  // Filtro de origen: no es seguridad real (la cabecera se falsifica en un curl),
  // pero descarta bots perezosos que si no gastarían la cuota de escrituras.
  // Se compara contra el host que sirvió la petición, así valen los dominios
  // propios y las URLs de preview sin tener que listarlos.
  const origin = request.headers.get('Origin');
  if (origin !== new URL(request.url).origin) {
    return json({ error: 'bad-origin' }, 403);
  }

  try {
    const next = (await readTotal(env.HITS)) + 1;
    await env.HITS.put(KEY, String(next));
    return json({ count: next });
  } catch {
    // KV admite una escritura por segundo y clave. Si rebota, la visita se
    // pierde pero devolvemos el total vigente para que la portada siga pintando.
    try {
      return json({ count: await readTotal(env.HITS) });
    } catch {
      return json({ error: 'kv-write-failed' }, 502);
    }
  }
};
