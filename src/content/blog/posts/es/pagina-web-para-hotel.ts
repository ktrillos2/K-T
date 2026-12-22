import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Una página web para hotel debe tener una página por tipo de habitación con fotos reales, el precio total por noche, un motor de reservas o WhatsApp, ubicación, políticas claras y versión en inglés.",
    "Un hotel pequeño o un hostal puede arrancar con una landing (desde {{cop:450000}}); un hotel con varias categorías de habitación, restaurante o eventos, con un sitio corporativo (desde {{cop:2500000}}).",
    "La reserva directa evita la comisión de las agencias en línea en esa venta, y Google muestra gratis el enlace de tu web junto a ellas si te conectas a Hotel Center.",
    "En EE. UU. la FTC exige mostrar el precio total con cargos obligatorios desde mayo de 2025, y la ley ADA pide describir las habitaciones accesibles en el sistema de reservas.",
  ],
  md: `
Quien busca **página web para hotel** casi nunca quiere «una página bonita»: quiere dejar de depender de Booking o Expedia para cada reserva. En México encontramos más de 30 búsquedas alrededor del tema («página web para hoteles», «crear página web para hotel», «página web para hospedaje») y en Perú otras 14. En Estados Unidos «hotel website design» ronda las 200 búsquedas al mes según Ubersuggest, y en Google Ads la puja para salir arriba con esa frase llega a unos 25 dólares por clic según Keyword Tool. Hay agencias peleando por esos hoteles. Aquí te contamos qué debe tener tu sitio, qué cambia en cada país y cuánto invertir.

## ¿Qué debe tener la página web de un hotel? {#que-debe-tener}

La página web de un hotel debe tener una página por tipo de habitación, el precio total por noche, reserva directa, mapa y políticas claras. Lo mínimo es que el huésped vea la habitación, sepa cuánto paga en total y pueda reservar desde el celular sin salir de tu web.

- **Una página por tipo de habitación**, con fotos reales, metros, camas, vista y lo que incluye. Es lo que más se mira antes de reservar.
- **Precio total por noche.** Si cobras impuestos o cargos aparte, dilo desde el primer precio, no en el último paso.
- **Reserva directa**: un motor de reservas con calendario o, si eres pequeño, WhatsApp con un mensaje ya escrito con fechas y número de personas.
- **Ubicación con mapa**, cómo llegar desde el aeropuerto o la terminal, y qué hay cerca.
- **Políticas claras**: horario de entrada y salida, cancelación, mascotas, niños.
- **Versión en inglés** si recibes turistas extranjeros, con su propia URL para que Google la indexe.
- **Datos estructurados** de tipo \`Hotel\` con dirección, horario de recepción y servicios.

Te recomendamos no esconder el precio detrás de «consultar disponibilidad». El viajero compara en tres pestañas a la vez y cierra la que no le dice cuánto cuesta.

## ¿Reservas directas o solo agencias en línea? {#directas-vs-ota}

Las dos. Las agencias en línea (OTA) te traen huéspedes que no te conocen, y eso vale. Pero cobran una comisión por cada reserva, según el contrato que tengas con cada una, y además se quedan con el correo del cliente. Tu web sirve para que el huésped que ya te encontró, el que vuelve o el que te buscó por nombre, reserve directo y sin intermediario.

Google ayuda con esto. Si conectas tu hotel a Google Hotel Center por medio de tu motor de reservas, tu web puede aparecer en los **enlaces de reserva gratuitos**, al lado de las agencias, en la búsqueda y en Maps. Google dice que esos enlaces no se pagan por clic ni por posición.

Tabla: Qué tipo de sitio conviene según tu hotel.
| Si tienes… | Conviene | Desde |
|---|---|---|
| Hostal, posada o glamping con pocas habitaciones | [Landing page](/servicios/landing-pages) con WhatsApp o motor de reservas | {{cop:450000}} |
| Hotel con varias categorías, restaurante o salón de eventos | [Diseño web corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| Cadena o grupo con reglas de tarifa propias, varias sedes o paquetes | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |

Una opinión clara: si tienes menos de 40 habitaciones, no te mandes a construir un motor de reservas desde cero. Contrata uno que ya se conecte con un channel manager (para que la disponibilidad se actualice sola en Booking, Expedia y tu web) y haz que tu sitio sea rápido y convincente alrededor de él. El desarrollo a medida tiene sentido cuando tus tarifas, paquetes o sedes no caben en lo que ofrece el mercado.

## ¿Qué cambia en México, Perú y Estados Unidos? {#paises}

**México.** El turista nacional paga mucho con tarjeta, pero para anticipos de grupos o bodas se usa transferencia SPEI. Varios estados cobran un impuesto sobre hospedaje; aclara en la tarifa si está incluido. Si tu web pide datos para la reserva, necesita aviso de privacidad según la ley de datos personales vigente desde marzo de 2025.

**Perú.** Para huéspedes nacionales, Yape y Plin pesan tanto como la tarjeta; para extranjeros, una pasarela de tarjetas como Niubiz o Izipay. El inglés no es opcional si estás en una ruta turística como Cusco, Arequipa o Paracas.

**Estados Unidos.** Dos reglas concretas. La regla de la FTC sobre cargos injustos o engañosos, vigente desde el 12 de mayo de 2025, obliga a hoteles y alquileres de corta estancia a mostrar el precio total, con los cargos obligatorios (como el «resort fee»), de forma más visible que cualquier otro precio. Y el reglamento de la ley ADA (28 CFR 36.302(e)) pide que las habitaciones accesibles se puedan reservar igual que las demás y que el sitio describa sus características con detalle suficiente para que el huésped decida por sí mismo.

:::warn Fotos de banco de imágenes
Nada genera más desconfianza en un hotel que fotos que no son del hotel. El huésped las compara con las reseñas de Google y lo nota. Si no tienes fotos buenas, págale a un fotógrafo antes de pagarle a una agencia de diseño.
:::

## Lo que vemos en proyectos de turismo {#experiencia}

Para [Estrella de David](/proyectos/estrella-de-david), una empresa de transporte turístico en Lima, rediseñamos el sitio como una web de cotización: el cliente elige el servicio y llega al asesor con lo que necesita. Fueron 5 páginas en unas 3 semanas, y el PageSpeed en móvil pasó de 38 a 98. Un hotel tiene el mismo problema: el viajero está en un celular, muchas veces con datos móviles, y una web lenta pierde la reserva antes de que cargue la primera foto.

Lo que más nos preguntan los negocios de turismo en la primera llamada es si la web «se conecta con Booking». La respuesta corta: la conexión la hace el motor de reservas o el channel manager, no el diseño, así que lo elegimos juntos antes de empezar. Y lo que más retrasa estos proyectos son, otra vez, las fotos y los textos de cada habitación. Ten una carpeta por tipo de habitación lista antes de la primera reunión.

:::checklist id="web-hotel" title="Revisa la página web de tu hotel"
- Cada tipo de habitación tiene su página con fotos reales y lo que incluye
- El primer precio que ve el huésped es el total, con impuestos y cargos obligatorios
- Se puede reservar o pedir disponibilidad desde el celular en menos de un minuto
- La web tiene versión en inglés con su propia URL
- Las políticas de cancelación, entrada y salida están a un clic
- El hotel está conectado a Google Hotel Center (enlaces de reserva gratuitos)
- La ficha de Google Business Profile tiene fotos, horario y reseñas reales
- Las habitaciones accesibles están descritas con detalle (obligatorio en EE. UU.)
:::

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? ¿Qué gana un hotel con las reservas directas en su web?
- Nada, siempre sale más caro
- *Evita la comisión de la agencia en esa reserva y se queda con el contacto del huésped
- Deja de aparecer en Google
= La agencia en línea cobra por cada reserva que trae; la reserva directa no paga esa comisión.
? ¿Qué son los enlaces de reserva gratuitos de Google?
- Anuncios que se pagan por clic
- *Enlaces a la web del hotel que Google muestra junto a las agencias, sin costo por clic
- Un descuento de Google Maps
= Se activan conectando el hotel a Google Hotel Center, normalmente por medio del motor de reservas.
? En EE. UU., ¿qué exige la regla de la FTC vigente desde mayo de 2025 a los hoteles?
- Bajar los precios
- *Mostrar el precio total con los cargos obligatorios, de forma destacada
- Cobrar solo en efectivo
= La regla no pone tope a los cargos, pero obliga a incluirlos en el precio que se muestra.
:::

## ¿Cómo te ayuda K&T Code con la web de tu hotel? {#k-t-code}

Trabajamos en remoto con hoteles, hostales y negocios de turismo de México, Perú, Estados Unidos y toda Latinoamérica. Diseñamos tu sitio alrededor del motor de reservas que elijas, en español e inglés, con SEO local, y el dominio y el código quedan a tu nombre.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Una página para tu hostal o glamping con WhatsApp y mapa | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Sitio del hotel con habitaciones, restaurante y eventos | [Diseño web corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| Reservas con reglas propias, paquetes o varias sedes | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |
| Llenar fechas bajas con anuncios hacia tu web | [Administración de Ads](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / mes |

Revisa [precios](/precios) (eliges país y moneda: MXN, PEN, USD y más), la guía de [cuánto cuesta una página web en Latinoamérica](/blog/cuanto-cuesta-una-pagina-web-latinoamerica) y nuestra página de [páginas web para turismo y hoteles](/industrias/desarrollo-web-turismo). Si estás en uno de estos países, mira también [desarrollo web en México](/desarrollo-web-mexico), [en Perú](/desarrollo-web-peru) o [en Estados Unidos](/desarrollo-web-estados-unidos).

::cta Cotizar la web de mi hotel | Hola K&T Code, leí la guía de página web para hotel y quiero cotizar el sitio de mi hotel. | diseno-web-corporativo

## Conclusión {#conclusion}

La página web de un hotel no compite con Booking en alcance; compite en confianza y en precio final. Muestra cada habitación con fotos reales, di el total desde el principio, deja reservar en un minuto desde el celular y conéctate a Google para que tu enlace aparezca junto al de las agencias. Si quieres que la hagamos contigo, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta una página web para hotel?", a: "Depende del tamaño del hotel y de cómo reciba reservas. En K&T Code una landing para un hostal o glamping parte desde $450.000 COP y un sitio corporativo para un hotel con varias categorías desde $2.500.000 COP; en la página de precios los ves en pesos mexicanos, soles, dólares u otra moneda." },
    { q: "¿Qué debe tener la página web de un hotel?", a: "Una página por tipo de habitación con fotos reales, el precio total por noche, reserva directa con motor de reservas o WhatsApp, ubicación y cómo llegar, políticas de cancelación, versión en inglés y datos estructurados de tipo Hotel." },
    { q: "¿Puedo conectar la web de mi hotel con Booking y Expedia?", a: "Sí, por medio de un motor de reservas con channel manager, que actualiza la disponibilidad en la web y en las agencias al mismo tiempo. La conexión la hace esa herramienta, no el diseño del sitio." },
    { q: "¿Mi hotel puede aparecer gratis en Google junto a las agencias?", a: "Sí. Con Google Hotel Center tu web puede salir en los enlaces de reserva gratuitos, en la búsqueda y en Maps. Google no cobra por esos clics. Normalmente se activan a través del motor de reservas." },
  ],
  sources: [
    { title: "Google Hotel Center: acerca de los enlaces de reserva gratuitos", url: "https://support.google.com/hotelprices/answer/10472393" },
    { title: "FTC: preguntas frecuentes sobre la regla de cargos injustos o engañosos", url: "https://www.ftc.gov/business-guidance/resources/rule-unfair-or-deceptive-fees-frequently-asked-questions" },
    { title: "28 CFR 36.302: reservas en establecimientos de hospedaje (ADA)", url: "https://www.law.cornell.edu/cfr/text/28/36.302" },
    { title: "ADA.gov: guía de accesibilidad web", url: "https://www.ada.gov/resources/web-guidance/" },
    { title: "Schema.org: Hotel", url: "https://schema.org/Hotel" },
  ],
};

export default post;
