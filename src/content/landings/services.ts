import type { Landing } from "./types";
import { planById } from "@/lib/pricing";

const S = (slug: string) => `/servicios/${slug}`;
// Headless pertenece al plan Tienda; el texto y el Offer comparten el catálogo.
const headlessPlan = planById("tienda");
const headlessCop = `$${headlessPlan.from.toLocaleString("es-CO")} COP`;
const headlessUsd = `${headlessPlan.usd} USD`;

export const SERVICES: Landing[] = [
  {
    kind: "servicio",
    slug: "landing-pages",
    updated: "2026-12-22",
    path: S("landing-pages"),
    color: "red",
    plan: "landing",
    serviceType: "Diseño y desarrollo de landing pages",
    projects: ["aerolinea-santander", "causalidad-dinamica", "gmx-gaming"],
    posts: ["que-es-una-landing-page-y-para-que-sirve", "landing-page-vs-tienda-virtual", "cuanto-cuesta-una-pagina-web-en-colombia"],
    related: [S("tiendas-virtuales"), S("diseno-web-corporativo")],
    copy: {
      es: {
        title: "Landing page en Colombia desde $450.000: diseño a la medida",
        description: "Diseñamos landing pages a la medida para campañas y captación de clientes: diseño único, carga en menos de un segundo y WhatsApp integrado. Desde $450.000 COP, entrega en 7 a 12 días.",
        eyebrow: "servicios · landing pages",
        h1: "Landing pages que convierten visitas en clientes",
        lead: "Una landing page es una página web sencilla, de una sola página, enfocada en un solo objetivo: que el visitante te escriba, se registre o compre. En K&T Code la diseñamos desde cero para tu marca y tu campaña, carga en menos de un segundo y conecta directo con tu WhatsApp. Desde $450.000 COP, lista en 7 a 12 días.",
        facts: [["Desde", "$450.000 COP"], ["Entrega", "7 a 12 días"], ["Secciones", "Hasta 5"], ["Velocidad", "Menos de 1 s"]],
        includesTitle: "¿Qué incluye una landing page?",
        includes: [
          { t: "Diseño único", d: "Pensado para tu cliente ideal y tu campaña, no una plantilla reciclada." },
          { t: "Hasta 5 secciones", d: "Portada, beneficios, prueba social, preguntas frecuentes y llamado a la acción." },
          { t: "WhatsApp y formulario", d: "Cada visita puede convertirse en conversación, con el mensaje ya escrito." },
          { t: "SEO inicial", d: "Títulos, descripción, datos estructurados y una estructura que Google entiende." },
          { t: "Dominio y SSL", d: "Te asesoramos con el dominio a nombre de tu empresa y lo dejamos seguro." },
          { t: "Medición", d: "Listo para conectar tus píxeles de Meta y Google y medir la campaña." },
        ],
        forWhoTitle: "¿Para quién es una landing page?",
        forWho: ["Campañas en Meta Ads o Google Ads", "Lanzamientos de productos o servicios", "Profesionales que necesitan presencia rápida", "Validar una idea antes de invertir en un sitio completo"],
        body: `## ¿Cuánto cuesta una landing page en Colombia? {#precios}

En K&T Code una landing page a la medida cuesta desde {{cop:450000}}, en un pago único. Las que hemos entregado costaron entre $450.000 y $900.000 COP. El precio incluye diseño propio, hasta 5 secciones, botón de WhatsApp, formulario y SEO inicial. El dominio y el hosting se pagan aparte y quedan a tu nombre.

Tabla: Qué pagas al hacer una landing page con K&T Code (2026).
| Concepto | Costo estimado | Frecuencia |
|---|---|---|
| Diseño y desarrollo de la landing | Desde {{cop:450000}} | Una sola vez: 50% al iniciar y 50% al entregar |
| WhatsApp, formulario y SEO inicial | Incluidos | – |
| Dominio .com, .co o .com.co | $60.000 – $120.000 COP | Anual |
| Hosting en red global | USD 0 – 20 al mes | Mensual |
| Pauta en Meta o Google | La defines tú | Solo si haces campañas |

El precio sube cuando la página necesita más secciones, animaciones hechas a la medida, otro idioma o conexión con un CRM o una pasarela de pagos.

## ¿Qué landing pages ha hecho K&T Code? {#casos}

Dos ejemplos publicados, los dos de Bogotá:

- [Aerolínea Santander](/proyectos/aerolinea-santander): transporte aéreo regional. Una sola página con la flota, los destinos y botones hacia los canales de contacto. Tomó 4 semanas.
- [Causalidad Dinámica](/proyectos/causalidad-dinamica): el libro y la marca personal de su autor. Pasó de 55 a 99 en PageSpeed y su contenido principal aparece en 0,58 segundos. Tomó 3 semanas.

Las dos llevan animaciones y un recorrido visual hechos para esa marca, que piden más semanas de trabajo. Los 7 a 12 días de entrega son para una landing de hasta 5 secciones, contados desde que tenemos tus textos y fotos.

## ¿Landing page o página web completa? {#landing-o-pagina-web}

Elige una landing page si vendes un solo servicio, vas a pagar anuncios o quieres probar una idea con poco presupuesto. Elige una página web completa si tienes varios servicios, quieres aparecer en Google por cada uno o tus clientes necesitan conocer la empresa antes de escribirte. Si vas a vender un catálogo con pago en línea, necesitas una tienda.

Tabla: Landing page, sitio corporativo y tienda virtual.
| | Landing page | Sitio corporativo | Tienda virtual |
|---|---|---|---|
| Precio de partida | {{cop:450000}} | {{cop:2500000}} | {{cop:1300000}} |
| Entrega | 7 a 12 días | 15 a 25 días | 25 a 40 días |
| Tamaño | Una página | Varias páginas | Catálogo y carrito |
| Sirve para | Anuncios y contactos por WhatsApp | Mostrar la empresa y salir en Google | Vender y cobrar en línea |

Mira en detalle el [sitio corporativo](/servicios/diseno-web-corporativo) y la [tienda virtual](/servicios/tiendas-virtuales). Si vas a pautar, también podemos encargarnos de la [administración de tus anuncios](/servicios/administracion-de-ads).

## ¿Qué necesito para empezar mi landing page? {#que-necesito}

- Una frase con lo que vendes y a quién.
- Tu logo y 3 a 6 fotos propias del producto, el equipo o tu trabajo.
- El número de WhatsApp o el correo donde quieres recibir los contactos.
- Las preguntas que más te hacen tus clientes antes de comprar.

Si no tienes los textos listos, escríbenos igual: con esas respuestas armamos juntos la estructura.`,
        faqs: [
          { q: "¿Cuánto cuesta una landing page en Colombia?", a: "En K&T Code una landing page a la medida parte de $450.000 COP, en pago único, e incluye diseño propio, hasta 5 secciones, WhatsApp, formulario y SEO inicial. Las que hemos entregado costaron entre $450.000 y $900.000 COP. El dominio y el hosting se pagan aparte." },
          { q: "¿Cuánto tarda en estar lista una landing page?", a: "Entre 7 y 12 días desde que tenemos los textos y el material de tu marca. Con animaciones a la medida puede tomar de 3 a 4 semanas." },
          { q: "¿Necesito una landing page o una página web completa?", a: "Una landing page alcanza si vendes un solo servicio o vas a pagar anuncios. Si tienes varios servicios y quieres salir en Google por cada uno, conviene un sitio corporativo, desde $2.500.000 COP." },
          { q: "¿Puedo convertirla después en un sitio completo?", a: "Sí. Como el código es propio, se pueden agregar páginas, blog o tienda sin rehacerla." },
          { q: "¿Sirve para pauta en Meta y Google?", a: "Sí, es su uso principal. Carga rápido, tiene un solo objetivo y queda lista para medir conversiones." },
        ],
        keywords: ["landing page", "página de aterrizaje", "landing page Colombia", "diseño de landing page"],
      },
      en: {
        title: "Custom landing pages that convert",
        description: "We design custom landing pages for campaigns and lead generation: unique design, sub-second loading and WhatsApp built in. From 200 USD, delivered in 7 to 12 days.",
        eyebrow: "services · landing pages",
        h1: "Landing pages that turn visits into customers",
        lead: "A landing page is a simple, single-page website focused on one goal: getting the visitor to message you, sign up or buy. At K&T Code we design it from scratch for your brand and campaign, it loads in under a second and connects straight to your WhatsApp. From 200 USD, ready in 7 to 12 days.",
        facts: [["From", "200 USD"], ["Delivery", "7 to 12 days"], ["Sections", "Up to 5"], ["Speed", "Under 1 s"]],
        includesTitle: "What's included in a landing page?",
        includes: [
          { t: "Unique design", d: "Built for your ideal customer and campaign, not a recycled template." },
          { t: "Up to 5 sections", d: "Hero, benefits, social proof, FAQ and call to action." },
          { t: "WhatsApp and form", d: "Every visit can become a conversation, with the message already written." },
          { t: "Initial SEO", d: "Titles, description, structured data and a structure Google understands." },
          { t: "Domain and SSL", d: "We help you get a domain in your company's name and secure it." },
          { t: "Tracking", d: "Ready to connect your Meta and Google pixels and measure the campaign." },
        ],
        forWhoTitle: "Who is a landing page for?",
        forWho: ["Meta Ads or Google Ads campaigns", "Product or service launches", "Professionals who need a fast presence", "Validating an idea before a full website"],
        faqs: [
          { q: "How much does a landing page cost?", a: "At K&T Code a custom landing page starts at 200 USD and includes unique design, up to 5 sections, WhatsApp, form and initial SEO." },
          { q: "How long does it take?", a: "7 to 12 days once we have your copy and brand assets." },
          { q: "Can it become a full website later?", a: "Yes. Since the code is yours, pages, a blog or a store can be added without rebuilding it." },
        ],
        keywords: ["landing page", "custom landing page", "landing page design"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "tiendas-virtuales",
    updated: "2026-12-23",
    path: S("tiendas-virtuales"),
    color: "yellow",
    plan: "tienda",
    serviceType: "Desarrollo de tiendas virtuales",
    projects: ["telas-real", "motofox", "traum-drop", "eccodotaciones", "eklipse-home-textil", "occ-partes"],
    posts: ["cuanto-cuesta-una-tienda-virtual-en-colombia-2026", "wompi-vs-mercado-pago-vs-payu-colombia", "como-crear-una-tienda-online-desde-cero", "shopify-vs-woocommerce-colombia"],
    related: [S("woocommerce-headless"), S("landing-pages")],
    copy: {
      es: {
        title: "Tiendas virtuales a la medida en Colombia con PSE y Nequi",
        description: "Desarrollamos tiendas virtuales a la medida con Wompi, Bold o PayU, catálogo autogestionable, envíos nacionales y pedidos por WhatsApp. Sin comisión de plataforma. Desde $1.300.000 COP.",
        eyebrow: "servicios · tiendas virtuales",
        h1: "Tiendas virtuales que venden mientras duermes",
        lead: "Una tienda virtual es una página web donde tus clientes ven tus productos, los agregan al carrito y pagan en línea. Hecha a la medida, te permite vender en línea las 24 horas con los medios de pago que usan los colombianos: PSE, Nequi y tarjetas. En K&T Code la construimos con tu catálogo, pasarelas como Wompi, Bold o PayU y un panel para gestionar pedidos, sin comisiones de plataforma por cada venta. Desde $1.300.000 COP.",
        facts: [["Desde", "$1.300.000 COP"], ["Entrega", "25 a 40 días"], ["Pagos", "PSE, Nequi, tarjetas"], ["Comisión de plataforma", "0%"]],
        includesTitle: "¿Qué incluye tu tienda virtual?",
        includes: [
          { t: "Catálogo autogestionable", d: "Categorías, variantes, fotos y precios que actualizas tú mismo." },
          { t: "Pasarelas colombianas", d: "Wompi, Bold o PayU con PSE, Nequi y tarjetas, con confirmación automática." },
          { t: "Carrito y checkout corto", d: "Menos pasos para pagar, también en el celular." },
          { t: "Envíos nacionales", d: "Tarifas por ciudad y zona, o integración con transportadoras." },
          { t: "Pedidos por WhatsApp", d: "Para clientes que prefieren confirmar con un asesor." },
          { t: "SEO de producto", d: "Fichas indexables con datos de precio y disponibilidad para Google." },
        ],
        forWhoTitle: "¿Para quién es una tienda virtual?",
        forWho: ["Marcas de moda, hogar, tecnología o alimentos", "Distribuidores y mayoristas con catálogos grandes", "Negocios que hoy venden solo por Instagram o WhatsApp", "Tiendas en plataformas con comisiones que quieren independizarse"],
        body: `## ¿Cuánto cuesta una tienda virtual a la medida en Colombia? {#precios}

En K&T Code una tienda virtual a la medida cuesta desde {{cop:1300000}}, en un solo pago, y se entrega en 25 a 40 días desde que tenemos tus productos, fotos y textos. El precio incluye el diseño, el catálogo, el carrito, la integración de la pasarela de pagos y el panel para gestionar pedidos. Además de eso, una tienda tiene tres costos que pagas directo y quedan a tu nombre:

Tabla: Costos de tener una tienda virtual a la medida en Colombia (2026).
| Concepto | Costo estimado | Frecuencia |
|---|---|---|
| Desarrollo de la tienda (K&T Code) | Desde {{cop:1300000}} | Pago único |
| Integración de Wompi, Bold o PayU | Incluida en el desarrollo | Pago único |
| Dominio .com, .co o .com.co | $60.000 – $120.000 COP | Anual |
| Hosting en red global | USD 0 – 20 al mes | Mensual |
| Comisión de la pasarela | Aprox. 2,65% – 2,99% + un valor fijo por transacción | Por venta |

**K&T Code no cobra comisión por tus ventas.** La única comisión por venta es la de la pasarela de pagos. Comparamos las tarifas en [comisiones de Wompi, Mercado Pago y PayU](/blog/wompi-vs-mercado-pago-vs-payu-colombia).

Si ya tienes una tienda en WooCommerce o Shopify y el problema es que carga lento, no hay que empezar de cero: mira [qué es headless commerce y cuándo conviene](/servicios/woocommerce-headless#que-es).

## ¿Qué tiendas virtuales ha hecho K&T Code? {#casos}

K&T Code ha publicado siete tiendas y catálogos en línea para empresas de Colombia, de sectores como telas, accesorios para moto, moda, cortinas y repuestos. Las siete costaron entre $1.300.000 y $1.650.000 COP, sin contar dominio, hosting ni comisiones de la pasarela. Estas son cinco de ellas:

- [Telas Real](/proyectos/telas-real), Medellín: catálogo mayorista con más de 850 referencias, filtros por composición y color, y cotización por WhatsApp. Reemplazó un WordPress lento y pasó de 32 a 97 en PageSpeed.
- [Motofox](/proyectos/motofox), Bogotá: accesorios para motociclistas, con búsqueda instantánea y una compra de pocos pasos.
- [Eccodotaciones](/proyectos/eccodotaciones): equipos de protección para empresas en cinco áreas, con pasarela de pagos y gestor de inventario.
- [Eklipse Home Textil](/proyectos/eklipse-home-textil), Chía: cortinas en un catálogo visual sin carrito, que lleva a cada interesado con un asesor por WhatsApp.
- [OCC Partes](/proyectos/occ-partes), Bogotá: repuestos para maquinaria Volvo, con buscador por referencia y solicitud de cotización.

## ¿Tienda con pago en línea o catálogo con WhatsApp? {#pago-o-catalogo}

Elige una tienda con pago en línea si tus precios son fijos y el cliente puede decidir sin hablar contigo. Elige un catálogo con WhatsApp si vendes por mayor, a la medida o con precios que cambian según la cantidad. También puedes tener los dos: carrito para el público y cotización para mayoristas.

Tabla: Cuándo conviene una tienda con pago en línea y cuándo un catálogo con pedidos por WhatsApp.
| | Tienda con pago en línea | Catálogo con WhatsApp |
|---|---|---|
| Precio del producto | Fijo y visible | Depende de cantidad, medidas o cliente |
| Quién cierra la venta | El cliente, a cualquier hora | Un asesor, en horario de atención |
| Cómo te pagan | PSE, Nequi o tarjeta | Lo acuerdas en el chat |
| Comisión de pasarela | Sí, por cada venta | No, si te pagan por fuera de una pasarela |
| Ejemplo nuestro | Motofox | Telas Real y Eklipse Home Textil |

Si dudas, revisa tus últimos pedidos por WhatsApp. Cuando casi todos terminan en «¿cuánto vale y cómo pago?», el pago en línea te quita ese trabajo. Cuando cada uno necesita una cotización distinta, empieza por el catálogo.

## Tienda a la medida vs. Shopify vs. vender solo por Instagram o WhatsApp {#comparativa}

Tabla: Diferencias entre una tienda virtual a la medida, una tienda en Shopify y vender solo por redes sociales.
| | Tienda a la medida | Shopify | Solo Instagram o WhatsApp |
|---|---|---|---|
| Costo fijo mensual | Solo hosting (USD 0 – 20) | Desde USD 39 hasta USD 399 | Ninguno |
| Comisión de plataforma por venta | 0% | Entre 0,6% y 2% con pasarela externa, según el plan | 0% |
| Pagos en línea | PSE, Nequi y tarjetas con confirmación automática | Con pasarelas compatibles | Transferencias que confirmas a mano |
| Diseño | Propio, hecho para tu marca | Temas compartidos | El de la red social |
| Datos de tus clientes | 100% tuyos | En los servidores de Shopify | En la red social |
| Ventas fuera de horario | Sí, 24 horas | Sí, 24 horas | Solo cuando respondes |

Si vendes pocos productos y apenas empiezas, vender por WhatsApp puede bastar. Cuando respondes los mismos mensajes todo el día, pierdes ventas por no contestar a tiempo o pagas una suscripción mensual en dólares, una tienda a la medida suele salir más barata a mediano plazo.

## ¿Qué cambia el precio de una tienda virtual? {#que-cambia-el-precio}

1. **Tamaño del catálogo:** una tienda con 20 productos se monta rápido; un catálogo con cientos de referencias necesita filtros, búsqueda y carga masiva, como el de [Telas Real](/proyectos/telas-real), con más de 850 referencias.
2. **Variantes:** tallas, colores o presentaciones con precios e inventario distintos.
3. **Venta mayorista:** listas de precios por cliente, cantidades mínimas y cotizaciones (ver [e-commerce B2B](/industrias/ecommerce-b2b)).
4. **Envíos:** tarifas por ciudad o integración con transportadoras.
5. **Integraciones:** facturación electrónica DIAN, inventario existente o CRM.

## ¿Qué necesito para empezar mi tienda? {#que-necesito}

- La lista de productos con nombre, precio y variantes (sirve un Excel).
- Fotos de los productos, idealmente con fondo limpio.
- Una cuenta en la pasarela de pagos (Wompi, Bold o PayU) a nombre de tu negocio.
- Tu logo y los textos de políticas de envío, cambios y devoluciones.

Con eso armamos la cotización final y el plan de entrega.`,
        faqs: [
          { q: "¿Cuánto cuesta una tienda virtual en Colombia?", a: "Con K&T Code parte de $1.300.000 COP, con pasarelas colombianas integradas y sin comisión de plataforma por cada venta. Las que hemos entregado costaron entre $1.300.000 y $1.650.000 COP. A eso se suman el dominio, el hosting y la comisión de la pasarela." },
          { q: "¿Hacen tiendas virtuales en Medellín, Bogotá y otras ciudades?", a: "Sí. Estamos en Cúcuta y trabajamos en remoto con empresas de toda Colombia, por videollamada y WhatsApp. Telas Real es de Medellín, Motofox y OCC Partes son de Bogotá, y Eklipse Home Textil es de Chía. El precio de partida es el mismo en cualquier ciudad: $1.300.000 COP." },
          { q: "¿Puedo tener un catálogo sin pago en línea?", a: "Sí. El catálogo muestra tus productos y cada interesado te escribe por WhatsApp para cotizar. Conviene si vendes por mayor o a la medida. El pago en línea se puede agregar después sin rehacer la tienda." },
          { q: "¿Cuánto tarda en estar lista una tienda virtual?", a: "Entre 25 y 40 días, contados desde que tenemos los productos, las fotos y los textos. Un catálogo con cientos de referencias o venta mayorista puede tomar más." },
          { q: "¿Cobran comisión por cada venta?", a: "No. K&T Code no cobra comisión por tus ventas. Solo pagas la comisión de la pasarela de pagos (Wompi, Bold, PayU o Mercado Pago) por cada transacción." },
          { q: "¿Es mejor una tienda a la medida o Shopify?", a: "Shopify cobra una suscripción mensual en dólares (desde USD 39) y una comisión extra de 0,6% a 2% si usas una pasarela externa. Una tienda a la medida tiene un pago único, sin comisión de plataforma, con diseño propio y los datos de tus clientes a tu nombre." },
          { q: "¿Qué pasarelas de pago integran?", a: "Wompi, Bold, PayU y Mercado Pago, con PSE, Nequi, Daviplata y tarjetas." },
          { q: "¿Puedo administrar los productos yo mismo?", a: "Sí. Recibes un panel para crear productos, cambiar precios, ver pedidos y controlar inventario." },
          { q: "¿Emite factura electrónica?", a: "Podemos conectar la tienda con tu proveedor de facturación electrónica autorizado por la DIAN." },
        ],
        keywords: ["tienda virtual", "tienda online Colombia", "e-commerce Colombia", "tienda virtual con PSE"],
      },
      en: {
        title: "Custom online stores with local payments",
        description: "We build custom online stores with the payment gateway your market uses, a self-managed catalog and WhatsApp orders. No platform fees. From 450 USD.",
        eyebrow: "services · online stores",
        h1: "Online stores that sell while you sleep",
        lead: "An online store is a website where customers browse your products, add them to a cart and pay online. Built custom, it lets you sell 24/7 with the payment methods your customers use. At K&T Code we build it around your catalog, with the right payment gateway and a panel to manage orders, with no platform fee on each sale. From 450 USD.",
        facts: [["From", "450 USD"], ["Delivery", "25 to 40 days"], ["Payments", "PSE, Nequi, cards"], ["Platform fee", "0%"]],
        includesTitle: "What's included in your online store?",
        includes: [
          { t: "Self-managed catalog", d: "Categories, variants, photos and prices you update yourself." },
          { t: "Local payment gateways", d: "Wompi, Bold or PayU with PSE, Nequi and cards, confirmed automatically." },
          { t: "Cart and short checkout", d: "Fewer steps to pay, on mobile too." },
          { t: "National shipping", d: "Rates by city and zone, or carrier integration." },
          { t: "WhatsApp orders", d: "For customers who prefer to confirm with an advisor." },
          { t: "Product SEO", d: "Indexable product pages with price and availability data." },
        ],
        forWhoTitle: "Who is an online store for?",
        forWho: ["Fashion, home, tech or food brands", "Distributors and wholesalers with large catalogs", "Businesses selling only on Instagram or WhatsApp today", "Stores on fee-based platforms that want independence"],
        faqs: [
          { q: "How much does an online store cost?", a: "With K&T Code it starts at 450 USD, with your payment gateway included and no platform fee per sale. Domain, hosting and gateway fees are separate." },
          { q: "Which payment gateways do you integrate?", a: "Wompi, Bold, PayU and Mercado Pago, with PSE, Nequi, Daviplata and cards." },
          { q: "Can I manage products myself?", a: "Yes. You get a panel to create products, change prices, see orders and control stock." },
        ],
        keywords: ["online store", "e-commerce Colombia", "custom online store"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "desarrollo-web-a-medida",
    updated: "2026-12-24",
    path: S("desarrollo-web-a-medida"),
    color: "green",
    plan: "corporativo",
    serviceType: "Desarrollo web a la medida",
    projects: ["cxellence-group", "qvareli", "casa-medina", "gmx-gaming"],
    posts: ["cuanto-cuesta-una-pagina-web-datos-reales", "desarrollo-web-medida-vs-plantillas", "como-elegir-empresa-desarrollo-web-colombia"],
    related: [S("diseno-web-corporativo"), S("software-a-medida"), S("seo-tecnico")],
    copy: {
      es: {
        title: "Desarrollo web a la medida en Colombia, sin plantillas",
        description: "Diseñamos y programamos sitios web a la medida desde cero: diseño único, carga en menos de un segundo, SEO desde la raíz y el código a nombre de tu empresa. Estudio en Cúcuta para toda Colombia.",
        eyebrow: "servicios · desarrollo web a la medida",
        h1: "Desarrollo web a la medida: tu marca, no una plantilla",
        lead: "El desarrollo web a la medida consiste en diseñar y programar tu sitio desde cero para tu negocio, sin temas comprados ni constructores visuales. El resultado es una web única, que carga en menos de un segundo, aparece en Google y es 100% tuya. K&T Code lo hace desde Cúcuta para empresas de Colombia, Latinoamérica y Estados Unidos.",
        facts: [["Landing", "Desde $450.000"], ["Corporativo", "Desde $2.500.000"], ["Tienda", "Desde $1.300.000"], ["Código", "100% tuyo"]],
        includesTitle: "¿Por qué una web a la medida y no una plantilla?",
        includes: [
          { t: "Diseño desde cero", d: "Tu interfaz nace de tu marca y tus clientes, no de un tema compartido por miles de sitios." },
          { t: "Velocidad", d: "Sin plugins ni constructores: el contenido principal carga en menos de un segundo." },
          { t: "SEO y GEO desde la raíz", d: "Estructura, datos estructurados y contenido citable por Google y asistentes de IA." },
          { t: "Integraciones", d: "WhatsApp, pagos colombianos, CRM, inventario o lo que use tu empresa." },
          { t: "Seguridad", d: "Menos dependencias de terceros, menos puntos vulnerables." },
          { t: "Propiedad total", d: "Código, dominio y cuentas a nombre de tu empresa. Sin licencias ni ataduras." },
        ],
        forWhoTitle: "¿Para quién es el desarrollo web a la medida?",
        forWho: ["Empresas que quieren diferenciarse de su competencia", "Negocios con webs lentas o hechas con plantilla", "Marcas que necesitan funciones que ninguna plantilla resuelve", "Equipos que quieren ser dueños de su tecnología"],
        body: `## ¿Cuánto cuesta un desarrollo web a la medida en Colombia? {#precios}

En K&T Code un desarrollo web a la medida cuesta desde {{cop:450000}} para una landing page, desde {{cop:2500000}} para un sitio corporativo, desde {{cop:1300000}} para una tienda virtual y desde {{cop:4500000}} para un software o plataforma a la medida. El precio final depende del número de páginas, del catálogo y de las integraciones, y lo confirmamos por escrito antes de empezar.

Tabla: Precios de partida y plazos de entrega de un desarrollo web a la medida en K&T Code (2026).
| Tipo de proyecto | Desde | Entrega | Para qué sirve |
|---|---|---|---|
| Landing page | {{cop:450000}} | 7 a 12 días | Campañas, lanzamientos y recibir mensajes por WhatsApp |
| Sitio corporativo | {{cop:2500000}} | 15 a 25 días | Presentar la empresa, su portafolio y captar clientes B2B |
| Tienda virtual | {{cop:1300000}} | 25 a 40 días | Vender en línea con PSE, Nequi y tarjetas |
| Software o plataforma | {{cop:4500000}} | 4 a 12 semanas, según alcance | Paneles, portales de clientes, reservas, inventario |

**Qué no está incluido:** el dominio, el hosting y las comisiones de la pasarela de pagos se pagan aparte y quedan a tu nombre. El mantenimiento es opcional, desde $180.000 COP al mes. El pago es 50% al iniciar y 50% al entregar.

## ¿Qué páginas web a la medida ha hecho K&T Code? {#casos}

Desde octubre de 2025, K&T Code ha publicado 18 sitios corporativos y plataformas a la medida para clientes de Colombia, Perú, México y Estados Unidos. Los que tienen el plazo publicado en su caso tomaron de 3 a 4 semanas. Estos cinco muestran qué se puede resolver con código propio:

- [CXellence Group](/proyectos/cxellence-group), Bogotá: un portal que reúne las cuatro divisiones de una consultora en un solo sitio.
- [Qvareli](/proyectos/qvareli), Bogotá: sitio para captar clientes empresariales. Pasó de 48 a 98 en PageSpeed móvil y su contenido principal carga en 0,68 segundos; antes tardaba 3,9.
- [Casa Medina](/proyectos/casa-medina), Villavicencio: inmobiliaria con buscador, filtros por tipo y ubicación, y un catálogo que el cliente actualiza sin ayuda.
- [GMX Gaming](/proyectos/gmx-gaming), México: torneos de videojuegos con inscripción automática y panel de administración. Reemplazó un WordPress lento: de 38 a 98 en PageSpeed.
- [ECG Construction](/proyectos/ecg-construction), estado de Washington: sitio en inglés y español para un contratista, con una página por cada servicio y por cada ciudad que atiende.

## ¿Necesitas una página web o una aplicación web a la medida? {#pagina-o-aplicacion}

Necesitas una página web si quieres que te encuentren, te conozcan y te escriban. Necesitas una aplicación web si la gente va a entrar a hacer algo: reservar, inscribirse, consultar un pedido o manejar el inventario. Puedes empezar por la página y agregar la aplicación después, sobre el mismo código.

Tabla: Diferencias entre una página web y una aplicación web a la medida.
| | Página web a la medida | Aplicación web a la medida |
|---|---|---|
| Para qué sirve | Mostrar la empresa y recibir contactos | Hacer una tarea o manejar un proceso |
| Quién la usa | Cualquier visitante | Clientes o empleados, casi siempre con usuario |
| Precio de partida | {{cop:450000}} una landing, {{cop:2500000}} un sitio corporativo | {{cop:4500000}} |
| Entrega | 7 a 25 días | 4 a 12 semanas, por etapas |
| Ejemplo nuestro | Qvareli | GMX Gaming |

Una señal clara: si hoy llevas ese proceso en Excel o en chats de WhatsApp, lo que buscas es un [software a medida](/servicios/software-a-medida). Si lo que te falta es que te encuentren y te pidan cotización, empieza por un [sitio corporativo](/servicios/diseno-web-corporativo).

## ¿Qué cambia el precio de una página web a la medida? {#que-cambia-el-precio}

1. **Número de páginas y secciones:** no es lo mismo una página de aterrizaje que un sitio de ocho páginas con portafolio y blog.
2. **Catálogo:** una tienda con 20 productos se monta rápido; un catálogo B2B con cientos de referencias necesita filtros, búsqueda y carga masiva.
3. **Integraciones:** pasarelas de pago, WhatsApp, CRM, facturación electrónica DIAN o un inventario existente.
4. **Funciones propias:** usuarios con roles, cotizador, agenda, panel administrativo o automatizaciones con IA.
5. **Idiomas:** un sitio bilingüe duplica textos, rutas y SEO.

## Desarrollo a la medida vs. plantilla vs. freelance {#comparativa}

Tabla: Diferencias entre contratar un desarrollo web a la medida, usar una plantilla o un constructor, y contratar un freelance.
| | Desarrollo a la medida (estudio) | Plantilla o constructor (Wix, temas de WordPress) | Freelance |
|---|---|---|---|
| Diseño | Único, hecho para tu marca | Compartido con miles de sitios | Depende de la persona |
| Velocidad | Sin plugins ni constructores; carga en menos de un segundo | Suele cargar lento por plugins y código sobrante | Variable |
| Propiedad del código | 100% tuya | Atada a la plataforma o a licencias | Depende del acuerdo |
| Funciones especiales | Se programan a tu medida | Limitadas a lo que ofrezcan plugins | Según la experiencia de la persona |
| Continuidad | Equipo con método, garantías y soporte | La haces tú | Depende de su disponibilidad |
| Costo inicial | Más alto | Más bajo | Intermedio |

Si solo necesitas presencia rápida y no vas a crecer, una plantilla puede bastar. Lo explicamos punto por punto en [desarrollo a la medida vs. plantillas](/blog/desarrollo-web-medida-vs-plantillas). Si la web es una herramienta de ventas, si necesitas funciones propias o si ya tienes una web lenta, el desarrollo a la medida se paga solo con el tiempo.

## ¿Cuánto tarda un desarrollo web a la medida? {#plazos}

Una landing page toma de 7 a 12 días, un sitio corporativo de 15 a 25 días y una tienda virtual de 25 a 40 días, contados desde que tenemos tus textos e imágenes. Un software a medida toma de 4 a 12 semanas y se entrega por etapas que puedes probar. Durante el desarrollo revisas el avance sobre una versión en línea, no solo en capturas.

## Cómo elegir una empresa de desarrollo web a la medida {#como-elegir}

Antes de contratar, pide estas cinco cosas a cualquier proveedor, incluidos nosotros:

- **Portafolio real con enlaces** a sitios publicados que puedas visitar.
- **Precio y alcance por escrito:** qué páginas, qué funciones y qué no está incluido.
- **Propiedad del código, el dominio y las cuentas** a nombre de tu empresa.
- **Velocidad medible:** pide que te muestren el resultado de PageSpeed de sus proyectos.
- **Qué pasa después del lanzamiento:** garantía, soporte y costo del mantenimiento.

Ampliamos estos criterios en la guía [cómo elegir una empresa de desarrollo web en Colombia](/blog/como-elegir-empresa-desarrollo-web-colombia). Y si buscas algo más complejo que una página, mira nuestro servicio de [software a medida](/servicios/software-a-medida).`,
        faqs: [
          { q: "¿Qué es el desarrollo web a la medida?", a: "Diseñar y programar un sitio desde cero para un negocio específico, sin plantillas ni constructores visuales, con código propio que queda a nombre del cliente." },
          { q: "¿Cuánto cuesta un desarrollo web a la medida en Colombia?", a: "En K&T Code parte de $450.000 COP para una landing page, $2.500.000 COP para un sitio corporativo, $1.300.000 COP para una tienda virtual y $4.500.000 COP para un software a medida. El precio final depende de páginas, catálogo e integraciones." },
          { q: "¿Cuánto tarda en estar lista mi página web?", a: "Una landing page toma de 7 a 12 días, un sitio corporativo de 15 a 25 días y una tienda virtual de 25 a 40 días, contados desde que tenemos tus textos e imágenes. Un software a medida toma de 4 a 12 semanas según el alcance." },
          { q: "¿Es más caro que una plantilla?", a: "Al inicio sí, pero evita licencias, plugins y rediseños, y suele vender más por su velocidad y diseño. Una landing a la medida parte de $450.000 COP." },
          { q: "¿Pueden rehacer mi página actual de WordPress o Wix?", a: "Sí. Rehacemos el sitio con código propio, como hicimos con GMX Gaming y Telas Real, que venían de un WordPress lento: pasaron de 38 a 98 y de 32 a 97 en PageSpeed móvil." },
          { q: "¿Cuál es la diferencia entre una página web y una aplicación web?", a: "Una página web muestra tu empresa y recibe contactos. Una aplicación web permite hacer tareas, como reservar, inscribirse o manejar inventario, casi siempre con usuario y contraseña. En K&T Code la página corporativa parte de $2.500.000 COP y la aplicación de $4.500.000 COP." },
          { q: "¿El código y el dominio quedan a mi nombre?", a: "Sí. El código, el dominio y las cuentas de hosting, analítica y pagos quedan a nombre de tu empresa. No hay licencias ni ataduras con nosotros." },
          { q: "¿Cómo se paga el proyecto?", a: "50% al iniciar y 50% al entregar. El dominio, el hosting y el mantenimiento opcional se pagan aparte." },
          { q: "¿Trabajan con empresas fuera de Cúcuta?", a: "Sí. Trabajamos en remoto con empresas de toda Colombia, Latinoamérica, España y Estados Unidos." },
        ],
        keywords: ["desarrollo web a la medida", "desarrollo web a medida Colombia", "páginas web a la medida", "diseño web personalizado"],
      },
      en: {
        title: "Custom web development: unique design, no templates",
        description: "We design and code websites from scratch: unique design, sub-second loading, SEO from the ground up and the code in your company's name.",
        eyebrow: "services · custom web development",
        h1: "Custom web development: your brand, not a template",
        lead: "Custom web development means designing and coding your site from scratch for your business, with no purchased themes or visual builders. The result is a unique website that loads in under a second, shows up on Google and is 100% yours. K&T Code builds it from Cúcuta, Colombia for companies across Latin America and the United States.",
        facts: [["Landing", "From 200 USD"], ["Corporate", "Quoted"], ["Store", "From 450 USD"], ["Code", "100% yours"]],
        includesTitle: "Why a custom website instead of a template?",
        includes: [
          { t: "Designed from scratch", d: "Your interface comes from your brand and customers, not a theme shared by thousands of sites." },
          { t: "Speed", d: "No plugins or builders: the main content loads in under a second." },
          { t: "SEO and GEO built in", d: "Structure, structured data and content Google and AI assistants can cite." },
          { t: "Integrations", d: "WhatsApp, local payments, CRM, inventory or whatever your company uses." },
          { t: "Security", d: "Fewer third-party dependencies, fewer weak points." },
          { t: "Full ownership", d: "Code, domain and accounts in your company's name." },
        ],
        forWhoTitle: "Who is custom web development for?",
        forWho: ["Companies that want to stand out", "Businesses with slow or template-based sites", "Brands that need features no template offers", "Teams that want to own their technology"],
        faqs: [
          { q: "What is custom web development?", a: "Designing and coding a site from scratch for a specific business, without templates or visual builders, with code that belongs to the client." },
          { q: "Is it more expensive than a template?", a: "Up front, yes, but it avoids licenses, plugins and redesigns and usually converts better. A custom landing page starts at 200 USD." },
        ],
        keywords: ["custom web development", "custom website", "bespoke web design"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "software-a-medida",
    updated: "2026-12-26",
    path: S("software-a-medida"),
    color: "red",
    plan: "software",
    serviceType: "Desarrollo de software a medida",
    projects: ["gmx-gaming", "brahneyker", "brambila-inmobiliaria", "autos-saldo"],
    posts: ["cuanto-cuesta-desarrollar-software-a-medida-colombia", "software-a-medida-vs-saas-comparativa", "agentes-ia-empresas-colombia", "calcular-roi-automatizacion-software-ia"],
    related: [S("desarrollo-web-a-medida"), S("mantenimiento-web")],
    copy: {
      es: {
        title: "Software a medida en Colombia: sistemas y automatización con IA",
        description: "Desarrollamos software a medida: paneles administrativos, plataformas SaaS, integraciones con DIAN, pagos y WhatsApp, y agentes de IA. Desde $4.500.000 COP, con el código a nombre de tu empresa.",
        eyebrow: "servicios · software a medida",
        h1: "Software a medida para automatizar tu operación",
        lead: "El software a medida es un sistema construido para los procesos exactos de tu empresa: paneles administrativos, portales para clientes, plataformas SaaS o automatizaciones con inteligencia artificial. En K&T Code lo desarrollamos por etapas, con usuarios y roles, integraciones con DIAN, pagos y WhatsApp, y el código a tu nombre. Desde $4.500.000 COP.",
        facts: [["Desde", "$4.500.000 COP"], ["Entrega", "4 a 12 semanas"], ["Modelo", "Por etapas"], ["Código", "100% tuyo"]],
        includesTitle: "¿Qué software a medida construimos?",
        includes: [
          { t: "Paneles administrativos", d: "Inventario, pedidos, clientes y reportes en un solo lugar." },
          { t: "Plataformas y SaaS", d: "Portales para clientes, sistemas de reservas, marketplaces y productos digitales." },
          { t: "Usuarios y roles", d: "Cada persona ve y hace solo lo que le corresponde." },
          { t: "Integraciones", d: "Facturación electrónica DIAN, Wompi, Bold, PayU, CRM, ERP y APIs." },
          { t: "Automatización con IA", d: "Agentes que responden, cotizan y registran pedidos conectados a tus datos." },
          { t: "Base de datos propia", d: "Tus datos en tu infraestructura, con copias de seguridad." },
        ],
        forWhoTitle: "¿Para quién es el software a medida?",
        forWho: ["Empresas que viven en Excel y WhatsApp", "Equipos que pagan muchas licencias de SaaS", "Procesos que ningún software genérico resuelve", "Emprendimientos que quieren lanzar su propia plataforma"],
        body: `## ¿Qué empresa desarrolla software a la medida en Colombia? {#empresa}

K&T Code es una empresa de desarrollo de software a la medida de Cúcuta que trabaja en remoto con negocios de toda Colombia. Hacemos paneles administrativos, portales para clientes, agendas, inventarios e inscripciones en línea. Un proyecto parte de {{cop:4500000}}, se entrega por etapas en 4 a 12 semanas y el código queda a nombre de tu empresa.

## ¿Qué sistemas a la medida ha hecho K&T Code? {#casos}

Entre octubre de 2025 y noviembre de 2026 entregamos siete plataformas y sistemas a la medida para clientes de Colombia, México y Perú. Hay un salón de belleza, dos inmobiliarias, un marketplace de vehículos, una academia en línea y dos plataformas de torneos y eventos. Estos cinco muestran qué proceso resolvió cada uno:

Tabla: Sistemas a la medida entregados por K&T Code y el proceso que resuelven.
| Proyecto | Qué hace el sistema |
|---|---|
| [Salón Brahneyker](/proyectos/brahneyker), Valledupar | Agenda en línea sin citas cruzadas, control de inventario y facturación electrónica |
| [GMX Gaming](/proyectos/gmx-gaming), México | Inscribe jugadores y equipos sin intervención, arma las llaves del torneo y se maneja desde un panel |
| [Olimpiadas de Robótica](/proyectos/olimpiadas-robotica-up), Cúcuta | Cuentas con correo verificado, preinscripción de equipos y carga del comprobante de pago |
| [Brambila's Inmobiliaria](/proyectos/brambila-inmobiliaria), México | Gestión de propiedades y fichas técnicas que se generan solas y se comparten por WhatsApp |
| [Auto Saldo](/proyectos/autos-saldo), Perú | Marketplace de vehículos con filtros que conecta al comprador con el vendedor |

Stella, la dueña del Salón Brahneyker, lo contó así en su reseña: «Estoy contenta con el producto ya que pude realizar mi gestionamiento de inventario (…)».

## ¿Cuánto cuesta un software a medida en Colombia? {#precios}

En K&T Code un software a medida cuesta desde {{cop:4500000}}. Un panel administrativo o MVP interno suele estar entre $4.500.000 y $9.000.000 COP, un portal B2B entre $9.000.000 y $18.000.000 COP, y una plataforma SaaS completa desde $18.000.000 COP. El precio exacto sale del alcance que definimos contigo antes de empezar.

Tabla: Rangos de precio y tiempo de un software a medida en Colombia (2026).
| Tipo de proyecto | Rango en COP | Rango en USD | Tiempo estimado |
|---|---|---|---|
| Panel administrativo o MVP interno | $4.500.000 – $9.000.000 | $1.200 – $2.300 | 3 a 5 semanas |
| Portal B2B o sistema para clientes | $9.000.000 – $18.000.000 | $2.300 – $4.500 | 6 a 10 semanas |
| Plataforma SaaS completa (varias empresas) | $18.000.000 – $45.000.000+ | $4.500 – $11.000+ | 12 a 20 semanas |

Explicamos cada fase del presupuesto en [cuánto cuesta un software a medida en Colombia](/blog/cuanto-cuesta-desarrollar-software-a-medida-colombia).

## ¿Qué cambia el precio de un software a medida? {#que-cambia-el-precio}

1. **Número de módulos:** inventario, pedidos, clientes, facturación y reportes suman trabajo cada uno.
2. **Usuarios y roles:** no es lo mismo un sistema para una persona que uno con administradores, vendedores y clientes.
3. **Integraciones:** facturación electrónica DIAN, pasarelas de pago, WhatsApp, CRM o un ERP existente.
4. **Inteligencia artificial:** agentes que responden, cotizan o registran pedidos conectados a tus datos.
5. **Migración de datos:** pasar información desde Excel u otro sistema.

## Software a medida vs. SaaS (software por suscripción) {#comparativa}

Tabla: Diferencias entre un software a medida y un software por suscripción (SaaS).
| | Software a medida | SaaS por suscripción |
|---|---|---|
| Costo | Inversión inicial por etapas | Pago mensual por usuario, para siempre |
| Se adapta a | Tus procesos exactos | Tus procesos se adaptan al software |
| Propiedad | Código y datos a nombre de tu empresa | La plataforma es del proveedor |
| Integraciones | Las que necesites | Las que el proveedor ofrezca |
| Tiempo para empezar | Semanas | Inmediato |

Un SaaS conviene cuando tu proceso es estándar y hay pocos usuarios. Cuando pagas muchas licencias, combinas varias herramientas que no se hablan entre sí o tu proceso no encaja en ninguna, el software a medida se paga solo. Lo comparamos con cifras en [software a medida vs. SaaS](/blog/software-a-medida-vs-saas-comparativa).

## ¿Qué preguntar antes de contratar una empresa de software a la medida? {#que-preguntar}

Antes de contratar una empresa de software a la medida, pregunta quién será el dueño del código, qué recibes en cada etapa, qué costos quedan por fuera y qué sistemas ha entregado. Pide las respuestas por escrito. Si no te las quieren dar antes de firmar, busca otro proveedor.

Tabla: Preguntas para una empresa de desarrollo de software y lo que responde K&T Code.
| Pregunta | Nuestra respuesta |
|---|---|
| ¿De quién es el código? | De tu empresa, junto con la base de datos |
| ¿Cuándo puedo probar algo? | Al terminar cada etapa, con tus datos reales |
| ¿Qué se paga aparte? | El dominio, el hosting y las comisiones de la pasarela de pagos |
| ¿Estoy obligado a pagar mantenimiento? | No, el [mantenimiento](/servicios/mantenimiento-web) es opcional |
| ¿Puedo ver sistemas ya entregados? | Sí, están en [nuestros proyectos](/proyectos) |

## ¿Qué necesito para cotizar un software a la medida? {#cotizar}

Para cotizar un software a la medida no necesitas un documento técnico. Basta con contarnos qué proceso quieres resolver primero y cómo lo llevas hoy. Con eso definimos el alcance de la primera etapa y su precio. Escríbenos por WhatsApp o en el formulario con estos datos:

1. El proceso que más tiempo te quita: pedidos, citas, inventario, cotizaciones.
2. Quiénes lo van a usar y qué puede hacer cada persona.
3. Los programas con los que se debe conectar, como facturación o WhatsApp.
4. El archivo de Excel o las capturas de lo que usas hoy.

## ¿Cómo trabajamos un software a medida? {#por-etapas}

Lo construimos **por etapas**: primero lo indispensable para que tu equipo lo use, después los módulos siguientes. Cada etapa se entrega funcionando para que la pruebes con datos reales antes de pasar a la siguiente. Así el sistema empieza a ayudarte desde las primeras semanas.`,
        faqs: [
          { q: "¿Cuánto cuesta un software a medida en Colombia?", a: "Un panel administrativo o MVP suele estar entre $4.500.000 y $9.000.000 COP; un portal B2B entre $9.000.000 y $18.000.000 COP; una plataforma SaaS completa desde $18.000.000 COP." },
          { q: "¿Cuánto tarda?", a: "La mayoría de proyectos toma entre 4 y 12 semanas: un panel administrativo de 3 a 5 semanas y un portal B2B de 6 a 10. Una plataforma SaaS completa puede tomar de 12 a 20 semanas. Trabajamos por etapas, con entregas que puedes probar." },
          { q: "¿Conviene más un software a medida o un SaaS?", a: "Un SaaS conviene si tu proceso es estándar y tienes pocos usuarios. Si pagas muchas licencias, usas herramientas que no se conectan entre sí o tu proceso no encaja en ningún producto, un software a medida suele salir más barato a mediano plazo y queda a nombre de tu empresa." },
          { q: "¿Trabajan con empresas de Bogotá, Medellín y otras ciudades?", a: "Sí. Nuestra sede está en Cúcuta y desarrollamos software en remoto para empresas de toda Colombia, México y Perú, con avances que revisas en línea." },
          { q: "¿Puedo empezar con un solo módulo?", a: "Sí, y es lo que recomendamos. Empezamos por el proceso que más tiempo te quita, tu equipo lo usa y después agregamos los demás módulos sobre el mismo sistema." },
          { q: "¿Cuánto cuesta un software para automatizar una agencia de seguros?", a: "Un panel interno para manejar clientes, pólizas y vencimientos entra en el rango de $4.500.000 a $9.000.000 COP. Sube si se conecta con los sistemas de las aseguradoras o si tus clientes entran a consultar sus pólizas. El precio exacto depende del alcance." },
          { q: "¿Integran facturación electrónica DIAN?", a: "Sí, mediante proveedores autorizados, para que las facturas salgan automáticamente con cada venta." },
          { q: "¿Quién es el dueño del código?", a: "Tu empresa: el código fuente, la base de datos y la propiedad intelectual quedan a tu nombre." },
        ],
        keywords: ["software a medida", "desarrollo de software Colombia", "software a la medida", "automatización con IA"],
      },
      en: {
        title: "Custom software: platforms, dashboards and AI automation",
        description: "We build custom software: admin panels, SaaS platforms, integrations with invoicing, payments and WhatsApp, and AI agents. From 1,000 USD, with the code in your name.",
        eyebrow: "services · custom software",
        h1: "Custom software to automate your operation",
        lead: "Custom software is a system built for your company's exact processes: admin panels, client portals, SaaS platforms or AI automations. At K&T Code we build it in stages, with users and roles, integrations for invoicing, payments and WhatsApp, and the code in your name. From 1,000 USD.",
        facts: [["From", "1,000 USD"], ["Delivery", "4 to 12 weeks"], ["Model", "In stages"], ["Code", "100% yours"]],
        includesTitle: "What custom software do we build?",
        includes: [
          { t: "Admin panels", d: "Inventory, orders, customers and reports in one place." },
          { t: "Platforms and SaaS", d: "Client portals, booking systems, marketplaces and digital products." },
          { t: "Users and roles", d: "Each person sees and does only what they should." },
          { t: "Integrations", d: "E-invoicing, payment gateways, CRM, ERP and APIs." },
          { t: "AI automation", d: "Agents that answer, quote and log orders, connected to your data." },
          { t: "Your own database", d: "Your data on your infrastructure, with backups." },
        ],
        forWhoTitle: "Who is custom software for?",
        forWho: ["Companies running on spreadsheets and WhatsApp", "Teams paying for many SaaS licenses", "Processes no generic software handles", "Startups launching their own platform"],
        faqs: [
          { q: "How much does custom software cost?", a: "Custom systems start at 1,000 USD and are quoted per project, depending on modules, integrations and users." },
          { q: "Who owns the code?", a: "Your company: the source code, database and intellectual property are yours." },
        ],
        keywords: ["custom software", "software development Colombia", "AI automation"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "diseno-web-corporativo",
    updated: "2026-11-19",
    path: S("diseno-web-corporativo"),
    color: "green",
    plan: "corporativo",
    serviceType: "Diseño web corporativo",
    projects: ["cxellence-group", "eccocia", "nosky-group", "academia-sea", "psicowork", "estrella-de-david"],
    posts: ["como-crear-una-pagina-web-desde-cero-2026", "como-elegir-empresa-desarrollo-web-colombia", "landing-page-vs-tienda-virtual"],
    related: [S("desarrollo-web-a-medida"), S("seo-tecnico"), "/industrias/desarrollo-web-ingenieria"],
    copy: {
      es: {
        title: "Diseño web corporativo en Colombia: sitios que generan confianza",
        description: "Diseñamos sitios web corporativos a la medida: hasta 8 páginas, servicios, portafolio, testimonios, SEO técnico y analítica. Desde $2.500.000 COP, entrega en 15 a 25 días.",
        eyebrow: "servicios · diseño web corporativo",
        h1: "Sitios corporativos que generan confianza y clientes",
        lead: "Un sitio web corporativo presenta tu empresa ante clientes, aliados e inversionistas: quién eres, qué haces, a quién has ayudado y cómo contactarte. En K&T Code lo diseñamos a la medida con hasta 8 páginas, portafolio, testimonios, SEO técnico y analítica, listo para captar clientes B2B. Desde $2.500.000 COP.",
        facts: [["Desde", "$2.500.000 COP"], ["Entrega", "15 a 25 días"], ["Páginas", "Hasta 8"], ["Incluye", "SEO técnico"]],
        includesTitle: "¿Qué incluye un sitio web corporativo?",
        includes: [
          { t: "Hasta 8 páginas", d: "Inicio, nosotros, servicios, portafolio, testimonios, blog y contacto." },
          { t: "Diseño exclusivo", d: "Tu identidad corporativa llevada a una interfaz propia." },
          { t: "Portafolio y casos", d: "Tus proyectos contados con resultados, para ganar licitaciones y clientes." },
          { t: "SEO técnico", d: "Datos estructurados, sitemap, títulos y velocidad medida." },
          { t: "Analítica", d: "Google Analytics y Search Console configurados." },
          { t: "Contenido editable", d: "Actualiza textos, proyectos y artículos sin depender de nadie." },
        ],
        forWhoTitle: "¿Para qué empresas es un sitio corporativo?",
        forWho: ["Empresas B2B, industriales y de servicios", "Firmas de ingeniería, consultoría y salud", "Empresas que participan en licitaciones", "Marcas con un sitio desactualizado"],
        faqs: [
          { q: "¿Cuánto cuesta un sitio web corporativo?", a: "Con K&T Code parte de $2.500.000 COP, con hasta 8 páginas, diseño exclusivo, SEO técnico y analítica." },
          { q: "¿Puedo editar el contenido después?", a: "Sí. Incluye un panel para editar textos, proyectos y artículos." },
          { q: "¿Incluye blog?", a: "Sí, puede incluir un blog para publicar artículos que te posicionen en Google y en asistentes de IA." },
        ],
        keywords: ["diseño web corporativo", "página web corporativa", "sitio web empresarial", "diseño web Colombia"],
      },
      en: {
        title: "Corporate web design that builds trust",
        description: "We design custom corporate websites: up to 8 pages, services, portfolio, testimonials, technical SEO and analytics. Quoted per project, delivered in 15 to 25 days.",
        eyebrow: "services · corporate web design",
        h1: "Corporate websites that build trust and win clients",
        lead: "A corporate website presents your company to clients, partners and investors: who you are, what you do, who you've helped and how to reach you. At K&T Code we design it custom with up to 8 pages, portfolio, testimonials, technical SEO and analytics, ready to win B2B clients. Quoted per project.",
        facts: [["Price", "Quoted per project"], ["Delivery", "15 to 25 days"], ["Pages", "Up to 8"], ["Includes", "Technical SEO"]],
        includesTitle: "What's included in a corporate website?",
        includes: [
          { t: "Up to 8 pages", d: "Home, about, services, portfolio, testimonials, blog and contact." },
          { t: "Exclusive design", d: "Your corporate identity turned into its own interface." },
          { t: "Portfolio and cases", d: "Your projects told with results, to win tenders and clients." },
          { t: "Technical SEO", d: "Structured data, sitemap, titles and measured speed." },
          { t: "Analytics", d: "Google Analytics and Search Console set up." },
          { t: "Editable content", d: "Update copy, projects and posts without depending on anyone." },
        ],
        forWhoTitle: "Which companies need a corporate website?",
        forWho: ["B2B, industrial and service companies", "Engineering, consulting and healthcare firms", "Companies bidding on tenders", "Brands with an outdated site"],
        faqs: [
          { q: "How much does a corporate website cost?", a: "With K&T Code it is quoted per project, with up to 8 pages, exclusive design, technical SEO and analytics." },
          { q: "Can I edit the content later?", a: "Yes. It includes a panel to edit copy, projects and articles." },
        ],
        keywords: ["corporate web design", "business website", "corporate website"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "desarrollo-nextjs",
    updated: "2026-12-22",
    path: S("desarrollo-nextjs"),
    color: "yellow",
    plan: "corporativo",
    serviceType: "Desarrollo web con Next.js",
    projects: ["gmx-gaming", "telas-real", "qvareli"],
    posts: ["nextjs-vs-wordpress", "como-crear-una-pagina-web-desde-cero-2026"],
    related: [S("desarrollo-web-a-medida"), S("woocommerce-headless"), S("seo-tecnico")],
    copy: {
      es: {
        title: "Desarrollo con Next.js en Colombia: webs rápidas y con SEO",
        description: "Desarrollamos sitios, tiendas y plataformas con Next.js: renderizado en el servidor, carga en menos de un segundo y SEO técnico. Migramos tu WordPress lento a una arquitectura moderna.",
        eyebrow: "servicios · desarrollo con Next.js",
        h1: "Desarrollo con Next.js: velocidad y SEO de serie",
        lead: "Next.js es el marco de desarrollo que usamos para construir sitios a la medida que cargan en menos de un segundo y llegan completos a Google y a los asistentes de IA, porque se renderizan en el servidor. En K&T Code lo usamos para sitios corporativos, tiendas y plataformas, y para migrar sitios lentos hechos con plantillas.",
        facts: [["Carga", "Menos de 1 s"], ["PageSpeed típico", "95 – 100"], ["SEO", "HTML completo"], ["Migraciones", "Desde WordPress"]],
        includesTitle: "¿Qué ganas con una web en Next.js?",
        includes: [
          { t: "Renderizado en el servidor", d: "El contenido llega completo en el HTML: mejor para Google y para la IA." },
          { t: "Velocidad", d: "Páginas prerenderizadas servidas desde una red global." },
          { t: "Imágenes optimizadas", d: "Formatos modernos y tamaños exactos para cada pantalla." },
          { t: "Escalabilidad", d: "Aguanta picos de tráfico de campañas sin caerse." },
          { t: "Seguridad", d: "Sin plugins de terceros que se desactualicen." },
          { t: "Migración sin perder SEO", d: "Redirecciones y estructura para conservar tus posiciones." },
        ],
        forWhoTitle: "¿Para quién es una web en Next.js?",
        forWho: ["Empresas con WordPress lento que quieren migrar", "Tiendas que pierden ventas por velocidad", "Plataformas con mucho tráfico", "Equipos que quieren una base técnica moderna"],
        faqs: [
          { q: "¿Por qué Next.js y no WordPress?", a: "Next.js entrega páginas prerenderizadas, más rápidas y seguras, sin depender de plugins. WordPress sigue siendo útil para blogs sencillos." },
          { q: "¿Pueden migrar mi sitio sin perder posicionamiento?", a: "Sí. Mapeamos tus URLs actuales, configuramos redirecciones permanentes y conservamos títulos y contenido clave." },
          { q: "¿Puedo administrar el contenido?", a: "Sí, con un panel a la medida o un gestor de contenido conectado." },
        ],
        keywords: ["desarrollo Next.js", "agencia Next.js Colombia", "migrar WordPress a Next.js"],
      },
      en: {
        title: "Next.js development: fast, SEO-ready websites",
        description: "We build websites, stores and platforms with Next.js: server rendering, sub-second loading and technical SEO. We migrate slow WordPress sites to a modern architecture.",
        eyebrow: "services · Next.js development",
        h1: "Next.js development: speed and SEO built in",
        lead: "Next.js is the framework we use to build custom sites that load in under a second and reach Google and AI assistants complete, because they render on the server. At K&T Code we use it for corporate sites, stores and platforms, and to migrate slow template-based sites.",
        facts: [["Load", "Under 1 s"], ["Typical PageSpeed", "95 – 100"], ["SEO", "Full HTML"], ["Migrations", "From WordPress"]],
        includesTitle: "What you get with a Next.js website",
        includes: [
          { t: "Server rendering", d: "Content arrives complete in the HTML: better for Google and AI." },
          { t: "Speed", d: "Pre-rendered pages served from a global network." },
          { t: "Optimized images", d: "Modern formats at the exact size of each screen." },
          { t: "Scalability", d: "Handles campaign traffic spikes." },
          { t: "Security", d: "No outdated third-party plugins." },
          { t: "SEO-safe migration", d: "Redirects and structure to keep your rankings." },
        ],
        forWhoTitle: "Who is a Next.js website for?",
        forWho: ["Companies with slow WordPress sites", "Stores losing sales to speed", "High-traffic platforms", "Teams wanting a modern technical base"],
        faqs: [
          { q: "Why Next.js instead of WordPress?", a: "Next.js serves pre-rendered pages that are faster and safer, without plugins. WordPress is still fine for simple blogs." },
          { q: "Can you migrate my site without losing rankings?", a: "Yes. We map your current URLs, set permanent redirects and keep key titles and content." },
        ],
        keywords: ["Next.js development", "Next.js agency", "WordPress to Next.js migration"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "woocommerce-headless",
    updated: "2026-12-11",
    path: S("woocommerce-headless"),
    color: "yellow",
    plan: "tienda",
    serviceType: "E-commerce headless",
    projects: ["telas-real", "motofox", "traum-drop"],
    posts: ["shopify-vs-woocommerce-colombia", "cuanto-cuesta-una-tienda-virtual-en-colombia-2026"],
    related: [S("tiendas-virtuales"), S("desarrollo-nextjs")],
    copy: {
      es: {
        title: "Headless commerce en Colombia: WooCommerce y Shopify headless",
        description: `Headless commerce: la vitrina de tu tienda, separada del panel de productos. Pasamos tu WooCommerce o Shopify a headless. Desde ${headlessCop}.`,
        eyebrow: "servicios · e-commerce headless",
        h1: "E-commerce headless: la velocidad de una app, el panel de siempre",
        lead: `Una tienda headless separa la vitrina que ve el cliente del sistema donde administras productos y pedidos. En K&T Code construimos la vitrina a la medida, rápida y con tu diseño, y la conectamos por API con WooCommerce, Shopify o un panel propio, para que sigas gestionando todo como siempre. Desde ${headlessCop}.`,
        facts: [["Desde", headlessCop], ["Carga", "Menos de 1 s"], ["Administración", "La de siempre"], ["Pagos", "Colombianos"]],
        includesTitle: "¿Qué incluye una tienda headless?",
        includes: [
          { t: "Vitrina a la medida", d: "Diseño propio para tu marca, sin límites de plantilla." },
          { t: "Conexión por API", d: "Productos, inventario y pedidos sincronizados con tu panel actual." },
          { t: "Velocidad", d: "Catálogo servido desde una red global, ideal para móvil." },
          { t: "Pasarelas colombianas", d: "Wompi, Bold, PayU y PSE." },
          { t: "SEO de catálogo", d: "Cada producto con su página indexable y datos estructurados." },
          { t: "Omnicanal", d: "El mismo catálogo para web, app y punto de venta." },
        ],
        forWhoTitle: "¿Para quién es el e-commerce headless?",
        forWho: ["Tiendas WooCommerce lentas", "Marcas en Shopify que necesitan más diseño", "Catálogos grandes con muchas variantes", "Negocios que venden por varios canales"],
        body: `## ¿Qué es headless commerce? {#que-es}

Headless commerce (comercio headless o e-commerce desacoplado) es una forma de construir una tienda en línea en la que la vitrina que ve el cliente va separada del sistema donde se administran productos, inventario y pedidos. Las dos partes se conectan por una API, así que puedes cambiar el diseño o sumar canales sin tocar el panel.

En una tienda tradicional, WooCommerce o Shopify hacen las dos cosas: guardan el catálogo y también arman cada página con una plantilla. En una tienda headless quedan solo como panel, y la vitrina es un sitio propio que en K&T Code construimos con Next.js.

Tabla: Diferencias entre una tienda tradicional y una tienda headless.
| | Tienda tradicional | Tienda headless |
|---|---|---|
| Vitrina | Plantilla o tema de la plataforma | Sitio a la medida conectado por API |
| Diseño | Lo que permitan el tema y sus plugins | Libre, hecho para tu marca |
| Velocidad | Depende del tema y de cuántos plugins cargue | Las páginas del catálogo se sirven ya armadas desde una red global |
| Panel de productos y pedidos | WooCommerce o Shopify | El mismo: WooCommerce, Shopify o un panel propio |
| Canales | Sobre todo la página web | Web, app y punto de venta con el mismo catálogo |
| Puesta en marcha | Más rápida y más barata | Más trabajo al inicio: hay que construir la vitrina |

## ¿Cuáles son los beneficios del comercio headless? {#beneficios}

Los beneficios del comercio headless son cuatro: la tienda carga más rápido, el diseño no depende de una plantilla, el mismo catálogo sirve para varios canales y puedes rehacer la vitrina sin migrar productos ni pedidos.

- **Carga rápida en el celular.** La vitrina no espera a que WordPress o el tema armen cada página.
- **Diseño propio.** La tienda se ve como tu marca, sin los límites de un tema.
- **Un catálogo, varios canales.** Web, app y punto de venta leen los mismos productos e inventario.
- **Cambios sin migración.** Si en dos años quieres otra vitrina, el panel y los pedidos se quedan donde están.

Lo que más nos preguntan es si toca volver a subir los productos. No: se quedan en tu panel y quien administra la tienda sigue trabajando igual.

## ¿Cuándo no vale la pena una tienda headless? {#cuando-no}

Si tu tienda tiene pocos productos, carga bien y el tema te alcanza, no la necesitas. Una [tienda virtual a la medida](/servicios/tiendas-virtuales) o tu WooCommerce actual bien ajustado resuelven con menos trabajo. Headless empieza a pagar cuando la tienda está lenta por la cantidad de plugins, cuando el tema ya no deja hacer el diseño que quieres o cuando vendes por varios canales.

En K&T Code una tienda headless parte de {{cop:1300000}}, el precio base del plan Tienda, y el valor final depende del tamaño del catálogo y de las integraciones. Si todavía estás eligiendo plataforma, mira la comparación de [Shopify y WooCommerce en Colombia](/blog/shopify-vs-woocommerce-colombia).`,
        faqs: [
          { q: "¿Qué es headless commerce?", a: "Es una forma de construir una tienda en línea en la que la vitrina que ve el cliente va separada del sistema donde se administran productos, inventario y pedidos. Las dos partes se conectan por una API." },
          { q: "¿Cuáles son los beneficios del comercio headless?", a: "La tienda carga más rápido, el diseño no depende de una plantilla, el mismo catálogo sirve para web, app y punto de venta, y puedes rehacer la vitrina sin migrar productos ni pedidos." },
          { q: "¿Qué es WooCommerce headless?", a: "Una tienda donde los productos y pedidos se siguen administrando en WooCommerce, pero la vitrina que ve el cliente es un sitio a la medida, mucho más rápido." },
          { q: "¿Tengo que cambiar mi forma de administrar?", a: "No. Sigues usando el mismo panel; el cambio es invisible para quien administra." },
          { q: "¿Cuánto cuesta?", a: `Una tienda headless con K&T Code parte de ${headlessCop}, el precio base del plan Tienda. El valor final depende del tamaño del catálogo y las integraciones.` },
        ],
        keywords: ["headless commerce", "comercio headless", "WooCommerce headless", "e-commerce headless", "tienda headless Colombia"],
      },
      en: {
        title: "Headless commerce: custom WooCommerce and Shopify storefronts",
        description: `Headless commerce keeps the storefront separate from the product panel. We take your WooCommerce or Shopify store headless. From ${headlessUsd}.`,
        eyebrow: "services · headless e-commerce",
        h1: "Headless e-commerce: app-like speed, the panel you know",
        lead: `A headless store separates the storefront customers see from the system where you manage products and orders. At K&T Code we build the storefront custom, fast and on-brand, and connect it via API to WooCommerce, Shopify or a custom panel, so you keep managing everything as usual. From ${headlessUsd}.`,
        facts: [["From", headlessUsd], ["Load", "Under 1 s"], ["Admin", "Same as today"], ["Payments", "Local"]],
        includesTitle: "What's included in a headless store?",
        includes: [
          { t: "Custom storefront", d: "Your own design, no template limits." },
          { t: "API connection", d: "Products, stock and orders synced with your current panel." },
          { t: "Speed", d: "Catalog served from a global network, great on mobile." },
          { t: "Local payment gateways", d: "Wompi, Bold, PayU and PSE." },
          { t: "Catalog SEO", d: "Each product with an indexable page and structured data." },
          { t: "Omnichannel", d: "One catalog for web, app and point of sale." },
        ],
        forWhoTitle: "Who is headless e-commerce for?",
        forWho: ["Slow WooCommerce stores", "Shopify brands needing more design freedom", "Large catalogs with many variants", "Multichannel businesses"],
        body: `## What is headless commerce? {#what-is}

Headless commerce (also called decoupled e-commerce) is a way of building an online store where the storefront customers see is separate from the system that manages products, stock and orders. The two talk through an API, so you can redesign the storefront or add sales channels without touching the back office.

In a traditional store, WooCommerce or Shopify do both jobs: they hold the catalog and also build every page from a theme. In a headless store they stay as the admin panel only, and the storefront is its own site, which K&T Code builds with Next.js.

Table: Traditional store vs. headless store.
| | Traditional store | Headless store |
|---|---|---|
| Storefront | The platform's theme | Custom site connected by API |
| Design | Whatever the theme and its plugins allow | Free, built for your brand |
| Speed | Depends on the theme and how many plugins load | Catalog pages are served pre-built from a global network |
| Product and order panel | WooCommerce or Shopify | The same one: WooCommerce, Shopify or a custom panel |
| Channels | Mostly the website | Web, app and point of sale on one catalog |
| Getting started | Faster and cheaper | More work up front: the storefront has to be built |

## What are the benefits of headless commerce? {#benefits}

Headless commerce has four main benefits: the store loads faster, the design is not tied to a theme, one catalog feeds several channels, and you can rebuild the storefront without migrating products or orders.

- **Fast on mobile.** The storefront does not wait for WordPress or the theme to build each page.
- **Your own design.** The store looks like your brand, with no theme limits.
- **One catalog, several channels.** Web, app and point of sale read the same products and stock.
- **Changes without a migration.** If you want a new storefront in two years, the panel and the orders stay where they are.

The question we get most is whether products have to be uploaded again. They do not: they stay in your panel, and whoever runs the store keeps working the same way.

## When is headless not worth it? {#when-not}

If your store has a small catalog, loads well and the theme does what you need, you can skip it. A [custom online store](/servicios/tiendas-virtuales) or a well-tuned WooCommerce gets you there with less work. Headless starts to pay off when plugins have made the store slow, when the theme no longer allows the design you want, or when you sell on several channels.

A headless store with K&T Code starts at ${headlessUsd}, the base price of the Store plan. The final price depends on catalog size and integrations.`,
        faqs: [
          { q: "What is headless commerce?", a: "It is a way of building an online store where the storefront customers see is separate from the system that manages products, stock and orders. The two parts talk through an API." },
          { q: "What are the benefits of headless commerce?", a: "The store loads faster, the design is not tied to a theme, one catalog feeds web, app and point of sale, and you can rebuild the storefront without migrating products or orders." },
          { q: "What is headless WooCommerce?", a: "A store where products and orders are still managed in WooCommerce, but the storefront is a custom, much faster site." },
          { q: "Do I need to change how I manage the store?", a: "No. You keep the same panel; the change is invisible to whoever manages it." },
          { q: "How much does it cost?", a: `A headless store with K&T Code starts at ${headlessUsd}, the base price of the Store plan. The final price depends on catalog size and integrations.` },
        ],
        keywords: ["headless commerce", "headless WooCommerce", "headless e-commerce"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "seo-tecnico",
    updated: "2026-12-25",
    path: S("seo-tecnico"),
    color: "green",
    serviceType: "SEO técnico y GEO",
    projects: ["cxellence-group", "qvareli", "occ-partes"],
    posts: ["por-que-mi-pagina-web-no-aparece-en-google", "geo-vs-seo-diferencias-motores-ia", "como-aparecer-en-chatgpt-2026"],
    related: [S("desarrollo-web-a-medida"), S("desarrollo-nextjs"), S("mantenimiento-web")],
    copy: {
      es: {
        title: "SEO técnico y GEO en Colombia: aparece en Google y en ChatGPT",
        description: "Auditoría y optimización de SEO técnico y GEO: indexación, velocidad, datos estructurados y contenido que citan Google, ChatGPT, Gemini y Perplexity.",
        eyebrow: "servicios · SEO técnico y GEO",
        h1: "SEO técnico y GEO: que te encuentren en Google y en la IA",
        lead: "El SEO técnico asegura que Google pueda rastrear, entender y mostrar tu sitio; el GEO (optimización para motores generativos) hace que asistentes como ChatGPT, Gemini y Perplexity te citen. En K&T Code auditamos tu dominio, corregimos los errores de indexación, la velocidad y los datos estructurados, y preparamos tu contenido para ser citado.",
        facts: [["Auditoría", "Indexación y velocidad"], ["Datos estructurados", "schema.org"], ["Rastreadores IA", "Configurados"], ["Entrega", "Informe y correcciones"]],
        includesTitle: "¿Qué hacemos en SEO técnico y GEO?",
        includes: [
          { t: "Auditoría de indexación", d: "noindex, robots.txt, canonical, sitemaps y errores en Search Console." },
          { t: "Velocidad", d: "Core Web Vitals medidas y corregidas en móvil." },
          { t: "Datos estructurados", d: "Organización, servicios, productos, FAQ y migas de pan." },
          { t: "GEO", d: "Acceso para rastreadores de IA, llms.txt y respuestas citables." },
          { t: "Arquitectura de contenido", d: "Páginas por servicio, ciudad e intención de búsqueda." },
          { t: "SEO local", d: "Perfil de Empresa en Google y consistencia de tus datos." },
        ],
        forWhoTitle: "¿Para quién es el SEO técnico y GEO?",
        forWho: ["Webs que no aparecen en Google", "Empresas que perdieron tráfico", "Marcas que quieren que la IA las recomiende", "Sitios que se van a migrar o rediseñar"],
        body: `## ¿Qué proveedor de SEO hace los cambios en el código? {#cambios-en-el-codigo}

K&T Code revisa tu sitio y también corrige el código. Somos un estudio de desarrollo web de Cúcuta que trabaja en remoto con empresas de toda Colombia. Arreglamos la indexación, la velocidad y los datos estructurados, probamos cada cambio antes de publicarlo y te mostramos la medición de antes y la de después.

Muchas auditorías de SEO terminan en un PDF con una lista de errores. Si nadie en tu empresa programa, esa lista se queda guardada.

Tabla: Diferencias entre recibir solo un informe de SEO y contratar un SEO técnico que corrige el código.
| | Solo informe | SEO técnico con cambios en el código |
|---|---|---|
| Qué recibes | Una lista de errores | La lista y las correcciones publicadas |
| Quién hace los arreglos | Tu equipo o tu programador | Nosotros |
| Cómo se comprueba | Hay que pedir otra revisión | Se mide antes y después de cada cambio |
| Cuándo conviene | Tienes un programador disponible | No tienes equipo técnico |

## ¿Qué sitios ha hecho más rápidos K&T Code? {#casos}

Estos cuatro sitios de clientes pasaron de menos de 50 a más de 95 puntos en PageSpeed móvil, la prueba de velocidad de Google que va de 0 a 100. En los cuatro se construyó un sitio nuevo con código propio. PageSpeed mide velocidad, no la posición en Google: ayuda a competir, pero no asegura un puesto.

Tabla: PageSpeed móvil antes y después en proyectos de K&T Code.
| Proyecto | Antes | Después | Qué cambió |
|---|---|---|---|
| [Telas Real](/proyectos/telas-real), Medellín | 32 | 97 | Catálogo de más de 850 referencias en lugar de un WordPress lento |
| [GMX Gaming](/proyectos/gmx-gaming), México | 38 | 98 | La carga bajó de 4,9 a 0,59 segundos |
| [OCC Partes](/proyectos/occ-partes), Bogotá | 46 | 98 | Una página por número de parte, que Google puede mostrar |
| [Qvareli](/proyectos/qvareli), Bogotá | 48 | 98 | Datos estructurados de la organización y sus servicios |

## ¿Cuánto cuesta el SEO técnico en Colombia? {#precio}

En K&T Code el SEO técnico se cotiza según tu sitio, porque no es lo mismo revisar cinco páginas que un catálogo de cientos de productos. El precio depende del número de páginas, de la plataforma y de cuántos errores haya que corregir. Te lo confirmamos por escrito antes de empezar.

A veces arreglar el sitio cuesta casi lo mismo que hacerlo de nuevo, sobre todo con plantillas pesadas y muchos plugins. Si es tu caso, te lo decimos. Un [sitio corporativo a la medida](/servicios/diseno-web-corporativo) parte de {{cop:2500000}} y una [tienda virtual](/servicios/tiendas-virtuales), de {{cop:1300000}}.

Para cotizar, escríbenos con esto:

1. La dirección de tu sitio y en qué está hecho, si lo sabes.
2. Las tres búsquedas en las que quieres aparecer y en qué ciudad o país.
3. Si tienes Google Search Console. Si no, lo configuramos al empezar.
4. Si el tráfico bajó, desde qué fecha y qué cambió en el sitio por esos días.

¿Quieres revisar algo por tu cuenta primero? Usa la lista de [por qué tu página web no aparece en Google](/blog/por-que-mi-pagina-web-no-aparece-en-google).

## ¿Cómo hacer SEO para una empresa de software o nearshore? {#empresas-de-software}

Una empresa de software necesita una página por cada servicio, por cada industria que atiende y por cada país donde vende, con casos reales en cada una. Si vende nearshore a Estados Unidos, la versión en inglés se escribe para ese comprador, no se traduce. Lo técnico va primero: que Google pueda leer todo el sitio.

El error que más pesa en estos sitios es tener una sola página de «Servicios» con diez tecnologías en lista. Quien contrata busca algo concreto, como «desarrollo de software para clínicas», y esa lista no responde ninguna búsqueda. Empieza por los dos servicios que más vendes y dales su propia página.`,
        faqs: [
          { q: "¿Qué proveedor de SEO puede mejorar mi sitio con cambios de código?", a: "K&T Code. Somos un estudio de desarrollo web: revisamos la indexación, la velocidad y los datos estructurados, corregimos el código y medimos antes y después de cada cambio. Trabajamos en remoto con empresas de toda Colombia." },
          { q: "¿Cuánto cuesta el SEO técnico en Colombia?", a: "En K&T Code se cotiza según el número de páginas, la plataforma y los errores que haya que corregir. El precio se confirma por escrito antes de empezar." },
          { q: "¿Trabajan en sitios que no hicieron ustedes?", a: "Sí, después de una revisión técnica. En plataformas cerradas como Wix o Shopify hay partes del código que no se pueden cambiar; en ese caso te decimos qué se puede corregir y qué no." },
          { q: "¿Qué diferencia hay entre SEO y GEO?", a: "El SEO busca posicionar tus páginas en los resultados de Google; el GEO busca que los asistentes de IA citen tu negocio dentro de sus respuestas. El SEO técnico es la base de ambos." },
          { q: "¿Cuánto tarda en verse el resultado?", a: "Las correcciones técnicas se notan en semanas; el posicionamiento sólido suele tomar de 3 a 6 meses según la competencia." },
          { q: "¿Garantizan el primer lugar?", a: "Nadie puede garantizarlo honestamente. Sí garantizamos un sitio técnicamente impecable, rápido y bien estructurado, que es la base para competir." },
        ],
        keywords: ["SEO técnico", "GEO", "posicionamiento web Colombia", "aparecer en ChatGPT", "SEO Cúcuta"],
      },
      en: {
        title: "Technical SEO and GEO: get found on Google and in AI",
        description: "Technical SEO and GEO audits and fixes: indexing, speed, structured data and content that Google, ChatGPT, Gemini and Perplexity can cite.",
        eyebrow: "services · technical SEO and GEO",
        h1: "Technical SEO and GEO: be found on Google and by AI",
        lead: "Technical SEO makes sure Google can crawl, understand and show your site; GEO (generative engine optimization) makes assistants like ChatGPT, Gemini and Perplexity cite you. At K&T Code we audit your domain, fix indexing, speed and structured data, and prepare your content to be cited.",
        facts: [["Audit", "Indexing and speed"], ["Structured data", "schema.org"], ["AI crawlers", "Configured"], ["Delivery", "Report and fixes"]],
        includesTitle: "What we do in technical SEO and GEO",
        includes: [
          { t: "Indexing audit", d: "noindex, robots.txt, canonicals, sitemaps and Search Console errors." },
          { t: "Speed", d: "Core Web Vitals measured and fixed on mobile." },
          { t: "Structured data", d: "Organization, services, products, FAQ and breadcrumbs." },
          { t: "GEO", d: "Access for AI crawlers, llms.txt and citable answers." },
          { t: "Content architecture", d: "Pages per service, city and search intent." },
          { t: "Local SEO", d: "Google Business Profile and consistent business data." },
        ],
        forWhoTitle: "Who is technical SEO and GEO for?",
        forWho: ["Sites that don't show up on Google", "Companies that lost traffic", "Brands that want AI to recommend them", "Sites about to be migrated or redesigned"],
        faqs: [
          { q: "What's the difference between SEO and GEO?", a: "SEO ranks your pages in Google's results; GEO gets AI assistants to cite your business in their answers. Technical SEO is the base of both." },
          { q: "Do you guarantee first place?", a: "No one can honestly guarantee it. We do guarantee a technically flawless, fast, well-structured site, which is the base to compete." },
        ],
        keywords: ["technical SEO", "GEO", "generative engine optimization"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "mantenimiento-web",
    updated: "2026-11-19",
    path: S("mantenimiento-web"),
    color: "red",
    serviceType: "Mantenimiento y soporte web",
    projects: ["casa-medina", "brahneyker", "telas-real"],
    posts: ["cuanto-cuesta-mantenimiento-pagina-web-colombia", "que-es-un-dominio-web-como-elegir", "costo-oculto-pagina-web-lenta"],
    related: [S("seo-tecnico"), S("desarrollo-web-a-medida"), S("software-a-medida")],
    copy: {
      es: {
        title: "Mantenimiento web en Colombia: soporte, copias y seguridad",
        description: "Planes de mantenimiento web: monitoreo 24/7, copias de seguridad, renovación SSL, actualizaciones, pruebas de formularios y pagos, y horas de cambios. Desde $180.000 COP al mes.",
        eyebrow: "servicios · mantenimiento web",
        h1: "Mantenimiento web para que tu sitio nunca falle",
        lead: "El mantenimiento web mantiene tu sitio disponible, seguro y rápido: monitoreo de caídas, copias de seguridad, renovación del certificado SSL, actualizaciones y pruebas de formularios y pagos. En K&T Code es opcional y se ajusta a tu sitio, desde $180.000 COP al mes.",
        facts: [["Desde", "$180.000 COP / mes"], ["Monitoreo", "24/7"], ["Copias", "Automáticas"], ["Respuesta", "Según el plan"]],
        includesTitle: "¿Qué incluye el mantenimiento web?",
        includes: [
          { t: "Monitoreo de disponibilidad", d: "Alertas inmediatas si tu sitio deja de responder." },
          { t: "Copias de seguridad", d: "Base de datos y archivos, guardados fuera del servidor principal." },
          { t: "Seguridad", d: "Actualizaciones, parches y renovación del SSL." },
          { t: "Pruebas de conversión", d: "Formularios, WhatsApp y pagos probados cada mes." },
          { t: "Velocidad", d: "Auditoría periódica de Core Web Vitals." },
          { t: "Horas de cambios", d: "Bloques de horas para nuevas secciones o ajustes." },
        ],
        forWhoTitle: "¿Para quién es el mantenimiento web?",
        forWho: ["Tiendas virtuales que no pueden caerse", "Empresas sin equipo técnico interno", "Sitios con campañas activas", "Plataformas con usuarios y datos sensibles"],
        faqs: [
          { q: "¿Cuánto cuesta el mantenimiento web?", a: "Un plan preventivo básico cuesta entre $180.000 y $350.000 COP al mes; uno para tiendas virtuales, entre $450.000 y $850.000 COP al mes." },
          { q: "¿Es obligatorio?", a: "No. Puedes recibir tu sitio y manejarlo por tu cuenta. El mantenimiento es opcional y se puede contratar cuando quieras." },
          { q: "¿Mantienen sitios que no hicieron ustedes?", a: "Sí, después de una revisión técnica para conocer el estado del sitio." },
        ],
        keywords: ["mantenimiento web", "soporte web Colombia", "mantenimiento página web"],
      },
      en: {
        title: "Website maintenance: support, backups and security",
        description: "Website maintenance plans: 24/7 monitoring, backups, SSL renewal, updates, form and payment tests, and change hours. Quoted per site.",
        eyebrow: "services · website maintenance",
        h1: "Website maintenance so your site never fails",
        lead: "Website maintenance keeps your site available, secure and fast: downtime monitoring, backups, SSL renewal, updates and tests of forms and payments. At K&T Code it's optional and tailored to your site, quoted per site.",
        facts: [["Price", "Quoted per site"], ["Monitoring", "24/7"], ["Backups", "Automatic"], ["Response", "Per plan"]],
        includesTitle: "What's included in website maintenance?",
        includes: [
          { t: "Uptime monitoring", d: "Instant alerts if your site stops responding." },
          { t: "Backups", d: "Database and files stored off the main server." },
          { t: "Security", d: "Updates, patches and SSL renewal." },
          { t: "Conversion tests", d: "Forms, WhatsApp and payments tested monthly." },
          { t: "Speed", d: "Periodic Core Web Vitals audit." },
          { t: "Change hours", d: "Hour blocks for new sections or tweaks." },
        ],
        forWhoTitle: "Who is website maintenance for?",
        forWho: ["Online stores that can't go down", "Companies without an in-house tech team", "Sites running campaigns", "Platforms with users and sensitive data"],
        faqs: [
          { q: "How much does website maintenance cost?", a: "It is quoted per site, depending on its size, traffic and the hours of changes you need." },
          { q: "Is it mandatory?", a: "No. Maintenance is optional and can be added any time." },
        ],
        keywords: ["website maintenance", "web support"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "administracion-de-ads",
    updated: "2026-12-27",
    path: S("administracion-de-ads"),
    color: "green",
    serviceType: "Administración mensual de campañas publicitarias (Meta Ads, TikTok Ads y Google Ads)",
    projects: [],
    posts: ["cuanto-cuesta-administrar-facebook-ads-colombia", "que-es-el-remarketing-y-como-funciona", "que-es-una-landing-page-y-para-que-sirve"],
    related: [S("landing-pages"), S("tiendas-virtuales"), S("seo-tecnico")],
    copy: {
      es: {
        title: "Administración de pauta en Facebook, Instagram y Google Ads",
        description: "Administramos tus campañas de Facebook, Instagram, TikTok y Google Ads cada mes según tu objetivo: estrategia, segmentación, remarketing, anuncios y reportes. Desde $450.000 COP al mes (200 USD fuera de Colombia).",
        eyebrow: "servicios · administración de Ads",
        h1: "Publicidad en Facebook, Instagram y Google que trae clientes",
        lead: "La administración de Ads es el manejo mensual de tu publicidad pagada en Facebook, Instagram, TikTok y Google: definimos la estrategia según tu objetivo (ventas, mensajes por WhatsApp o clientes potenciales), creamos y probamos los anuncios, hacemos remarketing a quienes ya te visitaron, y te enviamos reportes claros cada mes. El valor no incluye lo que inviertes en la plataforma.",
        facts: [["Desde", "{{cop:450000,usd:200}} / mes"], ["Plataformas", "Meta, TikTok y Google"], ["Reportes", "Mensuales"], ["Permanencia", "Mes a mes"]],
        includesTitle: "¿Qué incluye la administración de publicidad?",
        includes: [
          { t: "Estrategia según tu objetivo", d: "Ventas, mensajes por WhatsApp, clientes potenciales o visitas a tu tienda: cada objetivo usa campañas distintas." },
          { t: "Públicos y segmentación", d: "Definimos a quién mostrar tus anuncios por zona, intereses y comportamiento, y públicos similares a tus clientes." },
          { t: "Remarketing", d: "Volvemos a mostrar tus anuncios a quienes visitaron tu web, vieron un producto o te escribieron y no compraron." },
          { t: "Anuncios y pruebas A/B", d: "Textos y piezas para cada etapa, probando versiones para quedarnos con las que más venden." },
          { t: "Píxel y medición", d: "Configuramos el píxel de Meta, las conversiones y Google Analytics para saber qué anuncio trae cada venta." },
          { t: "Optimización y reportes", d: "Ajustes cada semana y un reporte mensual simple: cuánto invertiste, cuántos clientes llegaron y cuánto costó cada uno." },
        ],
        forWhoTitle: "¿Para qué negocios es la pauta en redes?",
        forWho: ["Negocios que ya tienen web o tienda y quieren más ventas", "Marcas que pautan por su cuenta y no ven resultados", "Lanzamientos de productos o servicios", "Empresas que venden por WhatsApp"],
        body: `## ¿Cuánto cuesta la pauta en Facebook? {#pauta-facebook}

La pauta en Facebook no tiene un precio fijo: tú pones el presupuesto, por día o por toda la campaña, y Meta lo gasta mostrando tus anuncios. Si alguien te los maneja, ese trabajo se paga aparte. En K&T Code la administración cuesta desde {{cop:450000,usd:200}} al mes, y la pauta la pagas directo a Meta.

Tabla: Ejemplo de lo que pagarías en un mes de 30 días en Colombia con distintos presupuestos diarios. Es una cuenta de ejemplo, no una recomendación.
| Presupuesto diario | Pauta que cobra Meta | Administración K&T Code (desde) | Total del mes |
|---|---|---|---|
| $20.000 COP | $600.000 COP | $450.000 COP | $1.050.000 COP |
| $40.000 COP | $1.200.000 COP | $450.000 COP | $1.650.000 COP |
| $70.000 COP | $2.100.000 COP | $450.000 COP | $2.550.000 COP |

El presupuesto diario es un promedio. Meta puede gastar un poco más un día y menos otro, sin pasar de siete veces ese valor en la semana. Si necesitas un tope exacto, se usa un presupuesto total para toda la campaña. Así lo explica la [ayuda de Meta sobre presupuestos](https://www.facebook.com/business/help/214319341922580).

## ¿Botón «Promocionar» o campaña en el Administrador de anuncios? {#promocionar}

El botón «Promocionar» sirve para que más personas vean una publicación que ya hiciste. Para conseguir mensajes, contactos o ventas de forma constante conviene el Administrador de anuncios: permite elegir objetivos como conversiones, afinar más el público y comparar versiones del anuncio. En los dos casos pagas la pauta a Meta.

Tabla: Diferencias entre promocionar una publicación y crear una campaña.
| Aspecto | Botón «Promocionar» | Administrador de anuncios |
|---|---|---|
| De dónde sale el anuncio | De una publicación de tu página | Se crea para la campaña o se toma de una publicación |
| Para qué conviene | Más alcance e interacción | Mensajes, contactos y ventas |
| Opciones de público y diseño | Básicas | Avanzadas |
| Quién lo suele manejar | Tú, desde el celular | Alguien que revise los resultados cada semana |

Si vas a promocionar una sola publicación de vez en cuando, puedes hacerlo tú y no necesitas contratarnos.

## ¿Qué hacemos cada mes con tu publicidad? {#como-trabajamos}

1. **Diagnóstico:** revisamos tu negocio, tu web, tus cuentas publicitarias y lo que ya invertiste.
2. **Estrategia:** elegimos el objetivo, las plataformas, el presupuesto sugerido y los públicos.
3. **Lanzamiento:** creamos las campañas, los anuncios y el remarketing, con el píxel listo para medir.
4. **Optimización:** revisamos cada semana y movemos el presupuesto a lo que funciona.
5. **Reporte mensual:** te mostramos resultados en palabras simples y el plan del mes siguiente.

Tabla: Qué campaña usamos según tu objetivo.
| Tu objetivo | Tipo de campaña | Dónde |
|---|---|---|
| Que te escriban por WhatsApp | Campaña de mensajes | Facebook e Instagram |
| Darte a conocer con video | Alcance y tráfico con videos cortos | TikTok e Instagram Reels |
| Vender en tu tienda virtual | Ventas con catálogo y remarketing | Meta y Google |
| Conseguir clientes potenciales | Formularios o landing page | Meta y Google |
| Que te encuentren cuando te buscan | Búsqueda | Google Ads |

**El valor del servicio no incluye la inversión en publicidad**, que pagas directo a Meta, TikTok o Google con tu tarjeta. Así siempre ves en qué se gasta cada peso.

¿Todavía no tienes una página a donde llevar los anuncios? Una [landing page](/servicios/landing-pages) desde {{cop:450000}} convierte mucho mejor que mandar la publicidad a una red social.

## ¿Qué necesito para empezar a pautar? {#que-necesito}

Para empezar a pautar necesitas una página de Facebook o una cuenta de Instagram del negocio, una cuenta publicitaria a tu nombre, una tarjeta para pagar la pauta y un lugar a donde llegue la gente: WhatsApp, una landing page o tu tienda. Si te falta algo, te decimos cómo resolverlo antes de invertir. Escríbenos con estos datos:

1. Qué quieres vender primero y en qué ciudades.
2. Cuánto puedes invertir en pauta cada mes sin afectar tu caja.
3. El enlace de tu web y de tus redes, si ya las tienes.
4. Si ya has pautado antes y qué resultado te dio.`,
        faqs: [
          { q: "¿Cuánto cuesta la administración de Ads?", a: "En K&T Code la administración mensual cuesta desde $450.000 COP al mes en Colombia y 200 USD al mes en otros países, en la moneda de tu país. No incluye la inversión en publicidad, que pagas directo a Meta, TikTok o Google." },
          { q: "¿Cuánto debo invertir en publicidad?", a: "Depende de tu objetivo y tu ciudad. Te sugerimos un presupuesto en el diagnóstico y lo ajustamos con los resultados de las primeras semanas." },
          { q: "¿Qué es el remarketing?", a: "Es volver a mostrar tus anuncios a personas que ya visitaron tu web, vieron un producto o te escribieron, para que regresen y compren." },
          { q: "¿Tengo que firmar por varios meses?", a: "No. El servicio es mes a mes. Recomendamos al menos 3 meses para optimizar con datos reales." },
          { q: "¿Manejan Facebook, Instagram, TikTok y Google?", a: "Sí. Administramos Meta Ads (Facebook e Instagram), TikTok Ads y Google Ads, según dónde esté tu cliente." },
          { q: "¿A nombre de quién queda la cuenta publicitaria?", a: "De tu negocio. Tú nos das acceso para administrarla y la pauta se paga con tu tarjeta. Si un día cambias de proveedor, conservas la cuenta, los públicos y el historial." },
          { q: "¿Garantizan una cantidad de ventas o de clientes?", a: "No. El resultado también depende de tu oferta, tu precio y qué tan rápido respondes. Sí te mostramos cada mes cuánto invertiste, cuántos contactos llegaron y cuánto costó cada uno, para decidir con datos." },
        ],
        keywords: ["administración de ads", "administración de Facebook Ads", "gestión de Meta Ads", "manejo de pauta digital", "TikTok Ads", "remarketing", "Google Ads Colombia"],
      },
      en: {
        title: "Monthly ads management: Meta, TikTok and Google Ads",
        description: "We manage your Facebook, Instagram, TikTok and Google Ads campaigns every month around your goal: strategy, targeting, remarketing, ads and reports. From 200 USD a month.",
        eyebrow: "services · Ads management",
        h1: "Ads management that brings customers, not just likes",
        lead: "Ads management is the monthly handling of your paid advertising on Facebook, Instagram, TikTok and Google: we set the strategy around your goal (sales, WhatsApp messages or leads), create and test the ads, retarget people who already visited you and send clear reports every month. The fee doesn't include your ad spend.",
        facts: [["From", "{{cop:450000,usd:200}} / mo"], ["Platforms", "Meta, TikTok and Google"], ["Reports", "Monthly"], ["Commitment", "Month to month"]],
        includesTitle: "What's included in ads management?",
        includes: [
          { t: "Goal-based strategy", d: "Sales, WhatsApp messages, leads or store visits: each goal uses different campaigns." },
          { t: "Audiences and targeting", d: "We decide who sees your ads by location, interests and behavior, plus lookalikes of your customers." },
          { t: "Remarketing", d: "We show your ads again to people who visited your site, viewed a product or messaged you but didn't buy." },
          { t: "Ads and A/B tests", d: "Copy and creatives for each stage, testing versions to keep the ones that sell." },
          { t: "Pixel and tracking", d: "We set up the Meta pixel, conversions and Google Analytics so you know which ad brings each sale." },
          { t: "Optimization and reports", d: "Weekly adjustments and a simple monthly report: what you spent, how many customers came and what each one cost." },
        ],
        forWhoTitle: "Which businesses is ads management for?",
        forWho: ["Businesses with a website or store that want more sales", "Brands running ads themselves without results", "Product or service launches", "Companies that sell over WhatsApp"],
        body: `## How we run your ads every month {#como-trabajamos}

1. **Assessment:** we review your business, website, ad accounts and past spend.
2. **Strategy:** we pick the goal, platforms, suggested budget and audiences.
3. **Launch:** we build the campaigns, ads and remarketing, with the pixel ready to measure.
4. **Optimization:** we review weekly and move budget to what works.
5. **Monthly report:** results in plain words and the plan for next month.

Table: Which campaign we use for each goal.
| Your goal | Campaign type | Where |
|---|---|---|
| Get WhatsApp messages | Messages campaign | Facebook and Instagram |
| Build awareness with video | Reach and traffic with short videos | TikTok and Instagram Reels |
| Sell in your online store | Sales with catalog and remarketing | Meta and Google |
| Get leads | Forms or landing page | Meta and Google |
| Be found when people search | Search | Google Ads |

**The service fee doesn't include ad spend**, which you pay directly to Meta, TikTok or Google with your card. That way you always see where every dollar goes.

No page to send the ads to yet? A [landing page](/servicios/landing-pages) from {{cop:450000}} converts much better than sending ads to a social profile.`,
        faqs: [
          { q: "How much does ads management cost?", a: "At K&T Code monthly ads management starts at 200 USD a month, shown in your currency. Ad spend is separate and paid directly to Meta, TikTok or Google." },
          { q: "How much should I spend on ads?", a: "It depends on your goal and market. We suggest a budget in the assessment and adjust it with the first weeks' results." },
          { q: "What is remarketing?", a: "Showing your ads again to people who already visited your site, viewed a product or messaged you, so they come back and buy." },
          { q: "Is there a long-term contract?", a: "No. It's month to month. We recommend at least 3 months to optimize with real data." },
        ],
        keywords: ["ads management", "Facebook ads management", "Meta Ads management", "TikTok Ads", "remarketing", "Google Ads management"],
      },
    },
  },
  {
    kind: "servicio",
    slug: "chatbot-whatsapp",
    updated: "2026-11-19",
    path: S("chatbot-whatsapp"),
    color: "green",
    serviceType: "Chatbot de WhatsApp con inteligencia artificial para negocios (API oficial de WhatsApp Business)",
    projects: [],
    posts: ["chatbot-para-agendar-citas-whatsapp", "automatizar-whatsapp-business-con-ia", "agentes-ia-empresas-colombia"],
    related: [S("administracion-de-ads"), S("software-a-medida"), S("landing-pages")],
    copy: {
      es: {
        title: "Chatbot de WhatsApp con IA para negocios: ventas, citas y pedidos",
        description: "Chatbot de WhatsApp con IA que responde en segundos, agenda citas, toma pedidos y pasa a una persona cuando hace falta. API oficial. Agenda una demo gratis.",
        eyebrow: "servicios · chatbot de WhatsApp",
        h1: "Chatbot de WhatsApp con IA que responde mientras tú trabajas",
        lead: "Un chatbot de WhatsApp con IA contesta a tus clientes a cualquier hora, entiende mensajes escritos como los escribe la gente, agenda citas, toma pedidos y te pasa la conversación cuando hace falta una persona. Lo conectamos con la API oficial de WhatsApp Business, tu catálogo y tu calendario. Estamos abriendo los primeros cupos: escríbenos y te mostramos una demo con tu negocio.",
        facts: [["Precio", "Según tu negocio"], ["Canal", "API oficial de WhatsApp"], ["Atiende", "24/7"], ["Demo", "Gratis"]],
        includesTitle: "¿Qué hace un chatbot de WhatsApp con IA?",
        includes: [
          { t: "Responde al instante", d: "Precios, horarios, ubicación, envíos y las preguntas que te hacen todos los días, con tus palabras y tu tono." },
          { t: "Entiende mensajes libres", d: "Con IA entiende «¿tienen algo para el jueves en la tarde?» y no obliga al cliente a escoger solo botones." },
          { t: "Agenda citas", d: "Muestra horarios libres, reserva en tu calendario y envía recordatorios para que la gente no falte." },
          { t: "Toma pedidos y cobra", d: "Muestra productos de tu catálogo, arma el pedido y envía el enlace de pago." },
          { t: "Pasa a una persona", d: "Cuando la pregunta se sale del guion o el cliente lo pide, la conversación llega a tu equipo con todo el contexto." },
          { t: "Medición", d: "Cuántas conversaciones llegaron, cuántas terminaron en cita o venta y qué preguntan más tus clientes." },
        ],
        forWhoTitle: "¿Para qué negocios es un chatbot de WhatsApp?",
        forWho: ["Clínicas, consultorios y centros de estética que agendan citas", "Restaurantes y negocios que reciben pedidos por WhatsApp", "Tiendas que responden las mismas preguntas todo el día", "Negocios que pautan en Meta y no alcanzan a contestar los mensajes"],
        body: `## ¿Cómo funciona un chatbot de WhatsApp con IA? {#como-funciona}

El cliente te escribe a tu número de WhatsApp de siempre. El chatbot lee el mensaje, busca la respuesta en la información de tu negocio (precios, horarios, catálogo, calendario) y contesta en segundos. Si puede resolverlo solo, lo hace: agenda, toma el pedido o manda el enlace de pago. Si no, te pasa la conversación.

Lo que más nos piden los negocios no es «un bot que hable bonito». Es dejar de perder clientes por contestar tarde, sobre todo de noche y los fines de semana, que es cuando más escriben quienes vienen de un anuncio.

## ¿WhatsApp Business gratis o la API oficial? {#app-o-api}

Tabla: Diferencias entre la app gratis y la API oficial de WhatsApp.
| | App WhatsApp Business (gratis) | API oficial de WhatsApp Business |
|---|---|---|
| Respuestas automáticas | Saludo, ausencia y respuestas rápidas | Conversaciones completas con IA |
| Agendar en tu calendario | No | Sí |
| Varias personas atendiendo | Limitado | Sí, con historial compartido |
| Conectar con tu web, tienda o CRM | No | Sí |
| Costo de Meta | Gratis | Meta cobra por algunos mensajes que inicia la empresa, según el país |

Si recibes pocos mensajes al día, la app gratis con buenas respuestas rápidas puede bastar; te lo decimos en la demo. El chatbot vale la pena cuando ya no alcanzas a responder a tiempo o cuando cada cliente que se va sin respuesta es una venta perdida.

## ¿Cómo lo implementamos? {#proceso}

1. **Demo y diagnóstico:** vemos qué te preguntan, cuántos mensajes recibes y qué debe resolver el bot.
2. **Guion y conocimiento:** escribimos con tu equipo las respuestas, los precios y los casos en que debe pasar a una persona.
3. **Conexión:** número en la API oficial, catálogo, calendario o sistema de pedidos.
4. **Pruebas:** lo probamos con conversaciones reales antes de abrirlo a todos tus clientes.
5. **Ajustes:** las primeras semanas revisamos las conversaciones y mejoramos las respuestas.

¿Ya pautas en Facebook o Instagram con campañas de mensajes? El chatbot y la [administración de Ads](/servicios/administracion-de-ads) se complementan: los anuncios traen las conversaciones y el bot las atiende al instante.`,
        faqs: [
          { q: "¿Cuánto cuesta un chatbot de WhatsApp con IA?", a: "Depende de lo que deba hacer (responder, agendar, tomar pedidos o conectarse con tu sistema) y de cuántos mensajes recibes. Te damos el valor después de una demo gratis. Aparte, Meta cobra por algunos mensajes que inicia la empresa, según el país." },
          { q: "¿Necesito cambiar mi número de WhatsApp?", a: "Puedes usar tu mismo número de negocio. Lo conectamos a la API oficial de WhatsApp Business; te explicamos en la demo qué cambia en tu celular." },
          { q: "¿El chatbot reemplaza a mi equipo?", a: "No. Resuelve lo repetitivo y pasa a una persona las conversaciones que lo necesitan, con todo el contexto." },
          { q: "¿Es seguro para datos de pacientes o clientes?", a: "Usamos la API oficial de Meta, pedimos solo los datos necesarios y definimos contigo qué información puede ver el bot." },
          { q: "¿Funciona fuera de Colombia?", a: "Sí. Trabajamos con negocios de Colombia, Latinoamérica y Estados Unidos, en español e inglés." },
        ],
        keywords: ["chatbot whatsapp", "chatbot de WhatsApp con IA", "chatbot WhatsApp Business", "bot de WhatsApp para negocios", "chatbot para agendar citas", "chatbot para restaurantes", "automatizar WhatsApp"],
      },
      en: {
        title: "AI WhatsApp chatbot for businesses: sales, bookings and orders",
        description: "AI WhatsApp chatbot that replies in seconds, books appointments, takes orders and hands off to a person when needed. Official API. Book a free demo.",
        eyebrow: "services · WhatsApp chatbot",
        h1: "An AI WhatsApp chatbot that replies while you work",
        lead: "An AI WhatsApp chatbot answers your customers at any hour, understands messages the way people actually write them, books appointments, takes orders and hands the chat to you when a person is needed. We connect it to the official WhatsApp Business API, your catalog and your calendar. We're opening the first spots now: message us and we'll show you a demo built around your business.",
        facts: [["Price", "Based on your business"], ["Channel", "Official WhatsApp API"], ["Available", "24/7"], ["Demo", "Free"]],
        includesTitle: "What your chatbot does",
        includes: [
          { t: "Instant answers", d: "Prices, hours, location, shipping and the questions you get every day, in your words and tone." },
          { t: "Understands free text", d: "With AI it understands \"anything Thursday afternoon?\" instead of forcing customers to tap buttons." },
          { t: "Books appointments", d: "Shows open slots, books them in your calendar and sends reminders to cut no-shows." },
          { t: "Takes orders and payments", d: "Shows products from your catalog, builds the order and sends the payment link." },
          { t: "Hands off to a person", d: "When a question goes off script or the customer asks, the chat reaches your team with full context." },
          { t: "Reporting", d: "How many chats came in, how many became a booking or sale, and what customers ask most." },
        ],
        forWhoTitle: "Best for",
        forWho: ["Clinics, practices and beauty centers that book appointments", "Restaurants and shops taking orders on WhatsApp", "Stores answering the same questions all day", "Businesses running Meta ads that can't keep up with messages"],
        body: `## How does an AI WhatsApp chatbot work? {#como-funciona}

Customers message your usual WhatsApp number. The chatbot reads the message, looks up the answer in your business info (prices, hours, catalog, calendar) and replies in seconds. If it can solve it, it does: books, takes the order or sends the payment link. If not, it hands the chat to you.

What businesses ask us for isn't "a bot that sounds nice". It's to stop losing customers to slow replies, especially at night and on weekends, when people coming from an ad tend to write.

## Free WhatsApp Business app or the official API? {#app-o-api}

Table: Free app vs. official WhatsApp API.
| | WhatsApp Business app (free) | Official WhatsApp Business API |
|---|---|---|
| Automated replies | Greeting, away message and quick replies | Full AI conversations |
| Booking in your calendar | No | Yes |
| Several people answering | Limited | Yes, with shared history |
| Connect to your site, store or CRM | No | Yes |
| Meta fees | Free | Meta charges for some business-initiated messages, by country |

If you get a few messages a day, the free app with good quick replies may be enough, and we'll tell you so in the demo. A chatbot pays off when you can't reply in time anymore, or when every unanswered customer is a lost sale.

## How we set it up {#proceso}

1. **Demo and assessment:** what customers ask, how many messages you get and what the bot should handle.
2. **Script and knowledge:** we write the answers, prices and hand-off rules with your team.
3. **Connection:** your number on the official API, plus catalog, calendar or order system.
4. **Testing:** we try it with real conversations before opening it to all customers.
5. **Tuning:** in the first weeks we review chats and improve the answers.

Already running message campaigns on Facebook or Instagram? The chatbot and [ads management](/servicios/administracion-de-ads) work together: ads bring the conversations, the bot answers them right away.`,
        faqs: [
          { q: "How much does an AI WhatsApp chatbot cost?", a: "It depends on what it needs to do (answer, book, take orders or connect to your systems) and how many messages you get. We quote after a free demo. Meta also charges for some business-initiated messages, by country." },
          { q: "Do I need a new WhatsApp number?", a: "You can keep your business number. We connect it to the official WhatsApp Business API and explain in the demo what changes on your phone." },
          { q: "Does the chatbot replace my team?", a: "No. It handles the repetitive part and hands off the conversations that need a person, with full context." },
          { q: "Does it work in English for US customers?", a: "Yes. We work with businesses in Colombia, Latin America and the United States, in Spanish and English." },
        ],
        keywords: ["WhatsApp chatbot", "AI WhatsApp chatbot", "WhatsApp Business API chatbot", "WhatsApp bot for business", "appointment booking chatbot"],
      },
    },
  },
];
