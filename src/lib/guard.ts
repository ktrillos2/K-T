import { NextResponse } from "next/server";

/**
 * Protecciones comunes de los formularios públicos (/api/contact y /api/reviews).
 * Los contadores viven en memoria por instancia: frenan abusos simples, no un ataque distribuido.
 */

/** IP del visitante. En Vercel, x-real-ip la pone la plataforma y el visitante no puede falsificarla. */
export const ipDe = (req: Request) =>
  req.headers.get("x-real-ip")?.trim() || (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";

/** Límite de `max` usos por clave cada `ventanaMs`. Devuelve true si ya se pasó. */
export function crearLimite(max: number, ventanaMs: number) {
  const usos = new Map<string, number[]>();
  return (clave: string): boolean => {
    const ahora = Date.now();
    if (usos.size > 5000) {
      for (const [k, v] of usos) if (ahora - v[v.length - 1] >= ventanaMs) usos.delete(k);
      if (usos.size > 5000) usos.clear(); // el mapa nunca crece sin límite
    }
    const lista = (usos.get(clave) ?? []).filter((t) => ahora - t < ventanaMs);
    if (lista.length >= max) return true;
    lista.push(ahora);
    usos.set(clave, lista);
    return false;
  };
}

/** Rechaza envíos hechos desde la página de otro sitio. Sin cabecera Origin (no es un navegador) se deja pasar. */
export function origenAjeno(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return true; // "null" o un valor inválido
  }
}

const MAX_CUERPO = 20_000;

/** Lee el JSON con tope de tamaño y solo acepta objetos. Devuelve la respuesta de error si no es válido. */
export async function leerObjeto(req: Request): Promise<Record<string, unknown> | NextResponse> {
  const error = (e: string, status: number) => NextResponse.json({ ok: false, error: e }, { status });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_CUERPO) return error("too_large", 413);
  try {
    const texto = await req.text();
    if (texto.length > MAX_CUERPO) return error("too_large", 413);
    const cuerpo: unknown = JSON.parse(texto);
    if (!cuerpo || typeof cuerpo !== "object" || Array.isArray(cuerpo)) return error("bad_request", 400);
    return cuerpo as Record<string, unknown>;
  } catch {
    return error("bad_request", 400);
  }
}

/** ¿El texto trae un enlace? Sirve para no reenviar spam de terceros en correos con la marca. */
export const traeEnlace = (s: string) => /https?:|:\/\/|www\.|\b[a-z0-9-]+\.(?:com|net|org|info|xyz|top|ru|cn|io|link|site|online|shop|click|lat|co)\b/i.test(s);
