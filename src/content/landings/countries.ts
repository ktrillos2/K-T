import { planById } from "@/lib/pricing";
import type { Landing, LandingCopy } from "./types";

/**
 * Páginas por país (fuera de Colombia): desarrollo web en remoto para México, Perú, EE. UU., etc.
 * Los precios salen de la tarifa en dólares de pricing.ts: {{usd:N}} en la tabla (dólares en el HTML que lee
 * Google y la moneda del visitante al elegir su país) y «200 USD» en los textos. Nunca pesos colombianos.
 * Para agregar un país: una entrada aquí y su ruta en src/app/[lang]/desarrollo-web-<slug>/page.tsx
 * (ver .claude/skills/paginas-por-pais/SKILL.md).
 */
type CountryData = {
  slug: string;
  updated: string;
  code: string;
  name: { es: string; en: string };
  lat: number;
  lng: number;
  color: Landing["color"];
  projects: string[];
  posts: string[];
  /** Medios de pago locales que integramos (lista natural en cada idioma). */
  payments: { es: string; en: string };
  /** Guía de precios en español del país (enlace del bloque de precios). */
  guideEs: { label: string; href: string };
  /** Sección propia del país: proyectos reales de allá o, si no hay, cuáles revisar. Markdown con su H2 en pregunta. */
  cases: { es: string; en: string };
  /** Pregunta frecuente propia del país. */
  faq: { es: { q: string; a: string }; en: { q: string; a: string } };
  /** Respuestas propias del país para «¿Cómo es el pago?» y «¿Cuánto tarda?» (si faltan, las generales). */
  terms?: { es: { pay: string; time: string }; en: { pay: string; time: string } };
  /** Guía de precios en inglés que se enlaza en la versión /en (si falta, la guía nearshore). */
  guideEn?: { label: string; href: string };
  /** Diferencia horaria o franja con Colombia (UTC−5). */
  hours: { es: string; en: string };
  sectors: { es: string[]; en: string[] };
  intro: { es: string; en: string };
  local: { es: string; en: string };
};

