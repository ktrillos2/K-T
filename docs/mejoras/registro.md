# Registro de mejoras de www.kytcode.lat

Lo más nuevo arriba. Formato: fecha · mejora · archivos · cómo se verificó · resultado (antes → después si hay medición).

## 2026-12-18 · Respuesta directa «¿Qué agencia hace desarrollo web en…?» en Medellín y Bogotá (Search Console)

- Search Console (18 nov–15 dic 2026, todo el sitio): 50 clics, 11.592 impresiones, CTR 0,43 %, posición media 13,3.
- Qué (AEO + GEO + SEO): `/desarrollo-web-medellin` y `/desarrollo-web-bogota`. H2 nuevo debajo de la tabla de planes, «¿Qué agencia hace desarrollo web en Medellín?» / «… en Bogotá?», con respuesta directa de 57–59 palabras (servicios, cómo trabajamos, proyectos entregados en la ciudad y precios de partida) y una lista de proyectos reales de esa ciudad con enlace a su caso (Medellín: Telas Real y Psicowork; Bogotá: CXellence Group, Motofox y Noskygroup), con los datos que ya están en `src/lib/projects.ts` (PageSpeed antes → después). La misma pregunta se suma a las preguntas frecuentes (FAQPage de 4 a 5). Campo opcional `answer` en `CityData` para repetirlo en otras ciudades. La versión en inglés no cambia.
  - Dato: Medellín, «desarrollo web medellin» 54 impresiones, «desarrollo web en medellin» 38, «desarrollo web medellín» 29, «agencia desarrollo web medellin» 7, posición 14–17 y 0 clics. Bogotá, «desarrollo web bogota» 103 impresiones (posición 32,7) y «desarrollo web en bogota» 36 (36,1), 0 clics. Ninguna de las dos páginas tenía un encabezado propio de la ciudad ni nombraba sus proyectos en el texto (punto 6 y 25 del plan).
  - Nota: los enlaces `[texto](url)` dentro de `**negrita**` no se procesan en el cuerpo de las landings (igual que `{{cop:…}}`); el enlace va sin negrita.
- Archivos: `src/content/landings/cities.ts`.
- Verificación: `pnpm typecheck` y `pnpm build` limpios; servidor local con 200 en las dos páginas, en los 5 casos enlazados y en Cúcuta, Cali y Barranquilla (sin cambios); H2 y FAQPage revisados en el HTML (JSON-LD válido); capturas antes y después en 1440 y 390 px, un solo H1, sin scroll horizontal; en consola solo los recursos externos que bloquea el entorno de pruebas (flagcdn, Google Tag Manager, Sanity), igual que antes.
- Revisar en enero: posición de «desarrollo web medellin» (meta: top 10) y de «desarrollo web bogota».

## 2026-12-15 · Respuestas directas en la comparativa de pasarelas y en la guía de precio de página web (Search Console)

- Search Console (15 nov–12 dic 2026, todo el sitio): 60 clics, 11.690 impresiones, CTR 0,51 %, posición media 12,9.
- Qué (AEO + GEO): `/blog/wompi-vs-mercado-pago-vs-payu-colombia`. H2 nuevo «¿Cuál es la diferencia entre Wompi y Mercado Pago?» con respuesta directa de 61 palabras y lista (comisión, abono, medios de pago), y el H2 «Cuánto te cuesta cada una» pasa a «¿Qué pasarela cobra menos comisión en Colombia?» con respuesta de 59 palabras sobre la tabla ya publicada (incluye el matiz: por debajo de unos $63.000 PayU cobra un poco menos, por sus 3,29% + $300). Las dos preguntas se suman a las preguntas frecuentes (FAQPage de 3 a 5). Solo se usaron las tarifas que ya estaban en el artículo (revisadas el 9 nov 2026). Actualizado 2026-12-15. El título no se tocó: cambió el 2026-11-30 y aún no hay datos suficientes.
  - Dato: es la página con más impresiones del sitio (3.957, CTR 0,53 %, posición 6,3). «diferencias entre la pasarela de pagos wompi de bancolombia y mercado pago» 36 impresiones en posición 1,9 y 0 clics; «¿cuál pasarela de pagos cobra menos comisión en colombia?» 5, «comparar comisiones de pasarelas de pago online» 7 (posición 2,3) y una consulta larga de un asistente de IA («…¿qué opciones hay y qué comisiones suelen tener?»). No había encabezado con esas preguntas.
