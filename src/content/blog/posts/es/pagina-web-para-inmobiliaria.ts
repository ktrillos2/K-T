import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Una página web para inmobiliaria funciona cuando cada propiedad tiene su propia ficha que Google puede indexar, con fotos, precio, ubicación y un botón de WhatsApp que ya incluye el inmueble.",
    "Un asesor independiente puede arrancar con una landing (desde {{cop:450000}}); una inmobiliaria con inventario propio necesita un portal con buscador y gestor de propiedades (desde {{cop:2500000}}).",
    "Los portales como Inmuebles24 o Lamudi sirven para vender, pero los prospectos que llegan ahí no son tuyos: tu web es donde construyes marca y base de clientes.",
    "En México, si recibes datos de prospectos necesitas aviso de privacidad, y la publicidad de vivienda tiene reglas de información que revisa Profeco.",
  ],
  md: `
Una **página web para inmobiliaria** sirve para una cosa: que alguien que busca casa o departamento encuentre tu inventario y te escriba a ti, no a otro asesor. En México las búsquedas lo dejan claro. Aparecen «página web para inmobiliaria», «sitio web para inmobiliarias», «página web para bienes raíces» y también «página web barata para inmobiliaria» y «cómo hacer una página web para una inmobiliaria». Aquí te contamos qué debe tener, cuánto invertir y qué hemos aprendido construyendo portales inmobiliarios.

## ¿Qué debe tener la página web de una inmobiliaria? {#que-debe-tener}

La página web de una inmobiliaria debe tener un buscador con filtros que funcione en el celular, una ficha por propiedad, botón de WhatsApp y un gestor para actualizar el inventario. Lo indispensable son el buscador y las fichas: el resto ayuda, pero sin esas dos cosas la web no vende.

- **Buscador con filtros** por operación (venta o renta), tipo de inmueble, colonia o ciudad y rango de precio.
- **Ficha de cada propiedad** con su propia URL, fotos grandes, metros de terreno y construcción, recámaras, baños, estacionamientos y mapa aproximado.
- **Botón de WhatsApp** que abre el chat con el nombre o el código del inmueble ya escrito.
- **Perfil de los asesores** con foto real y datos de contacto.
- **Aviso de privacidad** enlazado desde cada formulario.
- **Un gestor** para que tu equipo suba, edite y marque como vendidas las propiedades sin pedirle nada a un programador.

En los proyectos que hacemos, lo primero que pregunta un cliente inmobiliario es si podrá cargar las propiedades él mismo. La respuesta tiene que ser sí. Una inmobiliaria cambia de inventario cada semana y una web que depende de un tercero para eso se queda desactualizada en un mes.

## ¿Por qué no basta con publicar en portales? {#portales}

Los portales sirven y te recomendamos seguir en ellos, pero no reemplazan a tu web. En Inmuebles24, Lamudi o Vivanuncios tu propiedad aparece al lado de la competencia, pagas por anuncio o por paquete y el interesado compara diez opciones en el mismo scroll. En tu sitio solo ve tu inventario.

Hay otra razón menos obvia. Cuando alguien busca tu nombre después de ver un anuncio, lo que encuentra en Google decide si confía en ti. Una web propia con fichas bien hechas, reseñas en tu ficha de Google y asesores con foto genera esa confianza.

Tabla: Portales inmobiliarios frente a web propia.
| Aspecto | Portal inmobiliario | Web propia |
|---|---|---|
| Visibilidad inicial | Alta, desde el primer día | Crece con SEO y anuncios |
| Competencia en la misma pantalla | Sí, otros asesores | No, solo tu inventario |
| Costo | Por anuncio o paquete | Inversión inicial y hosting |
| Datos de prospectos | Llegan por el portal | Son tuyos desde el primer mensaje |
| Marca | La del portal | La tuya |

## ¿Landing page o portal con buscador? {#landing-o-portal}

Depende del inventario. Si eres asesor independiente y manejas pocas propiedades, una landing con tus listados destacados y WhatsApp es suficiente para empezar. Si tienes equipo y más de 20 o 30 inmuebles activos, necesitas buscador, filtros y gestor, porque nadie va a recorrer una página larga para encontrar un departamento de dos recámaras en su colonia.

Tabla: Qué tipo de sitio conviene según tu inmobiliaria.
| Si eres… | Conviene | Desde |
|---|---|---|
| Asesor independiente o desarrollo de un solo proyecto | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Inmobiliaria con equipo e inventario que cambia cada semana | [Desarrollo web a medida](/servicios/desarrollo-web-a-medida) | {{cop:2500000}} |
| Red de oficinas con CRM, comisiones o portal de propietarios | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |

Para un desarrollo nuevo (una torre, un fraccionamiento) una landing por proyecto suele funcionar mejor que meterlo dentro del sitio general: sirve para anuncios en Meta y Google y mide cuántos contactos trae cada campaña. Si no tienes claro qué es, lee [qué es una landing page y para qué sirve](/blog/que-es-una-landing-page-y-para-que-sirve).

## Lo que aprendimos haciendo portales inmobiliarios {#experiencia}

Hicimos los portales de [Casa Medina](/proyectos/casa-medina) en Villavicencio y [Brambila's Inmobiliaria](/proyectos/brambila-inmobiliaria) en Jalisco, México. Uno en Colombia y otro en México, y los problemas fueron los mismos.

Lo que más retrasa un proyecto inmobiliario no es el código: es el inventario. Las fotos llegan en el chat del celular, sin orden y comprimidas, y las fichas no tienen metros ni precio actualizado. Te recomendamos preparar una hoja con todas las propiedades antes de arrancar. Con eso, los dos proyectos salieron en unas 4 semanas cada uno.

En Brambila's las fichas generan la vista previa al compartirlas por WhatsApp, con foto y precio. Parece un detalle menor, pero así se mueven las propiedades en México y en toda la región: el asesor reenvía el enlace a un grupo o a un cliente y la imagen es lo primero que se ve. También bajamos el peso de la página: su puntaje de rendimiento en PageSpeed pasó de 41 a 96.

:::tip Fichas que Google sí indexa
Muchos sitios inmobiliarios cargan las propiedades con un buscador que Google no puede leer. Cada inmueble debe tener una URL propia, un título con tipo, colonia y ciudad («Casa en venta en Zapopan, 3 recámaras») y salir en el mapa del sitio.
:::

## ¿Qué reglas aplican en México? {#reglas-mexico}

Dos temas legales tocan a cualquier inmobiliaria con página web. El primero son los datos personales. La Ley Federal de Protección de Datos Personales en Posesión de los Particulares exige un aviso de privacidad antes de tratar los datos que dejan los prospectos en un formulario o por WhatsApp. Enlázalo desde cada formulario y pide solo lo necesario.

El segundo es la publicidad. Profeco vigila la información que se da al vender o rentar vivienda, y existe una norma oficial mexicana sobre la información comercial y la publicidad de inmuebles destinados a casa habitación. En la práctica: precio claro, qué incluye y qué no, y nada de fotos que no correspondan al inmueble. Si vendes preventa, revisa la norma con tu asesor legal antes de publicar.

:::checklist id="web-inmobiliaria" title="Revisa la página de tu inmobiliaria"
- Cada propiedad tiene una URL propia con título claro
- El buscador filtra por operación, tipo, zona y precio
- El botón de WhatsApp incluye el código del inmueble
- Las propiedades vendidas se marcan o se ocultan en menos de un día
- Mi equipo carga propiedades sin pedir ayuda a nadie
- El formulario enlaza al aviso de privacidad
- La web carga rápido en el celular
- Mi ficha de Google Business Profile tiene horario, fotos y reseñas
:::

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? ¿Qué ayuda más a que tus propiedades salgan en Google?
- Un solo listado largo con todas las propiedades
- *Una ficha por propiedad con su propia URL y título descriptivo
- Publicar solo en portales inmobiliarios
= Google indexa páginas, no filtros. Una URL por inmueble con tipo, colonia y ciudad en el título permite posicionar cada propiedad.
? ¿Cuándo basta con una landing page?
- *Si eres asesor independiente con pocas propiedades o un solo desarrollo
- Si tienes más de 50 propiedades activas
- Si necesitas un CRM para tu equipo
= Con poco inventario una landing con WhatsApp funciona. Con inventario grande hace falta buscador y gestor.
? ¿Qué necesita el formulario de contacto en México?
- Muchos campos para calificar al prospecto
- *Pocos campos y un enlace al aviso de privacidad
- Nada, porque el prospecto lo llena por su voluntad
= La ley de datos personales exige informar con un aviso de privacidad, y un formulario corto convierte mejor.
:::

## ¿Cómo te ayuda K&T Code con la web de tu inmobiliaria? {#k-t-code}

Trabajamos en remoto con inmobiliarias de México, Estados Unidos y toda Latinoamérica. Hacemos el portal con buscador y fichas indexables, te dejamos un gestor para cargar propiedades y el dominio y el código quedan a tu nombre.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Una landing para un desarrollo o para tus propiedades destacadas | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Portal con buscador, fichas y gestor de inventario | [Desarrollo web a medida](/servicios/desarrollo-web-a-medida) | {{cop:2500000}} |
| CRM, comisiones o portal de propietarios | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |
| Anuncios en Meta y Google para cada desarrollo | [Administración de Ads](/servicios/administracion-de-ads) | {{cop:450000,usd:200}} / mes |

Mira todo en [precios](/precios) (eliges país y moneda: MXN, USD y más), la guía de [cuánto cuesta una página web en Latinoamérica](/blog/cuanto-cuesta-una-pagina-web-latinoamerica), nuestra página de [páginas web para inmobiliarias](/industrias/desarrollo-web-inmobiliarias) o la de [desarrollo web en México](/desarrollo-web-mexico).

## Conclusión {#conclusion}

La página web de una inmobiliaria no compite con los portales: los complementa. Lo que la hace vender es una ficha por propiedad que Google indexa, un buscador cómodo en el celular, WhatsApp a un toque y un gestor que tu equipo usa sin ayuda. Si manejas pocas propiedades, empieza con una landing; si tu inventario cambia cada semana, ve directo a un portal. Si quieres que lo armemos contigo, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta una página web para inmobiliaria?", a: "Depende del inventario y las funciones. En K&T Code una landing para un asesor o un desarrollo parte desde $450.000 COP y un portal con buscador y gestor de propiedades desde $2.500.000 COP; en la página de precios los ves en pesos mexicanos, dólares u otra moneda." },
    { q: "¿Qué debe tener la página web de una inmobiliaria?", a: "Un buscador con filtros por operación, tipo, zona y precio, una ficha con URL propia por cada propiedad, botón de WhatsApp con el código del inmueble, perfiles de asesores, aviso de privacidad y un gestor para cargar propiedades." },
    { q: "¿Es mejor una web propia o publicar en Inmuebles24 y otros portales?", a: "Lo ideal es usar los dos. Los portales dan visibilidad rápida, pero ahí compites con otros asesores; la web propia construye tu marca y los prospectos son tuyos desde el primer mensaje." },
    { q: "¿Sirve una página web gratis para una inmobiliaria?", a: "Sirve para probar, pero las plataformas gratis limitan el buscador, las fichas indexables y el dominio propio. Con inventario que cambia cada semana conviene un sitio con gestor de propiedades." },
  ],
  sources: [
    { title: "Cámara de Diputados: Ley Federal de Protección de Datos Personales en Posesión de los Particulares", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf" },
    { title: "Profeco: Procuraduría Federal del Consumidor", url: "https://www.gob.mx/profeco" },
    { title: "Schema.org: RealEstateListing", url: "https://schema.org/RealEstateListing" },
    { title: "Schema.org: RealEstateAgent", url: "https://schema.org/RealEstateAgent" },
    { title: "Google Search Central: datos estructurados de negocio local", url: "https://developers.google.com/search/docs/appearance/structured-data/local-business" },
  ],
};

export default post;
