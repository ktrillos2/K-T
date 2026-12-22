import type { ReviewQuoteData } from "@/lib/reviewQuote";
import styles from "./ReviewQuote.module.css";

/** Reseña corta de un cliente, para poner al lado de un botón de contacto o de los precios. */
export function ReviewQuote({ review }: { review?: ReviewQuoteData }) {
  if (!review) return null;
  return (
    <figure className={styles.quote}>
      <blockquote>“{review.quote}”</blockquote>
      <figcaption>
        <strong>{review.author}</strong> · {review.detail}
      </figcaption>
    </figure>
  );
}