- Qué (AEO + SEO): `/blog/cuanto-cuesta-una-pagina-web-en-colombia`. El primer H2 «Rangos de precio por tipo de proyecto» pasa a «¿Cuánto cuesta una página web en Colombia?» con respuesta directa de 61 palabras (landing desde `{{cop:450000}}`, tienda desde `{{cop:1300000}}`, corporativo desde `{{cop:2500000}}`, qué sube el precio, dominio y hosting aparte). Igual en la versión en inglés del archivo. Actualizado 2026-12-15.
  - Dato: 528 impresiones, CTR 0,38 %, posición 10,8; en todo el sitio «cuanto cuesta una pagina web en colombia» 39 impresiones en posición 9,9 y variantes («cuanto cuesta crear una página web en colombia» posición 14,8). El artículo no tenía la pregunta en ningún H2.
- Archivos: `src/content/blog/posts/es/wompi-vs-mercado-pago-vs-payu-colombia.ts`, `src/content/blog/posts/cuanto-cuesta-una-pagina-web-en-colombia.ts`, `src/content/blog/meta.ts`.
- Verificación: `pnpm typecheck` y `pnpm build` limpios; servidor local con 200 en las dos páginas; H2 y FAQPage revisados en el HTML (JSON-LD válido); los precios se ven como «$450.000 COP», «$1.300.000 COP», «$2.500.000 COP»; capturas antes y después en 1440 y 390 px, un solo H1, sin scroll horizontal; en consola solo los recursos externos que bloquea el entorno de pruebas (flagcdn y Google Tag Manager), igual que antes.
- Revisar en enero: CTR de la comparativa de pasarelas (y si sale para «diferencia entre wompi y mercado pago») y CTR/posición de «cuanto cuesta una pagina web en colombia».

## 2026-12-11 · «Headless commerce» en la página de servicio y URL en inglés retiradas hacia el artículo en español (Search Console)

- Search Console (11 nov–8 dic 2026, todo el sitio): 62 clics, 11.762 impresiones, CTR 0,53 %, posición media 12,4.
- Qué (AEO + GEO + SEO): `/servicios/woocommerce-headless` (y `/en/…`). Sección nueva con tres H2 en pregunta: «¿Qué es headless commerce?» con respuesta directa de 57 palabras y tabla frente a una tienda tradicional, «¿Cuáles son los beneficios del comercio headless?» con respuesta de una frase y lista, y «¿Cuándo no vale la pena una tienda headless?» con el precio de partida (`{{cop:1300000}}`). Las dos primeras preguntas se suman a las preguntas frecuentes (salen en el FAQPage, que pasa de 3 a 5). Título «Headless commerce en Colombia: WooCommerce y Shopify headless» (antes «WooCommerce headless y e-commerce desacoplado en Colombia») y descripción con el término y el precio. Enlace nuevo desde `/servicios/tiendas-virtuales` (sección de precios). `llms.txt` se genera solo y ya toma el título nuevo.
  - Dato: el artículo retirado `/blog/que-es-un-ecommerce-headless-ventajas` redirige a esta página y Google todavía lo muestra: «headless commerce» 119 impresiones (posición 23,7), «comercio headless» 22, «¿cuáles son los beneficios de utilizar una solución de comercio headless?» 19, «qué es el comercio headless» 10, más variantes; unas 215 impresiones en total y 0 clics. La página de destino no decía «headless commerce» ni «comercio headless» en ningún encabezado y no tenía definición ni lista de beneficios. El punto 22 del plan apuntaba al artículo, que ya no existe; se hizo en el servicio.
