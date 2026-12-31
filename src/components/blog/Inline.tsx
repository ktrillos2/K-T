import { Fragment } from "react";
import { TLink } from "@/components/transition/TLink";
import { Price } from "@/components/ui/Price";

const TOKEN = /(\{\{cop:\d+(?:,usd:\d+)?\}\}|\{\{usd:\d+\}\}|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

/**
 * Markdown mínimo en línea: **negrita**, *cursiva*, `código`, [enlace](url), {{cop:450000}} y {{cop:450000,usd:200}}
 * (este último: pesos en Colombia y 200 dólares convertidos a la moneda de los demás países)
 * (precio en pesos que se muestra en la moneda del país elegido, igual que en /precios).
 * {{usd:200}}: tarifa fija en dólares para páginas de otros países; nunca sale en pesos colombianos.
 */
export function Inline({ text }: { text: string }) {
  const parts = text.split(TOKEN).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        const cop = p.match(/^\{\{cop:(\d+)(?:,usd:(\d+))?\}\}$/);
        if (cop) return <Price key={i} cop={Number(cop[1])} usd={cop[2] ? Number(cop[2]) : undefined} />;
        const usd = p.match(/^\{\{usd:(\d+)\}\}$/);
        if (usd) return <Price key={i} cop={0} usd={Number(usd[1])} foreign />;
        if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("`")) return <code key={i}>{p.slice(1, -1)}</code>;
        if (p.startsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const [, label, href] = m;
          if (href.startsWith("/") && !/\.(txt|xml)$/.test(href))
            return (
              <TLink key={i} href={href}>
                {label}
              </TLink>
            );
          return (
            <a key={i} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
