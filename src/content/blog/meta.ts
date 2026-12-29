import type { Lang } from "@/i18n/config";
import type { BlogCategory, PostCard, PostMeta } from "./types";
import { EN_META } from "./meta.en";
import { ADS_PRICE, planById } from "@/lib/pricing";

/** Precio de partida en pesos ("$450.000"), tomado de pricing.ts para que el título no quede desactualizado. */
const cop = (id: Parameters<typeof planById>[0]) => `$${planById(id).from.toLocaleString("es-CO")}`;

export const CATEGORY_LABELS: Record<Lang, Record<BlogCategory, string>> = {
  es: { precios: "Precios y guías", "desarrollo-web": "Desarrollo web", "seo-geo": "SEO y GEO", ia: "IA y automatización", ecommerce: "E-commerce", software: "Software a medida", comparativas: "Comparativas", estrategia: "Estrategia" },
  en: { precios: "Pricing & guides", "desarrollo-web": "Web development", "seo-geo": "SEO & GEO", ia: "AI & automation", ecommerce: "E-commerce", software: "Custom software", comparativas: "Comparisons", estrategia: "Strategy" },
};

const COLOR: Record<BlogCategory, PostMeta["color"]> = { precios: "green", "desarrollo-web": "yellow", "seo-geo": "yellow", ia: "red", ecommerce: "yellow", software: "red", comparativas: "green", estrategia: "red" };

type Seed = [slug: string, category: BlogCategory, date: string, minutes: number, title: string, description: string, tags: string[], interactive?: boolean];

