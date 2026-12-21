import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Un plan básico de mantenimiento web en Colombia cuesta entre $180.000 y $350.000 COP al mes; uno para tiendas virtuales, entre $450.000 y $850.000 COP.",
    "Un buen mantenimiento incluye copias de seguridad, monitoreo de caídas, renovación de SSL, parches de seguridad y pruebas de formularios y pagos.",
    "No es obligatorio por ley, pero sin mantenimiento el sitio acumula vulnerabilidades, se vuelve lento y pierde posiciones en Google.",
  ],
  md: `
El **mantenimiento de una página web en Colombia** cuesta entre $180.000 y $350.000 COP al mes en un plan básico, y entre $450.000 y $850.000 COP si es una tienda. Son rangos de referencia para presupuestar. Lo que justifica el pago es que alguien revise copias, seguridad, formularios y pagos antes de que lo haga un cliente molesto.

## Planes de mantenimiento en Colombia {#planes}

Tabla: Rangos de precio de mantenimiento web (2026).
| Nivel | Costo mensual (COP) | Incluye |
|---|---|---|
| Preventivo básico | $180.000 – $350.000 | Copias semanales, monitoreo de caídas 24/7, renovación SSL, parches de seguridad |
| Comercial / e-commerce | $450.000 – $850.000 | Soporte de pasarelas, copias diarias, bloque de 4 horas de cambios, auditoría mensual de velocidad |
| Empresarial dedicado | $1.200.000 – $2.500.000+ | Ingeniero asignado, respuesta en menos de 2 horas, bloque de 12 horas de desarrollo |

## Qué debe incluir un buen mantenimiento {#incluye}

- **Monitoreo de disponibilidad:** alertas inmediatas si el sitio deja de responder.
- **Copias de seguridad automáticas:** de la base de datos y los archivos, guardadas fuera del servidor principal.
- **Velocidad:** compresión de nuevas imágenes y control de scripts de terceros.
- **Pruebas de formularios y pagos:** para no perder ningún contacto ni venta.
- **Actualizaciones de seguridad:** del sistema y sus dependencias.

:::checklist id="mantenimiento-web" title="¿Tu web está bien mantenida?"
- Tengo copias de seguridad recientes fuera del servidor
- Recibo alertas si el sitio se cae
- El certificado SSL se renueva solo
- Probé el formulario de contacto este mes
- Probé un pago de prueba este mes
- Mi sitio carga en menos de 3 segundos en móvil
:::

## ¿Todas las páginas necesitan un plan mensual? {#lo-necesito}

No. Una landing sin base de datos ni panel puede pasar meses sin tocarse, y pagar una mensualidad por ella no tiene sentido. Una tienda, un WordPress con varios plugins o un sistema con usuarios sí lo necesitan, porque ahí un fallo cuesta ventas o datos.

El fallo más silencioso es el del formulario que dejó de enviar correos. Nadie recibe un error; simplemente dejan de llegar clientes. Mándate un mensaje de prueba cada mes y te ahorras esa sorpresa.

Hay un punto en que mantener sale más caro que rehacer: cuando cada cambio rompe otra cosa. Si estás ahí, lee [cuánto cuesta rediseñar una página web y cómo no perder visitas](/blog/rediseno-de-pagina-web).

## ¿Qué pasa si no lo mantienes? {#riesgos}

Vulnerabilidades acumuladas, caídas que nadie detecta, formularios rotos que no avisan y una web cada vez más lenta. Todo eso termina en clientes perdidos y en peor posicionamiento.

## ¿Cómo te ayuda K&T Code con el mantenimiento? {#k-t-code}

El mantenimiento con nosotros es opcional y se cotiza según tu sitio: primero lo revisamos y luego te decimos si necesitas un plan mensual o solo un arreglo.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Copias, seguridad y cambios cada mes | [Mantenimiento web](/servicios/mantenimiento-web) | Según alcance |
| Arreglar velocidad e indexación | [SEO técnico](/servicios/seo-tecnico) | Según alcance |
| Rehacer un sitio que ya no da más | [Diseño web corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} |

Mira los [precios](/precios) y la guía de [cuánto cuesta una página web en Colombia](/blog/cuanto-cuesta-una-pagina-web-en-colombia).

## Conclusión {#conclusion}

Paga mantenimiento si tu web cobra, guarda datos o depende de plugins. Si es una página sencilla, una revisión de vez en cuando alcanza. ¿No sabes en cuál estás? [Escríbenos](/#contacto) y la miramos.
`,
  faq: [
    { q: "¿Es obligatorio pagar mantenimiento mensual por una página web?", a: "No es obligatorio por ley, pero es clave para la continuidad: sin mantenimiento el sitio acumula vulnerabilidades, sufre caídas sin detectar, se vuelve lento y pierde posiciones en Google." },
    { q: "¿Cuánto cuesta un plan de soporte web en Colombia?", a: "Un plan básico cuesta entre $180.000 y $350.000 COP al mes. Los planes para tiendas virtuales, entre $450.000 y $850.000 COP, y los empresariales desde $1.200.000 COP." },
  ],
};

export default post;
