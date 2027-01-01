import type { NextConfig } from "next";

/** URLs del sitio anterior → nuevas rutas (301/308 permanentes para conservar el posicionamiento). */
const LEGACY: [string, string][] = [
  ["/projects/aerolinea-Santander", "/proyectos/aerolinea-santander"],
  // Proyecto retirado del portafolio.
  ["/projects/repuestos-germana", "/proyectos"],
  ["/proyectos/repuestos-germana", "/proyectos"],
  ["/projects/chevere-bogota-travel", "/proyectos"],
  ["/proyectos/chevere-bogota-travel", "/proyectos"],
  ["/projects", "/proyectos"],
  ["/projects/:slug", "/proyectos/:slug"],
  ["/portafolio", "/proyectos"],
  ["/portfolio", "/proyectos"],
  ["/about", "/nosotros"],
  ["/sobre-nosotros", "/nosotros"],
  ["/pricing", "/precios"],
  ["/services", "/servicios"],
  ["/industries", "/industrias"],
  ["/faq", "/preguntas-frecuentes"],
  ["/testimonials", "/testimonios"],
  ["/planes", "/precios"],
  ["/contacto", "/#contacto"],
  ["/contact", "/#contacto"],
  ["/privacy", "/politica-de-privacidad"],
  ["/privacy-policy", "/politica-de-privacidad"],
  ["/politica-privacidad", "/politica-de-privacidad"],
  ["/redes", "/#contacto"],
  ["/blog/que-es-kyt", "/blog/que-es-k-t-code"],
  ["/services/ecommerce-development", "/servicios/tiendas-virtuales"],
  ["/services/:slug", "/servicios/:slug"],
  ["/nearshore-web-development-colombia", "/blog/nearshore-desarrollo-web-latinoamerica"],
  ["/blog/wompi-vs-mercado-pago-vs-payu-colombia-2026", "/blog/wompi-vs-mercado-pago-vs-payu-colombia"],
  // Artículos que competían por la misma búsqueda: su contenido útil pasó a la ganadora.
  ["/blog/como-crear-pagina-web-2026", "/blog/como-crear-una-pagina-web-desde-cero-2026"],
  ["/blog/como-crear-pagina-web-profesional", "/blog/como-crear-una-pagina-web-desde-cero-2026"],
  ["/blog/seo-desde-la-raiz-crear-pagina", "/blog/como-crear-una-pagina-web-desde-cero-2026"],
  ["/blog/seo-para-chatgpt-optimizacion-ia", "/blog/como-aparecer-en-chatgpt-2026"],
  ["/blog/llms-txt-2026", "/blog/como-aparecer-en-chatgpt-2026"],
  ["/blog/seo-agentico-2026", "/blog/geo-vs-seo-diferencias-motores-ia"],
  ["/blog/google-ai-overviews-ai-mode-seo", "/blog/geo-vs-seo-diferencias-motores-ia"],
  ["/blog/como-usar-chatgpt-para-crear-pagina-web", "/blog/que-es-vibe-coding"],
  ["/blog/chatbot-vs-agente-ia", "/blog/agentes-ia-empresas-colombia"],
  ["/blog/integrar-whatsapp-crm-inventario-facturacion", "/blog/automatizar-whatsapp-business-con-ia"],
  ["/blog/como-aparecer-en-google-guia-paso-a-paso", "/blog/por-que-mi-pagina-web-no-aparece-en-google"],
  ["/blog/pagina-web-vs-tienda-virtual", "/blog/landing-page-vs-tienda-virtual"],
  ["/blog/que-es-un-hosting-web-y-como-funciona", "/blog/que-es-un-dominio-web-como-elegir"],
  ["/blog/wordpress-vs-shopify-comparativa", "/blog/shopify-vs-woocommerce-colombia"],
  ["/blog/agentic-commerce-ecommerce-ia", "/servicios/tiendas-virtuales"],
  ["/blog/que-es-el-seo-y-como-funciona-guia", "/servicios/seo-tecnico"],
  ["/blog/que-es-un-ecommerce-headless-ventajas", "/servicios/woocommerce-headless"],
  // Guías cortas que competían con el artículo de cada precio, que tiene más impresiones y la calculadora.
  ["/precios/precio-pagina-web-colombia", "/blog/cuanto-cuesta-una-pagina-web-en-colombia"],
  ["/precios/precio-tienda-virtual-colombia", "/blog/cuanto-cuesta-una-tienda-virtual-en-colombia-2026"],
  ["/precios/precio-software-a-medida", "/blog/cuanto-cuesta-desarrollar-software-a-medida-colombia"],
];