/** Artículos migrados del blog anterior (en español; la versión en inglés está en ./meta.en.ts y ./posts/en) (mismos slugs para conservar el posicionamiento). */
const ES_ONLY: Seed[] = [
  ["cuanto-cuesta-una-tienda-virtual-en-peru", "precios", "2026-12-28", 7, "Cuánto Cuesta una Tienda Virtual en Perú: Precios y Requisitos", "Cuánto cuesta una tienda virtual en Perú: desarrollo, comisiones por Yape y tarjeta, boletas y Libro de Reclamaciones virtual, con precios de partida.", ["cuánto cuesta una tienda virtual", "libro de reclamaciones virtual", "Yape", "Perú"], true],
  ["plataforma-para-vender-cursos-online", "comparativas", "2026-12-27", 7, "Plataforma para Vender Cursos Online: Cuál Elegir y Costos", "Udemy, Hotmart, Teachable o web propia: cuánto cobra cada plataforma para vender cursos online, cuánto te queda por venta y cuándo conviene tu academia.", ["plataforma para vender cursos online", "academia online", "Argentina", "Estados Unidos"], true],
  ["cuanto-cuesta-una-tienda-en-linea-mexico", "precios", "2026-12-21", 7, "Cuánto Cuesta una Tienda en Línea en México: Precios (2026)", "Cuánto cuesta una tienda en línea en México: desarrollo, dominio, hosting, comisiones por venta, envíos y factura, con precios de partida en pesos mexicanos.", ["cuánto cuesta una tienda en línea", "tienda en línea", "México", "precios"], true],
  ["rediseno-de-pagina-web", "desarrollo-web", "2026-12-21", 7, "Rediseño de Página Web: Cuánto Cuesta y Cómo Hacerlo (2026)", "Cuánto cuesta el rediseño de una página web, cuándo vale la pena, cuánto tarda y cómo hacerlo sin perder tus visitas ni tus posiciones en Google.", ["rediseño de página web", "website redesign", "redirecciones", "SEO"], true],
  ["pagina-web-para-agencia-de-viajes", "desarrollo-web", "2026-12-20", 7, "Página Web para Agencia de Viajes: Qué Debe Tener y Precios (2026)", "Qué debe tener la página web de una agencia de viajes en México y EE. UU.: destinos, cotización, WhatsApp, registro turístico, reglas y precios de partida.", ["página web para agencia de viajes", "travel agency website", "México", "Estados Unidos", "turismo"], true],
  ["sistema-de-inventario-para-pequenos-negocios", "software", "2026-12-20", 7, "Sistema de Inventario para Pequeños Negocios: Cuál Elegir (2026)", "Cómo elegir un sistema de inventario para pequeños negocios: Excel, tienda en línea o a la medida, cómo empezar, qué funciones pedir y cuánto cuesta.", ["sistema de inventario", "pequeños negocios", "México", "inventario en Excel"], true],
  ["pagina-web-para-constructora", "desarrollo-web", "2026-12-19", 7, "Página Web para Constructora: Qué Debe Tener y Precios (2026)", "Qué debe tener la página web de una constructora en Perú y EE. UU.: portafolio de obras, servicios, registro, información obligatoria y precios de partida.", ["página web para constructora", "construction company website", "Perú", "Estados Unidos"], true],
  ["pagina-web-para-colegio", "desarrollo-web", "2026-12-19", 7, "Página Web para Colegio: Qué Debe Tener y Precios (2026)", "Qué debe tener la página web de un colegio en Colombia: admisiones, calendario, circulares, permiso para fotos de estudiantes y precios de partida.", ["página web para colegio", "school website design", "Colombia", "educación"], true],
  ["cuanto-cuesta-una-pagina-web-datos-reales", "precios", "2026-11-30", 6, "Cuánto Cuesta una Página Web: Datos Reales de 26 Proyectos (2026)", "Lo que costaron y cuánto tardaron 26 páginas web reales: landing pages, tiendas virtuales, sitios corporativos y sistemas a medida, y qué subió el precio.", ["cuánto cuesta una página web", "precio página web", "datos reales", "Colombia"], true],
  ["pagina-web-para-hotel", "desarrollo-web", "2026-11-30", 7, "Página Web para Hotel: Qué Debe Tener y Precios (2026)", "Qué debe tener la página web de un hotel en México, Perú y EE. UU.: habitaciones, reservas directas, Google Hotel Center, reglas de precio y precios de partida.", ["página web para hotel", "hotel website design", "México", "Perú", "Estados Unidos"], true],
  ["precio-pagina-web-mexico", "precios", "2026-11-29", 7, `Precio de una Página Web en México: Desde $${planById("landing").usd} USD`, `Cuánto cuesta una página web en México: landing desde ${planById("landing").usd} dólares y tienda en línea desde ${planById("tienda").usd}, con su valor en pesos, costos aparte y factura CFDI.`, ["precio página web méxico", "cuánto cuesta una página web", "México", "tienda en línea"], true],
  ["pagina-web-para-consultorio-dental", "desarrollo-web", "2026-11-23", 6, "Página Web para Consultorio Dental: Qué Debe Tener y Precios", "Qué debe tener la página web de un consultorio dental en México y EE. UU.: tratamientos, citas, cédula, HIPAA, Google y precios de partida para cotizar.", ["página web para consultorio dental", "dental website design", "México", "Estados Unidos"], true],
  ["pagina-web-para-inmobiliaria", "desarrollo-web", "2026-11-22", 6, "Página Web para Inmobiliaria: Qué Debe Tener y Precios (2026)", "Qué debe tener una página web para inmobiliaria en México: buscador, fichas que Google indexa, WhatsApp, portales vs. web propia y precios de partida.", ["página web para inmobiliaria", "bienes raíces", "México", "portal inmobiliario"], true],
  ["pagina-web-para-abogados", "desarrollo-web", "2026-11-16", 6, "Página Web para Abogados: Qué Debe Tener y Precios (2026)", "Qué debe tener una página web para abogados y despachos en México y EE. UU.: áreas de práctica, privacidad, Google, reglas de publicidad y precios.", ["página web para abogados", "despacho de abogados", "México", "law firm website"], true],
  ["chatbot-para-agendar-citas-whatsapp", "ia", "2026-11-15", 6, "Chatbot de WhatsApp para Agendar Citas: Costos y Opciones", "Cómo funciona un chatbot de WhatsApp para agendar citas y turnos: tres opciones, API oficial, recordatorios, datos de salud y cuánto cuesta cada una.", ["chatbot para agendar citas", "WhatsApp", "turnos", "México", "Argentina"], true],
  ["nextjs-vs-react", "comparativas", "2026-03-04", 6, "Next.js vs. React: Diferencias y Cuál Elegir en 2026", "React es una librería y Next.js un framework sobre React. Diferencias en renderizado, SEO y enrutamiento, y cuándo conviene cada uno para tu proyecto.", ["Next.js", "React", "renderizado"]],
  ["mejores-herramientas-ia-crear-paginas-web-2026", "ia", "2026-06-28", 5, "Las Mejores Herramientas de IA para Crear Páginas Web en 2026", "Las herramientas de IA más útiles para diseñar, programar y optimizar páginas web, para qué sirve cada una y sus límites.", ["herramientas IA", "desarrollo web", "2026"]],
  ["wix-vs-wordpress-diferencias-precios", "comparativas", "2026-07-18", 5, "Wix vs. WordPress: Diferencias, Precios Reales y Cuál Elegir en 2026", "Wix frente a WordPress en facilidad, propiedad del sitio, velocidad, costos de renovación y qué pasa cuando tu negocio crece.", ["Wix", "WordPress", "comparativa"], true],
  ["precio-pagina-web-peru", "precios", "2026-11-09", 6, "Precio de una Página Web en Perú: Cuánto Presupuestar (2026)", "Qué define el precio de una página web en Perú, costos extra como dominio, hosting, Yape y comprobantes SUNAT, y valores de partida para cotizar.", ["precio página web perú", "cotización", "Perú", "tienda virtual"], true],
  ["precio-pagina-web-ecuador", "precios", "2026-11-08", 7, `¿Cuánto Cuesta una Página Web en Ecuador? Desde $${planById("landing").usd} (2026)`, `Una página web en Ecuador cuesta desde ${planById("landing").usd} dólares y una tienda virtual desde ${planById("tienda").usd}. Qué incluye, qué se paga aparte y cómo facturar con el SRI.`, ["precio página web ecuador", "cotización", "Ecuador", "tienda virtual"], true],
  ["pagina-web-para-restaurante-mexico", "desarrollo-web", "2026-11-02", 6, "Página Web para Restaurante en México: Menú y Precios (2026)", "Qué debe tener la página web de un restaurante en México: menú digital, WhatsApp, Google y opciones de landing o tienda con precios de partida.", ["página web para restaurante", "menú digital", "México", "landing page"], true],
  ["precio-pagina-web-chile", "precios", "2026-11-01", 6, "Precio de una Página Web en Chile: Cuánto Presupuestar (2026)", "Qué define el precio de una página web en Chile, costos extra como dominio, hosting y Webpay, y valores de partida en pesos chilenos para cotizar.", ["precio página web chile", "cotización", "Chile", "tienda virtual"], true],
  // Search Console (4 nov-1 dic 2026): 377 impresiones, CTR 0,27 % y posición 7; la búsqueda principal es «precio gestión en facebook ads».
  ["cuanto-cuesta-administrar-facebook-ads-colombia", "precios", "2026-10-26", 6, `Precio de Gestión de Facebook Ads (2026): Desde $${ADS_PRICE.cop.toLocaleString("es-CO")} al Mes`, `La gestión de Facebook e Instagram Ads en K&T Code cuesta desde $${ADS_PRICE.cop.toLocaleString("es-CO")} COP al mes, sin permanencia. Qué incluye, cuánto invertir en pauta y cómo medir.`, ["Facebook Ads", "Meta Ads", "administración de Ads", "publicidad"], true],
  ["que-es-el-remarketing-y-como-funciona", "estrategia", "2026-10-24", 5, "¿Qué es el Remarketing y Cómo Funciona? Ejemplos (2026)", "Qué es el remarketing (retargeting), cómo funciona con el píxel de Meta y Google, tipos de públicos, ejemplos de anuncios y buenas prácticas.", ["remarketing", "retargeting", "Meta Ads", "Google Ads"], true],
  ["cuanto-cuesta-una-tienda-online-argentina", "ecommerce", "2026-10-26", 7, "¿Cuánto Cuesta una Tienda Online en Argentina? (2026)", "Los 4 costos de una tienda online en Argentina, cómo comparar Tiendanube, Shopify y desarrollo a medida, y cómo cobrar con Mercado Pago y cuotas.", ["tienda online argentina", "cuánto cuesta una tienda online", "tiendanube", "shopify", "mercado pago"], true],
  ["pagina-web-pequeno-negocio-estados-unidos", "precios", "2026-10-25", 7, "Página Web para Pequeño Negocio en EE. UU.: Costos y Opciones", "Constructor, freelancer, agencia o estudio nearshore: qué define el precio de una web para un negocio en EE. UU. y qué preguntar antes de contratar.", ["página web para negocio", "web design for small business", "nearshore", "estados unidos"], true],
  ["cuanto-cuesta-una-pagina-web-latinoamerica", "precios", "2026-10-26", 7, "¿Cuánto Cuesta una Página Web en Latinoamérica? (2026)", "Qué cambia el precio de una página web en cada país, costos únicos y mensuales, tipos de sitio y cómo cotizar en tu moneda con un estudio remoto.", ["precio página web", "Latinoamérica", "México"], true],
  ["nearshore-desarrollo-web-latinoamerica", "estrategia", "2026-10-24", 7, "Desarrollo Web Nearshore en Latinoamérica: Costos y Cómo Contratar", "Qué es el nearshore, cómo se compara con el offshore, por qué las empresas de Estados Unidos contratan en Latinoamérica y cómo elegir un buen equipo.", ["nearshore", "Estados Unidos", "desarrollo web"], true],
  ["como-vender-por-whatsapp-business", "ecommerce", "2026-10-20", 7, "Cómo Vender por WhatsApp Business: Plantillas y Frases (2026)", "Cómo vender por WhatsApp en Colombia: configuración, plantillas de mensajes listas para copiar, frases que cierran ventas y cuándo pasar a la API con IA.", ["WhatsApp Business", "ventas", "plantillas"], true],
  ["mejor-inteligencia-artificial-para-empresas", "ia", "2026-10-14", 7, "Mejor Inteligencia Artificial para Empresas: Cómo Elegir (2026)", "Qué IA usar según cada necesidad de tu empresa, beneficios reales, planes gratis vs. de pago y un test rápido para saber por dónde empezar.", ["inteligencia artificial", "herramientas de IA", "empresas"], true],
  ["que-es-un-servidor-mcp", "ia", "2026-10-08", 6, "¿Qué es un Servidor MCP y Para Qué Sirve? Guía para Empresas", "Qué es el Model Context Protocol, cómo un servidor MCP conecta la IA con Power BI, GitHub o tu base de datos, cómo se crea y cómo usarlo con seguridad.", ["MCP", "servidor MCP", "agentes de IA"], true],
  ["que-es-vibe-coding", "desarrollo-web", "2026-10-03", 6, "¿Qué es el Vibe Coding? Lovable, AI Studio y tu Empresa (2026)", "Qué es el vibe coding, las herramientas más usadas, sus riesgos reales y cuándo sirve (o no) para crear la página web de tu negocio.", ["vibe coding", "Lovable", "IA"], true],
  ["que-es-n8n-para-que-sirve", "ia", "2026-09-29", 7, "¿Qué es n8n y Para Qué Sirve? ¿Es Gratis o de Pago? (2026)", "Qué es n8n, ejemplos de automatización en pymes, si es gratis o de pago, cómo crear agentes de IA y cuándo pasar a un desarrollo a medida.", ["n8n", "automatización", "agentes de IA"], true],
  ["calcular-roi-automatizacion-software-ia", "software", "2026-09-25", 6, "Calcular el ROI de Software a Medida y Automatización con IA", "Fórmula de ROI, periodo de recuperación y un ejemplo con cifras en pesos para saber cuándo se paga un software a medida o una automatización con IA.", ["ROI", "software a medida", "automatización"], true],
  ["landing-page-vs-tienda-virtual", "comparativas", "2026-09-17", 9, "Landing Page vs. Tienda Virtual: Diferencias y Cuál Elegir", "Comparamos landing page y tienda virtual en objetivo, embudo, pagos, mantenimiento y precio en Colombia, con el modelo híbrido que mejor convierte.", ["landing page", "tienda virtual", "conversión"], true],
  ["que-es-una-landing-page-y-para-que-sirve", "desarrollo-web", "2026-09-17", 9, "¿Qué es una Landing Page y Para Qué Sirve? Guía Práctica (2026)", "Qué es una landing page, su anatomía de alta conversión, cinco usos clave, diferencias con un sitio corporativo, precios en Colombia y errores a evitar.", ["landing page", "conversión", "Meta Ads"], true],
  ["mejores-agencias-software-a-medida-cucuta-2026", "estrategia", "2026-09-16", 9, "Software a Medida en Cúcuta: Precios y Cómo Elegir (2026)", "Cómo elegir una empresa de software a medida en Cúcuta y Norte de Santander: criterios, tipos de proveedor, comparativa, proyectos típicos y precios.", ["Cúcuta", "software a medida", "agencias"], true],
  ["que-es-k-t-code", "estrategia", "2026-09-16", 5, "¿Qué es K&T Code? Historia, Filosofía y Software sin Plantillas", "Quiénes somos en K&T Code, por qué construimos todo desde cero, qué automatizamos, dónde trabajamos y cómo comprobar que somos una empresa real.", ["K&T Code", "a la medida", "empresa"]],
  ["excel-vs-erp-vs-software-a-medida", "software", "2026-09-09", 6, "Excel vs. ERP vs. Software a Medida: Cuál Elegir en Colombia", "Comparativa de costos, riesgos y flexibilidad entre Excel, un ERP genérico y un software a medida, con un cuadro para decidir según tu etapa.", ["Excel", "ERP", "software a medida"], true],
  ["cuanto-cuesta-automatizar-procesos-ia-colombia", "precios", "2026-09-07", 6, "¿Cuánto Cuesta Automatizar con IA en Colombia? Precios 2026", "Automatizar procesos con IA en Colombia cuesta desde $3.500.000 COP, más un costo mensual. Rangos por complejidad, costos ocultos y cómo saber si se paga sola.", ["automatización", "IA", "precios"], true],
  ["medir-visibilidad-chatgpt-gemini-google-ai-mode", "seo-geo", "2026-09-04", 7, "Cómo Medir tu Visibilidad en ChatGPT, Gemini y AI Mode", "Marco de auditoría GEO en cuatro fases, métricas de visibilidad en IA, batería de prompts de prueba y configuración de rastreadores.", ["GEO", "auditoría", "ChatGPT"], true],
  ["automatizar-whatsapp-business-con-ia", "ia", "2026-09-02", 8, "Automatizar WhatsApp Business con IA en Colombia: Guía 2026", "API oficial vs. bots no oficiales, arquitectura paso a paso, cobros con Wompi y Bold, costos de operación y buenas prácticas legales.", ["WhatsApp Business", "IA", "automatización"], true],
  ["agentes-ia-empresas-colombia", "ia", "2026-08-31", 9, "Agentes de IA para Empresas en Colombia: Qué Son y Cuándo Usarlos", "Qué es un agente de IA empresarial, en qué se diferencia de un chatbot, casos de uso reales, cuándo implementarlo, costos y seguridad.", ["agentes de IA", "empresas", "Colombia"], true],
  ["como-aparecer-en-chatgpt-2026", "seo-geo", "2026-08-19", 8, "Cómo Aparecer en ChatGPT Search: OAI-SearchBot, Robots.txt y Citas IA", "La diferencia entre OAI-SearchBot y GPTBot, cómo configurar robots.txt, datos estructurados y la jerarquía real de factores para que ChatGPT te cite.", ["ChatGPT", "OAI-SearchBot", "robots.txt"], true],
  ["como-crear-una-pagina-web-desde-cero-2026", "desarrollo-web", "2026-08-18", 7, "Checklist y Hoja de Ruta: Cómo Crear una Web Desde Cero Paso a Paso", "Los seis pasos en orden para lanzar una página web sin olvidar nada: objetivo, dominio, diseño, desarrollo, SEO técnico y publicación.", ["crear página web", "checklist", "paso a paso"], true],
  ["como-crear-una-pagina-web-gratis-limitaciones", "desarrollo-web", "2026-08-14", 5, "Cómo Crear una Página Web Gratis: Opciones y Limitaciones", "Qué ofrecen las plataformas gratuitas, sus cuatro grandes limitaciones y cuándo vale la pena invertir en una web propia.", ["web gratis", "Wix", "limitaciones"]],
  ["por-que-mi-pagina-web-no-aparece-en-google", "seo-geo", "2026-08-08", 8, "Por Qué tu Web no Aparece en Google: Diagnóstico y Errores Técnicos", "Las doce causas más comunes por las que una web no aparece en Google y cómo diagnosticarlas y corregirlas paso a paso.", ["indexación", "Google", "errores SEO"], true],
  ["cuanto-cuesta-desarrollar-software-a-medida-colombia", "precios", "2026-08-03", 7, "¿Cuánto Cuesta un Software a Medida en Colombia? Precios 2026", "Un software a medida en Colombia cuesta desde $4.500.000 COP. Rangos por tipo de proyecto, tiempos, fases del presupuesto y qué sube el precio.", ["software a medida", "precios", "Colombia"], true],
  ["que-es-un-dominio-web-como-elegir", "desarrollo-web", "2026-08-01", 5, "Qué es un Dominio Web y Cómo Elegir el Mejor para tu Negocio", "Qué es un dominio, cómo elegir el nombre y la extensión (.com, .co, .com.co), cuánto cuesta en Colombia y errores comunes.", ["dominio", ".co", ".com"], true],
  ["software-a-medida-vs-saas-comparativa", "software", "2026-07-29", 5, "Software a Medida vs. SaaS: Costos, Ventajas y Cuándo Elegir Cada Uno", "Comparamos suscripciones SaaS y software propio en costo a largo plazo, propiedad, personalización y el punto en que conviene construir.", ["SaaS", "software a medida", "costos"], true],
  ["cuanto-cuesta-una-tienda-virtual-en-colombia-2026", "precios", "2026-07-25", 7, "¿Cuánto Cuesta una Tienda Virtual en Colombia en 2026? Guía de Costos", "Costos reales de una tienda virtual en Colombia: desarrollo, dominio, comisiones de Wompi y Bold, requisitos DIAN y comparación con Shopify.", ["tienda virtual", "precios", "comisiones"], true],
  ["wompi-vs-mercado-pago-vs-payu-colombia", "ecommerce", "2026-07-20", 6, "Comisiones de Wompi 2026: Tarifas vs. Mercado Pago y PayU", "Cuánto cobra Wompi de comisión en 2026 (2,65% + $700 + IVA), cuánto recibes por venta y cómo se compara con Mercado Pago y PayU en PSE, Nequi y tarjetas.", ["Wompi", "comisiones Wompi", "Mercado Pago", "PayU"], true],
  ["shopify-vs-wix-comparativa-ecommerce", "comparativas", "2026-07-14", 5, "Shopify vs. Wix: ¿Cuál es Mejor para Vender Online en 2026?", "Shopify frente a Wix para vender en línea: checkout, inventario, escalabilidad, pasarelas en Colombia y cuándo conviene una tienda a medida.", ["Shopify", "Wix", "vender online"], true],
  ["cuanto-cuesta-mantenimiento-pagina-web-colombia", "precios", "2026-07-12", 5, "Mantenimiento de una Página Web: Cuánto Cuesta al Mes (2026)", "Precio del mantenimiento web en Colombia: entre $180.000 y $350.000 COP al mes; en tiendas, desde $450.000. Qué debe incluir y cuándo no lo necesitas.", ["mantenimiento web", "soporte", "precios"], true],
  ["como-crear-una-tienda-online-desde-cero", "ecommerce", "2026-07-09", 7, "Cómo Crear una Tienda Online Desde Cero: Guía Completa de E-commerce", "Los cinco pasos para lanzar una tienda online en Colombia: catálogo, pasarelas, envíos, checkout y tráfico, con requisitos y documentos.", ["tienda online", "e-commerce", "paso a paso"], true],
  ["que-es-una-api-y-para-que-sirve", "software", "2026-06-22", 5, "¿Qué es una API? Qué Significa, Para Qué Sirve y Ejemplos (2026)", "Una API es el puente que permite que dos programas se comuniquen. Qué significa, cómo funciona, tipos (REST, GraphQL, webhooks) y ejemplos reales.", ["API", "integraciones", "explicación"], true],
  ["agencia-vs-freelance-desarrollo-web", "estrategia", "2026-03-03", 6, "Agencia vs. Freelance para tu Página Web: Pros, Contras y Costos", "Cuándo conviene un freelance y cuándo una agencia para tu página web en Colombia: precios, garantías, equipo y continuidad.", ["agencia", "freelance", "contratación"], true],
  ["shopify-vs-woocommerce-colombia", "ecommerce", "2026-03-02", 7, "Shopify vs. WooCommerce en Colombia (2026): Costos y Pasarelas", "Shopify frente a WooCommerce en Colombia: costos mensuales, comisiones extra, pasarelas locales, propiedad de datos y opción headless.", ["Shopify", "WooCommerce", "Colombia"], true],
  ["nextjs-vs-wordpress", "comparativas", "2026-03-01", 7, "Next.js vs. WordPress (2026): Costos y Cuál Elegir", "WordPress frente a Next.js en precio, administración, velocidad, seguridad y escalabilidad, con datos de rendimiento y casos de uso.", ["Next.js", "WordPress", "velocidad"], true],
  ["como-elegir-empresa-desarrollo-web-colombia", "estrategia", "2026-02-25", 7, "Cómo Elegir una Empresa de Desarrollo Web en Colombia en 2026", "Cinco criterios para contratar bien tu página web en Colombia: código, precios claros, portafolio real, SEO técnico y propiedad del código.", ["empresa desarrollo web", "contratación", "Colombia"], true],
];

