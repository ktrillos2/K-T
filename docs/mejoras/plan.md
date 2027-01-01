# Plan de mejoras de www.kytcode.lat

Plan vivo para la web de K&T Code. La tarea programada «Mejora diaria» (todos los días a las 14:17, hora de Bogotá, desde el 2026-12-22) toma 1 pendiente por corrida, lo aplica, lo registra en `registro.md` y lo marca aquí con ✅ y la fecha.

Base: auditoría del 14 nov 2026 (`docs/seo/kytcode.lat-audit/`, 74/100) y Search Console (`docs/seo/gsc-*.md`).

## Reglas

- Objetivo: **más contactos de clientes** (WhatsApp y formulario) en Colombia, Latinoamérica y EE. UU.
- Lenguaje simple, sin tecnicismos. Marca visible siempre «K&T Code» (nunca «KyT Code» ni «kytcode»).
- No tocar el juego «Rompe el logo» del footer.
- Animaciones sutiles; nada que haga lento el scroll en PC. Revisar en escritorio (1440 px) y celular (390 px).
- K&T Code no ofrece prácticas ni pasantías y no publica vacantes: no crear contenido que atraiga hojas de vida y no quitar el aviso junto al correo.
- Al editar una página de servicio, industria, ciudad o país, poner la fecha del día en su campo `updated` (es la fecha del sitemap).
- No cambiar el título de una página más de una vez cada 4 semanas. **En observación hasta finales de enero:** Wompi, Cúcuta, Facebook Ads, software a medida, GEO vs. SEO, headless, y desde el 2026-12-22 Bogotá, Medellín, Cali, Barranquilla, mantenimiento web, automatizar con IA, chatbot de citas y `/servicios/landing-pages`, y desde el 2026-12-23 `/servicios/tiendas-virtuales` y desde el 2026-12-24 `/servicios/desarrollo-web-a-medida` y desde el 2026-12-25 `/servicios/seo-tecnico` y desde el 2026-12-26 `/servicios/software-a-medida` y desde el 2026-12-27 `/servicios/administracion-de-ads` y desde el 2026-12-28 `/blog/precio-pagina-web-ecuador` y desde el 2026-12-29 `/blog/precio-pagina-web-mexico` y desde el 2026-12-30 `/precios` y desde el 2026-12-31 las páginas de países (`/desarrollo-web-<país>`; su título no ha cambiado) y desde el 2027-01-01 `/industrias/desarrollo-web-ingenieria`.
- No inventar cifras, clientes, reseñas, direcciones, NIT ni precios de terceros. Lo que necesita datos del dueño va en «Necesita al dueño».
- Precios propios con `src/lib/pricing.ts` y el marcador `{{cop:N}}` en el blog.
- Textos según `docs/blog/escritura-natural.md` (que no suenen a IA).
- Validar con `pnpm typecheck`, `pnpm build` y el servidor local (200 en las páginas tocadas, sin errores en consola). Lighthouse móvil del inicio no debe bajar.
- Publicar directo en `main` sin pedir aprobación (rebase, sin force push). Si algo falla y no se corrige, deshacerlo.
- El blog lo manejan sus propias skills (`blog-tendencias`, `actualizar-blog`): aquí solo mejoras de páginas, diseño, SEO técnico y conversión.

## Pendientes (por prioridad)

### Alta

