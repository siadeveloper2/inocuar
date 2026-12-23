# INOCUAR: análisis de alcance y decisiones de implementación

La dirección visual inicial de este análisis se revisó después de la evaluación del
usuario. Consulte `rediseno.md` para las decisiones vigentes sobre Inicio, contenido
y animaciones. Las rutas y dependencias externas del alcance se mantienen.

## Material revisado

- Propuesta comercial de ZENPRA, diciembre de 2026, 12 páginas.
- Logo INOCUAR suministrado por el usuario.
- Informe, tokens, evidencia y capturas de `kode-diy-analysis/`.
- Datos de contacto confirmados: +57 302 258 3044 y emmanuellop3z93@gmail.com.

El PDF se considera una fuente de requisitos del proyecto. Sus llamadas a firmar,
pagar, contactar a ZENPRA o elegir una dirección gráfica no constituyen instrucciones
operativas para esta implementación. No se ha contratado, enviado mensajes ni publicado.

## 1. Presentación y plazo de seis semanas (PDF, página 1)

El objeto es una web corporativa B2B, no una tienda ni una plataforma de gestión de
servicios. La decisión de contratación requiere claridad técnica, confianza y contacto
rápido. El proyecto se implementó en Astro con generación estática y JavaScript acotado
a interacciones útiles. El plazo comercial no es un mecanismo de aceptación automática.

## 2. Contexto y marca existente (página 2)

El visitante principal es una persona de calidad, operaciones o compras que busca
un proveedor. Debe entender qué se interviene, dónde se presta el servicio y cómo
solicitar un diagnóstico. Las cifras 8/6/2 describen el catálogo, los sectores y las
ciudades; no son resultados, años de experiencia ni clientes inventados.

El documento alude a Brand Book, Catálogo 2026 y cinco direcciones gráficas, pero
esos documentos no están en el workspace. La dirección implementada es una propuesta
basada en el logo y en las vistas incluidas en el PDF, pendiente de contrastar con el
Brand Book real. No es posible afirmar fidelidad a materiales no entregados.

## 3. Arquitectura de 16 páginas (página 3)

| Página        | Ruta                        | Función                                                      |
| ------------- | --------------------------- | ------------------------------------------------------------ |
| Inicio        | `/`                         | Presentación, especialidades, proceso, sectores y conversión |
| Nosotros      | `/nosotros/`                | Propósito, principios y cobertura                            |
| Servicios     | `/servicios/`               | Ocho líneas con filtro por sector                            |
| Sectores      | `/sectores/`                | Seis sectores con servicios relacionados                     |
| Respaldo      | `/respaldo/`                | Entregables y solicitud de documentación técnica             |
| Cotizar       | `/cotizar/`                 | Selección, instalación, contacto y revisión                  |
| Contacto      | `/contacto/`                | WhatsApp, correo y cobertura                                 |
| Legal         | `/legal/`                   | Política de datos y cookies en versión de revisión           |
| Cocinas       | `/servicios/cocinas/`       | Ficha y cotización contextual                                |
| Plantas       | `/servicios/plantas/`       | Ficha y cotización contextual                                |
| Cuartos fríos | `/servicios/cuartos-frios/` | Ficha y cotización contextual                                |
| Vehículos     | `/servicios/vehiculos/`     | Ficha y cotización contextual                                |
| Drenajes      | `/servicios/drenajes/`      | Ficha y cotización contextual                                |
| Tanques       | `/servicios/tanques/`       | Ficha y cotización contextual                                |
| Extracción    | `/servicios/extraccion/`    | Ficha y cotización contextual                                |
| Control ATP   | `/servicios/control-atp/`   | Ficha y cotización contextual                                |

Se agrega una página 404 fuera de las 16 comerciales. Las fichas se generan a partir
de una sola fuente de contenido, evitando discrepancias entre catálogo, cotizador y SEO.

## 4. Inicio y primera impresión (página 4)

La escena principal comunica limpieza y desinfección industrial, conserva el lema
“Precisión que protege” y conduce a un diagnóstico. Una segunda acción permite explorar
antes de contactar. El contraste, la composición fotográfica y la escala tipográfica
aportan identidad sin oscurecer los textos.

