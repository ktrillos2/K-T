---
name: paginas-por-pais
description: Crea una nueva página de aterrizaje "Desarrollo web en <país>" (español + inglés) en www.kytcode.lat para posicionar a K&T Code en un mercado de Latinoamérica o Estados Unidos. Úsalo cuando pidan "página por país", "nuevo mercado" o lo dispare la tarea programada.
---

# Páginas por país (K&T Code)

Objetivo: abrir mercados fuera de Colombia en Google. Cada corrida agrega **1 país nuevo** a www.kytcode.lat, con su página en español e inglés.

> **Datos de Search Console guardados:** si el conector GSC no responde (la prueba de GSC Wizard vence el 2026-11-02), usa la foto más reciente en `docs/seo/gsc-*.md` (páginas, consultas, oportunidades, indexación y pendientes). Si el conector sí funciona, al terminar agrega una foto nueva `docs/seo/gsc-<año>-<mes>.md` con el mismo formato.

> **Skills de Claude SEO:** si están instaladas (se instalan solas al iniciar la sesión; revisa que exista la skill `seo`), úsalas como apoyo en esta tarea: `seo-hreflang` (etiquetas de idioma y país), `seo-local` y `seo-schema`. Sus hallazgos son recomendaciones: aplica solo lo que sea claro y verifica antes de publicar. Si no están disponibles, sigue con los pasos de abajo.

> **Que no suene a IA:** los textos de la página siguen `docs/blog/escritura-natural.md` (sin frases típicas de IA, con detalles reales de cómo trabaja K&T Code con ese país). Publica directo en `main` sin pedir aprobación si la validación pasa.

## 1. Elegir el país

- Países ya publicados: `src/content/landings/countries.ts` (arreglo `COUNTRIES`).
- Orden de prioridad (salta los que ya existan): Estados Unidos, Perú, Ecuador, Chile, Panamá, Costa Rica, Argentina, Guatemala, República Dominicana, Uruguay, Paraguay, Bolivia, El Salvador, Honduras.
- Si el conector Keyword Tool está disponible (`keywordtool-suggestions-guest`, máximo 8 consultas), confirma la demanda con semillas como "diseño de páginas web", "desarrollo web", "cuanto cuesta una pagina web" y "tienda virtual" en ese país e idioma (para EE. UU. usa también inglés: "web design company", "web development agency", "hire web developer"). Si no está disponible, sigue el orden de prioridad.
- Si Ubersuggest está conectado, mide 1 palabra clave del país con `keyword_overview` ("diseño de paginas web" o "web design company" para EE. UU.; `locId` de `location_suggest`). Máximo 1 reporte: el plan gratis da 3 al día.

## 2. Agregar el país

1. Agrega una entrada a `COUNTRIES` en `src/content/landings/countries.ts`, copiando la estructura de México:
   - `slug` sin tildes (ej. `peru`, `estados-unidos`), `code` ISO, `name` es/en, `lat`/`lng` de la capital, `color` (`red` | `yellow` | `green`).
   - `projects`: slugs de `src/lib/projects.ts` cuyo `country` sea ese país (puede quedar vacío).
   - `posts`: 2–3 artículos del blog que existan y apliquen (ej. `cuanto-cuesta-una-pagina-web-latinoamerica`, `nearshore-desarrollo-web-latinoamerica` para EE. UU.).
   - `payments`: medios de pago reales y comunes en ese país, en español e inglés (ej. `{ es: "Webpay y Mercado Pago", en: "Webpay and Mercado Pago" }`; Perú: Yape, Plin, Niubiz; EE. UU.: Stripe, PayPal y tarjetas). No inventes.
   - `guideEn` (opcional): guía de precios **que exista en inglés** para enlazar desde la versión /en (si falta, se enlaza la guía nearshore). Nunca enlaces desde /en un artículo que solo existe en español: `/en/...` redirige y queda como enlace roto.
   - `hours`: diferencia horaria real con Colombia (UTC−5). Verifica si el país usa horario de verano.
   - `guideEs`: guía de precios en español que exista en el blog para ese país (si no hay, `cuanto-cuesta-una-pagina-web-latinoamerica`).
   - `cases`: sección propia con H2 en pregunta sobre los proyectos reales de ese país; si no hay ninguno, dilo y enlaza 2 o 3 parecidos de otros países. No repitas el texto de otro país.
   - `faq`: una pregunta frecuente propia del país (pagos, factura electrónica, idioma), solo con datos ya verificados.
   - `sectors`, `intro` y `local` en español e inglés: concretos, sin exagerar, mencionando ciudades principales del país. Si hay proyectos ahí, nómbralos.
2. Crea la ruta `src/app/[lang]/desarrollo-web-<slug>/page.tsx` copiando `src/app/[lang]/desarrollo-web-mexico/page.tsx` y cambiando la ruta.
3. Los precios ya van en la plantilla con `{{usd:N}}` (tarifa en dólares de `pricing.ts`, que se muestra en la moneda del visitante). No uses `{{cop:N}}` aquí: Google leería pesos colombianos. Verifica que el país esté en `src/lib/money.ts`; si no está, no lo agregues tú: elige otro país.
4. Si el país tiene proyectos, considera enlazar la nueva página desde un artículo relacionado del blog (una línea).

## 3. Validar (obligatorio)

```bash
pnpm install --frozen-lockfile && pnpm typecheck && pnpm build
pnpm start -p 3123 &
curl -s -o /dev/null -w "%{http_code}" http://localhost:3123/desarrollo-web-<slug>      # 200
curl -s -o /dev/null -w "%{http_code}" http://localhost:3123/en/desarrollo-web-<slug>   # 200
curl -s http://localhost:3123/sitemap.xml | grep -c "desarrollo-web-<slug>"             # ≥ 2
curl -s http://localhost:3123/desarrollo-web-<slug> | grep -c '"@type":"Country"'     # ≥ 1
```

- Revisa que el pie de página liste el país en "Desarrollo web en Latinoamérica y EE. UU.".
- Detén el servidor al terminar. Si algo falla, corrígelo; no publiques con errores.

## 4. Publicar

- Commit en español: "Página por país: <país>", con las palabras clave que lo respaldan y las líneas de atribución que pida el sistema.
- `git fetch origin main && git rebase origin/main && git push origin HEAD:main`. Nunca uses force push.

- **Avisar a Bing (IndexNow):** después del push y del despliegue, si el conector GSC está disponible, llama `submit_indexnow_urls` (propiedad `sc-domain:kytcode.lat`) con las URLs nuevas o cambiadas en https://www.kytcode.lat (es y /en). La clave está publicada en `public/2270981fee1394870a997bfc141e97a2.txt`; no la borres.

## 5. Resumen final (breve, en español)

País agregado, URLs `https://www.kytcode.lat/desarrollo-web-<slug>` y `/en/...`, palabras clave encontradas y el país siguiente sugerido.
