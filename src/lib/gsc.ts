import { createHash, createSign, timingSafeEqual } from "node:crypto";

/**
 * Lectura de Google Search Console con una cuenta de servicio (solo lectura).
 *
 * Variables de entorno (solo en Vercel, nunca en el código):
 * - GSC_SERVICE_ACCOUNT_JSON: el archivo JSON de la cuenta de servicio, tal cual o en base64.
 * - GSC_API_TOKEN: clave larga (mínimo 32 caracteres) que deben enviar las tareas automáticas
 *   en la cabecera `Authorization: Bearer …`.
 * - GSC_DOMINIOS (opcional): lista separada por comas de los dominios que se pueden consultar.
 *   Sin ella, se puede consultar cualquier propiedad que la cuenta de servicio ya pueda leer.
 */

const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

type Cuenta = { client_email: string; private_key: string };

function leerCuenta(): Cuenta | null {
  const crudo = process.env.GSC_SERVICE_ACCOUNT_JSON?.trim();
  if (!crudo) return null;
  try {
    const texto = crudo.startsWith("{") ? crudo : Buffer.from(crudo, "base64").toString("utf8");
    const json = JSON.parse(texto) as Partial<Cuenta>;
    if (typeof json.client_email !== "string" || typeof json.private_key !== "string") return null;
    return { client_email: json.client_email, private_key: json.private_key };
  } catch {
    return null;
  }
}

/** Compara la clave recibida en tiempo constante (sin revelar cuántos caracteres coinciden). */
export function autorizado(req: Request): boolean {
  const esperado = process.env.GSC_API_TOKEN ?? "";
  if (esperado.length < 32) return false; // sin clave configurada (o demasiado corta): nadie entra
  const cabecera = req.headers.get("authorization") ?? "";
  const m = cabecera.match(/^Bearer\s+(.+)$/i);
  if (!m) return false;
  const a = createHash("sha256").update(m[1].trim()).digest();
  const b = createHash("sha256").update(esperado).digest();
  return timingSafeEqual(a, b);
}

export function configurado(): boolean {
  return leerCuenta() !== null && (process.env.GSC_API_TOKEN ?? "").length >= 32;
}

/** Dominios permitidos por GSC_DOMINIOS (null = sin lista, se permite lo que la cuenta pueda leer). */
export function dominiosPermitidos(): Set<string> | null {
  const lista = process.env.GSC_DOMINIOS?.split(",").map(d => d.trim().toLowerCase()).filter(Boolean);
  return lista && lista.length ? new Set(lista) : null;
}

const b64url = (b: Buffer | string) => Buffer.from(b).toString("base64url");

// Permiso temporal de Google (dura 1 hora); se reutiliza mientras no venza.
let cache: { token: string; vence: number } | null = null;

async function tokenGoogle(): Promise<string> {
  if (cache && Date.now() < cache.vence) return cache.token;
  const cuenta = leerCuenta();
  if (!cuenta) throw new Error("cuenta de servicio no configurada");
  const ahora = Math.floor(Date.now() / 1000);
  const cuerpo = `${b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${b64url(JSON.stringify({
    iss: cuenta.client_email, scope: SCOPE, aud: TOKEN_URL, iat: ahora, exp: ahora + 3600,
  }))}`;
  const firma = createSign("RSA-SHA256").update(cuerpo).sign(cuenta.private_key);
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${cuerpo}.${b64url(firma)}` }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google rechazó la cuenta de servicio (${res.status})`);
  const data = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!data.access_token) throw new Error("Google no devolvió el permiso");
  cache = { token: data.access_token, vence: Date.now() + ((data.expires_in ?? 3600) - 120) * 1000 };
  return data.access_token;
}

export class ErrorGsc extends Error {
  constructor(public estado: number, mensaje: string) { super(mensaje); }
}

async function llamar<T>(ruta: string, init?: RequestInit): Promise<T> {
  const token = await tokenGoogle();
  const res = await fetch(`https://www.googleapis.com/webmasters/v3/${ruta}`, {
    ...init,
    headers: { ...(init?.headers ?? {}), Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    cache: "no-store",
  });
  if (!res.ok) {
    // No se reenvía el detalle de Google: solo el estado.
    throw new ErrorGsc(res.status === 403 || res.status === 404 ? 403 : 502,
      res.status === 403 || res.status === 404 ? "la cuenta de servicio no tiene acceso a ese dominio" : `error de Google (${res.status})`);
  }
  return (await res.json()) as T;
}

export type Sitio = { siteUrl: string; permissionLevel: string };

export async function listarSitios(): Promise<Sitio[]> {
  const data = await llamar<{ siteEntry?: Sitio[] }>("sites");
  const permitidos = dominiosPermitidos();
  return (data.siteEntry ?? []).filter(s => !permitidos || permitidos.has(s.siteUrl.replace(/^sc-domain:/, "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")));
}

export type Consulta = {
  startDate: string; endDate: string; dimensions: string[]; rowLimit: number;
  type: string; dimensionFilterGroups?: unknown[];
};

export async function consultar(sitio: string, consulta: Consulta) {
  return llamar<{ rows?: { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number }[] }>(
    `sites/${encodeURIComponent(sitio)}/searchAnalytics/query`,
    { method: "POST", body: JSON.stringify(consulta) },
  );
}