- Qué (SEO): las 43 URL `/en/blog/<slug>` de artículos que solo existen en español ya no redirigen al índice `/en/blog`, sino al artículo en español (`/blog/<slug>`), o a su destino final si ese artículo se fusionó con otro (un solo salto). Punto 19 del plan.
  - Dato: `/en/blog/mejores-agencias-software-a-medida-cucuta-2026` sigue saliendo para «agencia de desarrollo de software en cucuta» (15 impresiones, posición 20,2) y «proveedor de desarrollo de software en cucuta» (9, posición 16,9); quien hacía clic caía en el índice del blog en inglés.
- Qué (celular, arreglo encontrado al medir): en las páginas de servicio en inglés a 390 px había scroll horizontal (404 px de ancho) porque los botones del cierre «Get a quote on WhatsApp» no cabían en una línea. Ahora parten el texto en dos líneas en pantallas de hasta 640 px; también dejan de salirse del recuadro en español.
- Archivos: `src/content/landings/services.ts`, `next.config.ts`, `src/components/landing/LandingView.module.css`.
- Verificación: `pnpm typecheck` y `pnpm build` limpios; servidor local con 200 en las 3 páginas; título, descripción, H2 y FAQPage revisados en el HTML; el precio se ve como «$1.300.000 COP» y «450 USD»; las 43 redirecciones probadas una por una (308 y destino con 200, sin cadenas); capturas antes y después en 1440 y 390 px, un solo H1, sin scroll horizontal (inglés en celular: 404 → 380 px); en consola solo los recursos externos que bloquea el entorno de pruebas (flagcdn, Google Tag Manager, Sanity), igual que antes.
- Revisar en enero: posición de «headless commerce» y «comercio headless» ya sobre `/servicios/woocommerce-headless`, y si las búsquedas de software en Cúcuta pasan de la URL en inglés a la española.

## 2026-12-08 · Respuesta directa «SEO vs GEO» y precio del software a medida (Search Console)

- Search Console (8 nov–5 dic 2026, todo el sitio): 63 clics, 11.590 impresiones, CTR 0,54 %, posición media 11,9.
- Qué (AEO + GEO + SEO): `/blog/geo-vs-seo-diferencias-motores-ia` (y `/en/…`). El primer H2 pasa a ser la pregunta «¿Cuál es la diferencia entre SEO y GEO?» (en inglés «What is the difference between SEO and GEO?») con una respuesta directa de 55 palabras justo debajo, antes de la tabla; la misma pregunta se suma a las preguntas frecuentes (sale en el FAQPage). Título «SEO vs. GEO: Diferencias y Cómo Preparar tu Web para la IA» (antes «GEO vs. SEO…»), descripción con «diferencia entre SEO y GEO» y fecha de actualización 2026-12-08.
  - Dato: el artículo junta unas 900 impresiones en 28 días con 0 clics y posición 15–23: «seo vs geo» 273 (pos. 18,6), «geo vs seo» 214 (18,4), «diferencias entre seo y geo» 55, «seo y geo» 52, «diferencia entre seo y geo» 49, «geo y seo» 45. No había ningún encabezado con la pregunta ni una respuesta de una frase.
- Qué (AEO): `/blog/cuanto-cuesta-desarrollar-software-a-medida-colombia` con un H2 nuevo al inicio, «¿Cuánto cuesta un software a medida en Colombia?», y respuesta directa de 58 palabras (desde `{{cop:4500000}}`, 3 a 5 semanas, rangos de la tabla ya publicada). Descripción con el precio de partida. Actualizado 2026-12-08 (punto 20 del plan).
  - Dato: 607 impresiones, CTR 1,0 %, posición 5,8; «cuánto cuesta un software a la medida» 20 impresiones en posición 6,5 y varias variantes («cuanto cuesta desarrollar un software», «cuanto vale un software en colombia») en posiciones 3–9 sin clics.