const COUNTRIES: CountryData[] = [
  {
    slug: "mexico",
    updated: "2026-12-31",
    code: "MX",
    name: { es: "México", en: "Mexico" },
    lat: 19.4326,
    lng: -99.1332,
    color: "red",
    projects: ["gmx-gaming", "brambila-inmobiliaria"],
    posts: ["precio-pagina-web-mexico", "cuanto-cuesta-una-pagina-web-latinoamerica", "como-vender-por-whatsapp-business"],
    payments: { es: "Mercado Pago, Stripe, OXXO y SPEI", en: "Mercado Pago, Stripe, OXXO and SPEI" },
    guideEn: { label: "what a website costs in Mexico", href: "/blog/precio-pagina-web-mexico" },
    hours: {
      es: "Colombia (UTC−5) va solo una hora adelante de Ciudad de México (UTC−6) todo el año: trabajamos dentro de tu horario laboral.",
      en: "Colombia (UTC−5) is just one hour ahead of Mexico City (UTC−6) all year: we work within your business day.",
    },
    guideEs: { label: "cuánto cuesta una página web en México", href: "/blog/precio-pagina-web-mexico" },
    cases: {
      es: `## ¿Qué páginas web ha hecho K&T Code en México? {#proyectos-pais}

Dos proyectos en línea que puedes visitar: la plataforma de torneos de GMX Gaming y el sitio de Brambila's Inmobiliaria, en Jalisco. Cada uno se entregó en unas 4 semanas.

- [GMX Gaming](/proyectos/gmx-gaming): inscripción automática de jugadores, brackets y panel de administración. La carga pasó de 4,9 a 0,59 segundos.
- [Brambila's Inmobiliaria](/proyectos/brambila-inmobiliaria): el equipo publica sus propiedades sin un programador y cada ficha se comparte por WhatsApp con vista previa. PageSpeed en móvil de 41 a 96.

> Excelente servicio, muy contento con el gran trabajo que realizan y siempre atentos a mis dudas
> — Gerardo, dueño de Brambila's Inmobiliaria`,
      en: `## Which websites has K&T Code built in Mexico? {#country-projects}

Two live projects you can visit: GMX Gaming's tournament platform and the Brambila's Inmobiliaria real estate site in Jalisco. Each took about 4 weeks.`,
    },
    faq: {
      es: { q: "¿Mi tienda en línea tiene que emitir facturas CFDI?", a: "No desde el primer día. Puedes emitir las facturas aparte con el servicio gratuito del SAT y conectar la tienda con tu sistema cuando el volumen de ventas lo justifique. Confirma con tu contador qué te toca según tu régimen." },
      en: { q: "Does my online store have to issue CFDI invoices?", a: "Not from day one. You can issue invoices separately with the free SAT service and connect the store to your system once sales volume justifies it. Check with your accountant." },
    },
    sectors: {
      es: ["Videojuegos y eSports", "Comercio electrónico", "Servicios profesionales", "Salud y bienestar", "Inmobiliarias", "Educación"],
      en: ["Gaming and eSports", "E-commerce", "Professional services", "Health and wellness", "Real estate", "Education"],
    },
    intro: {
      es: "K&T Code diseña y desarrolla páginas web, tiendas virtuales y software a la medida para empresas de México, en remoto desde Colombia. Entregamos proyectos como la plataforma de torneos de GMX Gaming, con diseño único, carga en menos de un segundo y el código a tu nombre.",
      en: "K&T Code designs and builds custom websites, online stores and software for companies in Mexico, remotely from Colombia. We've delivered projects like GMX Gaming's tournament platform, with a unique design, sub-second load times and the code in your name.",
    },
    local: {
      es: "Trabajamos con empresas de Ciudad de México, Guadalajara, Monterrey y todo el país por videollamada, con entregas por etapas. Integramos los pagos que usan tus clientes mexicanos y optimizamos tu sitio para aparecer en Google México y en los buscadores con IA.",
      en: "We work with companies in Mexico City, Guadalajara, Monterrey and the whole country over video calls, with staged deliveries. We integrate the payment methods your Mexican customers use and optimize your site to rank on Google Mexico and in AI search.",
    },
  },
  {
    slug: "estados-unidos",
    updated: "2026-12-31",
    code: "US",
    name: { es: "Estados Unidos", en: "the United States" },
    lat: 38.9072,
    lng: -77.0369,
    color: "yellow",
    projects: ["ecg-construction"],
    posts: ["nearshore-desarrollo-web-latinoamerica", "pagina-web-pequeno-negocio-estados-unidos", "cuanto-cuesta-una-pagina-web-latinoamerica"],
    payments: { es: "Stripe, PayPal y tarjetas de crédito", en: "Stripe, PayPal and credit cards" },
    guideEn: { label: "what a small business website costs in the US", href: "/blog/pagina-web-pequeno-negocio-estados-unidos" },
    hours: {
      es: "Colombia (UTC−5) tiene la misma hora que Miami y Nueva York de noviembre a marzo y una hora menos el resto del año; con Chicago y Houston coincide en verano y va una hora adelante en invierno: nearshore real, con reuniones en tu horario laboral.",
      en: "Colombia (UTC−5) matches Miami and New York time from November to March and is one hour behind the rest of the year; it matches Chicago and Houston in summer and is one hour ahead in winter: real nearshore, with meetings during your business day.",
    },
    guideEs: { label: "cómo elegir y cotizar una página web para un pequeño negocio en Estados Unidos", href: "/blog/pagina-web-pequeno-negocio-estados-unidos" },
    cases: {
      es: `## ¿Qué páginas web ha hecho K&T Code en Estados Unidos? {#proyectos-pais}

[ECG Construction](/proyectos/ecg-construction), un contratista de concreto y pisos epóxicos en Snohomish, estado de Washington. Su sitio está en inglés y español, tiene una página por cada servicio y cubre 13 zonas de trabajo, para que lo encuentren quienes buscan un contratista en su ciudad. Quien llega puede llamar o pedir un estimado gratis.

Esa misma estructura le sirve a un negocio de techos, limpieza o jardinería: una página por servicio, una por ciudad y un botón para llamar. Si tus clientes hablan español e inglés, las dos versiones se escriben por separado; no usamos un traductor automático encima del sitio.`,
      en: `## Which websites has K&T Code built in the United States? {#country-projects}

[ECG Construction](/proyectos/ecg-construction), a concrete and epoxy flooring contractor in Snohomish, Washington. The site runs in English and Spanish, has a page for each service and covers 13 service areas, so homeowners searching for a contractor in their city can find it. Visitors can call or request a free estimate.

The same structure works for a roofing, cleaning or landscaping business: one page per service, one per city and a button to call. If your customers speak both languages, we write each version separately instead of placing an automatic translator on top of the site.`,
    },
    faq: {
      es: { q: "¿Hacen páginas web en inglés y español?", a: "Sí. Escribimos cada versión para su público en lugar de traducirla de forma automática, y cada idioma tiene sus propias páginas para Google. ECG Construction, contratista en el estado de Washington, tiene su sitio en los dos idiomas." },
      en: { q: "Do you build websites in English and Spanish?", a: "Yes. We write each version for its audience instead of translating it automatically, and each language gets its own pages for Google. ECG Construction, a contractor in Washington state, has its site in both languages." },
    },
    sectors: {
      es: ["Negocios locales y servicios a domicilio", "Comercio electrónico", "Inmobiliarias", "Salud y bienestar", "Servicios profesionales", "Startups y software (SaaS)"],
      en: ["Local businesses and home services", "E-commerce", "Real estate", "Health and wellness", "Professional services", "Startups and SaaS"],
    },
    intro: {
      es: "K&T Code diseña y desarrolla páginas web, tiendas virtuales y software a la medida para empresas de Estados Unidos, en remoto desde Colombia. Trabajamos en español e inglés, con diseño único, carga en menos de un segundo y el código a tu nombre.",
      en: "K&T Code designs and builds custom websites, online stores and software for companies in the United States, remotely from Colombia. We work in English and Spanish, with a unique design, sub-second load times and the code in your name.",
    },
    local: {
      es: "Atendemos negocios en Miami, Nueva York, Houston, Los Ángeles, Chicago y todo el país por videollamada, con entregas por etapas y comunicación en español o inglés. Integramos pagos con Stripe y PayPal y optimizamos tu sitio para aparecer en Google Estados Unidos y en los buscadores con IA, también para tu audiencia hispana.",
      en: "We serve businesses in Miami, New York, Houston, Los Angeles, Chicago and across the country over video calls, with staged deliveries and communication in English or Spanish. We integrate Stripe and PayPal payments and optimize your site to rank on Google US and in AI search, including for your Hispanic audience.",
    },
  },
  {
    slug: "peru",
    updated: "2026-12-31",
    code: "PE",
    name: { es: "Perú", en: "Peru" },
    lat: -12.0464,
    lng: -77.0428,
    color: "red",
    projects: ["autos-saldo", "estrella-de-david"],
    posts: ["precio-pagina-web-peru", "cuanto-cuesta-una-pagina-web-latinoamerica", "como-vender-por-whatsapp-business"],
    payments: { es: "Yape, Plin, Niubiz y Culqi", en: "Yape, Plin, Niubiz and Culqi" },
    guideEn: { label: "what a website costs in Peru", href: "/blog/precio-pagina-web-peru" },
    hours: {
      es: "Perú y Colombia tienen la misma hora todo el año (UTC−5, sin horario de verano): trabajamos exactamente en tu horario laboral.",
      en: "Peru and Colombia share the same time all year (UTC−5, no daylight saving time): we work exactly within your business day.",
    },
    guideEs: { label: "qué define el precio de una página web en Perú", href: "/blog/precio-pagina-web-peru" },
    cases: {
      es: `## ¿Qué páginas web ha hecho K&T Code en Perú? {#proyectos-pais}

Dos proyectos en Lima, los dos en línea y entregados en unas 3 semanas: el marketplace de vehículos de Auto Saldo y el sitio de cotización de buses turísticos de Estrella de David.

- [Auto Saldo](/proyectos/autos-saldo): filtros instantáneos, ficha de cada vehículo y contacto directo entre comprador y vendedor por WhatsApp. PageSpeed en móvil de 49 a 97.
- [Estrella de David](/proyectos/estrella-de-david): rediseño completo, con un flujo para cotizar el alquiler de buses. PageSpeed en móvil de 38 a 98.

> Ponen mucha atención a los detalles y siempre están atentos ante cualquier duda o gestión
> — Ruby Mendoza, encargada de Comunicación de Estrella de David`,
      en: `## Which websites has K&T Code built in Peru? {#country-projects}

Two projects in Lima, both live and delivered in about 3 weeks: Auto Saldo's vehicle marketplace and Estrella de David's tour bus quoting site.

- [Auto Saldo](/proyectos/autos-saldo): instant filters, a detail page for each vehicle and direct WhatsApp contact between buyer and seller. Mobile PageSpeed went from 49 to 97.
- [Estrella de David](/proyectos/estrella-de-david): a full redesign with a flow for requesting tour bus quotes. Mobile PageSpeed went from 38 to 98.`,
    },
    faq: {
      es: { q: "¿Mi tienda puede cobrar con Yape y Plin?", a: "Sí. Integramos Yape, Plin y tarjetas por medio de pasarelas como Niubiz o Culqi. Cada una tiene su comisión y sus condiciones de afiliación, que conviene confirmar con el proveedor antes de fijar tus precios." },
      en: { q: "Can my store take Yape and Plin payments?", a: "Yes. We integrate Yape, Plin and cards through gateways such as Niubiz or Culqi. Each one has its own fee and sign-up conditions, so confirm them with the provider before setting your prices." },
    },
    sectors: {
      es: ["Turismo y transporte", "Compraventa de vehículos", "Comercio electrónico", "Servicios profesionales", "Inmobiliarias", "Educación"],
      en: ["Tourism and transportation", "Vehicle marketplaces", "E-commerce", "Professional services", "Real estate", "Education"],
    },
    intro: {
      es: "K&T Code diseña y desarrolla páginas web, tiendas virtuales y software a la medida para empresas del Perú, en remoto desde Colombia. Entregamos proyectos en Lima como el marketplace de vehículos de Auto Saldo y el sitio de cotización de buses turísticos de Estrella de David, con diseño único, carga en menos de un segundo y el código a tu nombre.",
      en: "K&T Code designs and builds custom websites, online stores and software for companies in Peru, remotely from Colombia. We've delivered projects in Lima like Auto Saldo's vehicle marketplace and Estrella de David's tour bus quoting site, with a unique design, sub-second load times and the code in your name.",
    },
    local: {
      es: "Trabajamos con empresas de Lima, Arequipa, Trujillo, Cusco y todo el país por videollamada, con entregas por etapas. Integramos los pagos que usan tus clientes peruanos, como Yape, Plin y tarjetas con Niubiz o Culqi, y optimizamos tu sitio para aparecer en Google Perú y en los buscadores con IA.",
      en: "We work with companies in Lima, Arequipa, Trujillo, Cusco and the whole country over video calls, with staged deliveries. We integrate the payment methods your Peruvian customers use, such as Yape, Plin and cards through Niubiz or Culqi, and optimize your site to rank on Google Peru and in AI search.",
    },
  },
  {
    slug: "ecuador",
    updated: "2026-12-31",
    code: "EC",
    name: { es: "Ecuador", en: "Ecuador" },
    lat: -0.1807,
    lng: -78.4678,
    color: "yellow",
    projects: ["telas-real", "estrella-de-david", "autos-saldo"],
    posts: ["precio-pagina-web-ecuador", "cuanto-cuesta-una-pagina-web-latinoamerica", "como-vender-por-whatsapp-business"],
    payments: { es: "Payphone, Datafast y transferencias bancarias", en: "Payphone, Datafast and bank transfers" },
    guideEn: { label: "what a website costs in Ecuador", href: "/blog/precio-pagina-web-ecuador" },
    hours: {
      es: "Ecuador continental y Colombia tienen la misma hora todo el año (UTC−5, sin horario de verano); Galápagos va una hora atrás. Las reuniones caen dentro de tu jornada laboral.",
      en: "Mainland Ecuador and Colombia share the same time all year (UTC−5, no daylight saving time); the Galápagos are one hour behind. Meetings fall within your normal business day.",
    },
    guideEs: { label: "qué costos se suman y qué pide el SRI en la guía de precios para Ecuador", href: "/blog/precio-pagina-web-ecuador" },
    cases: {
      es: `## ¿Qué proyectos puedo revisar si mi empresa está en Ecuador? {#proyectos-pais}

Todavía no tenemos un proyecto de Ecuador publicado, y preferimos decirlo antes de la primera llamada. Sí puedes abrir sitios nuestros que resuelven lo mismo que nos pide un negocio ecuatoriano:

- Si vendes por catálogo: [Telas Real](/proyectos/telas-real), en Colombia, con más de 850 referencias, filtros y cotización por WhatsApp.
- Si trabajas en turismo: [Estrella de David](/proyectos/estrella-de-david), en Perú, donde el viajero cotiza el bus desde la web.
- Si publicas vehículos o propiedades: [Auto Saldo](/proyectos/autos-saldo), en Perú, con filtros y ficha de cada vehículo.

Ábrelos desde tu celular con datos móviles. Es la prueba más honesta de cómo va a cargar el tuyo.`,
      en: `## Which projects can I check if my company is in Ecuador? {#country-projects}

We don't have a published project from Ecuador yet, and we'd rather say so before the first call. You can open sites of ours that solve similar needs:

- If you sell from a catalog: [Telas Real](/proyectos/telas-real) in Colombia, with over 850 items, filters and quotes over WhatsApp.
- If you work in tourism: [Estrella de David](/proyectos/estrella-de-david) in Peru, where travelers request a bus quote on the site.
- If you list vehicles or properties: [Auto Saldo](/proyectos/autos-saldo) in Peru, with filters and a page for each vehicle.`,
    },
    faq: {
      es: { q: "¿La tienda se puede conectar con la facturación electrónica del SRI?", a: "Sí, pero no hace falta desde el primer día. Con pocas ventas puedes emitir los comprobantes en el Facturador SRI en línea, que es gratis, y conectar la tienda cuando facturar a mano te quite horas. Tu contador te confirma qué régimen te aplica." },
      en: { q: "Can the store connect to SRI electronic invoicing?", a: "Yes, but you don't need it from day one. With few sales you can issue invoices in the SRI's free online tool and connect the store once manual invoicing takes up hours of your week. Your accountant can confirm which regime applies." },
    },
    sectors: {
      es: ["Comercio electrónico", "Turismo y hotelería", "Exportadoras y agroindustria", "Servicios profesionales", "Inmobiliarias", "Salud y consultorios"],
      en: ["E-commerce", "Tourism and hospitality", "Exporters and agribusiness", "Professional services", "Real estate", "Health clinics"],
    },
    intro: {
      es: "K&T Code diseña y desarrolla páginas web, tiendas virtuales y software a la medida para empresas de Ecuador, en remoto desde Colombia. Como Ecuador usa el dólar, cotizamos en USD sin conversiones raras, con diseño único, carga en menos de un segundo y el código a tu nombre.",
      en: "K&T Code designs and builds custom websites, online stores and software for companies in Ecuador, remotely from Colombia. Since Ecuador uses the US dollar, we quote in USD with no currency surprises, plus a unique design, sub-second load times and the code in your name.",
    },
    local: {
      es: "Trabajamos con negocios de Quito, Guayaquil, Cuenca, Manta y el resto del país por videollamada, con entregas por etapas. Integramos cobros con Payphone o Datafast, dejamos lista la tienda para conectarse con tu facturación electrónica del SRI y optimizamos el sitio para aparecer en Google Ecuador y en los buscadores con IA.",
      en: "We work with businesses in Quito, Guayaquil, Cuenca, Manta and the rest of the country over video calls, with staged deliveries. We integrate payments through Payphone or Datafast, prepare your store to connect with your SRI electronic invoicing and optimize the site to rank on Google Ecuador and in AI search.",
    },
  },
  {
    slug: "chile",
    updated: "2026-12-31",
    code: "CL",
    name: { es: "Chile", en: "Chile" },
    lat: -33.4489,
    lng: -70.6693,
    color: "red",
    projects: ["motofox", "occ-partes", "brambila-inmobiliaria"],
    posts: ["precio-pagina-web-chile", "cuanto-cuesta-una-pagina-web-latinoamerica", "como-crear-una-tienda-online-desde-cero"],
    payments: { es: "Webpay de Transbank, Mercado Pago y Flow", en: "Transbank Webpay, Mercado Pago and Flow" },
    hours: {
      es: "Chile va 2 horas adelante de Colombia en su horario de verano (septiembre a abril) y 1 hora en invierno. Agendamos las reuniones en la mañana de Colombia, que en Santiago cae en plena jornada.",
      en: "Chile is 2 hours ahead of Colombia during its summer time (September to April) and 1 hour ahead in winter. We book meetings in the Colombian morning, which lands in the middle of the workday in Santiago.",
    },
    guideEs: { label: "qué define el precio de una página web en Chile", href: "/blog/precio-pagina-web-chile" },
    cases: {
      es: `## ¿Qué proyectos puedo revisar si mi empresa está en Chile? {#proyectos-pais}

Aún no hay un proyecto chileno en nuestro portafolio. Para saber si encajamos, mira uno parecido al tuyo:

- Tienda con muchos productos: [Motofox](/proyectos/motofox), en Colombia, con búsqueda instantánea y una compra de pocos pasos.
- Repuestos o insumos para empresas: [OCC Partes](/proyectos/occ-partes), en Colombia, donde el cliente busca por número de parte y pide cotización.
- Corretaje de propiedades: [Brambila's Inmobiliaria](/proyectos/brambila-inmobiliaria), en México, con filtros y fichas que se comparten por WhatsApp.

Lo que sí cambia para Chile es el cobro con Webpay o Flow y la boleta o factura electrónica del SII. Dinos desde el inicio cuál usas, porque eso define parte de la cotización.`,
      en: `## Which projects can I check if my company is in Chile? {#country-projects}

There isn't a Chilean project in our portfolio yet. To see if we're a fit, look at one similar to yours:

- A store with many products: [Motofox](/proyectos/motofox) in Colombia, with instant search and a short checkout.
- Parts or supplies for businesses: [OCC Partes](/proyectos/occ-partes) in Colombia, where buyers search by part number and request a quote.
- Real estate: [Brambila's Inmobiliaria](/proyectos/brambila-inmobiliaria) in Mexico, with filters and listings that share well on WhatsApp.

What does change for Chile is payment through Webpay or Flow and SII electronic receipts. Tell us early which one you use, because it affects the quote.`,
    },
    faq: {
      es: { q: "¿Mi tienda puede cobrar con Webpay?", a: "Sí. Conectamos Webpay de Transbank, Mercado Pago o Flow, según el que ya tengas contratado. La afiliación y la comisión las define cada proveedor, así que confírmalas con él antes de fijar tus precios." },
      en: { q: "Can my store take Webpay payments?", a: "Yes. We connect Transbank Webpay, Mercado Pago or Flow, depending on which one you already have. Each provider sets its own sign-up terms and fees, so confirm them before setting your prices." },
    },
    sectors: {
      es: ["Comercio electrónico", "Servicios profesionales", "Turismo y vino", "Inmobiliarias", "Educación y cursos", "Salud y clínicas"],
      en: ["E-commerce", "Professional services", "Tourism and wine", "Real estate", "Education and courses", "Health clinics"],
    },
    intro: {
      es: "K&T Code diseña y desarrolla páginas web, tiendas virtuales y software a la medida para empresas de Chile, en remoto desde Colombia. Cotizamos en pesos chilenos, cobramos con Webpay y entregamos un sitio con diseño propio que carga en menos de un segundo, con el código a tu nombre.",
      en: "K&T Code designs and builds custom websites, online stores and software for companies in Chile, remotely from Colombia. We quote in Chilean pesos, set up Webpay checkout and deliver a site with its own design that loads in under a second, with the code in your name.",
    },
    local: {
      es: "Trabajamos con negocios de Santiago, Valparaíso, Viña del Mar, Concepción y Antofagasta por videollamada, con entregas por etapas. En las tiendas conectamos Webpay de Transbank, Mercado Pago o Flow, dejamos el flujo listo para tu boleta o factura electrónica del SII y optimizamos el sitio para aparecer en Google Chile y en los buscadores con IA.",
      en: "We work with businesses in Santiago, Valparaíso, Viña del Mar, Concepción and Antofagasta over video calls, with staged deliveries. For online stores we connect Transbank Webpay, Mercado Pago or Flow, prepare the checkout for your SII electronic receipts and invoices and optimize the site to rank on Google Chile and in AI search.",
    },
  },
  {
    slug: "panama",
    updated: "2027-01-01",
    code: "PA",
    name: { es: "Panamá", en: "Panama" },
    lat: 8.9824,
    lng: -79.5199,
    color: "green",
    projects: ["millan-experiences", "eccodotaciones", "casa-medina"],
    posts: ["cuanto-cuesta-una-pagina-web-latinoamerica", "como-crear-una-tienda-online-desde-cero", "como-vender-por-whatsapp-business"],
    payments: { es: "Yappy, PagueloFacil y tarjetas", en: "Yappy, PagueloFacil and cards" },
    hours: {
      es: "Panamá y Colombia comparten la misma hora todo el año (UTC−5, sin horario de verano): si nos escribes a las 9 de la mañana, aquí también son las 9.",
      en: "Panama and Colombia share the same time all year (UTC−5, no daylight saving time): when it's 9 a.m. for you, it's also 9 a.m. for us.",
    },
    guideEs: { label: "qué cambia el precio de una página web en cada país", href: "/blog/cuanto-cuesta-una-pagina-web-latinoamerica" },
    cases: {
      es: `## ¿Qué proyectos puedo revisar si mi empresa está en Panamá? {#proyectos-pais}

No tenemos todavía un proyecto panameño publicado. Estos tres están en Colombia y se parecen a lo que necesita un hotel, un distribuidor o una inmobiliaria de Panamá:

- Turismo con clientes extranjeros: [Millan Experiences](/proyectos/millan-experiences), en Cartagena, con versión en inglés y español y un formulario donde el viajero pone sus fechas.
- Venta a empresas: [Eccodotaciones](/proyectos/eccodotaciones), un catálogo de seguridad industrial con filtros técnicos, pagos e inventario.
- Inmobiliaria: [Casa Medina](/proyectos/casa-medina), en Villavicencio, con buscador y una ficha para cada propiedad.

Para una tienda panameña hay dos cosas que conviene decirnos en la primera llamada: si ya tienes Yappy Comercial y cómo emites tus facturas. Las dos cambian la cotización.`,
      en: `## Which projects can I check if my company is in Panama? {#country-projects}

We don't have a published project from Panama yet. These three are in Colombia and are close to what a hotel, a distributor or a real estate agency in Panama needs:

- Tourism with foreign guests: [Millan Experiences](/proyectos/millan-experiences) in Cartagena, in English and Spanish, with a form where travelers enter their dates.
- Selling to businesses: [Eccodotaciones](/proyectos/eccodotaciones), a workplace safety catalog with technical filters, payments and inventory.
- Real estate: [Casa Medina](/proyectos/casa-medina) in Villavicencio, with search and a page for each property.

For a store in Panama, tell us two things on the first call: whether you already have a Yappy business account and how you issue invoices. Both affect the quote.`,
    },
    faq: {
      es: { q: "¿La tienda se conecta con la factura electrónica de la DGI?", a: "Sí, a través de un proveedor autorizado (PAC). El Facturador Gratuito de la DGI no se integra con otros sistemas y es para quienes ingresan hasta B/. 36.000 al año y emiten hasta 100 documentos al mes. Si estás ahí, puedes facturar aparte. Confírmalo con tu contador." },
      en: { q: "Can the store connect to DGI electronic invoicing?", a: "Yes, through an authorized provider (PAC). The DGI's free invoicing tool doesn't integrate with other systems and is for businesses with up to B/. 36,000 in yearly income and 100 documents a month. If that's you, you can invoice separately. Check with your accountant." },
    },
    terms: {
      es: {
        pay: "Pagas 50% al iniciar el diseño y 50% después de las pruebas y el lanzamiento, por transferencia internacional o tarjeta. La cotización va en dólares, así que desde Panamá no tienes que calcular ningún cambio de moneda. El dominio, el hosting y las comisiones de cobro van aparte.",
        time: "Una landing tarda entre 7 y 12 días, un sitio corporativo entre 15 y 25 días y una tienda virtual entre 25 y 40 días. Lo que más atrasa un proyecto son los textos y las fotos: si los tienes listos desde el inicio, es más fácil cumplir el plazo corto.",
      },
      en: {
        pay: "You pay 50% when design starts and 50% after testing and launch, by international transfer or card. We quote in US dollars, so from Panama there is no exchange rate to work out. The domain, hosting and payment provider fees are paid separately.",
        time: "A landing page takes 7 to 12 days, a corporate site 15 to 25 days and an online store 25 to 40 days. Missing texts and photos are what delay a project most, so having them ready from the start makes the shorter time easier to meet.",
      },
    },
    sectors: {
      es: ["Turismo y hotelería", "Distribuidores y comercio mayorista", "Logística y transporte", "Inmobiliarias", "Servicios legales y contables", "Comercio electrónico"],
      en: ["Tourism and hospitality", "Distributors and wholesale", "Logistics and transport", "Real estate", "Legal and accounting services", "E-commerce"],
    },
    intro: {
      es: "K&T Code diseña y desarrolla páginas web, tiendas virtuales y software a la medida para empresas de Panamá, en remoto desde Colombia. Tenemos la misma hora que tú y cotizamos en dólares. Recibes un sitio con diseño propio, en español o también en inglés, y el código a tu nombre.",
      en: "K&T Code designs and builds custom websites, online stores and software for companies in Panama, remotely from Colombia. We share your time zone and quote in US dollars. You get a site with its own design, in English, Spanish or both, and the code in your name.",
    },
    local: {
      es: "Trabajamos por videollamada con negocios de Ciudad de Panamá, Colón, David, Santiago y Chitré, con entregas por etapas. Si vendes en línea, conectamos Yappy con tu cuenta de Yappy Comercial y las tarjetas con una pasarela como PagueloFacil. Si tus clientes llegan de otros países, escribimos la versión en inglés aparte, sin traductor automático. El sitio queda preparado para aparecer en Google Panamá y en los buscadores con IA.",
      en: "We work over video calls with businesses in Panama City, Colón, David, Santiago and Chitré, with staged deliveries. If you sell online, we connect Yappy through your Yappy business account and cards through a gateway such as PagueloFacil. If your customers come from abroad, we write the English and Spanish versions separately, with no automatic translator. The site is set up to appear on Google Panama and in AI search.",
    },
  },
];