/** Páginas en inglés retiradas: atendían búsquedas locales que no existen en inglés. Van antes de LEGACY para no encadenar saltos. */
const EN_RETIRED: [string, string][] = [
  ["/en/blog/pagina-web-para-restaurante-mexico", "/en/blog"],
  ["/en/blog/precio-pagina-web-chile", "/en/blog"],
  ["/en/blog/cuanto-cuesta-administrar-facebook-ads-colombia", "/en/blog"],
  ["/en/blog/que-es-el-remarketing-y-como-funciona", "/en/blog"],
  ["/en/blog/cuanto-cuesta-una-tienda-online-argentina", "/en/blog"],
  ["/en/blog/cuanto-cuesta-una-pagina-web-latinoamerica", "/en/blog"],
  ["/en/blog/como-vender-por-whatsapp-business", "/en/blog"],
  ["/en/blog/mejor-inteligencia-artificial-para-empresas", "/en/blog"],
  ["/en/blog/que-es-un-servidor-mcp", "/en/blog"],
  ["/en/blog/que-es-vibe-coding", "/en/blog"],
  ["/en/blog/que-es-n8n-para-que-sirve", "/en/blog"],
  ["/en/blog/calcular-roi-automatizacion-software-ia", "/en/blog"],
  ["/en/blog/seo-agentico-2026", "/en/blog/geo-vs-seo-diferencias-motores-ia"],
  ["/en/blog/llms-txt-2026", "/en/blog/como-aparecer-en-chatgpt-2026"],
  ["/en/blog/agentic-commerce-ecommerce-ia", "/en/servicios/tiendas-virtuales"],
  ["/en/blog/landing-page-vs-tienda-virtual", "/en/blog"],
  ["/en/blog/que-es-una-landing-page-y-para-que-sirve", "/en/blog"],
  ["/en/blog/mejores-agencias-software-a-medida-cucuta-2026", "/en/blog"],
  ["/en/blog/integrar-whatsapp-crm-inventario-facturacion", "/en/blog"],
  ["/en/blog/chatbot-vs-agente-ia", "/en/blog"],
  ["/en/blog/google-ai-overviews-ai-mode-seo", "/en/blog/geo-vs-seo-diferencias-motores-ia"],
  ["/en/blog/cuanto-cuesta-automatizar-procesos-ia-colombia", "/en/blog"],
  ["/en/blog/medir-visibilidad-chatgpt-gemini-google-ai-mode", "/en/blog"],
  ["/en/blog/automatizar-whatsapp-business-con-ia", "/en/blog"],
  ["/en/blog/agentes-ia-empresas-colombia", "/en/blog"],
  ["/en/blog/como-crear-una-pagina-web-desde-cero-2026", "/en/blog"],
  ["/en/blog/seo-para-chatgpt-optimizacion-ia", "/en/blog/como-aparecer-en-chatgpt-2026"],
  ["/en/blog/como-crear-una-pagina-web-gratis-limitaciones", "/en/blog"],
  ["/en/blog/que-es-el-seo-y-como-funciona-guia", "/en/servicios/seo-tecnico"],
  ["/en/blog/por-que-mi-pagina-web-no-aparece-en-google", "/en/blog"],
  ["/en/blog/como-aparecer-en-google-guia-paso-a-paso", "/en/blog"],
  ["/en/blog/cuanto-cuesta-desarrollar-software-a-medida-colombia", "/en/blog"],
  ["/en/blog/que-es-un-dominio-web-como-elegir", "/en/blog"],
  ["/en/blog/que-es-un-hosting-web-y-como-funciona", "/en/blog"],
  ["/en/blog/cuanto-cuesta-una-tienda-virtual-en-colombia-2026", "/en/blog"],
  ["/en/blog/wordpress-vs-shopify-comparativa", "/en/blog"],
  ["/en/blog/wompi-vs-mercado-pago-vs-payu-colombia", "/en/blog"],
  ["/en/blog/que-es-un-ecommerce-headless-ventajas", "/en/servicios/woocommerce-headless"],
  ["/en/blog/shopify-vs-wix-comparativa-ecommerce", "/en/blog"],
  ["/en/blog/cuanto-cuesta-mantenimiento-pagina-web-colombia", "/en/blog"],
  ["/en/blog/como-crear-una-tienda-online-desde-cero", "/en/blog"],
  ["/en/blog/como-usar-chatgpt-para-crear-pagina-web", "/en/blog"],
  ["/en/blog/que-es-una-api-y-para-que-sirve", "/en/blog"],
  ["/en/blog/pagina-web-vs-tienda-virtual", "/en/blog"],
  ["/en/blog/shopify-vs-woocommerce-colombia", "/en/blog"],
  ["/en/blog/como-elegir-empresa-desarrollo-web-colombia", "/en/blog"],
  ["/en/blog/como-crear-pagina-web-2026", "/en/blog"],
  ["/en/blog/como-crear-pagina-web-profesional", "/en/blog"],
  ["/en/blog/seo-desde-la-raiz-crear-pagina", "/en/blog"],
  ["/en/blog/cuanto-cuesta-una-pagina-web-en-colombia", "/en/blog"],
  ["/en/desarrollo-web-cucuta", "/en/servicios"],
  ["/en/desarrollo-web-bogota", "/en/servicios"],
  ["/en/desarrollo-web-medellin", "/en/servicios"],
  ["/en/desarrollo-web-cali", "/en/servicios"],
  ["/en/desarrollo-web-barranquilla", "/en/servicios"],
  ["/en/desarrollo-web-mexico", "/en/servicios"],
  ["/en/industrias", "/en/servicios"],
  ["/en/industrias/:slug", "/en/servicios"],
  ["/en/precios/:guia", "/en/precios"],
];

