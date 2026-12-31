import type { Lang } from "@/i18n/config";
import type { PostBody } from "./types";
import { getPostCard } from "./meta";
import cuanto from "./posts/cuanto-cuesta-una-pagina-web-en-colombia";
import lenta from "./posts/costo-oculto-pagina-web-lenta";
import medida from "./posts/desarrollo-web-medida-vs-plantillas";
import geo from "./posts/geo-vs-seo-diferencias-motores-ia";
import { fromMarkdown } from "./markdown";
import { formatCOP } from "@/lib/money";
import md_cuanto_cuesta_una_pagina_web_datos_reales from "./posts/es/cuanto-cuesta-una-pagina-web-datos-reales";
import en_cuanto_cuesta_una_pagina_web_datos_reales from "./posts/en/cuanto-cuesta-una-pagina-web-datos-reales";
import md_cuanto_cuesta_una_tienda_virtual_en_peru from "./posts/es/cuanto-cuesta-una-tienda-virtual-en-peru";
import en_cuanto_cuesta_una_tienda_virtual_en_peru from "./posts/en/cuanto-cuesta-una-tienda-virtual-en-peru";
import md_plataforma_para_vender_cursos_online from "./posts/es/plataforma-para-vender-cursos-online";
import en_plataforma_para_vender_cursos_online from "./posts/en/plataforma-para-vender-cursos-online";
import md_cuanto_cuesta_una_tienda_en_linea_mexico from "./posts/es/cuanto-cuesta-una-tienda-en-linea-mexico";
import en_cuanto_cuesta_una_tienda_en_linea_mexico from "./posts/en/cuanto-cuesta-una-tienda-en-linea-mexico";
import md_rediseno_de_pagina_web from "./posts/es/rediseno-de-pagina-web";
import en_rediseno_de_pagina_web from "./posts/en/rediseno-de-pagina-web";
import md_pagina_web_para_agencia_de_viajes from "./posts/es/pagina-web-para-agencia-de-viajes";
import en_pagina_web_para_agencia_de_viajes from "./posts/en/pagina-web-para-agencia-de-viajes";
import md_sistema_de_inventario_para_pequenos_negocios from "./posts/es/sistema-de-inventario-para-pequenos-negocios";
import en_sistema_de_inventario_para_pequenos_negocios from "./posts/en/sistema-de-inventario-para-pequenos-negocios";
import md_pagina_web_para_constructora from "./posts/es/pagina-web-para-constructora";
import en_pagina_web_para_constructora from "./posts/en/pagina-web-para-constructora";
import md_pagina_web_para_colegio from "./posts/es/pagina-web-para-colegio";
import en_pagina_web_para_colegio from "./posts/en/pagina-web-para-colegio";
import md_pagina_web_para_hotel from "./posts/es/pagina-web-para-hotel";
import en_pagina_web_para_hotel from "./posts/en/pagina-web-para-hotel";
import md_precio_pagina_web_mexico from "./posts/es/precio-pagina-web-mexico";
import en_precio_pagina_web_mexico from "./posts/en/precio-pagina-web-mexico";
import md_pagina_web_para_consultorio_dental from "./posts/es/pagina-web-para-consultorio-dental";
import en_pagina_web_para_consultorio_dental from "./posts/en/pagina-web-para-consultorio-dental";
import md_pagina_web_para_inmobiliaria from "./posts/es/pagina-web-para-inmobiliaria";
import en_pagina_web_para_inmobiliaria from "./posts/en/pagina-web-para-inmobiliaria";
import md_pagina_web_para_abogados from "./posts/es/pagina-web-para-abogados";
import en_pagina_web_para_abogados from "./posts/en/pagina-web-para-abogados";
import md_chatbot_para_agendar_citas_whatsapp from "./posts/es/chatbot-para-agendar-citas-whatsapp";
import en_chatbot_para_agendar_citas_whatsapp from "./posts/en/chatbot-para-agendar-citas-whatsapp";
import md_pagina_web_para_restaurante_mexico from "./posts/es/pagina-web-para-restaurante-mexico";
import md_precio_pagina_web_chile from "./posts/es/precio-pagina-web-chile";
import md_precio_pagina_web_peru from "./posts/es/precio-pagina-web-peru";
import en_precio_pagina_web_peru from "./posts/en/precio-pagina-web-peru";
import md_precio_pagina_web_ecuador from "./posts/es/precio-pagina-web-ecuador";
import en_precio_pagina_web_ecuador from "./posts/en/precio-pagina-web-ecuador";
import md_cuanto_cuesta_administrar_facebook_ads_colombia from "./posts/es/cuanto-cuesta-administrar-facebook-ads-colombia";
import md_que_es_el_remarketing_y_como_funciona from "./posts/es/que-es-el-remarketing-y-como-funciona";
import md_cuanto_cuesta_una_tienda_online_argentina from "./posts/es/cuanto-cuesta-una-tienda-online-argentina";
import md_pagina_web_pequeno_negocio_estados_unidos from "./posts/es/pagina-web-pequeno-negocio-estados-unidos";
import en_pagina_web_pequeno_negocio_estados_unidos from "./posts/en/pagina-web-pequeno-negocio-estados-unidos";
import md_cuanto_cuesta_una_pagina_web_latinoamerica from "./posts/es/cuanto-cuesta-una-pagina-web-latinoamerica";
import md_nearshore_desarrollo_web_latinoamerica from "./posts/es/nearshore-desarrollo-web-latinoamerica";
import en_nearshore_desarrollo_web_latinoamerica from "./posts/en/nearshore-desarrollo-web-latinoamerica";
import md_que_es_n8n_para_que_sirve from "./posts/es/que-es-n8n-para-que-sirve";
import md_que_es_vibe_coding from "./posts/es/que-es-vibe-coding";
import md_nextjs_vs_react from "./posts/es/nextjs-vs-react";
import en_nextjs_vs_react from "./posts/en/nextjs-vs-react";
import md_mejores_herramientas_ia_crear_paginas_web_2026 from "./posts/es/mejores-herramientas-ia-crear-paginas-web-2026";
import en_mejores_herramientas_ia_crear_paginas_web_2026 from "./posts/en/mejores-herramientas-ia-crear-paginas-web-2026";
import md_wix_vs_wordpress_diferencias_precios from "./posts/es/wix-vs-wordpress-diferencias-precios";
import en_wix_vs_wordpress_diferencias_precios from "./posts/en/wix-vs-wordpress-diferencias-precios";
import md_que_es_un_servidor_mcp from "./posts/es/que-es-un-servidor-mcp";
import md_mejor_inteligencia_artificial_para_empresas from "./posts/es/mejor-inteligencia-artificial-para-empresas";
import md_como_vender_por_whatsapp_business from "./posts/es/como-vender-por-whatsapp-business";
import md_agencia_vs_freelance_desarrollo_web from "./posts/es/agencia-vs-freelance-desarrollo-web";
import md_agentes_ia_empresas_colombia from "./posts/es/agentes-ia-empresas-colombia";
import md_automatizar_whatsapp_business_con_ia from "./posts/es/automatizar-whatsapp-business-con-ia";
import md_calcular_roi_automatizacion_software_ia from "./posts/es/calcular-roi-automatizacion-software-ia";
import md_como_aparecer_en_chatgpt_2026 from "./posts/es/como-aparecer-en-chatgpt-2026";
import md_como_crear_una_pagina_web_desde_cero_2026 from "./posts/es/como-crear-una-pagina-web-desde-cero-2026";
import md_como_crear_una_pagina_web_gratis_limitaciones from "./posts/es/como-crear-una-pagina-web-gratis-limitaciones";
import md_como_crear_una_tienda_online_desde_cero from "./posts/es/como-crear-una-tienda-online-desde-cero";
import md_como_elegir_empresa_desarrollo_web_colombia from "./posts/es/como-elegir-empresa-desarrollo-web-colombia";
import md_cuanto_cuesta_automatizar_procesos_ia_colombia from "./posts/es/cuanto-cuesta-automatizar-procesos-ia-colombia";
import md_cuanto_cuesta_desarrollar_software_a_medida_colombia from "./posts/es/cuanto-cuesta-desarrollar-software-a-medida-colombia";
import md_cuanto_cuesta_mantenimiento_pagina_web_colombia from "./posts/es/cuanto-cuesta-mantenimiento-pagina-web-colombia";
import md_cuanto_cuesta_una_tienda_virtual_en_colombia_2026 from "./posts/es/cuanto-cuesta-una-tienda-virtual-en-colombia-2026";
import md_excel_vs_erp_vs_software_a_medida from "./posts/es/excel-vs-erp-vs-software-a-medida";
import md_landing_page_vs_tienda_virtual from "./posts/es/landing-page-vs-tienda-virtual";
import md_medir_visibilidad_chatgpt_gemini_google_ai_mode from "./posts/es/medir-visibilidad-chatgpt-gemini-google-ai-mode";
import md_mejores_agencias_software_a_medida_cucuta_2026 from "./posts/es/mejores-agencias-software-a-medida-cucuta-2026";
import md_nextjs_vs_wordpress from "./posts/es/nextjs-vs-wordpress";
import md_por_que_mi_pagina_web_no_aparece_en_google from "./posts/es/por-que-mi-pagina-web-no-aparece-en-google";
import md_que_es_k_t_code from "./posts/es/que-es-k-t-code";
import md_que_es_un_dominio_web_como_elegir from "./posts/es/que-es-un-dominio-web-como-elegir";
import md_que_es_una_api_y_para_que_sirve from "./posts/es/que-es-una-api-y-para-que-sirve";
import md_que_es_una_landing_page_y_para_que_sirve from "./posts/es/que-es-una-landing-page-y-para-que-sirve";
import md_shopify_vs_wix_comparativa_ecommerce from "./posts/es/shopify-vs-wix-comparativa-ecommerce";
import md_shopify_vs_woocommerce_colombia from "./posts/es/shopify-vs-woocommerce-colombia";
import md_software_a_medida_vs_saas_comparativa from "./posts/es/software-a-medida-vs-saas-comparativa";
import md_wompi_vs_mercado_pago_vs_payu_colombia from "./posts/es/wompi-vs-mercado-pago-vs-payu-colombia";
import en_agencia_vs_freelance_desarrollo_web from "./posts/en/agencia-vs-freelance-desarrollo-web";
import en_como_aparecer_en_chatgpt_2026 from "./posts/en/como-aparecer-en-chatgpt-2026";
import en_excel_vs_erp_vs_software_a_medida from "./posts/en/excel-vs-erp-vs-software-a-medida";
import en_nextjs_vs_wordpress from "./posts/en/nextjs-vs-wordpress";
import en_que_es_k_t_code from "./posts/en/que-es-k-t-code";
import en_software_a_medida_vs_saas_comparativa from "./posts/en/software-a-medida-vs-saas-comparativa";