/**
 * Fecha de la última actualización de contenido de los artículos de ES_ONLY (slug → yyyy-mm-dd).
 * La usa la skill actualizar-blog: el artículo muestra "Actualizado" con esta fecha y el sitemap la toma.
 */
const REFRESHED: Record<string, string> = {
  "precio-pagina-web-mexico": "2026-12-29",
  "precio-pagina-web-ecuador": "2026-12-28",
  "calcular-roi-automatizacion-software-ia": "2026-12-22",
  "chatbot-para-agendar-citas-whatsapp": "2026-12-22",
  "cuanto-cuesta-automatizar-procesos-ia-colombia": "2026-12-22",
  "como-crear-una-tienda-online-desde-cero": "2026-12-21",
  "cuanto-cuesta-una-tienda-virtual-en-colombia-2026": "2026-12-21",
  "cuanto-cuesta-mantenimiento-pagina-web-colombia": "2026-12-21",
  "shopify-vs-woocommerce-colombia": "2026-12-21",
  "como-aparecer-en-chatgpt-2026": "2026-11-14",
  "wompi-vs-mercado-pago-vs-payu-colombia": "2026-12-15",
  "cuanto-cuesta-administrar-facebook-ads-colombia": "2026-12-04",
  "cuanto-cuesta-desarrollar-software-a-medida-colombia": "2026-12-08",
  "nextjs-vs-react": "2026-11-09",
  "mejores-herramientas-ia-crear-paginas-web-2026": "2026-11-09",
  "wix-vs-wordpress-diferencias-precios": "2026-11-09",
  "que-es-una-api-y-para-que-sirve": "2026-10-26",
  "como-elegir-empresa-desarrollo-web-colombia": "2026-11-08",
  "agencia-vs-freelance-desarrollo-web": "2026-11-08",
  "nextjs-vs-wordpress": "2026-11-08",
};

