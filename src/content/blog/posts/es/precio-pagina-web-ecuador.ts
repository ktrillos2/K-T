import type { MdPost } from "../../markdown";
import { planById } from "@/lib/pricing";

/** Ecuador usa el dólar: los precios van en USD en el texto (tomados de pricing.ts) para que también los lea Google. */
const usd = (id: "landing" | "tienda" | "software") => `${planById(id).usd!.toLocaleString("es-CO")} USD`;

const post: MdPost = {
  tldr: [
    `Una página web en Ecuador cuesta desde ${usd("landing")} si es una landing page y desde ${usd("tienda")} si es una tienda virtual, con las tarifas de K&T Code. El software a medida parte de ${usd("software")} y el sitio corporativo se cotiza.`,
    "Aparte del desarrollo se pagan el dominio, el hosting, la comisión de la pasarela y, si quieres, el mantenimiento.",
    "Si vendes en línea debes entregar comprobantes electrónicos del SRI. El Facturador SRI en línea es gratis; los negocios populares del RIMPE no están obligados.",
    "Pide la cotización por escrito: qué incluye, a nombre de quién quedan el dominio y el código, y cuánto cuesta mantener el sitio.",
  ],
  md: `
En Ecuador puedes recibir dos cotizaciones con cientos de dólares de diferencia por algo que ambas llaman «página web». Casi siempre es porque una habla de una sola página con botón de WhatsApp y la otra de una tienda con pagos. Aquí tienes nuestros precios en dólares, lo que se paga aparte y cómo comparar propuestas.

## ¿Cuánto cuesta una página web en Ecuador? {#tipos}

Una página web en Ecuador cuesta desde ${usd("landing")} si es una landing page y desde ${usd("tienda")} si es una tienda virtual con carrito y pago en línea, según las tarifas de K&T Code. Un software a medida parte de ${usd("software")} y un sitio corporativo se cotiza según sus secciones. El dominio, el hosting y las comisiones de cobro van aparte.

Tabla: Precios de partida de K&T Code para Ecuador, en dólares.
| Tipo de sitio | Para quién | Desde | Entrega |
|---|---|---|---|
| [Landing page](/servicios/landing-pages) | Un servicio o campaña que busca contactos por WhatsApp | ${usd("landing")} | 7 a 12 días |
| [Tienda virtual](/servicios/tiendas-virtuales) | Vender productos con carrito y pago en línea | ${usd("tienda")} | 25 a 40 días |
| [Sitio corporativo](/servicios/diseno-web-corporativo) | Empresas con varios servicios, sedes o áreas | Se cotiza | 15 a 25 días |
| [Software a medida](/servicios/software-a-medida) | Reservas, inventario, paneles y procesos propios | ${usd("software")} | Según alcance |

Son valores de partida, los mismos que ves en [precios](/precios) al elegir Ecuador. No publicamos un «promedio del mercado ecuatoriano» porque no encontramos una fuente oficial que lo mida.

::cta Cotizar mi página web en Ecuador | Hola K&T Code, leí la guía de precios de página web en Ecuador y quiero cotizar mi proyecto. | landing-pages

## ¿Por qué cambia tanto el precio de una página web? {#que-define}

Por el alcance. Conectar pagos, inventario o facturación toma más horas que cualquier detalle visual, así que dos sitios que se ven parecidos pueden costar muy distinto.

Tabla: Lo que sube o baja una cotización.
| Factor | Cuesta menos | Cuesta más |
|---|---|---|
| Secciones | Una sola página | Varias páginas por servicio o sede |
| Catálogo | Pocos productos sin variantes | Cientos de referencias con filtros y tallas |
| Integraciones | Botón de WhatsApp y formulario | Pagos, inventario, CRM o facturación |
| Contenido | Entregas textos y fotos listos | Hay que redactar los textos y hacer las fotos |
| Idiomas | Solo español | Español e inglés, común en turismo y exportación |

Un ejemplo de nuestro trabajo en Colombia: [Telas Real](/proyectos/telas-real) tiene más de 850 referencias y necesitó filtros, búsqueda y carga masiva. Una tienda de 20 productos no necesita nada de eso. En [los datos reales de 26 proyectos](/blog/cuanto-cuesta-una-pagina-web-datos-reales) contamos qué subió el precio en cada tipo de sitio.

## ¿Landing page, tienda o sitio corporativo: cuál necesito? {#cual}

Depende de cómo te compran. Si tus clientes preguntan antes de pagar, empieza por una landing con WhatsApp. Si ya saben qué quieren y solo falta cobrar, te conviene la tienda. El sitio corporativo es para cuando tienes varios servicios o un cliente grande va a revisar tu empresa antes de contratarte.

Si dudas entre las dos primeras, empieza por la landing: cuesta menos y te dice si hay demanda. Lo comparamos con más detalle en [landing page vs. tienda virtual](/blog/landing-page-vs-tienda-virtual).

## ¿Qué costos se pagan aparte del desarrollo? {#costos-extra}

Dominio, hosting, comisiones de cobro y mantenimiento. Pide que cada uno aparezca en la cotización con su valor y su fecha de renovación.

- **Dominio:** se renueva cada año. Puedes usar \`.ec\`, \`.com.ec\` o \`.com\`. El precio cambia mucho entre registradores, así que compara también la renovación y no solo el primer año. Aquí te explicamos [cómo elegir un dominio](/blog/que-es-un-dominio-web-como-elegir).
- **Hosting:** se paga cada mes o cada año, según el tamaño y las visitas del sitio.
- **Pasarela de pago:** para cobrar con tarjeta se usan servicios como Payphone o Datafast. Cada uno tiene su comisión; confírmala con ellos antes de fijar tus precios.
- **Mantenimiento:** respaldos, actualizaciones y cambios. Es opcional.

## ¿Necesito factura electrónica para vender en línea en Ecuador? {#sri}

Sí, en la mayoría de los casos. El SRI pide comprobantes electrónicos a todos los contribuyentes, menos a los considerados negocios populares, que pueden seguir con notas de venta impresas. Para emitirlos necesitas una firma electrónica vigente, tu clave de SRI en Línea y un programa que los genere.

Ese programa puede ser gratis. El Facturador SRI en línea no cuesta ni tiene límite de comprobantes, y lo puede usar cualquiera que no sea gran contribuyente. Ojo con la versión de escritorio: el SRI anunció que solo se puede descargar hasta el 31 de diciembre de 2026.

¿Conviene conectar la tienda con la facturación desde el primer día? Si haces pocas ventas, no: factura a mano en la herramienta del SRI y ahorra esa integración. Cuando facturar te quite horas cada semana, ahí sí vale la pena. Tu contador puede confirmarte qué régimen te aplica.

## ¿Qué debe decir la cotización? {#cotizacion}

Todo lo que después sería una discusión: alcance, fechas, dueño del dominio y costo de cada año.

:::checklist id="cotizacion-ecuador" title="Qué debe decir tu cotización de página web en Ecuador"
- Tipo de sitio y número de páginas o secciones
- Qué diseño incluye y cuántas revisiones
- Quién escribe los textos y consigue las fotos
- Integraciones incluidas (pagos, WhatsApp, facturación electrónica)
- Dominio y hosting: quién los contrata y quién es el dueño
- Propiedad del código y del contenido
- Plazo de entrega y forma de pago
- Costo y alcance del mantenimiento mensual
:::

:::warn Cuidado con el precio «todo incluido» sin detalle
Si la cotización no dice quién es dueño del código, qué pasa con el dominio y cuánto cuesta el hosting después del primer año, pregunta antes de firmar. Lo barato puede salir caro si luego no puedes mover tu sitio.
:::

## ¿Plantilla, freelance, agencia o a medida? {#opciones}

Las plantillas y constructores reducen el costo inicial, pero limitan el diseño y el rendimiento. Un freelance puede servir para proyectos acotados; una agencia aporta equipo y proceso; y un desarrollo a medida permite integrar tu operación. Compara en [agencia vs. freelance](/blog/agencia-vs-freelance-desarrollo-web). Para otros países, mira [cuánto cuesta una página web en Latinoamérica](/blog/cuanto-cuesta-una-pagina-web-latinoamerica).

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? ¿Qué es lo primero que cambia el precio de una página web?
- El color del logo
- *El tipo de sitio y sus integraciones
- El día de la semana
= Una landing, una tienda y un sistema a medida tienen alcances y costos muy distintos.
? ¿Qué debe aclarar una cotización además del desarrollo?
- Nada más
- *Dominio, hosting, propiedad del código y mantenimiento
- Solo el color
= Esos costos y derechos afectan lo que pagas después de publicar.
? Si vendes en línea en Ecuador, ¿qué necesitas además de la tienda?
- Solo un logo
- *Una pasarela de pago y, casi siempre, comprobantes electrónicos del SRI
- Nada, se cobra solo
= El cobro y la facturación son parte del proyecto.
:::

## ¿Cómo te ayuda K&T Code en Ecuador? {#k-t-code}

Trabajamos en remoto desde Colombia, que tiene la misma hora que Ecuador continental, así que las reuniones por videollamada caen en tu jornada. Todavía no tenemos un proyecto de Ecuador publicado en el [portafolio](/proyectos); lo que sí puedes revisar son sitios en línea de otros países, como el marketplace de [Auto Saldo](/proyectos/autos-saldo) en Perú.

Para darte un precio cerrado nos basta con esto por WhatsApp:

- Qué vendes y en qué ciudad
- Si quieres que te escriban o que te paguen en línea
- Cuántos productos o servicios tienes
- Un sitio que te guste y para cuándo lo necesitas

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Captar contactos para un servicio | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Vender con carrito y pago en línea | [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Llevar clientes a tu web con anuncios | [Administración de Ads](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / mes |
| Rapidez, respaldos y soporte continuo | [Mantenimiento web](/servicios/mantenimiento-web) | Según alcance |

Conoce también nuestra página de [desarrollo web en Ecuador](/desarrollo-web-ecuador).

## Conclusión {#conclusion}

Si buscas contactos, presupuesta desde ${usd("landing")}; si vas a vender en línea, desde ${usd("tienda")}. Suma dominio, hosting y comisiones, y revisa con tu contador cómo vas a facturar. Si quieres una cifra cerrada para tu caso, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta una página web en Ecuador?", a: `En K&T Code, una landing page cuesta desde ${usd("landing")}, una tienda virtual desde ${usd("tienda")} y un software a medida desde ${usd("software")}. El sitio corporativo se cotiza según sus secciones. Dominio, hosting y comisiones de cobro van aparte.` },
    { q: "¿Cuánto tarda en hacerse una página web?", a: "En K&T Code, una landing page toma de 7 a 12 días, un sitio corporativo de 15 a 25 y una tienda virtual de 25 a 40, siempre que los textos y las fotos estén listos al empezar." },
    { q: "¿Qué costos se suman además del desarrollo?", a: "Dominio y hosting, que se renuevan; la comisión de la pasarela de pago si cobras en línea; y el mantenimiento, que es opcional." },
    { q: "¿Es obligatoria la factura electrónica si vendo por internet en Ecuador?", a: "Sí para la mayoría de contribuyentes. El SRI exceptúa a los negocios populares, que pueden seguir con notas de venta. El Facturador SRI en línea es gratuito, pero necesitas una firma electrónica vigente." },
    { q: "¿Pueden trabajar conmigo si estoy en Ecuador?", a: "Sí. K&T Code trabaja en remoto desde Colombia, que tiene la misma hora que Ecuador continental, y cotiza en dólares." },
    { q: "¿Qué pasarelas de pago puedo usar en mi tienda online en Ecuador?", a: "Se suelen integrar servicios como Payphone o Datafast. Cada uno tiene sus condiciones, que debes confirmar con el proveedor." },
  ],
  sources: [
    { title: "Servicio de Rentas Internas (SRI): facturación electrónica", url: "https://www.sri.gob.ec/facturacion-electronica" },
    { title: "SRI: Facturador SRI en línea", url: "https://www.sri.gob.ec/facturador-sri" },
    { title: "NIC.EC: dominios .ec", url: "https://www.nic.ec" },
    { title: "Payphone", url: "https://www.payphone.app" },
    { title: "Datafast", url: "https://www.datafast.com.ec" },
  ],
};

export default post;
