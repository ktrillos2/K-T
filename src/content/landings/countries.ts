import type { Landing, LandingCopy } from "./types";

/**
 * Páginas por país (fuera de Colombia): desarrollo web en remoto para México, Perú, EE. UU., etc.
 * Los precios del cuerpo usan {{cop:N}} para mostrarse en la moneda del país elegido.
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
    updated: "2026-12-29",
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
    updated: "2026-11-19",
    code: "US",
    name: { es: "Estados Unidos", en: "the United States" },
    lat: 38.9072,
    lng: -77.0369,
    color: "yellow",
    projects: [],
    posts: ["nearshore-desarrollo-web-latinoamerica", "pagina-web-pequeno-negocio-estados-unidos", "cuanto-cuesta-una-pagina-web-latinoamerica"],
    payments: { es: "Stripe, PayPal y tarjetas de crédito", en: "Stripe, PayPal and credit cards" },
    guideEn: { label: "what a small business website costs in the US", href: "/blog/pagina-web-pequeno-negocio-estados-unidos" },
    hours: {
      es: "Colombia (UTC−5) tiene la misma hora que Miami y Nueva York de noviembre a marzo y una hora menos el resto del año; con Chicago y Houston coincide en verano y va una hora adelante en invierno: nearshore real, con reuniones en tu horario laboral.",
      en: "Colombia (UTC−5) matches Miami and New York time from November to March and is one hour behind the rest of the year; it matches Chicago and Houston in summer and is one hour ahead in winter: real nearshore, with meetings during your business day.",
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
    updated: "2026-12-01",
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
    updated: "2026-12-15",
    code: "EC",
    name: { es: "Ecuador", en: "Ecuador" },
    lat: -0.1807,
    lng: -78.4678,
    color: "yellow",
    projects: [],
    posts: ["precio-pagina-web-ecuador", "cuanto-cuesta-una-pagina-web-latinoamerica", "como-vender-por-whatsapp-business"],
    payments: { es: "Payphone, Datafast y transferencias bancarias", en: "Payphone, Datafast and bank transfers" },
    guideEn: { label: "what a website costs in Ecuador", href: "/blog/precio-pagina-web-ecuador" },
    hours: {
      es: "Ecuador continental y Colombia tienen la misma hora todo el año (UTC−5, sin horario de verano); Galápagos va una hora atrás. Las reuniones caen dentro de tu jornada laboral.",
      en: "Mainland Ecuador and Colombia share the same time all year (UTC−5, no daylight saving time); the Galápagos are one hour behind. Meetings fall within your normal business day.",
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
    updated: "2026-12-15",
    code: "CL",
    name: { es: "Chile", en: "Chile" },
    lat: -33.4489,
    lng: -70.6693,
    color: "red",
    projects: [],
    posts: ["precio-pagina-web-chile", "cuanto-cuesta-una-pagina-web-latinoamerica", "como-crear-una-tienda-online-desde-cero"],
    payments: { es: "Webpay de Transbank, Mercado Pago y Flow", en: "Transbank Webpay, Mercado Pago and Flow" },
    hours: {
      es: "Chile va 2 horas adelante de Colombia en su horario de verano (septiembre a abril) y 1 hora en invierno. Agendamos las reuniones en la mañana de Colombia, que en Santiago cae en plena jornada.",
      en: "Chile is 2 hours ahead of Colombia during its summer time (September to April) and 1 hour ahead in winter. We book meetings in the Colombian morning, which lands in the middle of the workday in Santiago.",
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
];

const table = (c: CountryData, lang: "es" | "en") =>
  lang === "es"
    ? `Tabla: Planes de desarrollo web para empresas de ${c.name.es} (precios en tu moneda).
| Plan | Desde | Entrega | Ideal para |
|---|---|---|---|
| [Landing page](/servicios/landing-pages) | {{cop:450000}} | 7 a 12 días | Campañas y captación |
| [Sitio corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} | 15 a 25 días | Presencia completa de la empresa |
| [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} | 25 a 40 días | Vender en línea con pagos locales |
| [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} | 4 a 12 semanas | Paneles, plataformas y automatización |`
    : `Table: Web development plans for companies in ${c.name.en} (prices in your currency).
| Plan | From | Delivery | Best for |
|---|---|---|---|
| [Landing page](/servicios/landing-pages) | {{cop:450000}} | 7 to 12 days | Campaigns and lead capture |
| [Corporate website](/servicios/diseno-web-corporativo) | {{cop:2500000}} | 15 to 25 days | A complete company presence |
| [Online store](/servicios/tiendas-virtuales) | {{cop:1300000}} | 25 to 40 days | Selling online with local payments |
| [Custom software](/servicios/software-a-medida) | {{cop:4500000}} | 4 to 12 weeks | Dashboards, platforms and automation |`;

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

${table(c, "es")}

En [precios](/precios) eliges tu país y ves todos los planes en tu moneda. ¿Quieres saber qué cambia el valor? Lee [cuánto cuesta una página web en Latinoamérica](/blog/cuanto-cuesta-una-pagina-web-latinoamerica).
`,
  faqs: [
    { q: `¿Cuánto cuesta una página web en ${c.name.es}?`, a: `Con K&T Code una landing page parte de 200 USD, una tienda virtual de 450 USD y un sistema a medida de 1.000 USD. Lo demás se cotiza por proyecto. En kytcode.lat/precios ves los valores en la moneda de ${c.name.es}.` },
    { q: "¿Pueden trabajar con mi empresa si están en Colombia?", a: `Sí. Trabajamos en remoto con empresas de ${c.name.es} por videollamada, con entregas por etapas. ${c.hours.es}` },
    { q: "¿Cómo es el pago?", a: "50% al iniciar el diseño y 50% después de las pruebas y el lanzamiento, por transferencia internacional o tarjeta." },
    { q: "¿Cuánto tarda?", a: "Una landing entre 7 y 12 días, un sitio corporativo entre 15 y 25 días y una tienda virtual entre 25 y 40 días." },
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

${table(c, "en")}

On [pricing](/precios) you choose your country and see every plan in your currency. Want to know what changes the price? Read [${(c.guideEn ?? NEARSHORE_GUIDE).label}](${(c.guideEn ?? NEARSHORE_GUIDE).href}).
`,
  faqs: [
    { q: `How much does a website cost in ${c.name.en}?`, a: `With K&T Code a landing page starts at 200 USD, an online store at 450 USD and custom systems at 1,000 USD. Anything else is quoted per project. On kytcode.lat/precios you see prices in your local currency.` },
    { q: "Can you work with my company from Colombia?", a: `Yes. We work remotely with companies in ${c.name.en} over video calls, with staged deliveries. ${c.hours.en}` },
    { q: "How does payment work?", a: "50% when design starts and 50% after testing and launch, by international transfer or card." },
    { q: "How long does it take?", a: "A landing page takes 7 to 12 days, a corporate site 15 to 25 days and an online store 25 to 40 days." },
  ],
  keywords: [`web development ${c.name.en}`, `web design ${c.name.en}`, `website design company ${c.name.en}`, `online store ${c.name.en}`],
});

export const COUNTRY_LANDINGS: Landing[] = COUNTRIES.map((c) => ({
  kind: "pais",
  slug: `desarrollo-web-${c.slug}`,
  path: `/desarrollo-web-${c.slug}`,
  updated: c.updated,
  color: c.color,
  plan: "corporativo",
  serviceType: `Desarrollo web en ${c.name.es}`,
  projects: c.projects,
  posts: c.posts,
  related: ["/servicios/desarrollo-web-a-medida", "/servicios/tiendas-virtuales", "/precios"],
  country: { name: c.name.es, nameEn: c.name.en, code: c.code, lat: c.lat, lng: c.lng },
  copy: { es: copyEs(c), en: copyEn(c) },
}));
