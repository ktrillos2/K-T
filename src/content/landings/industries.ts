import type { Landing, LandingCopy } from "./types";
import { INDUSTRIES_EN } from "./industries.en";

const I = (slug: string) => `/industrias/${slug}`;

/** Sector a partir del eyebrow ("industrias · salud" → "salud"). */
const sector = (eyebrow: string) => eyebrow.split("·").pop()!.trim();

const base = (o: Omit<LandingCopy, "includesTitle" | "forWhoTitle"> & { includesTitle?: string; forWhoTitle?: string }): LandingCopy => ({
  // Subtítulos con el sector ("¿Qué debe tener una página web para el sector salud?"), no genéricos.
  includesTitle: `¿Qué debe tener una página web para el sector ${sector(o.eyebrow)}?`,
  forWhoTitle: `¿Qué negocios del sector ${sector(o.eyebrow)} atendemos?`,
  ...o,
});

const RAW: Landing[] = [
  {
    kind: "industria",
    slug: "desarrollo-web-inmobiliarias",
    updated: "2026-12-22",
    path: I("desarrollo-web-inmobiliarias"),
    color: "yellow",
    plan: "corporativo",
    serviceType: "Desarrollo web para inmobiliarias",
    projects: ["casa-medina", "brambila-inmobiliaria"],
    posts: ["desarrollo-web-medida-vs-plantillas", "por-que-mi-pagina-web-no-aparece-en-google"],
    related: ["/servicios/desarrollo-web-a-medida", "/servicios/seo-tecnico", I("desarrollo-web-ingenieria")],
    copy: {
      es: base({
        title: "Páginas web para inmobiliarias en Colombia con buscador",
        description: "Portales inmobiliarios: buscador por ciudad, estrato y precio, fichas que Google indexa y contacto por WhatsApp. Casos en Villavicencio (Colombia) y Jalisco (México).",
        eyebrow: "industrias · inmobiliario",
        h1: "Páginas web para inmobiliarias que muestran y venden",
        lead: "Una web inmobiliaria debe ayudar a encontrar la propiedad correcta en segundos y convertir esa visita en una llamada o un mensaje. En K&T Code construimos portales con buscador y filtros instantáneos, fichas indexables por propiedad y contacto directo por WhatsApp, como los de Casa Medina y Brambila's Inmobiliaria.",
        facts: [["Buscador", "Filtros instantáneos"], ["Fichas", "Indexables en Google"], ["Contacto", "WhatsApp directo"], ["Catálogo", "Autogestionable"]],
        includes: [
          { t: "Buscador con filtros", d: "Ciudad, barrio, estrato, precio, tipo y operación, sin recargar la página." },
          { t: "Fichas de propiedad", d: "Área, habitaciones, baños, ubicación y galería, cada una con su URL indexable." },
          { t: "Vista previa al compartir", d: "Cada ficha se ve bien cuando la compartes por WhatsApp." },
          { t: "Panel de propiedades", d: "Publica, edita y marca como vendidas sin depender de nadie." },
          { t: "Galerías rápidas", d: "Fotos optimizadas que cargan bien en el celular." },
          { t: "SEO local", d: "Páginas por ciudad y tipo de inmueble para aparecer en búsquedas locales." },
        ],
        forWho: ["Inmobiliarias y agentes independientes", "Constructoras con proyectos sobre planos", "Administradoras de arriendos", "Portales de finca raíz regionales"],
        faqs: [
          { q: "¿Cuánto cuesta una página web para una inmobiliaria?", a: "Un sitio inmobiliario a la medida con buscador y panel de propiedades suele partir del plan corporativo, desde $2.500.000 COP, según el número de propiedades y funciones." },
          { q: "¿Puedo publicar las propiedades yo mismo?", a: "Sí. Incluye un panel para crear, editar y archivar propiedades." },
          { q: "¿Las propiedades aparecen en Google?", a: "Sí. Cada ficha tiene su propia página con título, descripción y datos estructurados." },
        ],
        keywords: ["página web inmobiliaria", "portal inmobiliario", "web para inmobiliarias Colombia"],
      }),
    },
  },
  {
    kind: "industria",
    slug: "desarrollo-web-salud",
    updated: "2026-11-19",
    path: I("desarrollo-web-salud"),
    color: "green",
    plan: "corporativo",
    serviceType: "Desarrollo web para salud",
    projects: ["psicowork", "brahneyker"],
    posts: ["agentes-ia-empresas-colombia", "automatizar-whatsapp-business-con-ia"],
    related: ["/servicios/diseno-web-corporativo", "/servicios/software-a-medida", I("desarrollo-web-estetica")],
    copy: {
      es: base({
        title: "Páginas web para clínicas, médicos y psicólogos en Colombia",
        description: "Sitios web para clínicas, consultorios y psicólogos: citas en línea o por WhatsApp, páginas por especialidad, cumplimiento de la Ley 1581 y SEO local.",
        eyebrow: "industrias · salud",
        h1: "Páginas web para salud que generan confianza",
        lead: "En salud, la confianza se gana antes de la primera cita. Una web médica debe explicar con claridad cada especialidad, mostrar a los profesionales y facilitar el agendamiento. En K&T Code creamos sitios para clínicas, consultorios y psicólogos con citas en línea o por WhatsApp y tratamiento de datos conforme a la Ley 1581, como el de Psicowork.",
        facts: [["Citas", "En línea o WhatsApp"], ["Especialidades", "Una página por servicio"], ["Datos", "Ley 1581"], ["SEO", "Local"]],
        includes: [
          { t: "Agendamiento", d: "Reserva en línea o mensaje de WhatsApp con la especialidad ya escrita." },
          { t: "Páginas por especialidad", d: "Contenido claro que responde las dudas del paciente y posiciona en Google." },
          { t: "Perfiles profesionales", d: "Formación, experiencia y enfoque de cada especialista." },
          { t: "Protección de datos", d: "Autorización y política de tratamiento conforme a la Ley 1581 de 2012." },
          { t: "Servicios para empresas", d: "Secciones B2B para bienestar laboral y convenios." },
          { t: "SEO local", d: "Aparece cuando buscan tu especialidad en tu ciudad." },
        ],
        forWho: ["Clínicas y centros médicos", "Psicólogos y terapeutas", "Odontólogos y especialistas", "Centros de rehabilitación"],
        faqs: [
          { q: "¿Pueden integrar un sistema de citas?", a: "Sí, desde un agendamiento por WhatsApp hasta un sistema propio de reservas con horarios por profesional." },
          { q: "¿Cumple con la ley de datos personales?", a: "Incluimos la política y la autorización de tratamiento de datos conforme a la Ley 1581 de 2012." },
        ],
        keywords: ["página web para clínicas", "web para psicólogos", "diseño web médico Colombia"],
      }),
    },
  },
  {
    kind: "industria",
    slug: "desarrollo-web-ingenieria",
    updated: "2027-01-01",
    path: I("desarrollo-web-ingenieria"),
    color: "red",
    plan: "corporativo",
    serviceType: "Desarrollo web para ingeniería y construcción",
    projects: ["ecg-construction", "eccocia", "nosky-group", "eccodotaciones"],
    posts: ["pagina-web-para-constructora", "como-crear-una-pagina-web-desde-cero-2026", "como-elegir-empresa-desarrollo-web-colombia"],
    related: ["/servicios/diseno-web-corporativo", I("ecommerce-b2b"), I("desarrollo-web-inmobiliarias")],
    copy: {
      es: base({
        title: "Páginas web para construcción, ingeniería e industria",
        description: "Páginas web para constructoras, contratistas y firmas de ingeniería desde $2.500.000 COP. Mira 4 proyectos reales en Colombia y EE. UU. y cotiza por WhatsApp.",
        eyebrow: "industrias · ingeniería y construcción",
        h1: "Páginas web para construcción e ingeniería",
        lead: "Una página web para construcción o ingeniería tiene que probar capacidad: obras ejecutadas, maquinaria, certificaciones y equipo. En K&T Code la hacemos a la medida desde $2.500.000 COP, con portafolio de obras y fichas de servicio. Ya lo hicimos para Eccocia y Noskygroup en Bogotá, y para ECG Construction en Estados Unidos.",
        facts: [["Portafolio", "Obras y casos"], ["Fichas", "Técnicas descargables"], ["Gestor", "Autogestionable"], ["SEO", "B2B industrial"]],
        includes: [
          { t: "Portafolio de proyectos", d: "Obras con ubicación, alcance, cifras y fotografías." },
          { t: "Fichas de servicio", d: "Listas para adjuntar en propuestas comerciales y licitaciones." },
          { t: "Maquinaria y capacidad", d: "Catálogo de flota y equipos actualizable." },
          { t: "Imágenes técnicas optimizadas", d: "Planos y fotos pesadas que cargan rápido." },
          { t: "Credenciales", d: "Certificaciones, experiencia y clientes destacados." },
          { t: "SEO B2B", d: "Posicionamiento para búsquedas industriales específicas." },
        ],
        forWho: ["Firmas de ingeniería civil, eléctrica y ambiental", "Constructoras", "Topografía, LiDAR y fotogrametría", "Proveedores industriales"],
        body: `## ¿Cuánto cuesta una página web para una empresa de construcción o ingeniería? {#precios}

En K&T Code, la página web de una constructora o firma de ingeniería cuesta desde {{cop:2500000}}, con hasta 8 páginas, y se entrega en 15 a 25 días. Si solo quieres promocionar un servicio o un proyecto, una landing page cuesta desde {{cop:450000}}. El dominio y el hosting se pagan aparte.

Tabla: Qué página web conviene según la empresa, con precio de partida y tiempo de entrega.
| Si tu empresa… | Te conviene | Desde | Entrega |
|---|---|---|---|
| Promociona un servicio o un solo proyecto | [Landing page](/servicios/landing-pages) | {{cop:450000}} | 7 a 12 días |
| Construye, diseña o licita | [Sitio corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} | 15 a 25 días |
| Vende equipos o suministros con pago en línea | [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} | 25 a 40 días |
| Necesita un sistema interno o un portal para clientes | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} | 4 a 12 semanas |

::cta Cotizar la web de mi empresa | Hola K&T Code, quiero cotizar la página web de mi empresa de construcción o ingeniería. | diseno-web-corporativo

## ¿Qué páginas web ha hecho K&T Code para construcción, ingeniería e industria? {#casos}

Hemos hecho cuatro sitios para el sector: un contratista de concreto en Estados Unidos, una firma de cimentaciones y una de topografía en Bogotá, y un proveedor de seguridad industrial. Cada uno tenía que convencer a un comprador distinto, y por eso no se parecen entre sí.

Tabla: Proyectos de K&T Code para construcción, ingeniería e industria.
| Proyecto | A qué se dedica | Qué resuelve su página |
|---|---|---|
| [ECG Construction](/proyectos/ecg-construction), Snohomish (EE. UU.) | Concreto y pisos epóxicos | Inglés y español, una página por servicio, 13 zonas de trabajo y estimado gratis |
| [Eccocia](/proyectos/eccocia), Bogotá | Pilotes, caissons y micropilotes | Su equipo actualiza la maquinaria y los casos de éxito desde un gestor |
| [Noskygroup](/proyectos/nosky-group), Bogotá | Topografía digital y LiDAR | Fichas de servicio para adjuntar en propuestas; PageSpeed de 50 a 98 |
| [Eccodotaciones](/proyectos/eccodotaciones), Colombia | Equipos de protección personal | Catálogo en cinco áreas, filtros por certificación y pago en línea |

## ¿Qué debe mostrar la web si vendes a empresas y qué si vendes a particulares? {#publico}

Si vendes a empresas, muestra capacidad: maquinaria, certificaciones, obras con su alcance y fichas que se puedan adjuntar a una propuesta. Si vendes a particulares, muestra cercanía: qué servicio haces, en qué ciudades trabajas, fotos de trabajos terminados y un botón para pedir presupuesto. Muchas empresas necesitan las dos cosas, en páginas separadas.

Tabla: Qué pesa más en la página según quién contrata.
| | Contrata una empresa o entidad | Contrata un particular |
|---|---|---|
| Lo primero que revisa | Experiencia y equipos | Fotos y zona de trabajo |
| Páginas clave | Servicios, maquinaria, casos | Una por servicio y por ciudad |
| Cómo te contacta | Correo o formulario con archivos | Llamada o WhatsApp |
| Ejemplo nuestro | Eccocia y Noskygroup | ECG Construction |

## ¿Qué necesito para cotizar la página web de mi empresa? {#cotizar}

Para cotizar basta con contarnos qué hace tu empresa y a quién le quieres vender. No hace falta tener los textos listos ni las fotos organizadas. Con estos cinco datos te decimos qué tipo de página te conviene y cuánto cuesta:

1. Los servicios que más quieres vender este año.
2. Las ciudades o países donde trabajas.
3. Cuántas obras o proyectos quieres mostrar.
4. Si tu equipo va a actualizar el portafolio o prefieres que lo hagamos nosotros.
5. Si la necesitas en español, en inglés o en los dos idiomas.

Para preparar el contenido, lee la guía de [página web para constructora](/blog/pagina-web-para-constructora): explica cómo documentar cada obra y qué información es obligatoria en Perú y en el estado de Washington.`,
        faqs: [
          { q: "¿Cuánto cuesta una página web para una constructora?", a: "Un sitio corporativo con portafolio de obras cuesta desde $2.500.000 COP, con hasta 8 páginas. Una landing page para un solo proyecto o servicio cuesta desde $450.000 COP." },
          { q: "¿Hacen páginas web para contratistas en Estados Unidos?", a: "Sí. ECG Construction, contratista en el estado de Washington, tiene su sitio en inglés y español, con una página por servicio y 13 zonas de trabajo." },
          { q: "¿Puedo actualizar los proyectos yo mismo?", a: "Sí. Incluye un gestor para agregar obras, maquinaria y casos de éxito." },
          { q: "¿Sirve para licitaciones?", a: "Sí. Las fichas de servicio y el portafolio están pensados para respaldar propuestas comerciales." },
        ],
        keywords: ["páginas web construcción", "página web ingeniería", "web para constructoras", "páginas web para industrias", "diseño web empresa de ingeniería"],
      }),
    },
  },
  {
    kind: "industria",
    slug: "ecommerce-b2b",
    updated: "2026-11-19",
    path: I("ecommerce-b2b"),
    color: "yellow",
    plan: "tienda",
    serviceType: "E-commerce B2B",
    projects: ["telas-real", "occ-partes", "eccodotaciones"],
    posts: ["cuanto-cuesta-una-tienda-virtual-en-colombia-2026", "automatizar-whatsapp-business-con-ia", "excel-vs-erp-vs-software-a-medida"],
    related: ["/servicios/tiendas-virtuales", "/servicios/software-a-medida", I("desarrollo-web-ingenieria")],
    copy: {
      es: base({
        title: "E-commerce B2B para mayoristas, fabricantes y distribuidores",
        description: "Catálogos y tiendas B2B a la medida: precios por cliente, pedidos por volumen, cotización por WhatsApp y facturación electrónica para cientos de referencias.",
        eyebrow: "industrias · e-commerce B2B",
        h1: "E-commerce B2B para vender por volumen",
        lead: "Vender a empresas no es igual que vender al consumidor: hay listas de precios por cliente, cantidades mínimas, cotizaciones y facturación. En K&T Code construimos catálogos y tiendas B2B a la medida, como el de Telas Real, con más de 850 referencias, filtros instantáneos y cotizaciones automáticas.",
        facts: [["Caso", "Telas Real"], ["Catálogo", "Cientos de referencias"], ["Cotización", "Automática"], ["Facturación", "Electrónica"]],
        includes: [
          { t: "Listas de precios por cliente", d: "Cada distribuidor ve sus condiciones al iniciar sesión." },
          { t: "Pedidos por volumen", d: "Cantidades mínimas, escalas de precio y pedidos recurrentes." },
          { t: "Cotización automática", d: "El cliente arma su pedido y lo envía por WhatsApp o correo." },
          { t: "Filtros técnicos", d: "Por composición, medida, referencia o certificación." },
          { t: "Facturación electrónica", d: "Conexión con proveedores autorizados por la DIAN." },
          { t: "Integración con inventario", d: "Stock sincronizado con tu sistema actual." },
        ],
        forWho: ["Mayoristas y distribuidores", "Fabricantes", "Importadores", "Proveedores industriales y de repuestos"],
        faqs: [
          { q: "¿Pueden manejar precios distintos por cliente?", a: "Sí. Cada cliente B2B puede tener su lista de precios y sus condiciones." },
          { q: "¿Se integra con mi inventario o ERP?", a: "Sí, mediante API o sincronización programada, según el sistema que uses." },
        ],
        keywords: ["e-commerce B2B", "tienda mayorista", "catálogo B2B Colombia"],
      }),
    },
  },
  {
    kind: "industria",
    slug: "desarrollo-web-turismo",
    updated: "2026-12-21",
    path: I("desarrollo-web-turismo"),
    color: "green",
    plan: "corporativo",
    serviceType: "Desarrollo web para turismo",
    projects: ["aerolinea-santander", "estrella-de-david"],
    posts: ["pagina-web-para-agencia-de-viajes", "pagina-web-para-hotel", "landing-page-vs-tienda-virtual"],
    related: ["/servicios/landing-pages", "/servicios/diseno-web-corporativo", I("desarrollo-web-estetica")],
    copy: {
      es: base({
        title: "Páginas web para turismo, hoteles y agencias de viaje en Colombia",
        description: "Sitios para hoteles, glampings, agencias de viaje y transporte turístico: reservas directas sin comisiones, galerías, varios idiomas y pagos locales.",
        eyebrow: "industrias · turismo",
        h1: "Páginas web para turismo con reservas directas",
        lead: "Las plataformas de reservas cobran comisiones altas por cada huésped. Una web propia te permite vender directo, en varios idiomas y con pagos locales. En K&T Code construimos sitios para hoteles, agencias y transporte turístico, como los de Aerolínea Santander y Estrella de David.",
        facts: [["Reservas", "Directas"], ["Idiomas", "Español e inglés"], ["Pagos", "Locales e internacionales"], ["Galerías", "Inmersivas"]],
        includes: [
          { t: "Reservas directas", d: "Motor de reservas o cotización sin comisión de intermediarios." },
          { t: "Varios idiomas", d: "Contenido y SEO en español e inglés para turistas extranjeros." },
          { t: "Galerías inmersivas", d: "Fotos y videos que venden la experiencia sin hacer lenta la web." },
          { t: "Cotización de servicios", d: "Ideal para transporte turístico y paquetes." },
          { t: "Pagos", d: "Pasarelas colombianas y opciones para tarjetas internacionales." },
          { t: "SEO de destino", d: "Páginas por destino y experiencia." },
        ],
        forWho: ["Hoteles y glampings", "Agencias de viaje y operadores", "Transporte turístico", "Restaurantes y experiencias"],
        faqs: [
          { q: "¿Puedo recibir reservas sin pagar comisión?", a: "Sí. Con una web propia las reservas llegan directo; solo pagas la comisión de la pasarela de pagos." },
          { q: "¿Puede estar en inglés?", a: "Sí. Construimos sitios bilingües con SEO para cada idioma." },
        ],
        keywords: ["página web hotel", "web agencia de viajes", "diseño web turismo Colombia"],
      }),
    },
  },
  {
    kind: "industria",
    slug: "desarrollo-web-automotriz",
    updated: "2026-11-19",
    path: I("desarrollo-web-automotriz"),
    color: "red",
    plan: "tienda",
    serviceType: "Desarrollo web automotriz",
    projects: ["motofox", "occ-partes", "autos-saldo"],
    posts: ["cuanto-cuesta-una-tienda-virtual-en-colombia-2026", "como-crear-una-tienda-online-desde-cero"],
    related: ["/servicios/tiendas-virtuales", I("ecommerce-b2b"), "/servicios/software-a-medida"],
    copy: {
      es: base({
        title: "Páginas web para concesionarios, repuestos y talleres en Colombia",
        description: "Catálogos y tiendas para el sector automotriz: búsqueda por marca, modelo y año, cotización de repuestos, venta de vehículos y asesores por WhatsApp.",
        eyebrow: "industrias · automotriz",
        h1: "Páginas web automotrices que encuentran la pieza correcta",
        lead: "En el sector automotriz el cliente busca algo muy específico: un repuesto por referencia, un vehículo por modelo o un servicio de taller. En K&T Code construimos catálogos con búsqueda por marca, modelo, año y número de parte, fichas técnicas y contacto directo con asesores, como los de OCC Partes, Motofox y Auto Saldo.",
        facts: [["Búsqueda", "Marca, modelo, referencia"], ["Fichas", "Técnicas"], ["Cotización", "WhatsApp"], ["Casos", "4 proyectos"]],
        includes: [
          { t: "Búsqueda por referencia", d: "Número de parte, marca, modelo y año." },
          { t: "Fichas técnicas", d: "Especificaciones y compatibilidades indexables en Google." },
          { t: "Cotización rápida", d: "El cliente envía la referencia y su vehículo al asesor." },
          { t: "Marketplace de vehículos", d: "Filtros instantáneos y fichas para compradores y vendedores." },
          { t: "Servicios de taller", d: "Agenda y presentación de servicios especializados." },
          { t: "Tienda en línea", d: "Venta de accesorios con pasarelas colombianas." },
        ],
        forWho: ["Distribuidores de repuestos", "Concesionarios y compraventas", "Talleres especializados", "Tiendas de accesorios"],
        faqs: [
          { q: "¿Pueden buscar repuestos por número de parte?", a: "Sí. El buscador permite encontrar por referencia, marca, modelo y año, y cada repuesto tiene una página indexable." },
          { q: "¿Se puede vender en línea o solo cotizar?", a: "Ambas: puedes vender accesorios con pago en línea y cotizar repuestos por WhatsApp." },
        ],
        keywords: ["página web repuestos", "web concesionario", "tienda de accesorios para motos"],
      }),
    },
  },
  {
    kind: "industria",
    slug: "desarrollo-web-estetica",
    updated: "2026-11-19",
    path: I("desarrollo-web-estetica"),
    color: "yellow",
    plan: "corporativo",
    serviceType: "Desarrollo web para estética y spas",
    projects: ["brahneyker", "san-roqueros"],
    posts: ["automatizar-whatsapp-business-con-ia", "que-es-una-landing-page-y-para-que-sirve"],
    related: [I("desarrollo-web-salud"), "/servicios/landing-pages", "/servicios/software-a-medida"],
    copy: {
      es: base({
        title: "Páginas web para centros de estética, spas y salones de belleza",
        description: "Sitios para centros de estética, dermatología, spas y salones: catálogo de tratamientos, agenda en línea 24/7 sin cruces, inventario y facturación electrónica.",
        eyebrow: "industrias · estética y bienestar",
        h1: "Páginas web para estética con agenda 24/7",
        lead: "En estética y bienestar, el cliente quiere ver resultados y reservar sin llamar. En K&T Code construimos sitios con catálogo de tratamientos, agenda en línea disponible las 24 horas sin citas duplicadas, y si lo necesitas, inventario y facturación, como el sistema del Salón Brahneyker y el sitio de San Roque.",
        facts: [["Agenda", "24/7"], ["Cruces de horario", "Ninguno"], ["Inventario", "Opcional"], ["Facturación", "Electrónica"]],
        includes: [
          { t: "Catálogo de tratamientos", d: "Duración, precio y cuidados de cada servicio." },
          { t: "Agenda en línea", d: "Disponibilidad por profesional y recordatorios." },
          { t: "Galería de resultados", d: "Antes y después con autorización de tus clientes." },
          { t: "Inventario", d: "Control de productos e insumos." },
          { t: "Facturación electrónica", d: "Integrada con cada servicio vendido." },
          { t: "SEO local", d: "Aparece cuando buscan tu servicio cerca." },
        ],
        forWho: ["Centros de estética y dermatología", "Spas y centros de bienestar", "Salones de belleza y barberías", "Spas y servicios para mascotas"],
        faqs: [
          { q: "¿La agenda evita citas duplicadas?", a: "Sí. La agenda controla la disponibilidad de cada profesional para que no haya cruces de horario." },
          { q: "¿Puedo controlar el inventario?", a: "Sí, como en el sistema del Salón Brahneyker, con control de productos e insumos." },
        ],
        keywords: ["página web spa", "web salón de belleza", "agenda en línea estética"],
      }),
    },
  },
  {
    kind: "industria",
    slug: "desarrollo-web-editorial",
    updated: "2026-11-19",
    path: I("desarrollo-web-editorial"),
    color: "green",
    plan: "corporativo",
    serviceType: "Desarrollo web editorial",
    projects: ["causalidad-dinamica", "academia-sea"],
    posts: ["como-crear-una-pagina-web-desde-cero-2026", "como-aparecer-en-chatgpt-2026", "geo-vs-seo-diferencias-motores-ia"],
    related: ["/servicios/seo-tecnico", "/servicios/diseno-web-corporativo", "/servicios/landing-pages"],
    copy: {
      es: base({
        title: "Páginas web para medios, editoriales, autores y educación",
        description: "Portales para medios digitales, editoriales, autores y academias: carga rápida con mucho tráfico, SEO para artículos y monetización por suscripción o anuncios.",
        eyebrow: "industrias · editorial y educación",
        h1: "Páginas web editoriales que se leen y se encuentran",
        lead: "En un medio o una editorial, el contenido es el producto: tiene que cargar rápido, leerse bien y aparecer en Google y en los asistentes de IA. En K&T Code construimos portales editoriales, sitios de autor y plataformas educativas, como la landing narrativa de Causalidad Dinámica y la plataforma de Academia SEA.",
        facts: [["Lectura", "Rápida en móvil"], ["SEO", "Artículos y noticias"], ["GEO", "Contenido citable"], ["Monetización", "Suscripción o pauta"]],
        includes: [
          { t: "Plantillas de artículo", d: "Lectura cómoda, índice, tiempo de lectura y autor." },
          { t: "Rendimiento con tráfico alto", d: "Páginas prerenderizadas que aguantan picos." },
          { t: "SEO editorial", d: "Datos estructurados de artículo, autor y organización." },
          { t: "GEO", d: "Contenido preparado para ser citado por asistentes de IA." },
          { t: "Monetización", d: "Suscripciones, contenido exclusivo o espacios publicitarios." },
          { t: "Programas y cursos", d: "Catálogos educativos que la institución actualiza sola." },
        ],
        forWho: ["Medios digitales y revistas", "Editoriales y autores", "Academias e instituciones educativas", "Consultoras que publican contenido"],
        faqs: [
          { q: "¿Pueden migrar mis artículos actuales?", a: "Sí, conservando las URLs o con redirecciones permanentes para no perder posicionamiento." },
          { q: "¿El sitio aguanta mucho tráfico?", a: "Sí. Las páginas se sirven prerenderizadas desde una red global." },
        ],
        keywords: ["página web editorial", "web para medios digitales", "web para autores"],
      }),
    },
  },
];

/** Cada industria con su versión en inglés (./industries.en.ts). */
export const INDUSTRIES: Landing[] = RAW.map((l) => (INDUSTRIES_EN[l.slug] ? { ...l, copy: { ...l.copy, en: INDUSTRIES_EN[l.slug] } } : l));
