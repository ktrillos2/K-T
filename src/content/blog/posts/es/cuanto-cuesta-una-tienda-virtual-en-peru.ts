import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Una tienda virtual en Perú se paga en tres partes: el desarrollo, los costos fijos (dominio y hosting o mensualidad) y la comisión por cada venta.",
    "En K&T Code una tienda con carrito, pagos y panel de pedidos parte desde {{cop:1300000}}; en la página de precios la ves en soles.",
    "Culqi publica una comisión de 3,44 % + US$ 0,20 por venta en línea con tarjeta nacional y de 3,44 % con Yape, sin incluir IGV (consulta de diciembre de 2026).",
    "Tu tienda necesita un Libro de Reclamaciones virtual con enlace siempre visible, y cada reclamo se responde en máximo 15 días hábiles.",
  ],
  md: `
¿Cuánto cuesta una tienda virtual en Perú? La respuesta corta: desde {{cop:1300000}} con nosotros, más dominio, hosting y lo que cobre tu pasarela. La respuesta útil es un poco más larga, porque en Perú hay dos cosas que muchas cotizaciones no mencionan y que terminan apareciendo después: la comisión real de cobrar con Yape y tarjeta, y el Libro de Reclamaciones virtual.

## ¿Cuánto cuesta crear una tienda virtual en Perú? {#cuanto-cuesta}

Una tienda virtual a la medida de K&T Code cuesta desde {{cop:1300000}} en un solo pago y se entrega entre 25 y 40 días después de recibir productos, fotos y textos. Incluye diseño, catálogo, carrito, pasarela y panel de pedidos. El resto son pagos que haces directo a cada proveedor.

Tabla: Todo lo que pagas por una tienda virtual en Perú.
| Concepto | Cuándo se paga | Qué lo sube |
|---|---|---|
| Desarrollo o configuración | Una vez | Variantes, integraciones, diseño propio |
| Dominio .pe, .com.pe o .com | Cada año | La extensión y el registrador |
| Hosting o mensualidad de plataforma | Cada mes o cada año | Visitas, apps, usuarios |
| Comisión de la pasarela | Por venta | Tarjeta extranjera, ventas pequeñas |
| Comprobantes electrónicos | Cada mes, si usas un proveedor | Volumen de boletas y facturas |
| Fotos y descripciones | Al inicio y con cada producto | Tamaño del catálogo |

¿Se puede pagar menos? Sí. Hay plataformas con planes gratis y tu catálogo de WhatsApp no cuesta nada. Si todavía estás probando si el producto se vende, empieza por ahí. Un desarrollo propio tiene sentido cuando ya vendes y pierdes pedidos por contestar tarde, por no poder cobrar en línea o por llevar el stock en un cuaderno.

## ¿Cuánto cobra una pasarela por aceptar Yape y tarjetas? {#yape-tarjetas}

Alrededor de 3,5 % por venta, según la pasarela. Culqi, por ejemplo, publica estas tarifas para ventas en línea, sin IGV y sujetas a evaluación de cada comercio:

Tabla: Comisiones publicadas por Culqi para ventas en línea (diciembre de 2026).
| Medio de pago | Comisión |
|---|---|
| Tarjeta nacional, débito o crédito | 3,44 % + US$ 0,20 por venta |
| Tarjeta internacional | 3,99 % |
| Yape | 3,44 % |

Hagamos la cuenta. Vendes 300 pedidos al mes de S/ 100, todos con Yape: son S/ 30.000 en ventas y S/ 1.032 de comisión, más el IGV de esa comisión. Ese número tiene que estar en tu precio antes de lanzar, no después de la primera liquidación. Si tu ticket es muy bajo, pregunta por el cobro mínimo por operación, porque ahí se va el margen.

La otra salida es poner el número de Yape en la web y pedir la captura por WhatsApp. No requiere integración y funciona con pocos pedidos. El costo es tu tiempo, porque alguien tiene que comparar cada captura con el dinero que entró, y una captura se puede falsificar. Con más de diez pedidos al día, nosotros integraríamos la pasarela.

## ¿Tu tienda virtual necesita Libro de Reclamaciones? {#libro-de-reclamaciones}

Sí. El reglamento del Libro de Reclamaciones pide que quien vende por medios virtuales tenga un libro virtual, accesible en ese mismo medio. La Ley 32495, publicada en noviembre de 2025, fue más explícita: toda plataforma digital de comercio electrónico debe tenerlo y mostrar el enlace de forma permanente, en un lugar visible y fácil de encontrar.

En la práctica, tu web necesita esto:

- Un enlace al libro en el pie de todas las páginas, no escondido dentro de los términos.
- Un formulario con los datos de la Hoja de Reclamación, que distinga **reclamo** (el producto o servicio) de **queja** (la atención).
- Una copia para el cliente, imprimible o por correo si la pide.
- Alguien que lea esos mensajes. El plazo de respuesta es de 15 días hábiles, sin prórroga.

El Indecopi tiene una herramienta gratuita, «Tu Libro de Reclamaciones», pensada para micro y pequeñas empresas. Para una tienda que recién abre puede ser suficiente. Integrar el formulario en tu propia web conviene cuando quieres que el reclamo llegue con el número de pedido y quede en el mismo panel.

:::info El reglamento está cambiando
En julio de 2026 la PCM publicó para comentarios un proyecto que adapta el reglamento a la Ley 32495. Antes de lanzar, revisa la versión vigente en El Peruano o en la web del Indecopi.
:::

Hay otra norma reciente que toca el diseño. El Decreto Legislativo 1729, de febrero de 2026, prohíbe las interfaces que manipulan al comprador para que decida algo que no quería. Una casilla de seguro premarcada o un contador de «últimas unidades» inventado son malas ideas por donde las mires.

## ¿Hay que emitir boleta por cada venta? {#boleta}

Casi siempre. La SUNAT indica que no es obligatorio emitir boleta por ventas menores a S/ 5, salvo que el comprador la pida; esas ventas se agrupan en una boleta al final del día. Para lo demás emites boleta o factura, y la mayoría de negocios formales ya está obligada a hacerlo de forma electrónica.

Con pocos pedidos puedes emitirlas a mano. Cuando crecen, conectar la tienda con tu sistema de facturación ahorra horas y errores. Dilo desde la primera reunión, porque es de las integraciones que más mueven una cotización.

## ¿Shopify, WooCommerce o tienda a la medida? {#opciones}

Para validar en pocos días, Shopify. Para crecer sin mensualidad de plataforma ni cargos extra por venta, una tienda propia. Shopify publica planes de US$ 39, US$ 105 y US$ 399 al mes con pago mensual, y suma 2 %, 1 % o 0,6 % por venta si cobras con una pasarela externa. Súmalo a la comisión de la pasarela antes de comparar.

Tabla: Qué camino te conviene.
| Tu situación | Lo que haríamos |
|---|---|
| Aún no vendes en línea | Catálogo de WhatsApp o plataforma, un par de meses |
| Vendes por redes y te piden pagar con tarjeta | Tienda virtual con pasarela y Yape |
| Vendes al por mayor con precios por cliente | Tienda a la medida con cotización |
| Un solo producto y mucha pauta | Landing page con botón de pago |

Lo explicamos con más detalle en [Shopify vs. WooCommerce](/blog/shopify-vs-woocommerce-colombia) y en [landing page vs. tienda virtual](/blog/landing-page-vs-tienda-virtual).

## Lo que hemos visto en proyectos de Perú {#experiencia}

En Lima hicimos [Auto Saldo](/proyectos/autos-saldo), un portal de compraventa de vehículos. No tiene carrito, y fue a propósito: nadie paga un auto con un clic. Los filtros llevan a la ficha y la ficha lleva a WhatsApp. Tomó 3 semanas y el PageSpeed en móvil pasó de 49 a 97. Para [Estrella de David](/proyectos/estrella-de-david), que alquila buses turísticos, cambiamos la web completa por una que lleva a cotizar.

Los contamos aquí porque la primera decisión de una tienda es esa: si tu cliente necesita preguntar antes de comprar, el carrito estorba. En cambio, [Eccodotaciones](/proyectos/eccodotaciones), en Colombia, sí necesitaba pasarela, inventario y filtros técnicos para equipos de protección.

Y un aviso sobre los plazos. Lo que retrasa una tienda suele ser la lista de productos, no el código. Llega sin fotos o con precios que hay que confirmar uno por uno.

:::checklist id="tienda-peru" title="Antes de pagar por tu tienda virtual en Perú"
- Sé cuánto pagaré una vez, cada mes y por cada venta
- La cotización nombra la pasarela y dice si acepta Yape
- El Libro de Reclamaciones virtual está incluido, con enlace en todas las páginas
- Definí quién responde los reclamos y en qué plazo
- Sé cómo voy a emitir boletas y facturas
- El costo de envío a Lima y a provincias se ve antes de pagar
- El dominio y el código quedan a mi nombre
- Tengo fotos y precios de los primeros 20 productos
:::

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? Vendes S/ 30.000 al mes por Yape con una comisión de 3,44 %. ¿Cuánto pagas, sin contar IGV?
- S/ 344
- *S/ 1.032
- S/ 3.440
= 30.000 × 0,0344 = 1.032. Es un costo de cada venta y debe estar dentro de tu precio.
? ¿Dónde debe estar el enlace al Libro de Reclamaciones de una tienda virtual?
- Dentro de los términos y condiciones
- Solo en Facebook
- *Siempre visible y fácil de encontrar en la tienda
= La Ley 32495 pide exhibir el enlace de forma permanente, en un lugar visible y accesible.
? ¿En cuánto tiempo hay que responder un reclamo?
- 30 días calendario
- *Máximo 15 días hábiles
- No hay plazo
= Es un plazo máximo e improrrogable.
:::

## ¿Cómo te ayuda K&T Code con tu tienda virtual en Perú? {#k-t-code}

Trabajamos en remoto con negocios de Perú, y tenemos una ventaja sencilla: Colombia y Perú comparten la misma hora todo el año. No cobramos comisión por tus ventas y el código queda a tu nombre.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Vender un producto o recibir pedidos por WhatsApp | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Carrito, pasarela y panel de pedidos | [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Conectar inventario, almacenes o facturación | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |
| Llevar compradores con anuncios | [Administración de Ads](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / mes |

Elige Perú en [precios](/precios) para ver los valores en soles. Si no necesitas carrito, lee [cuánto cuesta una página web en Perú](/blog/precio-pagina-web-peru), y conoce cómo trabajamos en [desarrollo web en Perú](/desarrollo-web-peru).

::cta Cotizar mi tienda virtual | Hola K&T Code, leí la guía de cuánto cuesta una tienda virtual en Perú y quiero cotizar la mía. | tiendas-virtuales

## Conclusión {#conclusion}

Cuando compares cotizaciones, pregunta dos cosas que casi nadie pregunta: cuánto me queda de cada S/ 100 después de cobrar, y si el Libro de Reclamaciones está incluido. Las respuestas dicen mucho de quién te está vendiendo. Si quieres que revisemos tu caso, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta crear una tienda virtual en Perú?", a: "En K&T Code una tienda virtual con carrito, pasarela y panel de pedidos parte desde $1.300.000 COP en un solo pago; en la página de precios la ves en soles. Dominio, hosting y la comisión de la pasarela se pagan aparte." },
    { q: "¿Puedo tener una tienda virtual con Yape y Plin?", a: "Sí. Puedes integrar una pasarela que acepte Yape, como Culqi, que publica una comisión de 3,44 % sin IGV, o mostrar tu número y confirmar cada pago a mano. Para Plin, confirma con la pasarela qué billeteras acepta hoy." },
    { q: "¿Quiénes están obligados a tener Libro de Reclamaciones virtual?", a: "Quienes venden por medios virtuales. La Ley 32495 incluye de forma expresa a toda plataforma digital de comercio electrónico y pide que el enlace al libro esté siempre visible y sea fácil de encontrar." },
    { q: "¿Cuánto tiempo tengo para responder un reclamo?", a: "Máximo 15 días hábiles, sin prórroga. Conviene que el formulario avise por correo a una persona concreta para que ningún reclamo se quede sin respuesta." },
  ],
  sources: [
    { title: "El Peruano: Ley 32495, libro de reclamaciones en plataformas digitales", url: "https://busquedas.elperuano.pe/api/visor_html/2457203-1" },
    { title: "Reglamento del Libro de Reclamaciones, D.S. 011-2011-PCM", url: "https://www.inei.gob.pe/media/libro_reclamaciones/DS011_2011_PCM.pdf" },
    { title: "El Peruano: herramienta gratuita del Indecopi y plazo de 15 días hábiles", url: "https://elperuano.pe/noticia/284176-mas-orden-mas-clientes-activa-tu-libro-de-reclamaciones-sin-pagar-un-sol" },
    { title: "El Peruano: proyecto de reglamento, R.M. 244-2026-PCM", url: "https://busquedas.elperuano.pe/dispositivo/NL/2536260-1" },
    { title: "El Peruano: Decreto Legislativo 1729 y compras en línea", url: "https://www.elperuano.pe/noticia/289065-compras-online-conoce-tus-nuevos-derechos-y-como-reclamar-sin-complicaciones" },
    { title: "Culqi: precios y comisiones", url: "https://culqi.com/precios/" },
    { title: "SUNAT: comprobantes de pago a emitir", url: "https://orientacion.sunat.gob.pe/node/1624" },
    { title: "Shopify: planes y cargos por pasarelas externas", url: "https://www.shopify.com/pricing" },
  ],
};

export default post;
