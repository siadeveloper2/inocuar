# Revisión de diseño después del primer prototipo

La última revisión elimina todos los breadcrumbs, adopta el tema oscuro y sustituye
los anchos variables de las secciones por una guía horizontal compartida. Estas
decisiones sustituyen las referencias a breadcrumbs de las fases anteriores.

## Diagnóstico

La primera versión repetía la misma jerarquía: etiqueta pequeña, titular de dos
líneas, párrafo y bloques rectangulares. Esa regularidad hacía predecible el recorrido.
El marco técnico de la fotografía, los separadores y los mensajes de tranquilidad
añadían superficie visual sin ayudar a seleccionar un servicio.

Los textos «Nuestro método», «Hablemos de su operación», «Más allá de lo visible»
y otros encabezados auxiliares duplicaban el significado del título siguiente.
El proceso de cuatro pasos repetía en Inicio una explicación disponible en las fichas.
Las cifras contaban el tamaño del catálogo, pero no aportaban evidencia comercial.
La animación inicial y el pequeño paralaje apenas cambiaban la experiencia de scroll.

## Criterio de la segunda dirección

La identidad parte de las curvas del logo y de la fotografía de intervención. La
paleta mantiene naranja, carbón y superficies claras, con un gris verdoso vinculado
al acero y los espacios de trabajo. Outfit conserva el papel de tipografía principal;
los titulares tienen menos peso y mayor continuidad visual.

El recorrido pasa de intervención → servicio → puntos críticos → sector → entregables
→ diagnóstico. Cada bloque tiene una composición diferente y una tarea concreta.
No se busca resolver la crítica únicamente redondeando esquinas.

## Decisiones de contenido

- Se eliminaron las etiquetas auxiliares del sitio, la barra superior repetitiva,
  la franja de cifras, el marco técnico y los textos redundantes de Inicio.
- El proceso se conserva en las fichas, donde explica qué sucede al contratar.
  Su título ahora indica esa función: «Así se prepara su servicio».
- La galería conserva las ocho especialidades y sus enlaces, sin repetir un
  eslogan bajo cada nombre en Inicio.
- Las descripciones del catálogo nombran actividades: desengrase, superficies,
  cámaras, filtros, drenajes y verificación. Se sustituyeron frases aspiracionales.
- El respaldo indica qué se entrega: actividades, fotografías y recomendaciones.
- El cierre plantea una pregunta directamente relacionada con la solicitud.

## Composición

El inicio utiliza una fotografía con contorno ovalado y un trazo derivado del giro
del logo. La galería alterna alturas y dos geometrías relacionadas. La escena central
abre progresivamente una fotografía. Los sectores son enlaces amplios que actualizan
una vista previa; el reporte se representa mediante documento y fotografía superpuestos.

Los botones tienen superficies redondeadas y estados de interacción consistentes.
El documento mantiene su forma de papel porque comunica un entregable real. Los
formularios conservan agrupaciones claras y controles reconocibles.

## Movimiento e interacción

| Momento            | Comportamiento                                              | Propósito                                                                |
| ------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| Apertura           | Despliegue de las dos líneas del título y dibujo del trazo  | Presentar la marca en una secuencia breve                                |
| Especialidades     | Entrada escalonada de fotografías y galería con scroll-snap | Descubrir las ocho líneas sin ocho bloques verticales                    |
| Puntos críticos    | Imagen que se abre y texto que gana presencia con el scroll | Crear una escena continua, ligada al avance del visitante                |
| Sectores           | Cambio de fotografía con puntero o foco de teclado          | Mostrar el contexto del sector que se explora                            |
| Entregables        | Documento y fotografía ajustan su inclinación al avanzar    | Relacionar el servicio con su registro documental                        |
| Páginas interiores | Revelado de títulos y grupos al entrar en pantalla          | Mantener continuidad sin repetir una sola entrada en todos los elementos |