/** Tarifa fija en dólares fuera de Colombia. El sitio corporativo no tiene: se cotiza. */
type FixedPlan = "landing" | "tienda" | "software";
const usdOf = (id: FixedPlan) => planById(id).usd!;
const cell = (id: FixedPlan) => `{{usd:${usdOf(id)}}}`;
const usdEs = (id: FixedPlan) => `${usdOf(id).toLocaleString("es-CO")} USD`;
const usdEn = (id: FixedPlan) => `$${usdOf(id).toLocaleString("en-US")} USD`;

const table = (c: CountryData, lang: "es" | "en") =>
  lang === "es"
    ? `Tabla: Precios de partida de K&T Code para empresas de ${c.name.es}.
| Plan | Desde | Entrega | Ideal para |
|---|---|---|---|
| [Landing page](/servicios/landing-pages) | ${cell("landing")} | 7 a 12 días | Campañas y captación |
| [Tienda virtual](/servicios/tiendas-virtuales) | ${cell("tienda")} | 25 a 40 días | Vender en línea con pagos locales |
| [Sitio corporativo](/servicios/diseno-web-corporativo) | Se cotiza | 15 a 25 días | Presencia completa de la empresa |
| [Software a medida](/servicios/software-a-medida) | ${cell("software")} | 4 a 12 semanas | Paneles, plataformas y automatización |`
    : `Table: K&T Code starting prices for companies in ${c.name.en}.
| Plan | From | Delivery | Best for |
|---|---|---|---|
| [Landing page](/servicios/landing-pages) | ${cell("landing")} | 7 to 12 days | Campaigns and lead capture |
| [Online store](/servicios/tiendas-virtuales) | ${cell("tienda")} | 25 to 40 days | Selling online with local payments |
| [Corporate website](/servicios/diseno-web-corporativo) | Custom quote | 15 to 25 days | A complete company presence |
| [Custom software](/servicios/software-a-medida) | ${cell("software")} | 4 to 12 weeks | Dashboards, platforms and automation |`;

