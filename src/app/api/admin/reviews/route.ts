import { NextResponse } from "next/server";
import { exigirAdmin } from "@/lib/adminAuth";
import { revalidatePath, revalidateTag } from "next/cache";
import { getAdminReviews, mutateSanity } from "@/lib/sanity";
import { testimonialRating } from "@/content/testimonials";

export const runtime = "nodejs";

const ESTADOS = new Set(["pending", "approved", "rejected"]);
const ID = /^[A-Za-z0-9_.-]{1,128}$/;
const ID_IMAGEN = /^image-[A-Za-z0-9]+-\d+x\d+-[a-z]+$/;
const texto = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
const malo = (error: string) => NextResponse.json({ ok: false, error }, { status: 400 });
const esObjeto = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Solo enlaces web: evita guardar javascript: u otros esquemas. */
const enlace = (v: unknown) => {
  const s = texto(v, 300);
  return /^https?:\/\//i.test(s) ? s : undefined;
};

/**
 * Las mutaciones van por consulta y no solo por id: la misma base guarda otros documentos
 * (proyectos, cotizaciones) y este panel nunca debe poder cambiarlos ni borrarlos.
 */
const soloResena = (id: string) => ({ query: '*[_type == "testimonial" && _id == $id]', params: { id } });

/**
 * GET /api/admin/reviews
 * Lista todas las reseñas registradas en Sanity (pendientes, aprobadas y rechazadas).
 */
export async function GET(req: Request) {
  const negado = exigirAdmin(req);
  if (negado) return negado;

  try {
    const reviews = await getAdminReviews();
    return NextResponse.json({ ok: true, reviews });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[admin-reviews] Error fetching:", message);
    return NextResponse.json({ ok: false, error: "No se pudo completar la operación" }, { status: 500 });
  }
}

/**
 * POST /api/admin/reviews
 * Crea una nueva reseña directamente en Sanity.
 */
export async function POST(req: Request) {
  const negado = exigirAdmin(req);
  if (negado) return negado;

  try {
    const body: unknown = await req.json().catch(() => null);
    if (!esObjeto(body)) return malo("Solicitud no válida");
    const { name, role, project, projectUrl, content, rating, status = "approved", avatarAssetId } = body;

    if (!ESTADOS.has(String(status))) return malo("Estado no válido");
    if (avatarAssetId && !ID_IMAGEN.test(String(avatarAssetId))) return malo("Imagen no válida");
    if (!name || !content) {
      return NextResponse.json({ ok: false, error: "Nombre y contenido son obligatorios" }, { status: 400 });
    }

    const normalizedRating = testimonialRating(rating);
    if (rating != null && rating !== "" && normalizedRating === undefined) {
      return NextResponse.json({ ok: false, error: "La calificación debe ser un número entre 1 y 5" }, { status: 400 });
    }

    const doc: Record<string, unknown> = {
      _type: "testimonial",
      name: texto(name, 120),
      role: texto(role, 120) || undefined,
      project: texto(project, 120) || undefined,
      projectUrl: enlace(projectUrl),
      content: texto(content, 2000),
      rating: normalizedRating,
      status,
    };

    if (avatarAssetId) {
      doc.avatar = {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: avatarAssetId,
        },
      };
    }

    const result = await mutateSanity([{ create: doc }]);

    // Revalidar caché de testimonios
    try {
      revalidateTag("testimonials");
      revalidatePath("/[lang]/testimonios", "page");
      revalidatePath("/testimonios", "page");
    } catch {
      // Ignorar si no está en contexto de request dinámico
    }

    return NextResponse.json({ ok: true, result });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[admin-reviews] Error creating:", message);
    return NextResponse.json({ ok: false, error: "No se pudo completar la operación" }, { status: 500 });
  }
}

/**
 * PATCH /api/admin/reviews
 * Modifica estado o contenido de una reseña en Sanity.
 */
export async function PATCH(req: Request) {
  const negado = exigirAdmin(req);
  if (negado) return negado;

  try {
    const body: unknown = await req.json().catch(() => null);
    if (!esObjeto(body)) return malo("Solicitud no válida");
    const { id, status, name, role, project, content, rating, avatarAssetId } = body;

    if (typeof id !== "string" || !ID.test(id)) return malo("ID de reseña no válido");
    if (status && !ESTADOS.has(String(status))) return malo("Estado no válido");
    if (avatarAssetId && !ID_IMAGEN.test(String(avatarAssetId))) return malo("Imagen no válida");

    const setFields: Record<string, unknown> = {};
    if (status) setFields.status = status;
    if (name !== undefined) setFields.name = texto(name, 120);
    if (role !== undefined) setFields.role = texto(role, 120);
    if (project !== undefined) setFields.project = texto(project, 120);
    if (content !== undefined) setFields.content = texto(content, 2000);
    const unsetFields: string[] = [];
    if (rating !== undefined) {
      if (rating === null || rating === "") {
        unsetFields.push("rating");
      } else {
        const normalizedRating = testimonialRating(rating);
        if (normalizedRating === undefined) {
          return NextResponse.json({ ok: false, error: "La calificación debe ser un número entre 1 y 5" }, { status: 400 });
        }
        setFields.rating = normalizedRating;
      }
    }

    if (avatarAssetId) {
      setFields.avatar = {
        _type: "image",
        asset: {
          _type: "reference",
          _ref: avatarAssetId,
        },
      };
    }

    const mutations = [
      {
        patch: {
          ...soloResena(id),
          set: setFields,
          ...(unsetFields.length ? { unset: unsetFields } : {}),
        },
      },
    ];

    const result = await mutateSanity(mutations);

    // Revalidar páginas
    try {
      revalidateTag("testimonials");
      revalidatePath("/[lang]/testimonios", "page");
      revalidatePath("/testimonios", "page");
    } catch {
      // Ignorar en catch
    }

    return NextResponse.json({ ok: true, result });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[admin-reviews] Error patching:", message);
    return NextResponse.json({ ok: false, error: "No se pudo completar la operación" }, { status: 500 });
  }
}

/**
 * DELETE /api/admin/reviews
 * Elimina una reseña en Sanity.
 */
export async function DELETE(req: Request) {
  const negado = exigirAdmin(req);
  if (negado) return negado;

  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    if (!id || !ID.test(id)) return malo("ID no válido");

    const result = await mutateSanity([{ delete: soloResena(id) }]);

    try {
      revalidateTag("testimonials");
      revalidatePath("/[lang]/testimonios", "page");
      revalidatePath("/testimonios", "page");
    } catch {
      // Ignorar
    }

    return NextResponse.json({ ok: true, result });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[admin-reviews] Error deleting:", message);
    return NextResponse.json({ ok: false, error: "No se pudo completar la operación" }, { status: 500 });
  }
}
