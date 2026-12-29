import { NextResponse } from "next/server";
import { clientEmail, teamEmail, type Lead } from "@/lib/email";
import { isLang } from "@/i18n/config";
import { crearLimite, ipDe, leerObjeto, origenAjeno, traeEnlace } from "@/lib/guard";

export const runtime = "nodejs";

/** Límites por instancia: 5 envíos por IP cada 10 minutos y 2 confirmaciones por correo cada hora. */
const limiteIp = crearLimite(5, 10 * 60 * 1000);
const limiteCorreo = crearLimite(2, 60 * 60 * 1000);

const clean = (v: unknown, max = 200) => (typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+[1-9]\d{7,14}$/;

/**
 * Envía la solicitud al equipo con Resend. Si el cliente deja un correo,
 * también envía una confirmación con la ficha de costos.
 */
export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "contacto@kytcode.lat";
  const from = process.env.CONTACT_FROM_EMAIL || "K&T Code <hola@kytcode.lat>";
  if (!key) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  if (origenAjeno(req)) return NextResponse.json({ ok: false, error: "forbidden" }, { status: 403 });
  if (limiteIp(ipDe(req))) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const data = await leerObjeto(req);
  if (data instanceof NextResponse) return data;
  // Campo trampa: los humanos no lo ven, los bots lo llenan.
  if (clean(data.website)) return NextResponse.json({ ok: true });
  if (data.email != null && typeof data.email !== "string") {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const lang = clean(data.lang, 2);
  const lead: Lead = {
    what: clean(data.what, 80),
    planIndex: Number.isInteger(data.planIndex) ? (data.planIndex as number) : -1,
    biz: clean(data.biz, 160),
    when: clean(data.when, 60),
    name: clean(data.name, 80),
    email: clean(data.email, 120).toLowerCase() || undefined,
    phone: clean(data.phone, 40).replace(/[\s().-]/g, ""),
    country: clean(data.country, 40),
    currency: clean(data.currency, 3),
    localPrice: clean(data.localPrice, 40) || undefined,
    lang: isLang(lang) ? lang : "es",
    page: clean(data.page, 200) || undefined,
  };
  if (!lead.what || !lead.name || !PHONE.test(lead.phone) || (lead.email && !EMAIL.test(lead.email))) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const team = teamEmail(lead);

  // 1. Notificación prioritaria al equipo (contacto@kytcode.lat)
  const teamRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      ...(lead.email ? { reply_to: lead.email } : {}),
      subject: team.subject,
      html: team.html,
    }),
  }).catch(() => null);

  const teamOk = !!teamRes?.ok;
  if (!teamOk) {
    const errText = teamRes ? await teamRes.text().catch(() => "") : "network";
    console.error("[contact] Error enviando correo al equipo:", teamRes?.status, errText);
  }

  if (!teamOk) {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  // 2. Confirmación opcional con ficha de costos al cliente. El correo lo escribe quien llena el formulario,
  //    así que no se envía si el texto trae enlaces (serviría para mandar spam a terceros con nuestra marca)
  //    ni más de dos veces por hora al mismo buzón. El equipo recibe la solicitud en todos los casos.
  const sospechoso = [lead.what, lead.biz, lead.when, lead.name, lead.localPrice ?? ""].some(traeEnlace);
  if (lead.email && !sospechoso && !limiteCorreo(lead.email)) {
    const client = clientEmail(lead);
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [lead.email],
        reply_to: to.split(",")[0].trim(),
        subject: client.subject,
        html: client.html,
      }),
    }).catch((err) => {
      console.warn("[contact] Aviso al cliente no enviado:", err);
    });
  }

  return NextResponse.json({ ok: true });
}