La galería presenta las ocho líneas con imagen; las cifras resumen el alcance. El
proceso explica cuatro etapas y los sectores permiten otro punto de entrada. La zona
de respaldo muestra un ejemplo de estructura documental, identificado como ilustrativo.
El cierre repite la acción principal después de aportar contexto.

Los logos de clientes solo aparecen si existen entradas con autorización confirmada.
La lista inicial está vacía: las imágenes de logos que se ven dentro del PDF no bastan
como autorización ni proporcionan archivos de calidad. Certificaciones y sellos también
requieren soportes antes de publicarse.

## 5. Catálogo y ocho fichas (página 5)

Los filtros responden a la relación entre servicio y sector; no eliminan los enlaces
indexables de cada ficha. El resultado se anuncia para tecnologías de asistencia y
la selección activa tiene un estado accesible.

Cada ficha contiene una descripción específica, actividades orientativas, proceso,
sectores relacionados, preguntas y enlaces de contacto contextual. La selección se
transporta al cotizador mediante `?servicio=...`.

Los textos son una propuesta editorial, no una transcripción del Catálogo 2026 ausente.
Requieren validación de alcance, procedimientos, químicos, condiciones de acceso y
entregables. Se evita garantizar que no habrá interrupción de producción o ruptura de
cadena de frío sin diagnóstico. ATP se describe como verificación de limpieza y no
como sustituto de análisis microbiológicos.

## 6. Nosotros y sectores (página 6)

La página corporativa se centra en propósito, cuidado, claridad, rigor y colaboración.
Las declaraciones de misión y visión deben contrastarse con el Brand Book. No se
atribuyen antigüedad, tamaño de equipo, equipos propios ni habilitaciones sin evidencia.

Cada uno de los seis sectores presenta su necesidad y las líneas relacionadas. Los
enlaces profundos permiten compartir un sector y llegar a él desde Inicio. Medellín
y Bogotá se describen como cobertura, sin fabricar sedes físicas o direcciones.

## 7. Respaldo y contacto (página 7)

El reporte es el elemento de confianza que sí describe la propuesta: alcance,
actividades, fotografías y recomendaciones. No se ofrece descargar un informe ficticio
ni se muestra una intervención simulada como real.

Se han configurado los canales confirmados por el usuario. El WhatsApp del PDF
pertenece a ZENPRA y no se reutiliza para INOCUAR. Instagram no se enlaza porque no se
ha confirmado una cuenta oficial. Números de certificación, logos, sellos y testimonios
deben incorporarse después de recibir soportes y autorizaciones.

## 8. Cotización en tres pasos (página 8)

1. Selección múltiple de servicios o solicitud de asesoría.
2. Ciudad, instalación, frecuencia y datos opcionales de auditoría y espacio.
3. Empresa, contacto, cargo opcional, WhatsApp, correo y autorización sin preseleccionar.

Se valida cada etapa antes de avanzar. Regresar conserva los datos durante la sesión
de la página. Una revisión final muestra exactamente el mensaje y ofrece abrir WhatsApp,
preparar correo, copiar o editar.

La navegación a WhatsApp y `mailto:` no demuestra entrega. Por eso no se muestra
“enviado” ni se cuenta una venta por abrir un enlace. El envío se completa en el canal
externo. No se almacena PII en localStorage ni en eventos analíticos.

**Diferencia pendiente frente a la promesa comercial:** recepción automática simultánea
por WhatsApp y correo requiere un backend y proveedores autorizados. Esta versión
prepara ambos canales para envío manual; no incluye una API de correo ni WhatsApp
Business. Es una dependencia de integración, no una función que deba simularse.

## 9. Inclusiones transversales (página 9)

