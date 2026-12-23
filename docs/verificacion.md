# Verificación de la implementación

Los resultados de Lighthouse de este documento corresponden al primer prototipo.
El rediseño posterior está descrito en `rediseno.md`; esas puntuaciones no deben
atribuirse automáticamente a la nueva composición y sus animaciones.

## Validación del rediseño

La dirección extendida a todas las páginas compila correctamente y pasa quince pruebas de Playwright.
Incluyen las 16 rutas a 320, 390, 768 y 1440 px, accesibilidad automatizada, cotizador,
galería y filtros, además de pruebas específicas del revelado durante el scroll,
la progresión fotográfica y el cambio de imagen de sector mediante teclado.
`astro check` no reporta errores ni advertencias y Prettier valida el formato.
La evaluación de rendimiento de la composición nueva queda pendiente de medición.

La revisión vigente verifica la ausencia de breadcrumbs en las 16 rutas, ocho imágenes
distintas en el catálogo, revelados interiores y conservación del contexto del sector
en el cotizador. La comprobación con axe abarca nueve páginas representativas.

Se verifican las mismas guías horizontales en inicio, catálogo y ficha a 390, 1440 y
1920 px, además del reflujo general de las 16 rutas a 320, 390, 768 y 1440 px. Las
pruebas específicas comprueban el fundido entre capas, la conservación de la imagen
anterior durante la transición y el tema oscuro en páginas y controles.

## Resultado funcional

- `astro check`: 0 errores, 0 advertencias, 0 sugerencias.
- `astro build`: 16 páginas comerciales, 404 y recursos SEO generados.
- Playwright: 7 pruebas aprobadas.
- Se revisaron las 16 rutas a 320, 390, 768 y 1440 px, sin desbordamiento horizontal
  y con imágenes decodificadas correctamente.
- Se comprobaron filtros, galería, navegación móvil, precarga de servicio, validación,
  regreso entre pasos, consentimiento y preparación de mensajes.
- Axe: sin incidencias detectadas en Inicio, Servicios, Cotizar y Contacto con las
  reglas WCAG A/AA incluidas en la prueba.
- Prettier: formato correcto en los archivos fuente y de configuración revisados.
- `npm audit --omit=dev`: 0 vulnerabilidades reportadas al ejecutar la revisión.

Las pruebas se realizan sobre la compilación de producción local. No se enviaron
mensajes ni datos de prueba a los canales reales de la empresa.

## Medición de Lighthouse móvil

Una ejecución local sobre el inicio compilado, con simulación móvil de Lighthouse,
arrojó los siguientes resultados:

| Indicador                | Resultado |
| ------------------------ | --------- |
| Rendimiento              | 95/100    |
| Accesibilidad            | 100/100   |
| Buenas prácticas         | 100/100   |
| SEO                      | 69/100    |
| First Contentful Paint   | 1,0 s     |
| Largest Contentful Paint | 2,0 s     |
| Total Blocking Time      | 240 ms    |
| Cumulative Layout Shift  | 0,007     |
| Speed Index              | 1,3 s     |

El resultado SEO está limitado intencionalmente por `noindex`, `robots.txt` y el dominio
`.example` de prepublicación. No representa la validación SEO del dominio definitivo.
Las imágenes responsive mejoraron el rendimiento de una medición inicial de 85 a 95.

Son mediciones de laboratorio, variables según equipo y entorno. Se deben repetir
en hosting real, con dominio y analítica definitivos. No equivalen a datos de usuarios
reales ni a una garantía de Core Web Vitals.

## Revisión visual

Se inspeccionaron capturas de inicio en escritorio y móvil, ficha de cuartos fríos,
catálogo, cotizador móvil y contacto a 320 px. Se corrigieron el reflujo del cotizador,
un título concatenado al ocultar saltos de línea, el ancho de contacto en pantallas
estrechas y contrastes de textos secundarios.

La accesibilidad automatizada es una comprobación parcial. Quedan para la aceptación
final la navegación asistida manual, los contenidos aprobados y los proveedores externos.

## Pendientes externos

La versión no está publicada. Dominio, hosting, HTTPS, Pages CMS y cuentas de medición
requieren configuración y accesos. La política de datos, las certificaciones, los logos
y los textos deben validarse antes de publicar. El cotizador utiliza envío manual en
WhatsApp o correo; no incluye un backend de recepción automática.