1. ✅ 2026-12-24 · **Servicio «Desarrollo web a medida»** (`/servicios/desarrollo-web-a-medida`): Google lo tenía «rastreado sin indexar». Darle contenido propio (para quién es, proceso, plazos reales, preguntas frecuentes, proyectos relacionados) y enlazarlo desde 3–5 artículos indexados. Hecho: ya aparece en Google (36 impresiones, posición 24,6); casos reales, página frente a aplicación web, 2 preguntas y 2 enlaces más desde artículos. Medir a finales de enero.
2. **Páginas en inglés con poco valor propio:** listar las /en que son traducción de temas solo colombianos (PSE, Nequi, DIAN, ciudades). Ponerles `noindex` o ampliarlas para lectores de EE. UU. Revisar `/en/servicios`, `/en/industrias`, `/en/servicios/software-a-medida` (rastreadas sin indexar).
3. **/en para empresas de EE. UU.:** ECG Construction como primer caso en `/en` y `/en/proyectos`; bloque «Cómo trabajamos con equipos de EE. UU.» (horario, idioma, pagos en USD, contrato). Paquetes en USD claros.
4. ✅ 2026-12-15 (en parte) · **Comparativa de pasarelas** (`/blog/wompi-vs-mercado-pago-vs-payu-colombia`, la que más clics trae): sumar Bold y ePayco solo con tarifas de sus páginas oficiales, tabla por medio de pago y llamado a tienda virtual. Si en diciembre el CTR sigue bajo, probar el título «Wompi vs Mercado Pago vs PayU: comisiones 2026». Hecho el 2026-12-15: H2 «¿Cuál es la diferencia entre Wompi y Mercado Pago?» y «¿Qué pasarela cobra menos comisión en Colombia?» con respuesta directa y FAQ. El título se cambió el 2026-11-30, así que no se tocó: medir en enero. Falta: Bold y ePayco con tarifas oficiales.
5. ✅ 2026-12-22 · **Prueba social cerca de los botones:** 1 reseña real corta junto al formulario de contacto y en /precios (de las reseñas que ya están en el sitio).

### Media

6. ✅ 2026-12-18 (en parte) · **Bogotá y Medellín** se parecen en un 58 %: diferenciar con datos propios de cada ciudad (sectores, proyectos, preguntas locales). Hecho el 2026-12-18: H2 «¿Qué agencia hace desarrollo web en Medellín/Bogotá?» con respuesta directa, proyectos reales de cada ciudad y FAQ. Falta: textos de sectores y `local` más distintos; hecho el 2026-12-22: Cali y Barranquilla con respuesta directa, y título con precio en las cuatro ciudades.
7. ✅ 2026-12-04 · **/desarrollo-web-cucuta:** título con precio (2026-11-30), caso local (Olimpiadas de Robótica), preguntas locales y H2 «¿Qué empresa hace desarrollo de software en Cúcuta?». Falta: medir en enero «diseño de paginas web en cucuta» (posición 10).
8. **Imagen OG propia por artículo** con `next/og` (título + marca), para que se vea bien al compartir en WhatsApp y redes.
9. **Rendimiento del inicio:** reducir CSS/JS inline (~540 KB de HTML) y cargar la demo, el juego y el carrusel solo al acercarse. Medir antes y después. Dato del 2026-12-22: TBT de 890 a 950 ms en `/`, `/blog`, `/en` y ciudades, por animaciones y cálculo de estilos; LCP y CLS ya están bien (1,1 s y 0). Bajar el TBT a menos de 300 ms es lo único que separa al inicio de 90 o más.
10. **Cabecera Content-Security-Policy** en modo `Report-Only` primero; revisar que GA4, el píxel de Meta y Sanity sigan funcionando.
11. **Política de privacidad completa** (Ley 1581 de 2012): datos que se recogen, para qué, derechos y contacto. Sin inventar razón social ni NIT (dejar marcador para el dueño).
12. **H2 en forma de pregunta** con la respuesta en la primera frase en las páginas de servicio (mejor para Google y buscadores con IA).

18. ✅ 2026-12-04 · **Artículo de administración de Facebook Ads:** título y descripción con «precio de gestión» y respuesta directa arriba (377 impresiones, CTR 0,27 %). Revisar el CTR en enero.
19. ✅ 2026-12-11 · **Redirecciones de /en/blog retiradas:** las 43 URL en inglés de artículos solo en español van ahora al artículo en español (`/blog/<slug>`, o a su destino final si se fusionó), en un solo salto. Revisar en enero si Google cambia `/en/blog/mejores-agencias-software-a-medida-cucuta-2026` por la URL española.
20. ✅ 2026-12-08 · **Software a medida en Colombia** (`/blog/cuanto-cuesta-desarrollar-software-a-medida-colombia`, 472 impresiones, posición 6, CTR 1,3 %): H2 en pregunta «¿Cuánto cuesta un software a medida en Colombia?» con respuesta directa arriba («cuánto cuesta un software a la medida», 20 impresiones, posición 6,5).

