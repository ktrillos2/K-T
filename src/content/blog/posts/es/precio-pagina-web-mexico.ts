import type { MdPost } from "../../markdown";
import { planById } from "@/lib/pricing";

/**
 * Fuera de Colombia la tarifa es fija en dólares (pricing.ts). Va escrita en el texto para que también la lea Google;
 * los pesos mexicanos son aproximados: al cambiar MXN_PER_USD, actualizar la fecha de la tabla de precios.
 */
const MXN_PER_USD = 20;
type FixedPlan = "landing" | "tienda" | "software";
const usd = (id: FixedPlan) => `$${planById(id).usd!.toLocaleString("en-US")} USD`;
const mxn = (id: FixedPlan) => `$${(planById(id).usd! * MXN_PER_USD).toLocaleString("en-US")} MXN`;

const post: MdPost = {
  tldr: [
    `Una página web en México cuesta desde ${usd("landing")} (unos ${mxn("landing")}) si es una landing page y desde ${usd("tienda")} (unos ${mxn("tienda")}) si es una tienda en línea, con las tarifas de K&T Code. El sitio corporativo se cotiza.`,
    "Lo que más mueve el precio es lo que el sitio tiene que conectar: pagos, facturación CFDI, WhatsApp o inventario.",
    "Aparte del desarrollo, presupuesta dominio .mx o .com, hosting, comisiones de cobro (tarjeta, OXXO, SPEI) y mantenimiento.",
    "Una cotización seria dice qué incluye, en cuántas semanas se entrega, quién es dueño del código y del dominio, y cuánto cuesta mantener el sitio.",
  ],
  md: `
Por algo que en ambos casos se llama «página web» puedes recibir una cotización de 3,000 pesos y otra de 150,000. Casi siempre es porque una habla de una sola página con WhatsApp y la otra de un sitio con pagos, facturación y panel propio. Aquí tienes nuestros precios, lo que se paga aparte y cómo comparar propuestas.

## ¿Cuánto cuesta una página web en México? {#precios}

Una página web en México cuesta desde ${usd("landing")} (unos ${mxn("landing")}) si es una landing page y desde ${usd("tienda")} (unos ${mxn("tienda")}) si es una tienda en línea, según las tarifas de K&T Code. El software a medida parte de ${usd("software")} y el sitio corporativo se cotiza. Dominio, hosting y comisiones van aparte.

Tabla: Precios de partida de K&T Code para México. Pesos aproximados, con el dólar a unos ${MXN_PER_USD} pesos (29 de diciembre de 2026).
| Tipo de sitio | En pesos mexicanos | En dólares | Entrega típica | Para quién |
|---|---|---|---|---|
| [Landing page](/servicios/landing-pages) | ${mxn("landing")} | ${usd("landing")} | 7 a 12 días | Un servicio o campaña que busca contactos |
| [Tienda en línea](/servicios/tiendas-virtuales) | ${mxn("tienda")} | ${usd("tienda")} | 25 a 40 días | Vender productos con carrito y pago |
| [Sitio corporativo](/servicios/diseno-web-corporativo) | Se cotiza | Se cotiza | 15 a 25 días | Empresas con varias áreas, sedes o servicios |
| [Software a medida](/servicios/software-a-medida) | ${mxn("software")} | ${usd("software")} | Según alcance | Procesos propios, paneles e integraciones |

La tarifa está fijada en dólares, así que el valor en pesos se mueve con el tipo de cambio. En [precios](/precios) eliges México y lo ves con la tasa del día. No publicamos un «precio promedio en México» porque no encontramos una fuente oficial que lo mida.

::cta Cotizar mi página web en México | Hola K&T Code, leí la guía de precios de página web en México y quiero cotizar mi proyecto. | landing-pages

## ¿Cuánto cuesta una página web sencilla? {#sencilla}

Una página web sencilla, de una sola página con tus servicios, fotos, formulario y botón de WhatsApp, cuesta desde ${usd("landing")} con K&T Code, unos ${mxn("landing")}. Se entrega en 7 a 12 días si ya tienes los textos y las imágenes. No incluye carrito ni pagos en línea: para eso necesitas una tienda.

Le sirve a un consultorio, un taller o un despacho que cierra sus ventas platicando con el cliente. Si más adelante quieres cobrar en línea, puedes crecer desde ahí. Calcula tu caso:

::widget price-calculator

## ¿Por qué cambia tanto el precio de una página web? {#que-define}

Del alcance. Un diseñador puede cobrar poco por una página de una sola sección con WhatsApp, y una agencia puede cobrar mucho por un sitio con tienda, facturación y panel propio. Las dos cifras pueden ser justas.

Tabla: Lo que más mueve una cotización.
| Factor | Qué cambia en la práctica |
|---|---|
| Tipo de sitio | Una landing de una sección no se cotiza igual que una tienda con 300 productos |
| Diseño | Plantilla ajustada o diseño propio hecho para tu marca |
| Integraciones | Mercado Pago, Stripe, OXXO, SPEI, CFDI, CRM, inventario |
| Contenido | Si tú entregas textos y fotos o hay que producirlos |
| Idiomas | Un sitio en español e inglés duplica textos y páginas para Google |
| Mantenimiento | Respaldos, actualizaciones y soporte después de publicar |

Lo que menos influye, aunque mucha gente lo cree, es el número de colores o animaciones. Lo que más pesa son las integraciones: conectar la facturación o el inventario de tu negocio toma más horas que cualquier detalle visual.

## ¿Qué costos se suman al desarrollo? {#costos-extra}

Cuatro, casi siempre. Pregunta por cada uno antes de firmar.

- **Dominio.** Puedes usar \`.mx\`, \`.com.mx\` o \`.com\`. Se renueva cada año; revisa el precio vigente con el registrador. Que quede registrado a tu nombre, no al del proveedor.
- **Hosting.** Una landing o un sitio rápido hecho en Next.js puede vivir en planes de bajo costo; una tienda con mucho tráfico necesita más. Te lo explicamos en [qué es un dominio web y cómo elegirlo](/blog/que-es-un-dominio-web-como-elegir).
- **Cobros.** En México mucha gente no paga con tarjeta. Conviene ofrecer pago en efectivo en OXXO y transferencia SPEI además de tarjeta, por medio de Mercado Pago, Stripe u otra pasarela. Cada una cobra su comisión; revisa la tarifa vigente en su página.
- **Facturación.** Si vendes en línea, tus clientes te pueden pedir factura. Abajo te contamos cuándo vale la pena conectarla a la tienda.

Y si tu sitio tiene formularios, necesitas un aviso de privacidad. México publicó una nueva Ley Federal de Protección de Datos Personales en Posesión de los Particulares en el DOF el 20 de marzo de 2025, así que si tu aviso es viejo, revísalo con tu asesor.

:::warn El «todo incluido» que luego no es tuyo
Hemos recibido proyectos donde el dominio estaba a nombre de la agencia anterior y el cliente no tenía acceso al código. Recuperarlo tomó semanas. Pide por escrito que el dominio, el hosting y el código quedan a tu nombre.
:::

## ¿Necesito conectar la facturación CFDI a mi tienda? {#cfdi}

No desde el primer día. Las ventas en línea se facturan igual que las demás, con CFDI 4.0, pero puedes emitir las facturas aparte. El SAT tiene un servicio gratuito para generarlas: una persona física puede sellarlas con su e.firma y una empresa necesita un Certificado de Sello Digital.

Con pocas ventas a la semana, empieza así y ahorra esa integración. Lo que sí conviene desde el inicio es pedir en el proceso de compra los datos que exige la factura: RFC, nombre o razón social, régimen fiscal, código postal y uso del CFDI. Cuando facturar te quite horas, conectamos la tienda con tu sistema. Tu contador te confirma qué te toca según tu régimen.

## ¿Qué páginas web ha hecho K&T Code en México? {#experiencia}

Dos proyectos publicados, y los dos se pueden visitar: la plataforma de torneos de GMX Gaming y el sitio de Brambila's Inmobiliaria, en Jalisco.

Para [GMX Gaming](/proyectos/gmx-gaming), una plataforma de torneos de videojuegos en México, reemplazamos un WordPress lento por una plataforma a medida con inscripción automática de jugadores, brackets y panel de administración. Fueron 8 páginas en unas 4 semanas, y la carga pasó de 4,9 a 0,59 segundos (PageSpeed de 38 a 98). Lo mencionamos porque es el caso típico: el cliente no llegó pidiendo «una web», llegó porque la que tenía se caía en días de torneo.

[Brambila's Inmobiliaria](/proyectos/brambila-inmobiliaria) necesitaba publicar propiedades sin depender de un programador. Tiene un sistema para gestionarlas, fichas técnicas que se generan solas, filtros que no recargan la página y vista previa al compartir por WhatsApp. También fueron 8 páginas en unas 4 semanas, y su PageSpeed pasó de 41 a 96.

En la primera llamada, lo que más nos preguntan desde México es si podemos cobrar en pesos y si la diferencia de horario complica algo. Cobramos en tu moneda, y Colombia va solo una hora adelante de Ciudad de México, así que las reuniones caen en tu horario laboral. Lo que más retrasa un proyecto no es la programación: son los textos y las fotos. Si los tienes listos antes de empezar, una landing sale en menos de dos semanas.

:::checklist id="cotizacion-mexico" title="Qué debe decir tu cotización de página web en México"
- Tipo de sitio y cuántas páginas o secciones incluye
- Cuántas rondas de cambios de diseño entran en el precio
- Quién escribe los textos y quién consigue las fotos
- Qué pagos integra (tarjeta, OXXO, SPEI) y si conecta con la facturación CFDI
- Dominio y hosting a tu nombre, con su costo de renovación
- Propiedad del código y acceso al panel
- Plazo de entrega por etapas y forma de pago
- Costo y alcance del mantenimiento mensual
:::

Para darte un precio cerrado nos basta con saber qué vendes y en qué ciudad, si quieres que te escriban o que te paguen en línea, cuántos productos o servicios tienes y para cuándo lo necesitas.

## ¿Plantilla, freelancer, agencia o a medida? {#opciones}

Si apenas vas a validar una idea, un constructor como Wix o una landing sencilla basta. Si vendes en línea o dependes de Google para conseguir clientes, te conviene un sitio rápido hecho para tu negocio. Entre freelancer y agencia, la diferencia está en quién responde si algo falla dentro de seis meses; lo comparamos en [agencia vs. freelance](/blog/agencia-vs-freelance-desarrollo-web). Si dudas entre una landing y una tienda, lee [landing page vs. tienda virtual](/blog/landing-page-vs-tienda-virtual), y para ver cómo cambian los precios entre países, [cuánto cuesta una página web en Latinoamérica](/blog/cuanto-cuesta-una-pagina-web-latinoamerica).

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? ¿Qué suele encarecer más una página web?
- La cantidad de colores
- *Las integraciones, como pagos, facturación o inventario
- El tamaño del logo
= Conectar sistemas toma más horas que los detalles visuales.
? Si vendes en México, ¿qué medios de pago conviene ofrecer además de tarjeta?
- Solo cheque
- *Efectivo en OXXO y transferencia SPEI
- Ninguno, basta con la tarjeta
= Muchos compradores en México no usan tarjeta en línea; OXXO y SPEI cubren a ese público.
? ¿Qué debe quedar a tu nombre al terminar el proyecto?
- Nada, el proveedor lo administra
- Solo el logo
- *El dominio, el hosting y el código
= Si no son tuyos, cambiar de proveedor después puede tomar semanas.
:::

## ¿Cómo te ayuda K&T Code con tu página web en México? {#k-t-code}

Trabajamos en remoto con empresas de Ciudad de México, Guadalajara, Monterrey y el resto del país. Cotizamos por escrito, entregamos por etapas y todo queda a tu nombre.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Recibir contactos por WhatsApp para tu servicio | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Vender con tarjeta, OXXO o SPEI | [Tienda en línea](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Sitio de empresa con varias áreas o sedes | [Diseño web corporativo](/servicios/diseno-web-corporativo) | Se cotiza |
| Llevar clientes a tu web con anuncios | [Administración de Ads](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / mes |

Mira todos los valores en [precios](/precios) (eliges México y ves pesos mexicanos), la guía de [cuánto cuesta una página web en Colombia](/blog/cuanto-cuesta-una-pagina-web-en-colombia) como referencia de nuestra estructura de valores y nuestra página de [desarrollo web en México](/desarrollo-web-mexico).

## Conclusión {#conclusion}

El precio de una página web en México depende de lo que tiene que hacer por tu negocio. Si buscas contactos, presupuesta desde ${usd("landing")}; si vas a vender en línea, desde ${usd("tienda")}. Después suma dominio, hosting, cobros, facturación y mantenimiento, y exige que todo quede a tu nombre. Si quieres una cifra concreta para tu caso, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta una página web en México?", a: `En K&T Code, una landing page cuesta desde ${usd("landing")} (unos ${mxn("landing")}), una tienda en línea desde ${usd("tienda")} (unos ${mxn("tienda")}) y un software a medida desde ${usd("software")}. El sitio corporativo se cotiza según sus secciones. Dominio, hosting y comisiones de cobro van aparte.` },
    { q: "¿Cuánto cuesta una página web sencilla en México?", a: `Desde ${usd("landing")}, unos ${mxn("landing")}, con K&T Code: una sola página con tus servicios, formulario y botón de WhatsApp, lista en 7 a 12 días si ya tienes los textos y las fotos.` },
    { q: "¿Qué costos tiene una página web además del diseño?", a: "Dominio (.mx, .com.mx o .com) que se renueva cada año, hosting, comisiones de las pasarelas de pago, conexión con la facturación CFDI si la necesitas, y mantenimiento mensual, que es opcional." },
    { q: "¿Tengo que conectar mi tienda en línea con la facturación CFDI?", a: "No es necesario para empezar. Puedes emitir las facturas aparte con el servicio gratuito del SAT y conectar la tienda cuando el volumen de ventas lo justifique. Confirma con tu contador qué aplica a tu régimen." },
    { q: "¿Cuánto tarda en hacerse una página web?", a: "En K&T Code una landing toma de 7 a 12 días, un sitio corporativo de 15 a 25 y una tienda en línea de 25 a 40, siempre que los textos y las fotos estén listos al empezar." },
    { q: "¿Pueden hacer mi página web si estoy en México?", a: "Sí. K&T Code trabaja en remoto desde Colombia, que va una hora adelante de Ciudad de México, y cotiza en pesos mexicanos u otra moneda." },
  ],
  sources: [
    { title: "SAT: qué necesito para facturar", url: "https://www.sat.gob.mx/minisitio/Factura/emite_quenecesitoparafacturar.htm" },
    { title: "SAT: Factura electrónica (CFDI 4.0)", url: "https://www.sat.gob.mx/consultas/43968/emite-facturas-electronicas" },
    { title: "Banco de México: SPEI, información", url: "https://www.banxico.org.mx/servicios/spei_-informacion-banco-mex.html" },
    { title: "Cámara de Diputados: Ley Federal de Protección de Datos Personales en Posesión de los Particulares", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf" },
    { title: "Stripe: pagos con OXXO", url: "https://docs.stripe.com/payments/oxxo" },
    { title: "Mercado Pago México: costos", url: "https://www.mercadopago.com.mx/costs-section" },
  ],
};

export default post;
