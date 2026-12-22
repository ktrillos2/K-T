import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Un sistema de inventario para pequeños negocios debe descontar existencias con cada venta, avisar cuando algo se acaba y mostrar quién movió qué.",
    "Excel alcanza mientras tengas pocos productos, un solo local y una persona a cargo. Deja de alcanzar cuando vendes por dos canales a la vez.",
    "Una tienda en línea con inventario incluido parte desde {{cop:1300000}}; un sistema a la medida, desde {{cop:4500000}}.",
    "Antes de comprar nada, haz un conteo físico y ponle un código único a cada producto. Sin eso, cualquier sistema falla.",
  ],
  md: `
Buscar un **sistema de inventario para pequeños negocios** casi siempre empieza por un mal rato: vendiste algo que ya no tenías, o encontraste en la bodega tres cajas de lo que acabas de pedir. En México la búsqueda «sistema de inventario» devuelve más de 400 variantes, y entre las más repetidas están «para tienda» y «en Excel». Esta guía te ayuda a decidir si te quedas con la hoja de cálculo, usas el inventario de tu tienda en línea o encargas un sistema propio.

## ¿Qué debe hacer un sistema de inventario? {#que-debe-hacer}

Un sistema de inventario debe decirte cuánto hay, dónde está y cuándo pedir más, sin que nadie tenga que acordarse de anotarlo. Para un negocio pequeño importan cinco cosas: código por producto, descuento automático con cada venta, aviso de existencias bajas, historial de movimientos y registro de costo y precio.

- **Código único por producto y variante.** La playera azul talla M es distinta de la azul talla G.
- **Descuento automático** con cada venta, sea en mostrador, en línea o por WhatsApp.
- **Aviso de existencias bajas**, con un mínimo distinto para cada producto.
- **Historial de movimientos**: entradas, salidas, mermas, devoluciones, y quién los registró.
- **Costo y precio**, para saber cuánto dinero tienes parado en la bodega.

Lo demás (varias bodegas, lotes, caducidades, órdenes de compra) súmalo solo si tu negocio lo usa. Una farmacia necesita caducidades. Una tienda de ropa no.

## ¿Excel, tienda en línea o sistema a la medida? {#opciones}

Tabla: Qué opción conviene según tu negocio.
| Opción | Te conviene si… | Se queda corta cuando… |
|---|---|---|
| Excel | Tienes pocos productos, un local y una persona a cargo | Vendes por varios canales y cada quien lo actualiza cuando se acuerda |
| Inventario de tu tienda en línea | Vendes por internet y quieres que cada pedido descuente solo | Tienes producción, varias bodegas o reglas propias |
| Sistema a la medida | Tu operación no cabe en un programa estándar | Apenas empiezas y todavía cambias la forma de trabajar |

Se dice mucho que Excel no permite que dos personas trabajen a la vez. No es cierto: las versiones actuales permiten la edición simultánea si el archivo está en la nube. El problema real es otro: Excel no se entera de que vendiste. Alguien tiene que escribirlo, y ese alguien estaba atendiendo a un cliente.

Si ya vendes en línea, revisa primero lo que tienes. WooCommerce, por ejemplo, incluye control de existencias por producto, reserva temporal de lo que está en un pedido sin pagar y avisos por correo cuando algo está por agotarse. Antes de pagar otro programa, mira si lo que buscas ya viene en tu tienda y nadie lo activó.

¿Tu duda va más allá del inventario, con contabilidad y compras incluidas? Lee [Excel vs. ERP vs. software a la medida](/blog/excel-vs-erp-vs-software-a-medida).

## ¿Cómo empezar a controlar el inventario? {#como-empezar}

Empieza por ordenar los datos y deja el programa para después.

1. **Cuenta todo una vez.** Cierra una tarde y hazlo físico, sin confiar en la lista vieja.
2. **Pon códigos.** Cortos y con lógica: tipo, color, talla. Uno por variante.
3. **Unifica nombres.** «Tornillo 1/4» y «tornillo cuarto» son el mismo producto y tu sistema no lo sabe.
4. **Define un mínimo por producto** según cuánto vendes y cuánto tarda tu proveedor.
5. **Elige quién registra** las entradas y las mermas. Con nombre propio.
6. **Cuenta una parte cada semana**, empezando por lo que más se vende, en lugar de sufrir un conteo anual.

Una cuenta sencilla para el mínimo: si vendes 4 piezas al día y tu proveedor tarda 5 días, necesitas 20 para no quedarte sin nada, más un colchón. Con un colchón de 10, el aviso debe saltar en 30.

:::warn El inventario no es la factura
Un sistema de inventario no sustituye tu facturación. En México, la factura electrónica (CFDI) sigue el Anexo 20 del SAT. Si quieres que cada venta descuente existencias y también facture, pide que el sistema se conecte con un proveedor autorizado, y dilo desde la primera cotización.
:::

## Lo que hemos construido con inventario {#experiencia}

Para [Brahneyker](/proyectos/brahneyker), un salón de belleza en Valledupar, el inventario vive junto a la agenda en línea y la facturación electrónica en un solo sistema. En [Eccodotaciones](/proyectos/eccodotaciones), de equipos de protección, hicimos un catálogo con pasarela de pago y administrador de inventario. Y en [OCC Partes](/proyectos/occ-partes), de autopartes, lo decisivo fue la búsqueda por número de parte: si el cliente no encuentra la pieza, da igual que la tengas.

Lo que más retrasa estos proyectos es la lista de productos. Llega en tres archivos, con nombres repetidos y precios de fechas distintas. Limpiarla puede tomar más tiempo que configurar el sistema, así que empieza por ahí mientras pides cotizaciones.

:::checklist id="sistema-inventario" title="¿Tu negocio está listo para un sistema de inventario?"
- Hice un conteo físico este mes
- Cada producto y variante tiene un código único
- No hay productos repetidos con nombres distintos
- Sé cuánto tarda cada proveedor en entregar
- Definí un mínimo para mis productos más vendidos
- Una persona responde por registrar entradas y mermas
- Sé por qué canales vendo y cuáles deben descontar existencias
- Revisé qué funciones de inventario ya trae mi tienda en línea
:::

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? Vendes 3 piezas al día, tu proveedor tarda 6 días y quieres un colchón de 6. ¿En cuántas debe saltar el aviso?
- 6
- 18
- *24
= 3 × 6 = 18 piezas mientras llega el pedido, más 6 de colchón.
? ¿Cuál es el límite real de Excel para el inventario?
- Que solo una persona puede abrirlo
- *Que no se entera de las ventas si nadie las escribe
- Que no permite sumar
= Excel ya admite edición simultánea en la nube, pero no descuenta solo.
? ¿Qué haces antes de elegir un sistema?
- Comprar un lector de códigos
- *Contar y ponerle un código único a cada producto
- Contratar a otra persona
= Con datos desordenados, cualquier sistema da respuestas equivocadas.
:::

## ¿Cómo te ayuda K&T Code con tu inventario? {#k-t-code}

Conectamos tu inventario con la forma en que vendes: tienda en línea, mostrador o WhatsApp. Trabajamos en remoto con negocios de México, Colombia, Estados Unidos y el resto de la región, y si con activar lo que ya tienes basta, te lo decimos.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Vender en línea con existencias al día | [Tienda virtual](/servicios/tiendas-virtuales) | {{cop:1300000}} |
| Inventario, pedidos y reportes a tu manera | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |
| Seguir en WooCommerce con una tienda más rápida | [WooCommerce headless](/servicios/woocommerce-headless) | Según alcance |

Mira [precios](/precios) en tu moneda y la [guía de precios de software a la medida](/blog/cuanto-cuesta-desarrollar-software-a-medida-colombia). Si vas a abrir tienda en México, lee [cuánto cuesta una tienda en línea en México](/blog/cuanto-cuesta-una-tienda-en-linea-mexico).

::cta Cotizar mi sistema de inventario | Hola K&T Code, leí la guía de sistema de inventario y quiero ordenar el de mi negocio. Vendo: | software-a-medida

## Conclusión {#conclusion}

Cuenta, pon códigos y define mínimos esta semana, aunque sigas en Excel. Cuando vendas por más de un canal, pasa a un sistema que descuente solo. Si no sabes cuál te toca, [escríbenos](/#contacto) y lo revisamos contigo.
`,
  faq: [
    { q: "¿Cuál es el mejor sistema de inventario para un pequeño negocio?", a: "El que descuenta con cada venta y tu equipo sí usa. Con pocos productos y un local, Excel alcanza. Si vendes en línea, empieza por el inventario de tu tienda. Si tienes varias bodegas, producción o reglas propias, conviene uno a la medida." },
    { q: "¿Cuánto cuesta un sistema de inventario?", a: "En K&T Code una tienda en línea con inventario parte desde $1.300.000 COP y un sistema a la medida desde $4.500.000 COP. En la página de precios los ves en pesos mexicanos, dólares u otra moneda." },
    { q: "¿Cómo hacer un sistema de inventario en Excel?", a: "Crea una hoja de productos con código, nombre, costo, precio y mínimo, y otra de movimientos con fecha, código, entrada o salida, cantidad y responsable. Calcula las existencias sumando los movimientos y resalta lo que esté por debajo del mínimo." },
    { q: "¿WooCommerce tiene control de inventario?", a: "Sí. Permite llevar existencias por producto, definir un umbral de existencias bajas y recibir avisos por correo. Se activa en los ajustes de productos." },
  ],
  sources: [
    { title: "WooCommerce: ajustes de productos e inventario", url: "https://woocommerce.com/document/configuring-woocommerce-settings/products/" },
    { title: "WooCommerce: avisos de existencias bajas", url: "https://woocommerce.com/document/how-to-get-low-stock-alerts-in-woocommerce/" },
    { title: "Microsoft: edición simultánea en Excel", url: "https://support.microsoft.com/en-us/excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring" },
    { title: "SAT: Anexo 20, factura electrónica", url: "http://omawww.sat.gob.mx/tramitesyservicios/Paginas/anexo_20.htm" },
  ],
};

export default post;