- Archivos: `src/content/blog/meta.ts`, `src/content/blog/posts/geo-vs-seo-diferencias-motores-ia.ts`, `src/content/blog/posts/es/cuanto-cuesta-desarrollar-software-a-medida-colombia.ts`.
- Verificación: `pnpm typecheck` y `pnpm build` limpios; servidor local con 200 en las 3 URL; título, descripción, H2 y FAQPage revisados en el HTML; el precio se ve como «$4.500.000 COP»; capturas antes y después en 1440 y 390 px sin scroll horizontal; en consola solo los recursos externos que bloquea el entorno de pruebas (flagcdn y Google Tag Manager, igual que antes).
- Revisar en enero: CTR y posición de «seo vs geo» / «geo vs seo» y CTR del artículo de software a medida.

## 2026-12-04 · Precio de la gestión de Facebook Ads y software en Cúcuta (Search Console)

- Search Console (4 nov–1 dic 2026, todo el sitio): 60 clics, 11.608 impresiones, CTR 0,52 %, posición media 11,7.
- Qué (SEO + AEO): `/blog/cuanto-cuesta-administrar-facebook-ads-colombia` con título «Precio de Gestión de Facebook Ads (2026): Desde $450.000 al Mes» (sale de `ADS_PRICE`), descripción con el precio y «sin permanencia», y un H2 nuevo al inicio, «¿Cuál es el precio de la gestión de Facebook Ads?», con la respuesta directa en 49 palabras (precio con `{{cop:450000,usd:200}}`, qué incluye, pauta aparte). Fecha de actualización 2026-12-04.
  - Dato: 377 impresiones, CTR 0,27 % y posición 7,0; la búsqueda principal es «precio gestión en facebook ads» (70 impresiones, posición 7, 0 clics) y el artículo no decía «precio» ni «gestión» en el título ni respondía arriba.
  - Nota: `{{cop:…}}` no funciona dentro de `**negrita**` (el `Inline` no lo procesa ahí); el marcador va fuera de la negrita.
- Qué (AEO + GEO): `/desarrollo-web-cucuta` con un H2 «¿Qué empresa hace desarrollo de software en Cúcuta?» y respuesta directa (sede en Cúcuta, tipos de software, desde $4.500.000 COP, 4 a 12 semanas, código a nombre del cliente) con enlaces a `/servicios/software-a-medida` y a la guía de software a medida en Cúcuta. Igual en la copia en inglés.
  - Dato: «agencia / proveedor / empresa / compañía de desarrollo de software en cucuta» suman unas 60 impresiones en posiciones 11–47 con 0 clics, y la página no tenía ningún encabezado sobre software.
- Archivos: `src/content/blog/meta.ts`, `src/content/blog/posts/es/cuanto-cuesta-administrar-facebook-ads-colombia.ts`, `src/content/landings/cities.ts`.
- Verificación: `pnpm typecheck` y `pnpm build` limpios; servidor local con 200 en las dos páginas y en los enlaces nuevos; capturas en 1440 y 390 px antes y después, sin scroll horizontal; el precio se ve como «$450.000 COP» (sin el marcador); en consola solo el recurso externo que bloquea el entorno de pruebas (igual que antes del cambio).
- Revisar en enero: CTR del artículo de Facebook Ads y posición de las búsquedas de software en Cúcuta.

## 2026-11-19 · Encabezados y títulos para búsquedas de clientes (revisión con Sitechecker)