/**
 * Un artículo que solo existe en español: su URL en inglés lleva al artículo en español y no al índice /en/blog.
 * Google seguía mostrando esas URL para búsquedas en español. Si el artículo se fusionó con otro, va directo al destino final.
 */
const LEGACY_MAP = new Map(LEGACY);
const toSpanishArticle = ([source, destination]: [string, string]): [string, string] => {
  if (destination !== "/en/blog" || !source.startsWith("/en/blog/")) return [source, destination];
  const es = source.slice(3);
  return [source, LEGACY_MAP.get(es) ?? es];
};

/**
 * Subdominios que muestran una copia completa del sitio (Google llegó a mostrar fabrica.kytcode.lat).
 * Cada dirección pasa a la misma en www. /api queda fuera por si algún servicio llama a esas direcciones.
 */
const COPY_HOSTS = ["webs.kytcode.lat", "fabrica.kytcode.lat"];

/**
 * Política de contenido: qué puede cargar la página y a dónde puede conectarse.
 * Las páginas son estáticas y Next escribe scripts en línea, así que 'unsafe-inline' es necesario:
 * un nonce obligaría a generar cada página en cada visita. Al añadir un servicio externo, agregarlo aquí.
 */
const DEV = process.env.NODE_ENV === "development";
const PREVIEW = process.env.VERCEL_ENV === "preview";
const GOOGLE = "https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://www.google.com";
const META = "https://connect.facebook.net https://www.facebook.com";
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${DEV ? " 'unsafe-eval'" : ""} https://*.googletagmanager.com https://connect.facebook.net${PREVIEW ? " https://vercel.live" : ""}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://cdn.sanity.io https://flagcdn.com ${GOOGLE} https://www.google.com.co ${META}`,
  "font-src 'self' data:",
  `connect-src 'self' ${GOOGLE} ${META}${DEV ? " ws:" : ""}${PREVIEW ? " https://vercel.live wss://*.pusher.com" : ""}`,
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  // La vista en vivo del portafolio abre los sitios de los clientes.
  "frame-src 'self' https:",
  "frame-ancestors 'self'",
  "form-action 'self' https://www.facebook.com",
  "base-uri 'self'",
  "object-src 'none'",
  ...(DEV ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/** El panel y la API no se guardan en caché, no se indexan y no se pueden mostrar dentro de otra página. */
const PRIVADO = [
  { key: "Cache-Control", value: "no-store, private" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "no-referrer" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // CSS en línea dentro del HTML: sin hojas de estilo que bloqueen el primer pintado.
  experimental: { inlineCss: true },
  async redirects() {
    return [
      ...COPY_HOSTS.map((value) => ({
        source: "/:path((?!api/).*)",
        has: [{ type: "host" as const, value }],
        destination: "https://www.kytcode.lat/:path",
        permanent: true,
      })),
      ...EN_RETIRED.map(toSpanishArticle).map(([source, destination]) => ({ source, destination, permanent: true })),
      // Las mismas URL en inglés que estaban en LEGACY: aquí van primero, con el artículo en español como destino.
      ...LEGACY.filter(([source, destination]) => source.startsWith("/en/blog/") && destination === "/en/blog")
        .map(toSpanishArticle)
        .map(([source, destination]) => ({ source, destination, permanent: true })),
      ...LEGACY.flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        { source: `/en${source}`, destination: `/en${destination === "/#contacto" ? "#contacto" : destination}`, permanent: true },
      ]),
      // Enlaces cortos para pedir reseñas a los clientes (temporales, por si cambia el destino).
      { source: "/resena", destination: "/testimonios#dejar-resena", permanent: false },
      { source: "/resena/:slug", destination: "/testimonios?proyecto=:slug#dejar-resena", permanent: false },
      { source: "/review", destination: "/en/testimonios#dejar-resena", permanent: false },
      { source: "/review/:slug", destination: "/en/testimonios?proyecto=:slug#dejar-resena", permanent: false },
      { source: "/en/review", destination: "/en/testimonios#dejar-resena", permanent: false },
      { source: "/en/review/:slug", destination: "/en/testimonios?proyecto=:slug#dejar-resena", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
          { key: "Content-Security-Policy", value: CSP },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
        ],
      },
      { source: "/admin", headers: PRIVADO },
      { source: "/admin/:path*", headers: PRIVADO },
      { source: "/api/admin/:path*", headers: PRIVADO },
      {
        source: "/shots/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