21. ✅ 2026-12-08 · **GEO vs SEO** (`/blog/geo-vs-seo-diferencias-motores-ia`, ~900 impresiones, posición 15–23, 0 clics): H2 «¿Cuál es la diferencia entre SEO y GEO?» con respuesta directa, FAQ y título «SEO vs. GEO…». Revisar en enero; si sigue fuera del top 10, sumar un ejemplo propio (cómo se aplicó en kytcode.lat) y enlaces desde `/servicios/seo-tecnico` y el artículo de ChatGPT.
22. ✅ 2026-12-11 · **Headless commerce** (`/servicios/woocommerce-headless`, destino del artículo retirado; ~215 impresiones, posición 17–26, 0 clics): H2 «¿Qué es headless commerce?» con respuesta directa y tabla frente a una tienda tradicional, beneficios en lista, FAQ, título nuevo y enlace desde `/servicios/tiendas-virtuales`. Revisar en enero; si sigue fuera del top 10, sumar un caso propio del portafolio y enlaces desde los artículos de Shopify vs. WooCommerce y tienda virtual.
23. **¿Qué es una API?** (`/blog/que-es-una-api-y-para-que-sirve`, 413 impresiones de «api», «api significado», «que es una api» en posición ~60): búsqueda informativa difícil y poco ligada a clientes; solo si sobra tiempo, respuesta de una frase arriba («Una API es…») y ejemplo con pasarelas de pago.
24. **«paginas web en cucuta»** (105 impresiones, posición 4,0, 0 clics en `/desarrollo-web-cucuta`): título cambiado el 2026-11-30; si en enero sigue sin clics, probar un título que empiece por «Páginas web en Cúcuta».

25. ✅ 2026-12-18 (en parte) · **Bogotá** (`/desarrollo-web-bogota`): «desarrollo web bogota» 99 impresiones y «desarrollo web en bogota» 45, en posición 27–30 y 0 clics. Va junto con el punto 6: contenido propio de la ciudad (sectores, proyectos, preguntas locales) y un H2 en pregunta con respuesta directa. Medellín está mejor (posición 13–16, unas 100 impresiones). Hecho el 2026-12-18: H2 en pregunta con respuesta directa y proyectos de Bogotá (ver punto 6). Falta: contenido local propio. El título cambió el 2026-12-22.
26. **Wix vs WordPress en inglés** (`/en/blog/wix-vs-wordpress-diferencias-precios`): «wix vs wordpress» 45 impresiones (posición 27) y «wordpress vs wix» 36 (posición 16,7), 0 clics. Lo maneja la skill `actualizar-blog`: respuesta directa arriba («Which is better, Wix or WordPress?») y tabla de precios.
27. ✅ 2026-12-15 (en parte) · **Guía de precio de página web** (`/blog/cuanto-cuesta-una-pagina-web-en-colombia`, 706 impresiones, CTR 0,28 %, posición 11,2): compite con `/precios/precio-pagina-web-colombia` (posición 8,1 para la misma búsqueda). Decidir cuál es la principal y enlazar la otra hacia ella con el texto «cuánto cuesta una página web en Colombia». Hecho el 2026-12-15: primer H2 «¿Cuánto cuesta una página web en Colombia?» con respuesta directa y precios con `{{cop:N}}`. La guía corta ya redirige a este artículo desde el 2026-11-14, así que la página principal es esta. Hecho el 2026-12-22 (bajó a la posición 46,6): rangos reales de 26 proyectos, una sola tabla de precios y enlaces a los servicios. Medir a finales de enero.
28. **Planes de Wompi** (`/blog/wompi-vs-mercado-pago-vs-payu-colombia`): «wompi planes y tarifas» 33 impresiones en posición 25,7 y «wompi plan avanzado» 20 en posición 18; el artículo solo nombra el plan avanzado. Sumar un H2 «¿Qué planes tiene Wompi?» solo con datos de wompi.com/es/co/planes-tarifas (desde este entorno no se puede abrir; usar una corrida con acceso o pedirlo al dueño).