- Qué: H1 con palabras clave en /precios, /nosotros, /proyectos y /blog (el titular grande se ve igual como párrafo); títulos de /precios, /nosotros y /proyectos (antes 18–20 caracteres); subtítulos genéricos reescritos («¿Por qué elegir K&T Code para tu página web?», «Reseñas de clientes de K&T Code», «Cotiza tu página web o tu publicidad», preguntas propias por servicio como «¿Qué incluye una landing page?»); página de pauta con «publicidad en Facebook, Instagram y Google» en H1 y título; nombres de servicios, proyectos y artículos como encabezados en sus listados; títulos del pie como párrafos; «▸ { … }» fuera de los H3 de preguntas frecuentes; espacio en «Etapa 1 Entendemos…».
- Medición: los botones «Pedir este plan» envían el plan en `service`; los botones del inicio de cada página se registran como `location=hero` (antes `menu`).
- Verificación: typecheck y build limpios; un solo H1 por página; JSON-LD válido; capturas en 1440 y 390 px sin errores.

## 2026-11-19 · H1 del inicio con los servicios (páginas web y publicidad)

- Qué: el H1 del inicio pasa a ser «Agencia de páginas web y publicidad digital · Cúcuta, Colombia» (antes el lema «Tu negocio en internet, listo para vender.», que se sigue viendo igual como párrafo). Título «K&T Code · Páginas web y publicidad digital en Colombia», descripción con la pauta en Meta, Google y TikTok, y H2 de servicios «Páginas web, software y publicidad». Igual en /en.
- Verificación: un solo H1; capturas en 1440 y 390 px sin errores; Lighthouse inicio accesibilidad/SEO 100 y agentes 3/3. En vivo, el clic en «Cotizar por WhatsApp» llega a GA4 como `whatsapp_click`.
- Pendiente del dueño: píxel de Meta (`NEXT_PUBLIC_META_PIXEL_ID` en Vercel) y marcar `generate_lead` y `whatsapp_click` como eventos clave en GA4.

## 2026-11-19 · Auditoría SEO, GEO y AEO

- Qué: 4 enlaces internos en inglés que redirigían, texto en español en /en de EE. UU. y Perú (medios de pago), 34 títulos recortados, 21 descripciones completas (ninguna con «…»), «#» fuera del texto de los H2 del blog, monto aleatorio de las portadas fuera del HTML legible (`data-nosnippet`), h2 de planes en /precios y nombres accesibles con el texto visible (selector de país, WhatsApp, A−/A+).
- Archivos: `src/content/landings/{countries,cities,services,industries}.ts`, `src/content/blog/meta*.ts`, `src/lib/seo.ts`, componentes del blog, precios y shell. Detalle en `docs/seo/auditoria-2026-11-19.md`.
- Verificación: typecheck y build limpios; rastreo de las 157 URL del sitemap (200, 0 redirecciones internas, JSON-LD válido); Lighthouse móvil en 9 páginas; capturas en 1440 y 390 px.
- Resultado: accesibilidad de /precios 98 → 100; `label-content-name-mismatch` 9 páginas → 0; títulos de más de 65 caracteres 58 → 26; descripciones cortadas 19 → 0; inicio 88 → 88 (sin regresión); agentes 3/3 en todas.

## 2026-11-16 · Página de servicio «Chatbot de WhatsApp con IA»

- Qué: nueva página `/servicios/chatbot-whatsapp` (es/en) para posicionar «chatbot whatsapp» (720 búsquedas/mes en Colombia, dificultad SEO 11, CPC 8,35 USD según Ubersuggest). Sin precio: «según tu negocio» y demo gratis, mientras llega la aprobación de Meta. Enlazada desde los artículos de chatbot para citas (es/en) y automatizar WhatsApp con IA.
- Archivos: `src/content/landings/services.ts`, `src/components/landing/LandingView.tsx`, 3 artículos del blog.
- Verificación: typecheck y build limpios; 200 en es/en; en el sitemap y en /servicios; schema Service + FAQPage; capturas en 1440 y 390 px sin errores de consola; revisor de texto OK.

## 2026-11-14 · Correcciones de la auditoría SEO

Ver `docs/seo/kytcode.lat-audit/APLICADO-2026-11-14.md` (horarios, schema, títulos, casos, guía de precios, rendimiento del inicio 41 → 67–76).
