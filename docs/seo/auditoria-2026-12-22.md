# Auditoría SEO, GEO y AEO · 22 de diciembre de 2026

Revisión técnica mensual (skill `auditoria-seo`). Anterior: `auditoria-2026-11-19.md`.

**Cómo se midió.** El entorno no puede abrir www.kytcode.lat, así que todo se midió en el build de producción local (mismo código que Vercel). Lighthouse móvil simulado y rastreo de las 184 URL del sitemap, antes y después de corregir. Search Console tampoco se pudo consultar (`/api/gsc` bloqueado por la red): los últimos datos son los de la exportación del dueño del 14–20 de diciembre, en `docs/mejoras/registro.md`.

## Lighthouse móvil (laboratorio)

| Página | Rendimiento antes → después | Accesibilidad | Buenas prácticas | SEO | Agentes |
|---|---|---|---|---|---|
| / | 77 y 76 → 79 y 79 | 100 | 96 | 100 | 100 |
| /en | 80 → 79 | 100 | 96 | 100 | 100 |
| /precios | 77 → 82 y 82 | 100 | 96 | 100 | 100 |
| /proyectos | 94 → 92 | 100 | 96 | 100 | 100 |
| /blog | 72 → 79 y 79 | 100 | 96 | 100 | 100 |
| /blog/cuanto-cuesta-una-tienda-en-linea-mexico | 92 → 88 | 100 | 96 | 100 | 100 |
| /servicios/landing-pages | 89 → 88 | 100 | 96 | 100 | 100 |
| /desarrollo-web-chile | 86 → 84 | 100 | 96 | 100 | 100 |
| /desarrollo-web-bogota | 83 → 79 | 100 | 96 | 100 | 100 |

LCP 1,1–1,3 s y CLS 0 en todas. Las correcciones no tocan el rendimiento: las diferencias entre antes y después son variación entre corridas.

- **¿Bajó desde noviembre (88 en el inicio, 92 en el blog)?** No por el código. Se compiló la versión del 19 de noviembre (`b3084bd`) y se midió en este mismo equipo: inicio 80 y 82, blog 75 y 76, precios entre 77 y 82. Es lo mismo que da la versión actual; cambia el equipo de medición.
- **Buenas prácticas 96:** la única falla son dos errores de consola por recursos externos que la red del entorno bloquea. En noviembre daba 100.
- **Lo que limita la nota** es el bloqueo del hilo principal (TBT 340–950 ms): animaciones (GSAP) y cálculo de estilos. Es el punto 9 del plan.

## Rastreo (184 URL)

| Revisión | Antes | Después |
|---|---|---|
| URL del sitemap con 200 sin redirección | 184/184 | 184/184 |
| Enlaces internos rotos (404) | 1 | 0 |
| Enlaces internos que redirigen | 11 | 0 |
| Páginas del sitemap sin ningún enlace interno | 2 (autor, es/en) | 0 |
| Páginas en inglés con subtítulos en español | 1 | 0 |
| Páginas que se desplazan de lado en celular (360–390 px; sin contar artículos ni proyectos) | 16 | 0 |
| Títulos de más de 65 caracteres | 25 | 18 |
| Preguntas en H2/H3 con respuesta de 40–60 palabras | 17 de 76 | 32 de 77 |
| JSON-LD inválido, H1 repetido, canonical o hreflang con fallas | 0 | 0 |

Las 141 páginas con `FAQPage` (553 preguntas) muestran exactamente el mismo texto que declaran. `Organization` con `alternateName` en todas; `Service` con `areaServed` en servicios, ciudades y países. `llms.txt`, `llms-full.txt`, `robots.txt` y los feeds responden 200. «KyT» no aparece en ningún texto visible.

## Visibilidad (Ubersuggest, Colombia, español)

| | Noviembre | Diciembre |
|---|---|---|
| Palabras clave orgánicas | 19 | 57 |
| Visitas orgánicas estimadas al mes | 7 | 7 |
| Autoridad de dominio | 13 | 10 |
| Enlaces / dominios que enlazan | 800 / 37 | 1.219 / 141 |

De las 57, 47 están fuera del top 50 aproximado (último grupo que reporta la herramienta) y la mayoría de las que muestra son de «qué es una API».

## Qué se corrigió

1. Enlace roto en `/en/servicios/woocommerce-headless` (`/en/en/…`) y 11 enlaces de 9 artículos que pasaban por una redirección.
2. `/en/servicios/landing-pages` mostraba dos subtítulos en español.
3. Desplazamiento horizontal en celular: el botón «Get a quote on WhatsApp» de las páginas de servicio y país en inglés (pantallas de 375 px o menos) y la animación de etapas de `/nosotros` (todas las pantallas de celular).
4. Respuesta directa de 40–60 palabras en 7 guías por sector (es/en) y H2 «¿Qué es un dominio web y cómo funciona?».
5. El nombre del autor en los artículos enlaza a su página, que no tenía enlaces.
6. Siete títulos largos, fuera de los que están en observación o se publicaron ayer.

## Recomendaciones (no se cambiaron)

Están en `docs/mejoras/plan.md`: rendimiento del hilo principal (punto 9), títulos largos restantes (16) y respuesta de una frase bajo los H2 en pregunta de servicios e industrias (32).
