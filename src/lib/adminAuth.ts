import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

/**
 * Acceso al panel de reseñas (/admin) con el PIN de ADMIN_PIN.
 * - Solo por la cabecera `x-admin-pin` (nunca en la URL: quedaría en registros e historial).
 * - Sin valor por defecto: si ADMIN_PIN no está configurado en Vercel, nadie entra.
 * - Comparación en tiempo constante y freno de intentos fallidos por IP.
 */

/** Claves que estuvieron escritas en el historial público del repositorio: ya no sirven. */
const PIN_FILTRADO = new Set(["kyt2026"]);

const MAX_FALLOS = 8;
const VENTANA_MS = 15 * 60 * 1000;
// Por instancia del servidor: no es perfecto, pero frena probar PINs a lo bruto.
const fallos = new Map<string, { n: number; desde: number }>();

const huella = (t: string) => createHash("sha256").update(t).digest();

function ipDe(req: Request) {
  return req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "desconocida";
}

/** Devuelve una respuesta de error si no está autorizado, o null si puede continuar. */
export function exigirAdmin(req: Request): NextResponse | null {
  const pin = process.env.ADMIN_PIN ?? "";
  if (!pin || PIN_FILTRADO.has(pin)) {
    console.error("[admin] ADMIN_PIN no está configurado o es una clave que ya se publicó: pon otra en Vercel");
    return NextResponse.json({ ok: false, error: "El panel no está configurado (falta un ADMIN_PIN válido)." }, { status: 503 });
  }

  const ip = ipDe(req);
  const ahora = Date.now();
  const registro = fallos.get(ip);
  if (registro && ahora - registro.desde > VENTANA_MS) fallos.delete(ip);
  const actual = fallos.get(ip);
  if (actual && actual.n >= MAX_FALLOS) {
    return NextResponse.json({ ok: false, error: "Demasiados intentos. Espera 15 minutos." }, { status: 429 });
  }

  const enviado = req.headers.get("x-admin-pin") ?? "";
  if (enviado && timingSafeEqual(huella(enviado), huella(pin))) {
    fallos.delete(ip);
    return null;
  }

  fallos.set(ip, { n: (actual?.n ?? 0) + 1, desde: actual?.desde ?? ahora });
  if (fallos.size > 5000) {
    // Evita que el mapa crezca sin límite, sin perdonar a quien sigue dentro de la ventana.
    for (const [k, v] of fallos) if (ahora - v.desde > VENTANA_MS) fallos.delete(k);
    if (fallos.size > 5000) fallos.delete(fallos.keys().next().value!);
  }
  return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
}