const BASE: PostMeta[] = ES_ONLY.map(([slug, category, date, minutes, title, description, tags, interactive]) => {
  const en = EN_META[slug];
  return {
    slug,
    category,
    date,
    // La revisión nunca puede ser anterior a la publicación.
    updated: [date, en ? "2026-10-16" : "2026-10-14", REFRESHED[slug] ?? ""].sort().pop()!,
    minutes,
    interactive: !!interactive,
    color: COLOR[category],
    langs: en ? ["es", "en"] : ["es"],
    title: en ? { es: title, en: en[0] } : { es: title },
    description: en ? { es: description, en: en[1] } : { es: description },
    tags: en ? { es: tags, en: en[2] } : { es: tags },
  };
});

/** Artículos con versión en español e inglés. */
const BILINGUAL: PostMeta[] = [
  {
    slug: "cuanto-cuesta-una-pagina-web-en-colombia",
    category: "precios",
    date: "2026-02-21",
    updated: "2026-12-22",
    minutes: 8,
    interactive: true,
    featured: true,
    color: "green",
    langs: ["es"],
    // Search Console (nov 2026): 2.270 impresiones y 0,26 % de CTR; el precio en el título responde la búsqueda de una vez.
    title: { es: `¿Cuánto Cuesta una Página Web en Colombia? Desde ${cop("landing")} (2026)`, en: "How much does a website cost in Colombia in 2026? Real prices and guide" },
    description: {
      es: `En 2026 una landing page parte de ${cop("landing")} COP, una tienda virtual de ${cop("tienda")} y un sitio corporativo de ${cop("corporativo")}. Qué cambia el precio y calculadora.`,
      en: "Real prices for landing pages, online stores, corporate sites and custom software in Colombia, what changes the cost, and a calculator in your currency.",
    },
    tags: { es: ["precios", "presupuesto", "landing page", "tienda virtual"], en: ["pricing", "budget", "landing page", "online store"] },
  },
  {
    slug: "costo-oculto-pagina-web-lenta",
    category: "desarrollo-web",
    date: "2026-02-10",
    updated: "2026-10-14",
    minutes: 6,
    interactive: true,
    color: "red",
    langs: ["es", "en"],
    title: { es: "El Costo Oculto de una Página Web Lenta y Cómo Evitarlo", en: "The hidden cost of a slow website and how to optimize its performance" },
    description: {
      es: "Cada segundo de carga se lleva visitas y ventas. Simula cuánto pierde tu negocio por la lentitud y qué hacer para que tu sitio cargue en menos de un segundo.",
      en: "Every second of load time takes visits and sales with it. Simulate how much your business loses to slowness and what to do so your site loads in under a second.",
    },
    tags: { es: ["velocidad", "conversión", "Core Web Vitals"], en: ["speed", "conversion", "Core Web Vitals"] },
  },
  {
    slug: "desarrollo-web-medida-vs-plantillas",
    category: "comparativas",
    date: "2026-02-18",
    updated: "2026-10-14",
    minutes: 7,
    interactive: true,
    color: "green",
    langs: ["es", "en"],
    title: { es: "Desarrollo Web a Medida vs. Plantillas CMS Genéricas: Análisis Técnico", en: "Custom web development vs. generic CMS templates: a technical analysis" },
    description: {
      es: "Comparamos una web a la medida con una plantilla de WordPress o un constructor visual: diseño, velocidad, SEO, costo a tres años y propiedad del código.",
      en: "We compare a custom-built website with a WordPress theme or a visual builder on design, speed, SEO, three-year cost and code ownership.",
    },
    tags: { es: ["a la medida", "plantillas", "WordPress", "diseño único"], en: ["custom", "templates", "WordPress", "unique design"] },
  },
  {
    slug: "geo-vs-seo-diferencias-motores-ia",
    category: "seo-geo",
    date: "2026-08-12",
    updated: "2026-12-08",
    minutes: 7,
    interactive: true,
    color: "yellow",
    langs: ["es", "en"],
    title: { es: "SEO vs. GEO: Diferencias y Cómo Preparar tu Web para la IA", en: "SEO vs. GEO: key differences and how to get ready for AI search" },
    description: {
      es: "La diferencia entre SEO y GEO explicada simple, con tabla comparativa y una lista para que ChatGPT, Gemini y Perplexity citen tu negocio.",
      en: "What generative engine optimization (GEO) is, how it differs from SEO, and a checklist so ChatGPT, Gemini and Perplexity cite your business.",
    },
    tags: { es: ["GEO", "SEO", "inteligencia artificial", "ChatGPT"], en: ["GEO", "SEO", "artificial intelligence", "ChatGPT"] },
  },
];

/**
 * Todos los artículos. Para agregar uno nuevo: su ficha aquí y su contenido en ./posts
 * (registrado en ./index.ts).
 */
export const POSTS: PostMeta[] = [...BILINGUAL, ...BASE];

export const POST_META = POSTS;

const toCard = (p: PostMeta, lang: Lang): PostCard => {
  const has = p.langs.includes(lang);
  const l: Lang = has ? lang : "es";
  return {
    ...p,
    title: p.title[l] ?? p.title.es,
    description: p.description[l] ?? p.description.es,
    tags: p.tags[l] ?? p.tags.es,
    href: `/blog/${p.slug}`,
    lang: l,
    fallback: !has,
  };
};

/** Artículos en el idioma pedido, del más reciente al más antiguo. */
export const postsFor = (lang: Lang): PostCard[] =>
  POSTS.filter((p) => p.langs.includes(lang))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => toCard(p, lang));

export const getPostCard = (slug: string, lang: Lang) => {
  const p = POSTS.find((x) => x.slug === slug);
  return p ? toCard(p, lang) : undefined;
};

export const formatDate = (iso: string, lang: Lang) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "en" ? "en-US" : "es-CO", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
