import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Rediseñar una página web cuesta lo mismo que construir una nueva del mismo tipo: en K&T Code, desde {{cop:450000}} una landing y desde {{cop:2500000}} un sitio corporativo.",
    "Conviene cuando el sitio es lento, no se ve bien en celular, no lo puedes editar o ya no dice lo que vendes. Si solo está feo, quizá baste con ajustarlo.",
    "El mayor riesgo es perder posiciones en Google por cambiar direcciones sin redirigirlas.",
    "Google recomienda mantener las redirecciones al menos un año y advierte que un sitio mediano puede tardar unas semanas en reflejar el cambio.",
  ],
  md: `
El **rediseño de una página web** suele empezar por una frase: «es que ya se ve vieja». A veces es verdad y a veces el problema es otro, como que tarda ocho segundos en abrir o que nadie recuerda la clave para editarla. En Estados Unidos «website redesign» ronda las 3.600 búsquedas al mes según Keyword Tool, y las preguntas que la acompañan son muy concretas: cuánto cuesta, cuánto tarda y si daña el SEO. Vamos en ese orden.

## ¿Cuánto cuesta rediseñar una página web? {#costo}

Un rediseño cuesta parecido a un sitio nuevo del mismo tamaño, porque el diseño y el código se hacen otra vez. En K&T Code parte desde {{cop:450000}} para una landing, {{cop:1300000}} para una tienda y {{cop:2500000}} para un sitio corporativo. Lo que ya tienes, como textos, fotos y dominio, ahorra tiempo, no el trabajo completo.

Tabla: Qué sube o baja el precio de un rediseño.
| Situación | Efecto en el precio |
|---|---|
| Tienes textos y fotos que sirven | Baja: se reutilizan |
| Hay muchas páginas o artículos por migrar | Sube: cada una se revisa y se redirige |
| Tienda con pedidos e historial de clientes | Sube: hay que migrar datos sin perderlos |
| Cambias también el logo y la marca | Sube: es otro proyecto dentro del proyecto |
| No tienes acceso al dominio o al hosting | Se retrasa hasta recuperarlos |

Desconfía de un «rediseño» que es ponerle otra plantilla al mismo WordPress lento. Cambia la foto de portada, pero el problema sigue debajo.

## ¿Cuándo conviene rediseñar y cuándo no? {#cuando}

Rediseña si el sitio te está costando clientes. Haz esta prueba: ábrelo en tu celular con datos móviles, busca un servicio y trata de contactarte. Si te cansas tú, que conoces el negocio, imagina a los demás.

- **Rediseña** si es lento y nadie logra arreglarlo, si no se adapta al celular, si no puedes editarlo o si tu oferta cambió.
- **Ajusta** si el sitio es rápido y ordenado, pero le faltan textos claros, un botón visible o páginas de servicio.
- **No toques nada todavía** si recibe buenas visitas de Google y no sabes de qué páginas vienen. Mídelo antes.

Ese último punto es el que más dinero cuesta. Hay sitios feos que venden, y conviene saber por qué antes de cambiarlos.

## ¿El rediseño afecta el SEO? {#seo}

Puede afectarlo, y casi siempre por el mismo descuido: las direcciones de las páginas cambian y nadie avisa a Google. Si \`/servicios.html\` pasa a ser \`/servicios\`, hay que crear una redirección permanente (301 o 308) de la vieja a la nueva. Sin ella, quien llegue desde Google verá un error.

La documentación de Google da cuatro pautas útiles:

1. Haz una lista de las direcciones actuales, empezando por las más importantes del sitemap y de tus estadísticas.
2. Redirige cada una directo a su equivalente. Evita cadenas; Google sugiere no pasar de tres saltos.
3. Mantén las redirecciones todo el tiempo posible, en general **un año como mínimo**.
4. Ten paciencia: en un sitio mediano, pueden pasar unas semanas o más antes de que aparezcan las direcciones nuevas.

Lo más seguro es no cambiar las direcciones que ya funcionan. Un diseño nuevo no necesita URL nuevas. Si después del cambio tu sitio desaparece, revisa [por qué una web no aparece en Google](/blog/por-que-mi-pagina-web-no-aparece-en-google); el culpable frecuente es una etiqueta noindex que se quedó de la versión de prueba.

:::warn Haz una copia antes
Guarda una copia completa del sitio viejo, con textos, imágenes y base de datos, antes de publicar el nuevo. Siempre aparece alguien preguntando por un documento que estaba en una página que nadie recordaba.
:::

## ¿Cuánto tarda un rediseño? {#tiempo}

En los proyectos que hacemos, entre 7 y 12 días una landing, de 15 a 25 un sitio corporativo y de 25 a 40 una tienda. El plazo corre desde que tenemos el contenido.

Con [Estrella de David](/proyectos/estrella-de-david), transporte turístico en Lima, el rediseño completo tomó unas 3 semanas: 5 páginas pensadas para cotizar, y el PageSpeed en móvil subió de 38 a 98. En [GMX Gaming](/proyectos/gmx-gaming) la carga bajó de 4,9 a 0,59 segundos al dejar un WordPress lento. En los dos casos cambió el diseño, pero lo que se notó en el día a día fue la velocidad y tener menos pasos para llegar a un contacto o una inscripción.

Lo que alarga un rediseño es rediscutir los textos cuando el diseño ya está listo. Decide primero qué dice cada página y luego cómo se ve.

:::checklist id="rediseno-web" title="Checklist para rediseñar sin perder clientes"
- Sé qué páginas me traen visitas y contactos hoy
- Tengo la lista completa de direcciones actuales
- Cada dirección vieja se conserva o tiene su redirección
- Tengo acceso al dominio, al hosting y a las estadísticas
- Guardé una copia completa del sitio actual
- Los textos nuevos están aprobados antes de diseñar
- El sitio de prueba no se indexa y el definitivo sí
- Probé formularios, WhatsApp y pagos el día del lanzamiento
- Envié el sitemap nuevo en Search Console
:::

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? ¿Cuál es el error que más tráfico cuesta en un rediseño?
- Cambiar los colores
- *Cambiar las direcciones sin redirigir las anteriores
- Usar menos fotos
= Google y los enlaces de otros sitios siguen apuntando a las direcciones viejas.
? ¿Cuánto tiempo recomienda Google mantener las redirecciones?
- Una semana
- Un mes
- *Lo más posible, en general un año como mínimo
= Así lo indica su guía para mover sitios.
? Tu web es fea, pero recibe contactos cada semana. ¿Qué haces primero?
- La borro y empiezo de cero
- *Mido de qué páginas llegan antes de cambiar algo
- Compro otra plantilla
= Necesitas saber qué funciona para conservarlo en el sitio nuevo.
:::

## ¿Cómo te ayuda K&T Code con tu rediseño? {#k-t-code}

Revisamos tu sitio actual, te decimos si vale la pena rehacerlo o basta con ajustarlo, y nos encargamos de las redirecciones y de la migración. Trabajamos en remoto con negocios de Latinoamérica y Estados Unidos.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Rehacer una página de campaña | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Rehacer una tienda lenta | [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Rehacer el sitio de la empresa | [Diseño web corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| Conservar o recuperar posiciones | [SEO técnico](/servicios/seo-tecnico) | Según alcance |

Compara en [precios](/precios) con tu moneda, mira [lo que costaron 26 proyectos reales](/blog/cuanto-cuesta-una-pagina-web-datos-reales) y calcula [cuánto te cuesta una página lenta](/blog/costo-oculto-pagina-web-lenta) antes de decidir.

::cta Quiero que revisen mi sitio | Hola K&T Code, leí la guía de rediseño de página web y quiero saber si conviene rehacer la mía. Mi sitio es: | diseno-web-corporativo

## Conclusión {#conclusion}

Mide, conserva lo que ya funciona y redirige todo lo que cambie. El diseño es la parte visible; las direcciones, el contenido y la velocidad deciden si el rediseño te trae más clientes o te los quita. Si quieres una segunda opinión sobre tu sitio, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta rediseñar una página web?", a: "Parecido a construir una nueva del mismo tipo. En K&T Code parte desde $450.000 COP para una landing, $1.300.000 COP para una tienda virtual y $2.500.000 COP para un sitio corporativo. Migrar muchas páginas o datos de clientes sube el precio." },
    { q: "¿Pierdo mi posición en Google si rediseño la web?", a: "No tienes por qué, si conservas las direcciones o rediriges cada una a su equivalente y mantienes el contenido que ya posiciona. Aun así es normal ver movimientos durante unas semanas." },
    { q: "¿Cuánto tarda el rediseño de una página web?", a: "En K&T Code, de 7 a 12 días para una landing, de 15 a 25 para un sitio corporativo y de 25 a 40 para una tienda, contados desde que tenemos textos y fotos." },
    { q: "¿Cada cuánto hay que rediseñar una página web?", a: "No hay un plazo fijo. Hazlo cuando el sitio sea lento, no funcione bien en celular, no lo puedas editar o ya no describa lo que vendes. Si eso no pasa, con mantenimiento y ajustes basta." },
  ],
  sources: [
    { title: "Google Search Central: mover un sitio con cambios de URL", url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" },
    { title: "Google Search Central: redirecciones y la Búsqueda", url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects" },
  ],
};

export default post;