/** Meta descripción: la versión completa si cabe en 160 caracteres (lo que muestra Google); si no, la corta. */
const fit = (full: string, short: string) => (full.length <= 160 ? full : short);

/** La guía de precios de Latinoamérica solo existe en español: en /en se enlaza esta si el país no tiene guía propia. */
const NEARSHORE_GUIDE = { label: "nearshore web development costs in Latin America", href: "/blog/nearshore-desarrollo-web-latinoamerica" };

const copyEs = (c: CountryData): LandingCopy => ({
  title: `Diseño y desarrollo de páginas web en ${c.name.es}`,
  description: fit(
    `Páginas web, tiendas y software a la medida para empresas de ${c.name.es}: diseño único, carga en menos de un segundo y pagos con ${c.payments.es}.`,
    `Páginas web, tiendas y software a la medida para empresas de ${c.name.es}: diseño único, carga en menos de un segundo y pagos locales.`,
  ),
  eyebrow: `desarrollo web · ${c.name.es.toLowerCase()}`,
  h1: `Desarrollo de páginas web en ${c.name.es}`,
  lead: c.intro.es,
  facts: [["Trabajo", "100% remoto"], ["Horario", "El tuyo"], ["Pagos", "Moneda local"], ["Código", "A tu nombre"]],
  includesTitle: `Por qué empresas de ${c.name.es} nos eligen`,
  includes: [
    { t: "Diseño único", d: "Tu marca, no una plantilla que comparten miles de negocios." },
    { t: "Tu mismo horario", d: c.hours.es },
    { t: "Velocidad", d: "Tu web carga en menos de un segundo, también en datos móviles." },
    { t: "SEO local", d: `Estructura y datos para aparecer cuando buscan tu servicio en ${c.name.es}.` },
    { t: "Pagos locales", d: `${c.payments.es} integrados en tu tienda o plataforma.` },
    { t: "Propiedad del código", d: "El código, el dominio y las cuentas quedan a tu nombre." },
  ],
  forWhoTitle: `Sectores que atendemos en ${c.name.es}`,
  forWho: c.sectors.es,
  body: `
## Desarrollo web para empresas de ${c.name.es} {#local}

${c.local.es}

## ¿Cuánto cuesta una página web en ${c.name.es}? {#precios}

Con K&T Code, una página web en ${c.name.es} cuesta desde ${usdEs("landing")} si es una landing page y desde ${usdEs("tienda")} si es una tienda virtual con carrito y pago en línea. El software a medida parte de ${usdEs("software")} y el sitio corporativo se cotiza según sus secciones. El dominio, el hosting y las comisiones de cobro se pagan aparte.

${table(c, "es")}

Son tarifas fijas en dólares; al elegir tu país en [precios](/precios) las ves en tu moneda. Antes de comparar propuestas, lee [${c.guideEs.label}](${c.guideEs.href}).

::cta Cotizar mi página web | Hola K&T Code, vi su página de desarrollo web para ${c.name.es} y quiero cotizar mi proyecto. | desarrollo-web-a-medida

${c.cases.es}
`,
  faqs: [
    { q: `¿Cuánto cuesta una página web en ${c.name.es}?`, a: `Con K&T Code una landing page parte de ${usdEs("landing")}, una tienda virtual de ${usdEs("tienda")} y un sistema a medida de ${usdEs("software")}. El sitio corporativo se cotiza según sus secciones. En kytcode.lat/precios ves los valores en la moneda de ${c.name.es}.` },
    { q: "¿Pueden trabajar con mi empresa si están en Colombia?", a: `Sí. Trabajamos en remoto con empresas de ${c.name.es} por videollamada, con entregas por etapas. ${c.hours.es}` },
    { q: "¿Cómo es el pago?", a: c.terms?.es.pay ?? "50% al iniciar el diseño y 50% después de las pruebas y el lanzamiento, por transferencia internacional o tarjeta." },
    { q: "¿Cuánto tarda?", a: c.terms?.es.time ?? "Una landing entre 7 y 12 días, un sitio corporativo entre 15 y 25 días y una tienda virtual entre 25 y 40 días." },
    c.faq.es,
  ],
  keywords: [`páginas web ${c.name.es}`, `desarrollo web ${c.name.es}`, `diseño web ${c.name.es}`, `tienda virtual ${c.name.es}`],
});

