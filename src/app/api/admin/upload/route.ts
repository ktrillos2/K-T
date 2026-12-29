import { NextResponse } from "next/server";
import { exigirAdmin } from "@/lib/adminAuth";
import { uploadImageToSanity, sanityImageUrl } from "@/lib/sanity";

export const runtime = "nodejs";

/** Vercel ya corta en 4,5 MB; este tope da un error claro antes. */
const MAX_BYTES = 4 * 1024 * 1024;

/** Tipo real según los primeros bytes. No se acepta SVG: puede llevar código dentro. */
function tipoReal(b: Buffer): string | null {
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  if (/^GIF8[79]a/.test(b.toString("latin1", 0, 6))) return "image/gif";
  if (/^ftypavi[fs]/.test(b.toString("latin1", 4, 12))) return "image/avif";
  return null;
}

/**
 * POST /api/admin/upload
 * Sube una imagen directamente a Sanity Assets CDN usando el SANITY_WRITE_TOKEN.
 * Retorna el ID del activo y la URL optimizada en el CDN de Sanity.
 */
export async function POST(req: Request) {
  const negado = exigirAdmin(req);
  if (negado) return negado;

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ ok: false, error: "No se proporcionó ningún archivo de imagen" }, { status: 400 });
    }

    const filename = (file as File).name || `upload-${Date.now()}.png`;
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ ok: false, error: "La imagen pesa más de 4 MB" }, { status: 413 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const contentType = tipoReal(buffer);
    if (!contentType) {
      return NextResponse.json({ ok: false, error: "Solo se permiten imágenes PNG, JPG, WebP, AVIF o GIF" }, { status: 400 });
    }

    const asset = await uploadImageToSanity(buffer, filename, contentType);
    const cdnUrl = sanityImageUrl(asset.url, { quality: 85, fit: "max" });

    return NextResponse.json({
      ok: true,
      assetId: asset.id,
      url: asset.url,
      cdnUrl,
      width: asset.width,
      height: asset.height,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[admin-upload] Error uploading image to Sanity:", message);
    return NextResponse.json({ ok: false, error: "No se pudo subir la imagen" }, { status: 500 });
  }
}
