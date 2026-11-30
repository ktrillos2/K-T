import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "El precio de una página web en México lo define el tipo de sitio (landing, tienda, corporativo o a medida) y lo que tiene que conectar: pagos, facturación CFDI, WhatsApp o inventario.",
    "En K&T Code una landing parte desde {{cop:450000}}, una tienda en línea desde {{cop:1300000}} y un sitio corporativo desde {{cop:2500000}}; en la página de precios los ves en pesos mexicanos.",
    "Aparte del desarrollo, presupuesta dominio .mx o .com, hosting, comisiones de cobro (tarjeta, OXXO, SPEI) y mantenimiento.",
    "Una cotización seria dice qué incluye, en cuántas semanas se entrega, quién es dueño del código y del dominio, y cuánto cuesta mantener el sitio.",
  ],
  md: `
¿Cuánto cuesta una página web en México? La respuesta honesta es que depende de qué tiene que hacer, y por eso encuentras cotizaciones de 3.000 pesos y de 150.000 por algo que en ambos casos se llama «página web». Al revisar búsquedas en México vimos casi 180 variantes alrededor de **precio página web**: «precio de página web en México», «cuánto cuesta hacer una página web en México», «precio de una página web básica», «precio página web y dominio». Todas preguntan lo mismo. Aquí te damos nuestros valores de partida, lo que se suma después y cómo comparar cotizaciones sin caer en trampas.

## ¿De qué depende el precio de una página web en México? {#que-define}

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

## ¿Cuánto cobramos en K&T Code? {#precios}

Estos son nuestros valores de partida. En [precios](/precios) eliges México y los ves convertidos a pesos mexicanos (MXN).

Tabla: Precios de partida de K&T Code en tu moneda.
| Tipo de sitio | Para quién | Desde | Entrega típica |
|---|---|---|---|
| [Landing page](/servicios/landing-pages) | Un servicio o campaña que busca contactos | {{cop:450000}} | 7 a 12 días |
| [Tienda en línea](/servicios/tiendas-virtuales) | Vender productos con carrito y pago | {{cop:1300000}} | 25 a 40 días |
| [Sitio corporativo](/servicios/diseno-web-corporativo) | Empresas con varias áreas, sedes o servicios | {{cop:2500000}} | 15 a 25 días |
| [Software a medida](/servicios/software-a-medida) | Procesos propios, paneles e integraciones | {{cop:4500000}} | Según alcance |

No publicamos un «precio promedio en México» porque no hay una fuente oficial que lo mida, y los rangos que circulan mezclan proyectos que no se parecen. Te recomendamos comparar alcances, no cifras sueltas.

::widget price-calculator

## ¿Qué costos se suman al desarrollo? {#costos-extra}

Cuatro, casi siempre. Pregunta por cada uno antes de firmar.

- **Dominio.** Puedes usar \`.mx\`, \`.com.mx\` o \`.com\`. Se renueva cada año; revisa el precio vigente con el registrador. Que quede registrado a tu nombre, no al del proveedor.
- **Hosting.** Una landing o un sitio rápido hecho en Next.js puede vivir en planes de bajo costo; una tienda con mucho tráfico necesita más. Te lo explicamos en [qué es un dominio web y cómo elegirlo](/blog/que-es-un-dominio-web-como-elegir).
- **Cobros.** En México mucha gente no paga con tarjeta. Conviene ofrecer pago en efectivo en OXXO y transferencia SPEI además de tarjeta, por medio de Mercado Pago, Stripe u otra pasarela. Cada una cobra su comisión; revisa la tarifa vigente en su página.
- **Facturación.** Si vendes en línea, tus clientes te van a pedir factura. El SAT exige CFDI 4.0, y conectar la tienda con tu sistema de facturación ahorra horas cada mes.

Y si tu sitio tiene formularios, necesitas un aviso de privacidad. México publicó una nueva Ley Federal de Protección de Datos Personales en Posesión de los Particulares en el DOF el 20 de marzo de 2025, así que si tu aviso es viejo, revísalo con tu asesor.

:::warn El «todo incluido» que luego no es tuyo
Hemos recibido proyectos donde el dominio estaba a nombre de la agencia anterior y el cliente no tenía acceso al código. Recuperarlo tomó semanas. Pide por escrito que el dominio, el hosting y el código quedan a tu nombre.
:::

## Lo que hemos visto con clientes de México {#experiencia}

Para [GMX Gaming](/proyectos/gmx-gaming), una plataforma de torneos de videojuegos en México, reemplazamos un WordPress lento por una plataforma a medida con inscripción automática de jugadores, brackets y panel de administración. Fueron 8 páginas en unas 4 semanas, y la carga pasó de 4,9 a 0,59 segundos (PageSpeed de 38 a 98). Lo mencionamos porque es el caso típico: el cliente no llegó pidiendo «una web», llegó porque la que tenía se caía en días de torneo.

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
| Sitio de empresa con varias áreas o sedes | [Diseño web corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| Llevar clientes a tu web con anuncios | [Administración de Ads](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / mes |

Mira todos los valores en [precios](/precios) (eliges México y ves pesos mexicanos), la guía de [cuánto cuesta una página web en Colombia](/blog/cuanto-cuesta-una-pagina-web-en-colombia) como referencia de nuestra estructura de valores y nuestra página de [desarrollo web en México](/desarrollo-web-mexico).

::cta Cotizar mi página web en México | Hola K&T Code, leí la guía de precios de página web en México y quiero cotizar mi proyecto. | landing-pages

## Conclusión {#conclusion}

El precio de una página web en México depende de lo que tiene que hacer por tu negocio. Define primero si necesitas captar contactos, vender o conectar procesos; después suma dominio, hosting, cobros, facturación y mantenimiento, y exige que todo quede a tu nombre. Si quieres una cifra concreta para tu caso, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta una página web en México?", a: "Depende del tipo de sitio y de sus integraciones. En K&T Code una landing parte desde $450.000 COP, una tienda en línea desde $1.300.000 COP y un sitio corporativo desde $2.500.000 COP; en la página de precios los ves convertidos a pesos mexicanos." },
    { q: "¿Qué costos tiene una página web además del diseño?", a: "Dominio (.mx, .com.mx o .com) que se renueva cada año, hosting, comisiones de las pasarelas de pago, conexión con la facturación CFDI si vendes, y mantenimiento mensual." },
    { q: "¿Cuánto tarda en hacerse una página web?", a: "En K&T Code una landing toma de 7 a 12 días, un sitio corporativo de 15 a 25 y una tienda en línea de 25 a 40, siempre que los textos y las fotos estén listos al empezar." },
    { q: "¿Pueden hacer mi página web si estoy en México?", a: "Sí. K&T Code trabaja en remoto desde Colombia, que va una hora adelante de Ciudad de México, y cotiza en pesos mexicanos u otra moneda." },
  ],
  sources: [
    { title: "SAT: Factura electrónica (CFDI 4.0)", url: "https://www.sat.gob.mx/consultas/43968/emite-facturas-electronicas" },
    { title: "Banco de México: SPEI, información", url: "https://www.banxico.org.mx/servicios/spei_-informacion-banco-mex.html" },
    { title: "Cámara de Diputados: Ley Federal de Protección de Datos Personales en Posesión de los Particulares", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf" },
    { title: "Stripe: pagos con OXXO", url: "https://docs.stripe.com/payments/oxxo" },
    { title: "Mercado Pago México: costos", url: "https://www.mercadopago.com.mx/costs-section" },
  ],
};

export default post;
