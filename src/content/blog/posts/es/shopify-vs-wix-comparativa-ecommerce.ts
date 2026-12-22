import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Shopify es una plataforma pensada para vender; Wix es un constructor visual general que también permite vender.",
    "Wix funciona para catálogos pequeños y sencillos (decenas de productos); para variantes, inventario dinámico y alto volumen, Shopify o una tienda a la medida son más robustos.",
    "Revisa qué pasarelas colombianas soporta cada uno: PSE, Nequi y tarjetas son claves en Colombia.",
  ],
  md: `
Si vas a vender en línea, la plataforma define hasta dónde puedes crecer. Shopify y Wix parecen similares, pero nacieron con propósitos distintos.

## Comparativa de funcionalidades {#comparativa}

Tabla: Shopify frente a Wix para vender en línea.
| Criterio | Shopify | Wix |
|---|---|---|
| Enfoque | Comercio electrónico | Sitios web en general |
| Checkout | Muy optimizado para convertir | Funcional, menos personalizable |
| Inventario | Miles de productos, sincronización en tiempo real | Mejor para catálogos pequeños |
| Escalabilidad | Alta | Limitada |
| Pasarelas en Colombia | Wompi, PayU, Mercado Pago | Mercado Pago, PayU; opciones locales más limitadas |
| Costo | Suscripción mensual + comisiones | Plan mensual que sube al renovar |

## ¿Y WordPress? Lo que cambia si algún día quieres irte {#portabilidad}

Wix es muy fácil para empezar, pero es un sistema cerrado: no puedes exportar el código ni la base de datos, así que migrar significa reconstruir el sitio desde cero. WordPress tiene curva de aprendizaje, pero su código es libre y puedes moverlo a otro hosting; a cambio, a medida que sumas plugins el sitio se vuelve más lento y más vulnerable.

Tabla: Wix frente a WordPress.
| Criterio | Wix | WordPress |
|---|---|---|
| Facilidad para empezar | Muy alta: arrastrar y soltar | Media: requiere aprender |
| Propiedad y portabilidad | No puedes exportar el sitio | Código libre, lo mueves a otro hosting |
| Velocidad | Moderada: muchos scripts | Buena si se optimiza bien |
| Flexibilidad | Limitada a lo que ofrece Wix | Alta con plugins, pero cada plugin pesa |
| Costo | Plan mensual que sube al renovar | Hosting y dominio, más plugins premium |

## ¿Cuál elegir? {#elegir}

- **Wix:** si tienes menos de unos 50 productos sencillos y no esperas crecer rápido.
- **Shopify:** si manejas variantes, inventario dinámico y volumen alto.
- **WordPress:** si quieres poder llevarte el sitio a otro hosting y aceptas más mantenimiento técnico.
- **A la medida:** si quieres una tienda rápida, sin comisión de plataforma, conectada a WhatsApp y con un diseño propio. Mira qué incluye una [tienda virtual a la medida](/servicios/tiendas-virtuales), desde {{cop:1300000}}.

Compara costos reales en [cuánto cuesta una tienda virtual en Colombia](/blog/cuanto-cuesta-una-tienda-virtual-en-colombia-2026) y en [Shopify vs. WooCommerce](/blog/shopify-vs-woocommerce-colombia).
`,
  faq: [
    { q: "¿Wix es suficiente para una tienda mediana?", a: "Funciona bien para catálogos pequeños, de unas decenas de productos sencillos. Para variantes complejas, inventario dinámico y alto volumen, Shopify o una tienda a la medida son más robustos." },
    { q: "¿Qué pasarelas colombianas aceptan Shopify y Wix?", a: "Shopify se integra con Wompi, PayU y Mercado Pago. Wix soporta Mercado Pago y PayU, con opciones locales más limitadas." },
    { q: "¿Puedo migrar de Wix a otra plataforma?", a: "Wix es un sistema cerrado que no permite exportar el código ni la base de datos, así que migrar implica reconstruir el sitio desde cero." },
    { q: "¿Es más económico WordPress que Wix para un negocio en Colombia?", a: "WordPress con hosting propio suele costar menos que los planes premium de Wix y evita los aumentos al renovar, aunque requiere más mantenimiento técnico." },
  ],
};

export default post;