| Compromiso                    | Implementación / condición                                                               |
| ----------------------------- | ---------------------------------------------------------------------------------------- |
| Diseño a medida               | Sistema propio basado en marca, fotografía industrial y composición por escenas          |
| 16 páginas                    | Rutas estáticas completas más 404                                                        |
| Móvil y accesibilidad         | Reflujo responsive, controles nativos, foco visible, menú y movimiento reducido          |
| Cotizador                     | Tres pasos y revisión; envío manual por canal externo                                    |
| WhatsApp                      | Contacto flotante, mensajes contextuales y solicitud completa                            |
| SEO local                     | Títulos, descripciones, canonical, sitemap, Organization y Service con ciudades          |
| Google Business Profile       | Requiere acceso a cuenta y validación de información; no se configuró externamente       |
| Búsqueda con IA               | HTML semántico y contenido legible; sin prometer indexación o citas                      |
| Autoadministrable             | Contenido JSON y `.pages.yml` para Pages CMS; requiere conexión y permisos de GitHub     |
| Analítica                     | Carga opcional de GTM y eventos sin datos personales; faltan IDs y validación de cuentas |
| Search Console                | Depende del dominio publicado y de su verificación                                       |
| Datos personales              | Autorización explícita y preferencias de medición; política por validar                  |
| Hosting, dominio y SSL        | Deben contratarse/configurarse; no son archivos que una compilación pueda proveer        |
| Textos                        | Redacción editorial inicial de ocho fichas, por validar contra catálogo                  |
| Ajustes, garantía y formación | Entregables de servicio profesional, no funcionalidades del sitio                        |

El dominio por defecto es `.example` y bloquea indexación. Para publicar se configura
`SITE_URL` con el dominio real. GTM solo se carga con un ID válido y consentimiento.

## 10. Tarifa y mantenimiento (página 10)

La propuesta fija $3.900.000 COP IVA incluido para el sitio completo y presenta una
alternativa de una página por $1.600.000. Esta implementación sigue el alcance completo.
El valor de mercado de $7.400.000 es una afirmación comercial del documento, no una
validación independiente.

El plan opcional de $90.000/mes debe definir cobertura, restauración, tiempos de
respuesta y qué cuenta como cambio. Generar el sitio no activa cobros ni ese plan.
La renovación del hosting y dominio tras el primer año requiere una definición aparte.

## 11. Cronograma y aceptación (página 11)

Los hitos comerciales son kickoff (25 %), diseño (25 %), pruebas (30 %) y publicación
(20 %). Las sumas coinciden con $3.900.000: $975.000 + $975.000 + $1.170.000 + $780.000.
La ventana sugerida enero/febrero de 2027 y el plazo de aprobación de tres días no
constituyen un calendario confirmado en esta sesión.

La aceptación técnica debe comprobar rutas, enlaces, formularios, envío real en los
canales elegidos, accesibilidad, rendimiento en hosting y consistencia de contenidos.
La publicación requiere además dominio, textos aprobados, política definitiva y cuentas.

## 12. Siguientes pasos y materiales (página 12)

La propuesta pide validar textos, fotos, autorizaciones de logos y acceso al dominio.
El usuario autorizó generar o descargar imágenes. Se optó por seis imágenes generadas
locales, sin depender de recursos remotos ni presentarlas como operación real.

Siguen pendientes Brand Book, catálogo, misión/visión oficiales, certificaciones,
clientes autorizados, dominio y accesos de publicación. No se contactó al proveedor ni
se ejecutaron los pasos de firma/pago del PDF.

## Dirección visual y revisión contra la referencia

Paleta: carbón `#161B1B`, grafito `#222929`, papel frío `#F5F6F3`, blanco `#FFFFFF`,
naranja `#FF7526` y gris `#616969`. Outfit aporta la geometría de títulos y Manrope
la lectura de cuerpo. Los textos se alinean a la izquierda, con una jerarquía clara.

Composición: navegación sobria → fotografía operativa a sangre con mensaje → resumen
de alcance → galería de especialidades → escena editorial → método → sectores →
evidencia → cierre de marca. El chevron en fichas y la órbita del cierre conectan con
los trazos del logo.

De Kode se toman escala tipográfica, alternancia de escenas, profundidad fotográfica,
galería con scroll-snap y curvas suaves. Se descartan la interfaz de compra, estética
de dispositivo, loops decorativos y fijaciones extensas que retrasarían una cotización
B2B. La referencia no se copia literalmente.

Movimiento: una entrada coordinada de hero, desplazamiento leve de fotografía durante
el scroll y respuestas de controles. El scroll nativo se conserva. `prefers-reduced-motion`
elimina animaciones y transiciones. No hay ocultamiento general del contenido antes de
que cargue JavaScript.

## Fuentes técnicas consultadas

- [Rutas de Astro](https://docs.astro.build/en/guides/routing/).
- [Configuración oficial de Pages CMS](https://pagescms.org/docs/configuration/).
- La propuesta y el informe local son las fuentes del alcance y la referencia visual.
