import type { MdPost } from "../../markdown";
import { planById } from "@/lib/pricing";

const post: MdPost = {
  tldr: [
    "Una tienda en línea en México se paga en tres partes: el desarrollo (una vez), los costos fijos (dominio, hosting o mensualidad) y la comisión por cada venta.",
    "En K&T Code una tienda a la medida parte desde {{cop:1300000}} y se entrega en 25 a 40 días; en la página de precios la ves en pesos mexicanos.",
    "En Shopify, si cobras con una pasarela externa, pagas además un 2 % (Basic), 1 % (Grow) o 0,6 % (Advanced) de cada venta.",
    "La ley mexicana pide que tu tienda muestre domicilio, teléfono y costos completos antes de que el cliente pague.",
  ],
  md: `
¿Cuánto cuesta una tienda en línea en México? Menos de lo que cobra una agencia grande y más de lo que promete un anuncio de «tu tienda gratis». Al revisar las búsquedas del país encontramos unas 50 variantes de la misma duda: «cuánto cuesta hacer una tienda en línea en México», «cuánto cuesta tener una tienda en línea», «qué tienda en línea es más barata». Fíjate en la diferencia entre *hacer* y *tener*: son dos presupuestos distintos, y casi todas las sorpresas salen del segundo.

## ¿Cuánto cuesta hacer una tienda en línea en México? {#cuanto-cuesta}

En K&T Code una tienda en línea a la medida cuesta desde {{cop:1300000}}, en un solo pago, y se entrega entre 25 y 40 días después de recibir productos, fotos y textos. Incluye diseño, catálogo, carrito, pasarela de pagos y panel de pedidos. Dominio, hosting y comisiones de cobro se pagan aparte, directo a cada proveedor.

Tabla: Qué pagas para hacer y para tener una tienda en línea.
| Concepto | Cuándo se paga | Qué lo sube |
|---|---|---|
| Desarrollo o configuración | Una vez | Integraciones, variantes de producto, diseño propio |
| Dominio .mx, .com.mx o .com | Cada año | La extensión y el registrador |
| Hosting o mensualidad de plataforma | Cada mes | Visitas, apps instaladas, usuarios |
| Comisión de la pasarela | Por venta | Medio de pago y meses sin intereses |
| Comisión extra de la plataforma | Por venta | Usar una pasarela que no es la suya |
| Fotos y descripciones | Al inicio y con cada producto nuevo | Número de productos |

## ¿Qué opción sale más barata: Shopify, WooCommerce o a la medida? {#opciones}

Depende de cuánto vendas. Para probar una idea este mes, una plataforma de renta es la más barata. Cuando ya vendes todas las semanas, la mensualidad, las apps y las comisiones empiezan a pesar más que un desarrollo propio.

Haz la cuenta con tus números. Shopify publica un cargo por usar proveedores de pago externos: 2 % en el plan Basic, 1 % en Grow y 0,6 % en Advanced. En una venta de 1.000 pesos con plan Basic son 20 pesos que se suman a lo que ya te cobra la pasarela. Con diez ventas al mes no lo notas. Con quinientas son 10.000 pesos mensuales.

Tabla: Cuándo conviene cada camino.
| Opción | Conviene si… | Ojo con… |
|---|---|---|
| Plataforma de renta (Shopify, Tiendanube) | Quieres lanzar en días y validar | Apps de pago y cargos por pasarela externa |
| WooCommerce | Quieres ser dueño de todo y tienes quien lo mantenga | Actualizaciones, seguridad y velocidad |
| Tienda a la medida | Ya vendes, tu catálogo es particular o la velocidad te cuesta ventas | Mayor inversión inicial |
| Solo mercado en línea (Mercado Libre, Amazon) | Buscas tráfico inmediato | Comisión por venta y clientes que no son tuyos |

Nuestra recomendación: si todavía no has vendido nada por internet, no nos contrates una tienda. Empieza por una plataforma o por WhatsApp, aprende qué se vende y vuelve cuando el volumen lo justifique.

## ¿Qué medios de pago debe aceptar? {#pagos}

Tarjeta, transferencia SPEI y efectivo en OXXO. Ofrecer solo tarjeta deja fuera a quien no tiene una o no quiere usarla en un sitio que apenas conoce. Pasarelas como Mercado Pago o Stripe reúnen varios de estos medios; revisa la tarifa vigente en su página antes de decidir, porque cambia según el medio y el plazo de abono.

Un detalle operativo: el pago en efectivo no se confirma al instante. Tu tienda tiene que apartar el producto, avisar cuando entra el dinero y liberar el inventario si nunca se paga. Pregunta por eso en la cotización.

## ¿Qué exige la ley a una tienda en línea? {#ley}

Más de lo que la mayoría tiene publicado. El artículo 76 bis de la Ley Federal de Protección al Consumidor se aplica a las ventas por medios electrónicos y pide, entre otras cosas:

- Dar tu **domicilio físico y teléfonos** antes de la compra, para reclamos o aclaraciones.
- Mostrar términos, costos, cargos adicionales y formas de pago.
- Mantener confidenciales los datos del cliente y explicar cómo los proteges.
- Desde diciembre de 2025, avisar con claridad si hay **cobros recurrentes**, con su monto, frecuencia y fecha, y permitir cancelar de inmediato la suscripción.

A eso súmale el aviso de privacidad y la factura CFDI 4.0 cuando el cliente la pida. No hace falta un abogado para publicar una página de contacto completa, pero sí conviene que tu contador revise cómo vas a facturar.

:::warn El envío escondido
Si el costo de envío aparece hasta el último paso, muchos carritos se quedan ahí. Dilo en la ficha del producto o pon una calculadora por código postal.
:::

## Lo que hemos aprendido construyendo tiendas {#experiencia}

En [Telas Real](/proyectos/telas-real) reemplazamos un WordPress lento por un catálogo mayorista con más de 850 referencias. Fueron 12 páginas y el catálogo en unas 4 semanas, y el PageSpeed en móvil pasó de 32 a 97. En [KAILAB](/proyectos/kailab) la tienda vende en español e inglés, con certificados de laboratorio por lote en cada producto. Son dos tiendas, pero casi no comparten funciones, y por eso desconfiamos de los precios cerrados sin preguntas.

Lo que más retrasa una tienda no es el código. Son las fotos, los precios y las descripciones que faltan. Con cincuenta productos bien preparados puedes abrir; con quinientos a medias, no.

:::checklist id="tienda-mexico" title="Antes de pagar por tu tienda en línea"
- Sé cuánto pagaré una vez, cada mes y por cada venta
- La cotización dice qué pasarela se integra y cuánto cobra
- Acepta tarjeta, SPEI y efectivo en OXXO
- El costo de envío se ve antes del último paso
- Mi domicilio, teléfono y políticas estarán publicados
- El dominio y el código quedan a mi nombre
- Tengo fotos, precios y descripciones de los primeros productos
- Probaré una compra completa desde un celular
:::

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? Vendes 1.000 pesos en Shopify Basic con una pasarela externa. ¿Cuánto cobra Shopify de más por esa venta?
- Nada
- *20 pesos
- 200 pesos
= El cargo por proveedor de pago externo en Basic es del 2 %, aparte de la comisión de la pasarela.
? ¿Qué debe mostrar tu tienda antes de que el cliente pague, según la ley mexicana?
- Solo el precio del producto
- *Domicilio, teléfono, costos y cargos adicionales
- Tu constancia fiscal
= Lo pide el artículo 76 bis de la Ley Federal de Protección al Consumidor.
? Todavía no has vendido nada por internet. ¿Qué conviene?
- Una tienda a la medida con todo
- *Validar primero con una plataforma o por WhatsApp
- Esperar a tener 500 productos
= El desarrollo propio se justifica cuando ya sabes qué se vende y cuánto.
:::

## ¿Cómo te ayuda K&T Code con tu tienda en línea? {#k-t-code}

Construimos tiendas para negocios de México en remoto, con reuniones en tu horario y precios en pesos mexicanos. No cobramos comisión por tus ventas, y el dominio y el código quedan a tu nombre.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Probar un producto con una sola página | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Vender con carrito, pagos y panel de pedidos | [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Conectar inventario, sucursales o facturación | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |
| Llevar compradores con anuncios | [Administración de Ads](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / mes |

Elige México en [precios](/precios) para ver todo en pesos, revisa [cuánto cuesta una página web en México](/blog/precio-pagina-web-mexico) si no necesitas carrito, y mira nuestra página de [desarrollo web en México](/desarrollo-web-mexico). Si dudas entre formatos, lee [landing page vs. tienda virtual](/blog/landing-page-vs-tienda-virtual).

::cta Cotizar mi tienda en línea | Hola K&T Code, leí la guía de cuánto cuesta una tienda en línea en México y quiero cotizar la mía. | tiendas-virtuales

## Conclusión {#conclusion}

Pide siempre tres números: lo que pagas una vez, lo que pagas cada mes y lo que pagas por venta. Con esos tres puedes comparar cualquier propuesta, incluida la nuestra. Si quieres que hagamos la cuenta con tu catálogo, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta hacer una tienda en línea en México?", a: `En K&T Code una tienda en línea a la medida parte desde ${planById("tienda").usd} USD en un solo pago, y en la página de precios la ves en pesos mexicanos. Aparte se pagan el dominio, el hosting y la comisión de la pasarela por cada venta.` },
    { q: "¿Cuánto cuesta tener una tienda en línea al mes?", a: "Depende de la opción. En una plataforma de renta pagas mensualidad, apps y, en algunos casos, un cargo por venta. En una tienda propia pagas hosting y, si lo quieres, mantenimiento. En ambas se suma la comisión de la pasarela." },
    { q: "¿Shopify cobra comisión por venta en México?", a: "Si usas un proveedor de pago externo, Shopify publica un cargo del 2 % en Basic, 1 % en Grow y 0,6 % en Advanced, adicional a la comisión de la pasarela. Verifica las condiciones vigentes en su página de precios." },
    { q: "¿Necesito facturar lo que vendo en línea?", a: "Las ventas en línea tienen las mismas obligaciones fiscales que las demás, y el cliente puede pedir su factura CFDI 4.0. Consulta con tu contador cómo facturar según tu régimen." },
  ],
  sources: [
    { title: "Shopify: precios y cargos por proveedores de pago externos", url: "https://www.shopify.com/pricing" },
    { title: "Ley Federal de Protección al Consumidor, artículo 76 bis", url: "https://mley.mx/LFPC/articulo/76-bis/" },
    { title: "DOF, 12 de diciembre de 2025: reforma al artículo 76 bis", url: "https://gaceta.diputados.gob.mx/PDF/66/2025/sep/DOF12DIC2025-Art76BisLeyFedProtConsumidor.pdf" },
    { title: "SAT: Anexo 20, factura electrónica", url: "http://omawww.sat.gob.mx/tramitesyservicios/Paginas/anexo_20.htm" },
  ],
};

export default post;