El movimiento utiliza IntersectionObserver, requestAnimationFrame y animaciones CSS.
Las escenas fuera de pantalla no actualizan sus transformaciones. Se conserva el
scroll nativo; no se captura la rueda ni se obliga a recorrer un carrusel horizontal.
La escena fijada se limita al bloque fotográfico y se acorta en móvil.

Sin JavaScript, el contenido permanece visible. Con movimiento reducido se eliminan
entradas y movimientos vinculados al scroll; la fotografía central se presenta como
un bloque estático. El cambio de preferencia durante la visita también se atiende.

## Revisión

La validación incluye inspección visual con movimiento reducido para revisar la
composición completa y pruebas específicas con movimiento normal para comprobar
revelados, progreso de escena y vista previa de sectores mediante teclado.

La preferencia del cliente expresada en esta revisión sustituye la disposición
inicial de cifras, etiquetas y proceso en Inicio descrita en el análisis original.

## Extensión a todas las páginas interiores

La revisión posterior aplica la misma tipografía, márgenes, formas y movimiento al
catálogo, las ocho fichas, Nosotros, Sectores, Respaldo, Contacto, Cotizar y Legal.
Las fichas abandonan la banda oscura rectangular con imagen a sangre. Una cabecera
editorial reúne navegación, título, descripción, acciones y fotografía con encuadre
propio. Se elimina la repetición entre el subtítulo y la descripción del servicio.

El breadcrumb forma parte de la columna de contenido; no crea una franja independiente.
Utiliza `nav`, lista ordenada, enlaces reales, `aria-current` y `BreadcrumbList`.
Las fotografías tienen recortes revisados para conservar los sujetos y la acción.

Cada página conserva su función: catálogo visual con filtros, fichas con alcance y
preguntas desplegables, sectores con seis escenas alternadas, equipo y principios
en Nosotros, documento de ejemplo en Respaldo y canales directos en Contacto.
Cotizar mantiene el recorrido de tres pasos con transiciones entre etapas.

Once fotografías nuevas elevan el total a diecisiete. Los ocho servicios tienen una
imagen diferente; las páginas corporativas disponen de escenas propias. Las imágenes
se reutilizan cuando representan la misma especialidad, sin usarlas como fondo
indistinto para contenidos ajenos a su contexto.

Los títulos interiores, fotografías, listas y entregables comparten el comportamiento
de revelado. Las fotos incorporan un desplazamiento interno leve ligado al scroll.
Las preguntas se expanden con transición nativa donde el navegador la admite y
mantienen funcionamiento nativo en los demás. Todo respeta movimiento reducido.

## Tema oscuro, alineación y vista previa de sectores

`theme.css` concentra los colores de fondo, superficies, texto, bordes y estados.
La base es carbón verdoso, con texto claro y naranja de marca para acciones y selección.
Formularios, política de privacidad, cookies y documentos ilustrativos usan la misma
paleta, sin superficies claras heredadas del prototipo.

Las secciones utilizan `--content-max`, `--content-inset` y `--frame-inset`.
El padding de los paneles descuenta el marco exterior para mantener la misma guía
que los títulos y el catálogo. Los filtros y las leyendas de las tarjetas dejan de
sumar desplazamientos propios. Las fotografías interiores y de sectores ocupan su
columna completa en móvil, en lugar de alternar anchuras centradas.

La vista previa del inicio conserva la imagen anterior mientras decodifica la nueva.
Una segunda capa aparece con un fundido de un segundo. Una espera de intención de
160 ms descarta el paso fugaz del puntero; durante un fundido se conserva únicamente
la última opción solicitada. El foco de teclado también cambia la vista previa.
Con movimiento reducido el cambio se realiza sin animación.

Se eliminaron el componente, las rutas visibles y los datos estructurados de
breadcrumbs. La navegación principal, las tarjetas y los enlaces relacionados
mantienen los recorridos entre páginas.
