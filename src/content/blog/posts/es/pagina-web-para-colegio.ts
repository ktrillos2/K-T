import type { MdPost } from "../../markdown";

const post: MdPost = {
  tldr: [
    "Una página web para colegio debe resolver dos cosas: que una familia nueva pida cupo y que las familias actuales encuentren circulares, calendario y documentos sin llamar.",
    "Un sitio institucional parte desde {{cop:2500000}}; una landing de admisiones, desde {{cop:450000}}; las inscripciones o notas en línea se cotizan como software, desde {{cop:4500000}}.",
    "En Colombia, los datos de niños y adolescentes tienen protección reforzada: las fotos de estudiantes necesitan autorización previa de su representante legal.",
    "Los colegios privados deben entregar en la matrícula la lista de útiles e informar los otros cobros. Publicarlos en la web evita muchas llamadas.",
  ],
  md: `
La **página web para colegio** típica tiene un saludo del rector, la misión, la visión y un calendario del año pasado. Mientras tanto, la mamá que busca cupo quiere saber tres cosas: qué grados hay, cuánto cuesta y cuándo puede ir a conocerlo. Si no las encuentra, llama a otro colegio. Vamos a ver qué poner, qué cuidar con las fotos de los niños y cuánto cuesta en Colombia.

## ¿Qué debe tener la página web de un colegio? {#que-debe-tener}

La página web de un colegio debe tener una zona de admisiones para familias nuevas, con niveles, costos, cupos y pasos, y otra para las familias actuales, con calendario, circulares y documentos. Son dos públicos con prisa distinta, y conviene separarlos desde el menú.

**Para familias nuevas**

- Niveles, jornada, ubicación y cupos disponibles por grado.
- Pasos de admisión con fechas y documentos.
- Costos de matrícula y pensión, o al menos cómo solicitarlos.
- Botón para agendar una visita, por formulario o WhatsApp.

**Para familias actuales**

- Calendario escolar vigente y circulares por fecha.
- Manual de convivencia, lista de útiles y menú, en PDF que abra en el celular.
- Enlaces a la plataforma de notas y a pagos.
- Contactos por área, para que no todo llegue a secretaría.

Tabla: Qué tipo de sitio conviene según el colegio.
| Si necesitas… | Conviene | Desde |
|---|---|---|
| Llenar cupos en temporada de matrículas | [Landing page](/servicios/landing-pages) de admisiones | {{cop:450000}} |
| Sitio institucional que secretaría actualice sola | [Diseño web corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| Inscripciones, pagos o portal de estudiantes propio | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |

Una opinión: si ya pagas una plataforma de notas que funciona, no la reemplaces. Enlázala desde un botón visible e invierte en lo que ve una familia antes de matricularse.

## ¿Se pueden publicar fotos de los estudiantes? {#fotos}

Solo con cuidado. La Ley 1581 de 2012 protege de forma especial los datos de niños, niñas y adolescentes, y su artículo 7 prohíbe tratarlos salvo que sean de naturaleza pública. La Superintendencia de Industria y Comercio explica en su guía sobre fotos que la autorización debe ser previa, expresa e informada, y que la da el representante legal después de escuchar la opinión del menor.

En la práctica, te sugerimos esto:

1. Pide la autorización de imagen en la matrícula, en un documento aparte y con el uso explicado: web, redes, publicidad.
2. Guarda las respuestas. El colegio debe poder demostrar que tiene el permiso.
3. Marca a quienes dijeron que no, para que nadie los publique por error.
4. Prefiere fotos de actividades donde no se identifique a nadie: manos, espaldas, trabajos, instalaciones.
5. No acompañes la foto de un estudiante con su nombre completo y su curso.

La guía aclara que una foto donde la persona no se puede identificar no cuenta como dato personal. Con ese tipo de imágenes puedes armar una web cálida y sin riesgos. Si tienes un caso dudoso, consúltalo con el abogado del colegio.

## ¿Qué información de costos hay que dar a las familias? {#costos}

El Ministerio de Educación explica que los otros cobros periódicos deben estar en el manual de convivencia, aprobados por el Consejo Directivo, y comunicarse durante la matrícula. En ese momento también se entrega la lista completa de útiles, y el colegio no puede exigir marcas ni proveedores.

No hemos visto una regla que obligue a ponerlo en la web. Aun así lo recomendamos: una página con la lista de útiles por grado y los cobros aprobados se consulta sola en enero, cuando la secretaría está llena.

:::tip El calendario primero
Si solo puedes mantener una cosa al día, que sea el calendario. Es lo que las familias más revisan durante el año, y uno vencido hace dudar de todo lo demás.
:::

## Lo que hemos hecho en educación {#experiencia}

Para [Academia SEA](/proyectos/academia-sea), de inglés en Bogotá, construimos un sitio que separa los programas para niños, jóvenes, adultos y certificaciones, con inscripción por WhatsApp y formularios. La academia actualiza los programas sola. Fueron 6 páginas en unas 4 semanas.

En las [XIX Olimpiadas de Robótica](/proyectos/olimpiadas-robotica-up) de la Universidad de Pamplona el reto fue la inscripción: cuentas con verificación de correo, preinscripción de equipos y carga del comprobante de pago. Si tu proceso de admisión hoy es un correo con cinco adjuntos, ese es el modelo que te sirve.

Lo que más tarda en un sitio educativo es decidir quién aprueba los textos. Nombra a una sola persona del colegio con la última palabra y el proyecto deja de dar vueltas.

:::checklist id="web-colegio" title="Revisa la página web de tu colegio"
- Una familia nueva encuentra grados, proceso y contacto en menos de un minuto
- El calendario es el de este año
- Las circulares están ordenadas por fecha
- El manual de convivencia y la lista de útiles abren en el celular
- Tenemos autorización firmada para las fotos publicadas
- Hay política de tratamiento de datos en el sitio
- Secretaría puede publicar sin llamar a un programador
- El enlace a notas y pagos está en la portada
:::

## Pon a prueba lo que aprendiste {#quiz}

:::quiz
? ¿Quién autoriza publicar la foto de un estudiante menor de edad?
- El profesor que tomó la foto
- *Su representante legal, después de escuchar al menor
- Nadie, si la foto es del colegio
= La autorización debe ser previa, expresa e informada, y el colegio debe poder probarla.
? ¿Qué busca primero una familia que quiere cupo?
- La misión y la visión
- *Grados, costos y cómo visitar el colegio
- Las noticias de hace dos años
= Pon esa información en la portada o a un clic.
? Ya tienes una plataforma de notas que funciona. ¿Qué conviene?
- Reemplazarla por una propia
- *Enlazarla desde la web y mejorar la zona de admisiones
- Quitar el acceso
= Rehacer lo que funciona gasta el presupuesto que necesitas para captar familias.
:::

## ¿Cómo te ayuda K&T Code con la web de tu colegio? {#k-t-code}

Diseñamos sitios para colegios, jardines y academias que el equipo administrativo puede actualizar sin saber programar, con política de datos y formularios que piden lo necesario.

Tabla: Servicios relacionados y precios de partida en tu moneda.
| Necesitas | Servicio | Desde |
|---|---|---|
| Campaña de matrículas | [Landing page](/servicios/landing-pages) | {{cop:450000}} |
| Sitio institucional autogestionable | [Diseño web corporativo](/servicios/diseno-web-corporativo) | {{cop:2500000}} |
| Inscripciones o portal propio | [Software a medida](/servicios/software-a-medida) | {{cop:4500000}} |
| Copias, seguridad y cambios cada mes | [Mantenimiento web](/servicios/mantenimiento-web) | Según alcance |

Revisa los [precios](/precios), la guía de [cuánto cuesta una página web en Colombia](/blog/cuanto-cuesta-una-pagina-web-en-colombia) y, si el sitio actual ya no da más, [cómo rediseñar una página web sin perder visitas](/blog/rediseno-de-pagina-web).

::cta Cotizar la web de mi colegio | Hola K&T Code, leí la guía de página web para colegio y quiero cotizar el sitio de mi institución. | diseno-web-corporativo

## Conclusión {#conclusion}

Separa admisiones de información para familias, mantén el calendario al día y no publiques la foto de un niño sin permiso. Con eso tu sitio ya trabaja mejor que la mayoría. Si quieres tenerlo listo antes de la próxima temporada de matrículas, [escríbenos](/#contacto).
`,
  faq: [
    { q: "¿Cuánto cuesta una página web para un colegio?", a: "En K&T Code un sitio institucional autogestionable parte desde $2.500.000 COP y una landing de admisiones desde $450.000 COP. Las inscripciones en línea o un portal de estudiantes se cotizan como software a medida, desde $4.500.000 COP." },
    { q: "¿Cómo crear una página web para un colegio?", a: "Define primero la zona de admisiones y la de familias actuales, reúne calendario, manual de convivencia y lista de útiles, pide las autorizaciones de imagen y nombra a una persona que apruebe los textos. Después elige quién la desarrolla y quién la actualizará." },
    { q: "¿Un colegio puede publicar fotos de sus estudiantes en la página web?", a: "En Colombia necesita autorización previa, expresa e informada del representante legal, teniendo en cuenta la opinión del menor. Las fotos donde nadie se puede identificar no se consideran datos personales según la guía de la SIC." },
    { q: "¿La página web del colegio puede mostrar las notas?", a: "Sí, en una zona privada con usuario y contraseña. Lo más práctico suele ser enlazar la plataforma académica que el colegio ya usa en lugar de construir una nueva." },
  ],
  sources: [
    { title: "Ley 1581 de 2012: protección de datos personales", url: "https://www.saludcapital.gov.co/Normo/gsp/ley_1581_de_2012.pdf" },
    { title: "SIC: guía sobre el tratamiento de fotos como datos personales", url: "https://www.ambitojuridico.com/sites/default/files/BancoMedios/Archivos/guiatratamientodatosfotossic-20.pdf" },
    { title: "Ministerio de Educación: útiles, uniformes y otros cobros", url: "https://www.mineducacion.gov.co/1780/w3-article-219219.html" },
  ],
};

export default post;