const BODIES: Record<string, Partial<Record<Lang, PostBody>> & { es: PostBody }> = {
  "cuanto-cuesta-una-pagina-web-en-colombia": cuanto,
  "costo-oculto-pagina-web-lenta": lenta,
  "desarrollo-web-medida-vs-plantillas": medida,
  "geo-vs-seo-diferencias-motores-ia": geo,
  // Tendencias de búsqueda (es + en), generadas con la skill blog-tendencias.
  "cuanto-cuesta-una-tienda-virtual-en-peru": { es: fromMarkdown(md_cuanto_cuesta_una_tienda_virtual_en_peru), en: fromMarkdown(en_cuanto_cuesta_una_tienda_virtual_en_peru) },
  "plataforma-para-vender-cursos-online": { es: fromMarkdown(md_plataforma_para_vender_cursos_online), en: fromMarkdown(en_plataforma_para_vender_cursos_online) },
  "cuanto-cuesta-una-tienda-en-linea-mexico": { es: fromMarkdown(md_cuanto_cuesta_una_tienda_en_linea_mexico), en: fromMarkdown(en_cuanto_cuesta_una_tienda_en_linea_mexico) },
  "rediseno-de-pagina-web": { es: fromMarkdown(md_rediseno_de_pagina_web), en: fromMarkdown(en_rediseno_de_pagina_web) },
  "pagina-web-para-agencia-de-viajes": { es: fromMarkdown(md_pagina_web_para_agencia_de_viajes), en: fromMarkdown(en_pagina_web_para_agencia_de_viajes) },
  "sistema-de-inventario-para-pequenos-negocios": { es: fromMarkdown(md_sistema_de_inventario_para_pequenos_negocios), en: fromMarkdown(en_sistema_de_inventario_para_pequenos_negocios) },
  "pagina-web-para-constructora": { es: fromMarkdown(md_pagina_web_para_constructora), en: fromMarkdown(en_pagina_web_para_constructora) },
  "pagina-web-para-colegio": { es: fromMarkdown(md_pagina_web_para_colegio), en: fromMarkdown(en_pagina_web_para_colegio) },
  "pagina-web-para-hotel": { es: fromMarkdown(md_pagina_web_para_hotel), en: fromMarkdown(en_pagina_web_para_hotel) },
  "cuanto-cuesta-una-pagina-web-datos-reales": { es: fromMarkdown(md_cuanto_cuesta_una_pagina_web_datos_reales), en: fromMarkdown(en_cuanto_cuesta_una_pagina_web_datos_reales) },
  "precio-pagina-web-mexico": { es: fromMarkdown(md_precio_pagina_web_mexico), en: fromMarkdown(en_precio_pagina_web_mexico) },
  "pagina-web-para-consultorio-dental": { es: fromMarkdown(md_pagina_web_para_consultorio_dental), en: fromMarkdown(en_pagina_web_para_consultorio_dental) },
  "pagina-web-para-inmobiliaria": { es: fromMarkdown(md_pagina_web_para_inmobiliaria), en: fromMarkdown(en_pagina_web_para_inmobiliaria) },
  "pagina-web-para-abogados": { es: fromMarkdown(md_pagina_web_para_abogados), en: fromMarkdown(en_pagina_web_para_abogados) },
  "chatbot-para-agendar-citas-whatsapp": { es: fromMarkdown(md_chatbot_para_agendar_citas_whatsapp), en: fromMarkdown(en_chatbot_para_agendar_citas_whatsapp) },
  "pagina-web-para-restaurante-mexico": { es: fromMarkdown(md_pagina_web_para_restaurante_mexico) },
  "precio-pagina-web-peru": { es: fromMarkdown(md_precio_pagina_web_peru), en: fromMarkdown(en_precio_pagina_web_peru) },
  "precio-pagina-web-ecuador": { es: fromMarkdown(md_precio_pagina_web_ecuador), en: fromMarkdown(en_precio_pagina_web_ecuador) },
  "precio-pagina-web-chile": { es: fromMarkdown(md_precio_pagina_web_chile) },
  "cuanto-cuesta-administrar-facebook-ads-colombia": { es: fromMarkdown(md_cuanto_cuesta_administrar_facebook_ads_colombia) },
  "que-es-el-remarketing-y-como-funciona": { es: fromMarkdown(md_que_es_el_remarketing_y_como_funciona) },
  "cuanto-cuesta-una-tienda-online-argentina": { es: fromMarkdown(md_cuanto_cuesta_una_tienda_online_argentina) },
  "pagina-web-pequeno-negocio-estados-unidos": { es: fromMarkdown(md_pagina_web_pequeno_negocio_estados_unidos), en: fromMarkdown(en_pagina_web_pequeno_negocio_estados_unidos) },
  "cuanto-cuesta-una-pagina-web-latinoamerica": { es: fromMarkdown(md_cuanto_cuesta_una_pagina_web_latinoamerica) },
  "nearshore-desarrollo-web-latinoamerica": { es: fromMarkdown(md_nearshore_desarrollo_web_latinoamerica), en: fromMarkdown(en_nearshore_desarrollo_web_latinoamerica) },
  "que-es-n8n-para-que-sirve": { es: fromMarkdown(md_que_es_n8n_para_que_sirve) },
  "que-es-vibe-coding": { es: fromMarkdown(md_que_es_vibe_coding) },
  "nextjs-vs-react": { es: fromMarkdown(md_nextjs_vs_react), en: fromMarkdown(en_nextjs_vs_react) },
  "mejores-herramientas-ia-crear-paginas-web-2026": { es: fromMarkdown(md_mejores_herramientas_ia_crear_paginas_web_2026), en: fromMarkdown(en_mejores_herramientas_ia_crear_paginas_web_2026) },
  "wix-vs-wordpress-diferencias-precios": { es: fromMarkdown(md_wix_vs_wordpress_diferencias_precios), en: fromMarkdown(en_wix_vs_wordpress_diferencias_precios) },
  "que-es-un-servidor-mcp": { es: fromMarkdown(md_que_es_un_servidor_mcp) },
  "mejor-inteligencia-artificial-para-empresas": { es: fromMarkdown(md_mejor_inteligencia_artificial_para_empresas) },
  "como-vender-por-whatsapp-business": { es: fromMarkdown(md_como_vender_por_whatsapp_business) },
  // Artículos migrados del blog anterior, escritos en markdown (es + en).
  "agencia-vs-freelance-desarrollo-web": { es: fromMarkdown(md_agencia_vs_freelance_desarrollo_web), en: fromMarkdown(en_agencia_vs_freelance_desarrollo_web) },
  "agentes-ia-empresas-colombia": { es: fromMarkdown(md_agentes_ia_empresas_colombia) },
  "automatizar-whatsapp-business-con-ia": { es: fromMarkdown(md_automatizar_whatsapp_business_con_ia) },
  "calcular-roi-automatizacion-software-ia": { es: fromMarkdown(md_calcular_roi_automatizacion_software_ia) },
  "como-aparecer-en-chatgpt-2026": { es: fromMarkdown(md_como_aparecer_en_chatgpt_2026), en: fromMarkdown(en_como_aparecer_en_chatgpt_2026) },
  "como-crear-una-pagina-web-desde-cero-2026": { es: fromMarkdown(md_como_crear_una_pagina_web_desde_cero_2026) },
  "como-crear-una-pagina-web-gratis-limitaciones": { es: fromMarkdown(md_como_crear_una_pagina_web_gratis_limitaciones) },
  "como-crear-una-tienda-online-desde-cero": { es: fromMarkdown(md_como_crear_una_tienda_online_desde_cero) },
  "como-elegir-empresa-desarrollo-web-colombia": { es: fromMarkdown(md_como_elegir_empresa_desarrollo_web_colombia) },
  "cuanto-cuesta-automatizar-procesos-ia-colombia": { es: fromMarkdown(md_cuanto_cuesta_automatizar_procesos_ia_colombia) },
  "cuanto-cuesta-desarrollar-software-a-medida-colombia": { es: fromMarkdown(md_cuanto_cuesta_desarrollar_software_a_medida_colombia) },
  "cuanto-cuesta-mantenimiento-pagina-web-colombia": { es: fromMarkdown(md_cuanto_cuesta_mantenimiento_pagina_web_colombia) },
  "cuanto-cuesta-una-tienda-virtual-en-colombia-2026": { es: fromMarkdown(md_cuanto_cuesta_una_tienda_virtual_en_colombia_2026) },
  "excel-vs-erp-vs-software-a-medida": { es: fromMarkdown(md_excel_vs_erp_vs_software_a_medida), en: fromMarkdown(en_excel_vs_erp_vs_software_a_medida) },
  "landing-page-vs-tienda-virtual": { es: fromMarkdown(md_landing_page_vs_tienda_virtual) },
  "medir-visibilidad-chatgpt-gemini-google-ai-mode": { es: fromMarkdown(md_medir_visibilidad_chatgpt_gemini_google_ai_mode) },
  "mejores-agencias-software-a-medida-cucuta-2026": { es: fromMarkdown(md_mejores_agencias_software_a_medida_cucuta_2026) },
  "nextjs-vs-wordpress": { es: fromMarkdown(md_nextjs_vs_wordpress), en: fromMarkdown(en_nextjs_vs_wordpress) },
  "por-que-mi-pagina-web-no-aparece-en-google": { es: fromMarkdown(md_por_que_mi_pagina_web_no_aparece_en_google) },
  "que-es-k-t-code": { es: fromMarkdown(md_que_es_k_t_code), en: fromMarkdown(en_que_es_k_t_code) },
  "que-es-un-dominio-web-como-elegir": { es: fromMarkdown(md_que_es_un_dominio_web_como_elegir) },
  "que-es-una-api-y-para-que-sirve": { es: fromMarkdown(md_que_es_una_api_y_para_que_sirve) },
  "que-es-una-landing-page-y-para-que-sirve": { es: fromMarkdown(md_que_es_una_landing_page_y_para_que_sirve) },
  "shopify-vs-wix-comparativa-ecommerce": { es: fromMarkdown(md_shopify_vs_wix_comparativa_ecommerce) },
  "shopify-vs-woocommerce-colombia": { es: fromMarkdown(md_shopify_vs_woocommerce_colombia) },
  "software-a-medida-vs-saas-comparativa": { es: fromMarkdown(md_software_a_medida_vs_saas_comparativa), en: fromMarkdown(en_software_a_medida_vs_saas_comparativa) },
  "wompi-vs-mercado-pago-vs-payu-colombia": { es: fromMarkdown(md_wompi_vs_mercado_pago_vs_payu_colombia) },
};