const copyEn = (c: CountryData): LandingCopy => ({
  title: `Web development in ${c.name.en}: custom design and software`,
  description: fit(
    `Websites, online stores and custom software for companies in ${c.name.en}: unique design, sub-second load times and payments with ${c.payments.en}.`,
    `Websites, online stores and custom software for companies in ${c.name.en}: unique design, sub-second load times and local payments.`,
  ),
  eyebrow: `web development · ${c.name.en.toLowerCase()}`,
  h1: `Web development in ${c.name.en}`,
  lead: c.intro.en,
  facts: [["Work", "100% remote"], ["Hours", "Yours"], ["Payments", "Local currency"], ["Code", "In your name"]],
  includesTitle: `Why companies in ${c.name.en} choose us`,
  includes: [
    { t: "Unique design", d: "Your brand, not a template shared by thousands of businesses." },
    { t: "Your working hours", d: c.hours.en },
    { t: "Speed", d: "Your website loads in under a second, even on mobile data." },
    { t: "Local SEO", d: `Structure and data to show up when people search for your service in ${c.name.en}.` },
    { t: "Local payments", d: `${c.payments.en} integrated into your store or platform.` },
    { t: "Code ownership", d: "The code, domain and accounts are in your name." },
  ],
  forWhoTitle: `Industries we serve in ${c.name.en}`,
  forWho: c.sectors.en,
  body: `
## Web development for companies in ${c.name.en} {#local}

${c.local.en}

## How much does a website cost in ${c.name.en}? {#pricing}

With K&T Code, a website in ${c.name.en} starts at ${usdEn("landing")} for a landing page and ${usdEn("tienda")} for an online store with a cart and online payment. Custom software starts at ${usdEn("software")}, and a corporate site is quoted by its number of sections. Domain, hosting and payment fees are paid separately.

${table(c, "en")}

These are fixed rates in US dollars. Want to know what changes the price? Read [${(c.guideEn ?? NEARSHORE_GUIDE).label}](${(c.guideEn ?? NEARSHORE_GUIDE).href}).

::cta Get a quote for my website | Hi K&T Code, I saw your web development page for ${c.name.en} and I'd like a quote for my project. | desarrollo-web-a-medida

${c.cases.en}
`,
  faqs: [
    { q: `How much does a website cost in ${c.name.en}?`, a: `With K&T Code a landing page starts at ${usdEn("landing")}, an online store at ${usdEn("tienda")} and custom systems at ${usdEn("software")}. Corporate sites are quoted by their number of sections. On kytcode.lat/precios you see prices in your local currency.` },
    { q: "Can you work with my company from Colombia?", a: `Yes. We work remotely with companies in ${c.name.en} over video calls, with staged deliveries. ${c.hours.en}` },
    { q: "How does payment work?", a: c.terms?.en.pay ?? "50% when design starts and 50% after testing and launch, by international transfer or card." },
    { q: "How long does it take?", a: c.terms?.en.time ?? "A landing page takes 7 to 12 days, a corporate site 15 to 25 days and an online store 25 to 40 days." },
    c.faq.en,
  ],
  keywords: [`web development ${c.name.en}`, `web design ${c.name.en}`, `website design company ${c.name.en}`, `online store ${c.name.en}`],
});

export const COUNTRY_LANDINGS: Landing[] = COUNTRIES.map((c) => ({
  kind: "pais",
  slug: `desarrollo-web-${c.slug}`,
  path: `/desarrollo-web-${c.slug}`,
  updated: c.updated,
  color: c.color,
  plan: "landing",
  serviceType: `Desarrollo web en ${c.name.es}`,
  projects: c.projects,
  posts: c.posts,
  related: ["/servicios/desarrollo-web-a-medida", "/servicios/tiendas-virtuales", "/precios"],
  country: { name: c.name.es, nameEn: c.name.en, code: c.code, lat: c.lat, lng: c.lng },
  copy: { es: copyEs(c), en: copyEn(c) },
}));
