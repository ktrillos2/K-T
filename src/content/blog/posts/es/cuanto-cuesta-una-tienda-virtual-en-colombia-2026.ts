import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Una tienda virtual a la medida con K&T Code parte de {{cop:1300000}} (pago único), con pasarelas colombianas incluidas.",
    "Los costos recurrentes son el dominio (aprox. $60.000 a $120.000 COP al año), el hosting y la comisión de la pasarela por cada venta.",
    "Las plataformas como Shopify cobran una comisión adicional por venta si usas una pasarela externa; una tienda propia no.",
    "Debes cumplir el Estatuto del Consumidor (Ley 1480 de 2011) y emitir factura electrónica DIAN.",
  ],
  md: `
**Cuánto cuesta una tienda virtual en Colombia** depende de tres pagos distintos: construirla (con nosotros, desde {{cop:1300000}} una sola vez), mantenerla en línea (dominio al año y hosting al mes) y vender (la comisión de la pasarela en cada compra). El último es el que casi nadie calcula antes de empezar, y es el único que crece contigo.

## Desglose de costos {#costos}

Tabla: Costos de una tienda virtual en Colombia (2026).
| Concepto | Costo estimado | Frecuencia |
|---|---|---|
| Dominio .com, .co o .com.co | $60.000 – $120.000 COP | Anual |
| Desarrollo de la tienda a la medida (K&T Code) | Desde {{cop:1300000}} | Pago único |
| Integración de pasarela (Wompi, Bold, PayU) | Incluida en el desarrollo | Pago único |
| Hosting en red global | USD 0 – 20 al mes | Mensual |
| Comisión de la pasarela | Desde 2,65% + un valor fijo por transacción + IVA | Por venta |

:::info Las comisiones cambian
Revisa siempre las tarifas vigentes de cada pasarela antes de decidir. Te comparamos las principales en [Wompi vs. Mercado Pago vs. PayU](/blog/wompi-vs-mercado-pago-vs-payu-colombia).
:::

## Comisiones de pasarelas (referencia) {#pasarelas}

Tabla: Tarifas publicadas por cada pasarela, sin IVA; confirma las vigentes antes de contratar.
| Pasarela | Comisión de referencia | Abono |
|---|---|---|
| Wompi | 2,65% + $700 COP | Automático a Bancolombia |
| Bold | 2,99% + $900 COP con Visa o Mastercard; 2,89% + $900 COP con PSE | Al día siguiente; recibirlo de inmediato cuesta más |
| PayU | 3,29% + $300 COP | Retiro por solicitud |
| Mercado Pago | 3,29% + $800 COP al momento; 2,79% a 14 días | Inmediato en la cuenta |

Con Wompi, una venta de $100.000 te deja unos $96.013 antes de retenciones. Si tu producto vale $15.000, el valor fijo pesa mucho más que el porcentaje: ahí conviene vender por combos o poner un pedido mínimo.

## Calcula tu tienda {#calculadora}

::widget price-calculator

## Requisitos legales {#legal}

- **Estatuto del Consumidor (Ley 1480 de 2011):** información clara de precios, derecho de retracto y garantías.
- **Factura electrónica DIAN:** tu tienda puede conectarse con proveedores autorizados de facturación para emitirla automáticamente.
- **Protección de datos (Ley 1581 de 2012):** política de privacidad y autorización de tratamiento de datos.

## Tienda propia vs. plataforma {#propia-vs-plataforma}

- **Sin comisión de plataforma:** Shopify cobra entre 0,6% y 2% adicional por venta si usas una pasarela externa, según el plan. En una tienda propia solo pagas la pasarela.
- **Velocidad:** una tienda que carga en menos de un segundo reduce el abandono del carrito en móvil.
- **WhatsApp integrado:** puedes cerrar ventas con pago automático o con un asesor por chat.

Profundiza en [Shopify vs. WooCommerce en Colombia](/blog/shopify-vs-woocommerce-colombia) y [qué es un e-commerce headless](/servicios/woocommerce-headless).

## Qué sube el precio de verdad {#que-sube}

En nuestras cotizaciones pesan cuatro cosas: variantes con precio propio, envíos con reglas por ciudad, facturación automática y la carga inicial de productos. [KAILAB](/proyectos/kailab), por ejemplo, es bilingüe, y dos idiomas significan dos veces cada texto. En cambio, pasar de 40 a 80 productos sencillos casi no cambia la cuenta si nos llegan en una hoja ordenada.

Compara con [lo que costaron 26 proyectos reales](/blog/cuanto-cuesta-una-pagina-web-datos-reales), o con [los costos de una tienda en línea en México](/blog/cuanto-cuesta-una-tienda-en-linea-mexico) si vendes en los dos países.

## ¿Cómo te ayuda K&T Code con tu tienda virtual? {#k-t-code}

Te entregamos la tienda con la pasarela conectada y probada, entre 25 y 40 días después de recibir el catálogo.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Vender uno o dos productos | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Tienda con catálogo y pagos en línea | [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Inventario, bodegas o reglas propias | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |
| Copias, seguridad y cambios cada mes | [Mantenimiento web](/servicios/mantenimiento-web) | Según alcance |

Revisa los [precios](/precios) en tu moneda y lo que incluye nuestro servicio de [tiendas virtuales](/servicios/tiendas-virtuales).

## Conclusión {#conclusion}

Presupuesta la construcción, el primer año de dominio y hosting, y la comisión sobre lo que esperas vender. Con esos tres números ya sabes si el negocio da. Si quieres que los hagamos contigo, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta crear una tienda virtual profesional en Colombia?", a: "Con K&T Code, una tienda a la medida con integración a Wompi, Bold o PayU parte de $1.300.000 COP, sin comisión de plataforma por cada venta." },
    { q: "¿Qué costos fijos tiene una tienda online?", a: "El dominio (pago anual) y el hosting o infraestructura en la nube, que para catálogos medianos puede costar entre USD 0 y 20 al mes. A eso se suma la comisión de la pasarela por cada venta." },
  ],
  sources: [
    { title: "Cámara Colombiana de Comercio Electrónico", url: "https://www.ccce.org.co/" },
    { title: "Wompi: tarifas", url: "https://wompi.com/es/co/planes-tarifas/" },
    { title: "Bold: tarifas", url: "https://bold.co/tarifas" },
    { title: "Mercado Pago: checkout y comisiones", url: "https://www.mercadopago.com.co/herramientas-para-vender/check-out" },
    { title: "PayU: tarifas por país", url: "https://corporate.payu.com/payu-fees-by-country/" },
    { title: "Shopify: precios", url: "https://www.shopify.com/pricing" },
    { title: "DIAN: factura electrónica", url: "https://www.dian.gov.co/" },
  ],
};

export default post;
