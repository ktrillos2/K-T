import { NextResponse } from "next/server";
import { ErrorGsc, autorizado, configurado, consultar, dominiosPermitidos, listarSitios } from "@/lib/gsc";

/**
 * GET /api/gsc — estadísticas de Google Search Console, solo lectura, para las tareas automáticas.
 * Requiere `Authorization: Bearer <GSC_API_TOKEN>` (nunca en la URL).
 *
 *   /api/gsc?accion=sitios
 *   /api/gsc?dominio=dianagamboa.com&desde=2026-11-01&hasta=2026-11-30&dimensiones=query&filas=50
 *
 * dimensiones: query, page, country, device, date, searchAppearance (separadas por coma, máx. 3)
 * tipo: web (por defecto), image, video, news, discover, googleNews
 * pagina: filtra por URLs que contengan ese texto. consulta: filtra por búsquedas que contengan ese texto.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CABECERAS = { "Cache-Control": "no-store, private", "X-Robots-Tag": "noindex, nofollow" };
const responder = (cuerpo: unknown, estado = 200) => NextResponse.json(cuerpo, { status: estado, headers: CABECERAS });

const DIMENSIONES = new Set(["query", "page", "country", "device", "date", "searchAppearance"]);
const TIPOS = new Set(["web", "image", "video", "news", "discover", "googleNews"]);
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const DOMINIO = /^(?=.{3,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;

const isoDia = (d: Date) => d.toISOString().slice(0, 10);

export async function GET(req: Request) {
  if (!configurado()) return responder({ ok: false, error: "no configurado" }, 503);
  if (!autorizado(req)) return responder({ ok: false, error: "no autorizado" }, 401);

  const p = new URL(req.url).searchParams;
  try {
    if (p.get("accion") === "sitios") {
      return responder({ ok: true, sitios: await listarSitios() });
    }

    // Dominio: solo un nombre de dominio limpio (sin rutas, puertos ni esquemas).
    const dominio = (p.get("dominio") ?? "").trim().toLowerCase().replace(/^www\./, "");
    if (!DOMINIO.test(dominio)) return responder({ ok: false, error: "dominio no válido" }, 400);
    const permitidos = dominiosPermitidos();
    if (permitidos && !permitidos.has(dominio)) return responder({ ok: false, error: "dominio no permitido" }, 403);

    // La propiedad que la cuenta puede leer: de dominio o, si no, de prefijo de URL.
    const sitios = await listarSitios();
    const sitio = [`sc-domain:${dominio}`, `https://www.${dominio}/`, `https://${dominio}/`]
      .find(c => sitios.some(s => s.siteUrl === c));
    if (!sitio) return responder({ ok: false, error: "la cuenta de servicio no tiene acceso a ese dominio" }, 403);

    // Fechas: por defecto los últimos 28 días con datos (Google tarda unos 3 días).
    const hoy = new Date();
    const hasta = p.get("hasta") ?? isoDia(new Date(hoy.getTime() - 3 * 864e5));
    const desde = p.get("desde") ?? isoDia(new Date(new Date(hasta).getTime() - 27 * 864e5));
    if (!FECHA.test(desde) || !FECHA.test(hasta) || isNaN(Date.parse(desde)) || isNaN(Date.parse(hasta)) || desde > hasta) {
      return responder({ ok: false, error: "fechas no válidas (AAAA-MM-DD)" }, 400);
    }
    if (Date.parse(hasta) - Date.parse(desde) > 486 * 864e5) return responder({ ok: false, error: "máximo 16 meses" }, 400);

    const dimensiones = (p.get("dimensiones") ?? "").split(",").map(d => d.trim()).filter(Boolean);
    if (dimensiones.length > 3 || dimensiones.some(d => !DIMENSIONES.has(d))) return responder({ ok: false, error: "dimensiones no válidas" }, 400);

    const tipo = p.get("tipo") ?? "web";
    if (!TIPOS.has(tipo)) return responder({ ok: false, error: "tipo no válido" }, 400);

    const filas = Math.min(Math.max(Number(p.get("filas") ?? 100) || 100, 1), 1000);

    const filtros = [
      ["page", p.get("pagina")], ["query", p.get("consulta")],
    ].filter((f): f is [string, string] => typeof f[1] === "string" && f[1].trim() !== "" && f[1].length <= 200)
      .map(([dimension, expression]) => ({ dimension, operator: "contains", expression: expression.trim() }));

    const datos = await consultar(sitio, {
      startDate: desde, endDate: hasta, dimensions: dimensiones, rowLimit: filas, type: tipo,
      ...(filtros.length ? { dimensionFilterGroups: [{ filters: filtros }] } : {}),
    });
    return responder({ ok: true, sitio, desde, hasta, dimensiones, tipo, filas: datos.rows ?? [] });
  } catch (err) {
    if (err instanceof ErrorGsc) return responder({ ok: false, error: err.message }, err.estado);
    console.error("[gsc]", err instanceof Error ? err.message : "error");
    return responder({ ok: false, error: "error interno" }, 500);
  }
}
