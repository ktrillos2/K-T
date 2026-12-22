import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Shopify es una suscripción (desde USD 39 al mes) que incluye servidor y mantenimiento, pero cobra una comisión adicional por venta si usas una pasarela externa.",
    "WooCommerce no cobra suscripción ni comisión de plataforma; necesitas tu propio hosting y mantenimiento.",
    "Shopify conviene para validar rápido sin equipo técnico; WooCommerce o una tienda a la medida convienen cuando quieres maximizar margen y controlar tus datos.",
  ],
  md: `
**Shopify vs. WooCommerce en Colombia** se decide por una cuenta sencilla: Shopify cobra una suscripción y, si usas una pasarela externa como Wompi o PayU, un porcentaje extra por venta. WooCommerce no cobra ninguno de los dos, pero el hosting, las actualizaciones y la seguridad corren por tu cuenta. Para empezar rápido, Shopify; para cuidar el margen, WooCommerce.

## Tabla comparativa {#comparativa}

Tabla: Shopify frente a WooCommerce en Colombia.
| Criterio | Shopify | WooCommerce |
|---|---|---|
| Costo fijo mensual | USD 39, 105 o 399 pagando mes a mes; menos con pago anual | Sin suscripción de plataforma |
| Comisión extra por venta | Entre 0,6% y 2% con pasarela externa, según el plan | 0% de plataforma |
| Pasarelas colombianas | Wompi, Bold, PayU, Mercado Pago | Las mismas, más PSE directo y Addi |
| Servidor y mantenimiento | Incluido | Hosting propio |
| Propiedad de los datos | En los servidores de Shopify | 100% tuya |
| Personalización del checkout | Limitada (salvo planes superiores) | Total |
| Facilidad para principiantes | Alta | Media |

:::info Ojo con la doble comisión
Si tu tienda en Shopify cobra con una pasarela colombiana, pagas la comisión de la pasarela y además el recargo de Shopify por procesador externo. Verifica siempre las condiciones vigentes en la página de precios de Shopify.
:::

## Cuándo elegir Shopify {#shopify}

- Quieres lanzar en días, sin administrar servidores ni copias de seguridad.
- Tu equipo no es técnico y valora un panel muy pulido.
- Tu volumen inicial es bajo y la suscripción pesa poco en tu margen.

## Cuándo elegir WooCommerce {#woocommerce}

- Vendes de forma recurrente y quieres maximizar el margen neto.
- Quieres integración nativa con pasarelas colombianas y facturación DIAN.
- Te importa ser dueño de tus clientes, tu catálogo y tu historial.

## Cómo hacer la cuenta en Colombia {#cuenta}

A medida que crecen tus ventas, la suscripción y las comisiones de Shopify suman más. WooCommerce evita esos cobros, pero exige más trabajo técnico: actualizaciones de plugins, seguridad y velocidad. Calcula ambas opciones para tu volumen de ventas antes de decidir.

Tabla: Ejemplo con ventas de USD 5.000 al mes y pasarela externa, según los precios que publica Shopify (diciembre de 2026).
| Plan de Shopify | Suscripción | Recargo por pasarela externa | Total al mes |
|---|---|---|---|
| Basic | USD 39 | 2% = USD 100 | USD 139 |
| Grow | USD 105 | 1% = USD 50 | USD 155 |
| Advanced | USD 399 | 0,6% = USD 30 | USD 429 |

A eso súmale la comisión de la pasarela, que pagas en cualquiera de las dos plataformas. En WooCommerce, esos USD 139 son tu presupuesto para hosting y mantenimiento.

 Una tienda construida a la medida, en cambio, elimina la mensualidad de plataforma y las comisiones extra, y te da un panel pensado para tu catálogo.

Revisa también dos requisitos locales: PSE y las transferencias como Nequi están entre los medios de pago más usados en compras en línea, así que tu plataforma debe soportarlos bien, y la DIAN exige factura electrónica en las ventas.

## La opción headless {#headless}

Puedes administrar inventario y pedidos en WooCommerce mientras la tienda que ve el cliente es un sitio rápido hecho a la medida. Tienes la velocidad sin perder un panel sencillo. Mira cómo funciona [WooCommerce headless](/servicios/woocommerce-headless).

## Antes de cambiar de plataforma {#experiencia}

Si tu queja es el margen, haz primero la cuenta de arriba. Si es la velocidad en WooCommerce, revisa cuántos plugins tienes instalados y quita los que sobran; es lo primero que recomendamos, antes de hablar de una migración. Cuando sí conviene algo propio, el resultado se parece a [KAILAB](/proyectos/kailab): catálogo por categorías, dos idiomas y pagos con Wompi, sin suscripción de plataforma.

Si decides mudarte, cuida las direcciones de tus productos. Cambiarlas sin redirigirlas borra lo que ganaste en Google, como explicamos en [rediseño de página web](/blog/rediseno-de-pagina-web). Y si solo buscas orden en las existencias, revisa [qué sistema de inventario te conviene](/blog/sistema-de-inventario-para-pequenos-negocios).

## ¿Cómo te ayuda K&T Code a elegir? {#k-t-code}

Hacemos la cuenta con tus ventas reales y te decimos si te conviene quedarte donde estás.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Tienda propia sin suscripción de plataforma | [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Conservar WooCommerce con más velocidad | [WooCommerce headless](/servicios/woocommerce-headless) | Según alcance |
| Inventario o reglas que ninguna plataforma trae | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |

Compara en [precios](/precios) y en la [guía de precios de tienda virtual](/blog/cuanto-cuesta-una-tienda-virtual-en-colombia-2026).

## Conclusión {#conclusion}

Elige Shopify si necesitas vender este mes y no quieres pensar en servidores. Elige WooCommerce o una tienda a la medida si ya vendes y cada punto de comisión te duele. Si dudas, [escríbenos](/#contacto) con tus ventas mensuales y hacemos la cuenta.
`,
  faq: [
    { q: "¿Qué pasarelas funcionan con WooCommerce y Shopify en Colombia?", a: "Ambas soportan Wompi, Bold, PayU y Mercado Pago. Shopify cobra un porcentaje adicional cuando usas una pasarela externa; WooCommerce no cobra comisión de plataforma." },
    { q: "¿Cuál es más barato a largo plazo?", a: "Generalmente WooCommerce, porque no tiene mensualidades obligatorias ni comisiones de plataforma, aunque requiere hosting y mantenimiento." },
    { q: "¿Cuál es más fácil para principiantes?", a: "Shopify, porque incluye hosting y pasarelas preconfiguradas. WooCommerce o una tienda a la medida dan más control sobre la marca y los costos." },
    { q: "¿Qué es WooCommerce headless?", a: "Una tienda donde el inventario y los pedidos se administran en WooCommerce, pero la vitrina que ve el cliente es un sitio rápido hecho a la medida." },
  ],
  sources: [
    { title: "Shopify: precios", url: "https://www.shopify.com/pricing" },
    { title: "WooCommerce", url: "https://woocommerce.com/" },
    { title: "DIAN: factura electrónica", url: "https://www.dian.gov.co/" },
  ],
};

export default post;