/** Artículo completo (ficha + contenido) en el idioma pedido, con respaldo en español. */
export function getPost(slug: string, lang: Lang) {
  const card = getPostCard(slug, lang);
  const bodies = BODIES[slug];
  if (!card || !bodies) return undefined;
  const body = bodies[card.lang] ?? bodies.es;
  return { ...card, body };
}

/** Texto plano del artículo (para conteo de palabras, llms-full.txt y búsqueda). */
export function plainText(body: PostBody): string {
  const strip = (s: string) =>
    s
      .replace(/\{\{cop:(\d+),usd:(\d+)\}\}/g, (_, n, u) => `${formatCOP(Number(n))} COP (${u} USD)`)
      .replace(/\{\{usd:(\d+)\}\}/g, (_, u) => `${u} USD`)
      .replace(/\{\{cop:(\d+)\}\}/g, (_, n) => `${formatCOP(Number(n))} COP`)
      .replace(/\*\*|\*|`/g, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const parts: string[] = [...body.tldr];
  for (const b of body.blocks) {
    switch (b.type) {
      case "p":
      case "h2":
      case "h3":
      case "quote":
        parts.push(b.text);
        break;
      case "callout":
        parts.push([b.title, b.text].filter(Boolean).join(": "));
        break;
      case "ul":
      case "ol":
        parts.push(...b.items);
        break;
      case "table":
        parts.push(b.head.join(" | "), ...b.rows.map((r) => r.join(" | ")));
        break;
      case "stat":
        parts.push(`${b.value} ${b.label}`);
        break;
      case "widget":
        if (b.name === "checklist") parts.push(b.title, ...b.items);
        break;
    }
  }
  (body.faq ?? []).forEach((f) => parts.push(f.q, f.a));
  return parts.map(strip).join("\n");
}

export const wordCount = (body: PostBody) => plainText(body).split(/\s+/).filter(Boolean).length;
