import type { Lang } from "@/i18n/config";
import { TESTIMONIALS } from "@/content/testimonials";
import { localizeTestimonial } from "@/i18n/testimonials.en";

export type ReviewQuoteData = { quote: string; author: string; detail: string };

/**
 * Una reseña ya publicada, lista para acompañar un formulario o un precio (el texto no se corrige ni se recorta).
 * Se calcula en el servidor: así las demás reseñas no viajan en el JavaScript de cada página.
 */
export function reviewQuote(id: string, lang: Lang): ReviewQuoteData | undefined {
  const found = TESTIMONIALS.find((t) => t.id === id);
  if (!found) return undefined;
  const r = localizeTestimonial(found, lang);
  return { quote: r.message, author: r.name, detail: [r.projectName, r.role].filter(Boolean).join(" · ") };
}
