import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Wompi (Bancolombia) publica 2,65% + $700 + IVA por transacción exitosa en su plan avanzado y abona automáticamente a cuentas Bancolombia.",
    "En su checkout, Mercado Pago publica 3,29% + $800 + IVA si quieres el dinero al momento, 2,99% a 7 días y 2,79% a 14 días.",
    "PayU publica 3,29% + $300 + IVA, con mínimos para PSE, Nequi y efectivo, y es fuerte en tarjetas internacionales.",
    "Para ventas 100% colombianas recomendamos Wompi; para cobros internacionales, complementar con otra pasarela. Tarifas revisadas el 9 de noviembre de 2026.",
  ],
  md: `
La pasarela de pagos afecta directamente tu conversión y tu margen. Una comisión un punto más alta, en miles de ventas, es mucho dinero. Empezamos por lo que más se pregunta, cuánto cobra Wompi, y luego lo comparamos con Mercado Pago y PayU.

## Cuánto cobra Wompi de comisión en 2026 {#comision-wompi}

Wompi, la pasarela de Bancolombia, publica una comisión de **2,65% + $700 COP + IVA por cada transacción exitosa** en su plan avanzado. No cobra por los pagos rechazados y abona el dinero automáticamente a cuentas Bancolombia.

Tabla: Cuánto cobra Wompi según el valor de la venta (2,65% + $700 COP, más IVA del 19% sobre la comisión).
| Venta | Comisión Wompi | Con IVA | Recibes aprox. |
|---|---|---|---|
| $50.000 | $2.025 | $2.410 | $47.590 |
| $100.000 | $3.350 | $3.987 | $96.013 |
| $200.000 | $6.000 | $7.140 | $192.860 |
| $500.000 | $13.950 | $16.601 | $483.399 |

*Antes de retenciones tributarias. Tarifas publicadas por Wompi, revisadas el 9 de noviembre de 2026.*

## Comisiones de Wompi, Mercado Pago y PayU {#comparativa}

Tabla: Comparativa de pasarelas en Colombia (tarifas publicadas, revisadas el 9 de noviembre de 2026; no incluyen IVA).
| Pasarela | Comisión estándar | Métodos principales | Abono de fondos |
|---|---|---|---|
| Wompi (Bancolombia) | 2,65% + $700 COP + IVA | Botón Bancolombia, Nequi, PSE, tarjetas | Automático a cuentas Bancolombia |
| Mercado Pago | 3,29% + $800 COP + IVA al momento; 2,99% a 7 días; 2,79% a 14 días | Saldo Mercado Pago, tarjetas, PSE, efectivo | Inmediato en la cuenta; 24 a 48 h a bancos |
| PayU | 3,29% + $300 COP + IVA | Tarjetas internacionales, PSE, efectivo | Retiro por solicitud |

:::warn Las tarifas cambian
Estas cifras salen de las páginas oficiales enlazadas al final y pueden cambiar. Antes de integrar, confírmalas con la pasarela y pregunta por planes para tu volumen.
:::

## ¿Cuál es la diferencia entre Wompi y Mercado Pago? {#wompi-vs-mercado-pago}

Wompi es la pasarela de Bancolombia: cobra 2,65% + $700 + IVA por venta exitosa, abona automáticamente a cuentas Bancolombia y ofrece botón Bancolombia, Nequi, PSE y tarjetas. Mercado Pago cobra 3,29% + $800 + IVA si quieres el dinero al momento (2,79% a 14 días), acepta saldo Mercado Pago y efectivo, y es más fácil de abrir para quien empieza.

- **Comisión:** Wompi es más barata en cualquier monto; Mercado Pago se acerca solo si esperas 14 días por el dinero.
- **Abono:** Wompi deposita en tu cuenta Bancolombia; Mercado Pago deja el saldo en su billetera y lo pasa a otros bancos en 24 a 48 horas.
- **Medios de pago:** el botón Bancolombia y Nequi pesan más en Wompi; el pago en efectivo y el saldo de Mercado Pago, en Mercado Pago.

::cta Cotizar mi tienda con pagos en línea | Hola K&T Code, leí la guía de Wompi, Mercado Pago y PayU y quiero cotizar una tienda con pagos en línea. | tiendas-virtuales

## Cómo pagan los colombianos en línea {#contexto}

PSE y las transferencias móviles (Nequi, Daviplata) están entre los medios favoritos, junto con las tarjetas. Tu pasarela debe ofrecer el botón PSE con verificación automática del pago para no perder ventas.

Si todavía no tienes tienda, una [tienda virtual a la medida](/servicios/tiendas-virtuales) parte de {{cop:1300000}} e incluye la integración de la pasarela.

## Retenciones tributarias {#impuestos}

Si eres persona jurídica o responsable de IVA, las pasarelas pueden aplicar retenciones en la fuente (ReteFuente, ReteICA y ReteIVA) sobre los valores cobrados. Consulta con tu contador cómo afectan tu flujo de caja.

## ¿Qué pasarela cobra menos comisión en Colombia? {#simulacion}

De las tres, Wompi publica la comisión más baja en ventas desde unos $63.000 COP. En una venta de $200.000 pagas unos $7.140 con IVA en Wompi, $7.592 en Mercado Pago a 14 días, $8.187 en PayU y $8.782 en Mercado Pago con el dinero al momento. En ventas más pequeñas, PayU (3,29% + $300) cobra un poco menos.

Tabla: Costo estimado sobre una venta de $200.000 COP, con IVA del 19% sobre la comisión.
| Pasarela | Comisión | Con IVA | Recibes aprox. |
|---|---|---|---|
| Wompi | $6.000 | $7.140 | $192.860 |
| Mercado Pago (dinero al momento) | $7.380 | $8.782 | $191.218 |
| Mercado Pago (a 14 días) | $6.380 | $7.592 | $192.408 |
| PayU | $6.880 | $8.187 | $191.813 |

*Antes de retenciones tributarias.*

## Nuestra recomendación {#recomendacion}

- **Comercio 100% colombiano:** Wompi, por su integración con Bancolombia, Nequi y PSE y el abono automático.
- **Pequeños comercios que empiezan:** Bold o Mercado Pago, por lo fácil que es abrir la cuenta.
- **Ventas internacionales:** complementa con una pasarela fuerte en tarjetas extranjeras y cobros en dólares.

Un ejemplo real: [KAILAB](/proyectos/kailab) es una tienda virtual bilingüe que construimos con catálogo por categorías y pagos con Wompi. En una tienda a la medida puedes tener más de una pasarela a la vez y dejar que el cliente elija. Mira [cuánto cuesta una tienda virtual en Colombia](/blog/cuanto-cuesta-una-tienda-virtual-en-colombia-2026).
`,
  faq: [
    { q: "¿Cuánto cobra Wompi de comisión?", a: "Wompi publica 2,65% + $700 COP + IVA por cada transacción exitosa en su plan avanzado. En una venta de $100.000 la comisión con IVA es de unos $3.987 y recibes cerca de $96.013, antes de retenciones." },
    { q: "¿Cuál es la diferencia entre Wompi y Mercado Pago?", a: "Wompi, de Bancolombia, cobra 2,65% + $700 COP + IVA y abona automáticamente a cuentas Bancolombia. Mercado Pago cobra 3,29% + $800 COP + IVA con el dinero al momento (2,79% a 14 días), acepta efectivo y saldo de su billetera y es más fácil de abrir para quien empieza." },
    { q: "¿Qué pasarela de pagos cobra menos comisión en Colombia?", a: "Entre Wompi, Mercado Pago y PayU, Wompi publica la comisión más baja en ventas desde unos $63.000 COP (por debajo, PayU cobra un poco menos): en una venta de $200.000 COP son unos $7.140 con IVA, frente a $7.592 de Mercado Pago a 14 días, $8.187 de PayU y $8.782 de Mercado Pago con el dinero al momento." },
    { q: "¿Cuál es la mejor pasarela para tiendas virtuales en Colombia?", a: "Para ventas nacionales, Wompi es de las más convenientes por el botón Bancolombia, Nequi y PSE y su comisión publicada de 2,65% + $700 COP + IVA. Bold y Mercado Pago destacan por lo fácil que es empezar." },
    { q: "¿Cuánto tardan en llegar las ventas a mi cuenta?", a: "Wompi abona automáticamente a cuentas Bancolombia; Mercado Pago deja el dinero disponible en tu cuenta de inmediato y lo transfiere a bancos en 24 a 48 horas." },
  ],
  sources: [
    { title: "Wompi: planes y tarifas", url: "https://wompi.com/es/co/planes-tarifas/" },
    { title: "Mercado Pago: checkout y comisiones", url: "https://www.mercadopago.com.co/herramientas-para-vender/check-out" },
    { title: "PayU: tarifas por país", url: "https://corporate.payu.com/payu-fees-by-country/" },
    { title: "DIAN", url: "https://www.dian.gov.co/" },
  ],
};

export default post;