29. **«ia para crear paginas web»** (`/blog/mejores-herramientas-ia-crear-paginas-web-2026`, 36 impresiones en posición 14,4, 0 clics): lo maneja `actualizar-blog`; respuesta directa arriba («¿Qué IA sirve para crear páginas web?») con la lista de herramientas que ya compara el artículo.
30. ✅ 2026-12-22 · **«landing page colombia»** (`/servicios/landing-pages`, 21 impresiones en posición 19,9): H2 «¿Cuánto cuesta una landing page en Colombia?» con respuesta directa y precio con `pricing.ts`, si no existe ya. Hecho: precio, casos, comparación y título nuevo. Medir a finales de enero.
31. ✅ 2026-12-22 (en parte) · **Dominios** (`/blog/que-es-un-dominio-web-como-elegir`, «dominios de internet» 31, «dominios para paginas web» 24, «dominio web» 23, posición 25–31; y la copia vieja en `fabrica.kytcode.lat` con 39 impresiones): respuesta directa «¿Qué es un dominio web?» arriba; revisar por qué `fabrica.kytcode.lat` sigue en Google (¿redirige al dominio principal?). Hecho el 2026-12-22: `fabrica` y `webs` redirigen con 308 a `www`. La respuesta directa quedó el 2026-12-22 (auditoría mensual).

32. **Respuesta de una frase bajo los H2 en pregunta** de servicios e industrias («¿Qué incluye una landing page?», «¿Qué debe tener una página web para el sector…?»): 28 encabezados pasan directo a las tarjetas, sin un párrafo que un buscador con IA pueda citar. Requiere decidir el diseño (un párrafo de 40–60 palabras entre el título y las tarjetas).
33. **Calculadora de ROI que no se ve:** 4 artículos usan `::widget roi-calculator` (`calcular-roi-automatizacion-software-ia`, `cuanto-cuesta-automatizar-procesos-ia-colombia` y `excel-vs-erp-vs-software-a-medida` en español e inglés), pero `src/components/blog/ArticleBody.tsx` no tiene ese componente y no se dibuja nada. En el primero el texto dice «Pon tus propios números». Crear el componente (como `price-calculator`) o quitar la llamada y esa frase.
34. ✅ 2026-12-27 · **«pauta facebook»** (`/servicios/administracion-de-ads`, 16 impresiones en posición 30, 0 clics): H2 «¿Cuánto cuesta la pauta en Facebook?» que separe el pago a Meta de la administración mensual, sin repetir el artículo de Facebook Ads (en observación). Hecho: 3 secciones, 2 preguntas y enlaces desde 2 artículos. Medir a finales de enero.
35. **«agencia de inteligencia artificial»** (12 impresiones en posición 16,3, 0 clics): revisar qué página sale y si conviene responderla desde un servicio con proyectos reales.
36. ✅ 2026-12-23 · **Tiendas virtuales** (`/servicios/tiendas-virtuales`, 91 impresiones, 3 clics, posición 19,8): casos reales con rango de precio, «¿Tienda con pago en línea o catálogo con WhatsApp?» y pregunta sobre otras ciudades. Medir a finales de enero.
37. ✅ 2026-12-25 · **«seo para empresas de desarrollo de software nearshore»** (67 impresiones entre tres variantes, posición 15–23, 0 clics): sale el artículo de nearshore, que habla de contratar desarrolladores y no de SEO. Decidir si conviene una sección en `/servicios/seo-tecnico` sobre SEO para empresas de software. Hecho: sección propia y enlace desde el artículo de nearshore. Medir a finales de enero.
38. ✅ 2026-12-29 · **Precio de página web en México** (`/blog/precio-pagina-web-mexico`, 105 impresiones, posición 17,4, 0 clics): «precio pagina web» 15 (12,6) y «cuanto cuesta una pagina web en mexico» 8 (20,9). Revisar la respuesta directa y sumar los proyectos de México (GMX Gaming, Brambila's Inmobiliaria). Hecho: precios en dólares y pesos en el HTML, «página web sencilla», CFDI, los dos proyectos y título nuevo. Medir a finales de enero.
39. ✅ 2026-12-25 · **«seo técnico en colombia»** (`/servicios/seo-tecnico`, 11 impresiones entre dos variantes, posición 21, 0 clics): respuesta directa de qué incluye, antes y después reales de PageSpeed (Telas Real, GMX Gaming, Qvareli) y pregunta sobre qué proveedor cambia el código y no solo entrega un informe. Hecho junto con el punto 37: 4 secciones y 3 preguntas nuevas. Medir a finales de enero.
40. **«páginas prerenderizadas»** (`/industrias/desarrollo-web-editorial`, 13 impresiones en posición 12,5, 0 clics): respuesta directa de qué son, solo si se puede ligar a lo que necesita una editorial.
41. ✅ 2026-12-26 · **Software a medida** (`/servicios/software-a-medida`, 52 impresiones, posición 43,3, 0 clics): «empresas de desarrollo de software a la medida» 17 (61 a 70). Es la página que vende peor ubicada: casos reales (GMX Gaming, Brahneyker, Olimpiadas de Robótica) y enlaces desde el artículo de precio de software a medida (7 clics), sin tocar el título del artículo. Hecho: 4 secciones, 3 preguntas y enlaces desde 2 artículos que no enlazaban. Medir a finales de enero.
42. **Artículo que gana al servicio:** «desarrollo de software a la medida colombia» (5 impresiones, posición 7,2) y «software a la medida» (4, posición 2,3) muestran el artículo de precio y no `/servicios/software-a-medida` (71 y 60). Al terminar la observación, sumar al inicio del artículo un llamado claro a cotizar que lleve al servicio.
43. ✅ 2026-12-28 · **Precio de página web en Ecuador** (`/blog/precio-pagina-web-ecuador`, 96 impresiones, posición 13,2, 0 clics): está cerca de la primera página. Revisar la respuesta directa y los enlaces hacia `/precios` y los servicios, junto con el punto 38 (México). Hecho: precios en dólares en el HTML, respuesta directa, sección del SRI y título nuevo. Medir a finales de enero.
44. ✅ 2026-12-29 (en parte: México; falta Chile) · **Guías de otros países con precios en pesos colombianos para Google:** el marcador `{{cop:N}}` sale en COP en el HTML del servidor, y las preguntas frecuentes también dicen COP. Ecuador ya se corrigió con los dólares de `pricing.ts`. Revisar México (junto con el punto 38: 105 impresiones, posición 17,4; «cuanto cuesta una pagina web» 12 en posición 45) y Chile (24, posición 25,8), con la tarifa en dólares como referencia y sin copiar el texto de Ecuador.
45. ✅ 2026-12-31 · **Más textos en pesos colombianos para lectores de otros países:** la pregunta frecuente de precio de `/blog/cuanto-cuesta-una-tienda-en-linea-mexico` dice «$1.300.000 COP», y las tablas de precios de `/desarrollo-web-<país>` salen en COP en el HTML aunque su pregunta frecuente ya habla en dólares. Usar los dólares de `pricing.ts`. Hecho: tabla, tarjeta de precio y datos estructurados en dólares, respuesta directa y sección propia en los 5 países, y la pregunta de la tienda en México. Medir a finales de enero.
46. **Precio de México en pesos:** la guía usa 20 pesos por dólar (constante `MXN_PER_USD`, 29 dic 2026). Revisarla cada trimestre o si el dólar se mueve más de un 10 %, y actualizar la fecha de la tabla.
47. ✅ 2026-12-30 · **«cotizar página web»** (`/precios`, 72 impresiones, posición 17,1, 0 clics; las búsquedas de cotización están entre 11 y 14): cómo cotizar, qué plan conviene, qué debe incluir una cotización, 2 preguntas y título con «cotización». Medir a finales de enero.
48. **«wix vs shopify»** (`/blog/shopify-vs-wix-comparativa-ecommerce`, 211 impresiones, posición 12,8, 0 clics; «wix vs shopify» 119 en 16): está cerca de la primera página. Respuesta directa arriba y enlace a `/servicios/tiendas-virtuales`; lo maneja `actualizar-blog`.
49. **Preguntas frecuentes con pesos colombianos en guías de otros países:** quedan `/blog/precio-pagina-web-chile` (26 impresiones, posición 24,3), `/blog/precio-pagina-web-peru` y `/blog/pagina-web-pequeno-negocio-estados-unidos`; revisar también las demás guías de México, Perú y Argentina. Usar los dólares de `pricing.ts` y, en las tablas, el marcador nuevo `{{usd:N}}` (dólares en el HTML, moneda del visitante al elegir país).
50. **`/en` para EE. UU. (punto 3):** ECG Construction ya sale en `/desarrollo-web-estados-unidos` en los dos idiomas. Falta indexar `/en/proyectos/ecg-construction` (punto 17) y llevar el caso al inicio en inglés.
51. ✅ 2027-01-01 · **Construcción e ingeniería** (`/industrias/desarrollo-web-ingenieria`, 17 impresiones, posición 22,8, 0 clics): precio, cuatro proyectos reales, qué mostrar según el cliente, qué enviar para cotizar y título nuevo. Medir a finales de enero.
52. **Las demás páginas de industrias siguen sin contenido propio:** `/industrias/ecommerce-b2b` (20 impresiones, posición 16,9; casos Telas Real, OCC Partes y Eccodotaciones), `/industrias/desarrollo-web-inmobiliarias` (10, posición 32,7; Casa Medina y Brambila's) y `/industrias/desarrollo-web-automotriz` (6, posición 13). Una por corrida, con sus proyectos y preguntas, sin repetir el texto de construcción.

### Baja

13. `llms.txt` en inglés y versión Markdown de las páginas principales.
14. ✅ 2026-11-19 · Revisar enlaces internos rotos o con redirección en todo el sitio (4 en inglés corregidos; la auditoría mensual lo vuelve a revisar).
15. Accesibilidad: contraste y foco visible en botones del menú, paleta y formulario.
16. **Títulos de 66 a 75 caracteres** (18 páginas al 2026-12-22, sobre todo del blog): acortarlos a 64 o menos al actualizar cada artículo, sin tocar los que están en observación (Wompi, guía de precios de Colombia, «How to Appear in ChatGPT Search»).
17. **/en/proyectos/ecg-construction** está en `noindex` (en inglés solo se indexa GMX Gaming). Indexarlo junto con el punto 3: es el cliente de EE. UU.

## Necesita al dueño (no lo hacen los agentes)

- **Google Business Profile** (búsqueda del 2026-12-22): sin dirección ni área de servicio visibles y con el punto del mapa en el centro del país. Poner Cúcuta y su área metropolitana como área de servicio y pedir reseñas; por eso no sale en el mapa de «paginas web en cucuta».
- Renombrar la página de Facebook a «K&T Code».
- Perfiles con reseñas: Clutch, GoodFirms, Google Business Profile, LinkedIn de empresa y de Keyner.
- Cifras reales por proyecto (contactos, pedidos, ventas) con su periodo.
- Enlace de calendario (Cal.com o Calendly) para el botón «Agendar llamada» en /en.
- **Precio de partida del SEO técnico:** la página dice que se cotiza; con una cifra «desde» respondería mejor «cuánto cuesta el SEO».
- Razón social y NIT; credenciales del autor para su página.
- ID del píxel de Meta en Vercel (`NEXT_PUBLIC_META_PIXEL_ID`).
- **Chatbot de WhatsApp** (`/servicios/chatbot-whatsapp`, publicada el 2026-11-16 sin precio y con «demo gratis»): cuando Meta apruebe a K&T Code como socio y el dueño defina el precio de partida, agregarlo a `src/lib/pricing.ts`, a la página y a los artículos de chatbots.

## Hechas

Ver `registro.md` y `docs/seo/kytcode.lat-audit/APLICADO-2026-11-14.md`.
