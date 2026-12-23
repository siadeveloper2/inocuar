# Imágenes del proyecto

El logo es el archivo original proporcionado por el usuario y no se ha redibujado.
Las 17 fotografías son generadas para el proyecto y se almacenan localmente en WebP.
No hay imágenes finales de Unsplash ni dependencias de servidores externos de imágenes.

## Distribución

| Archivo             | Uso principal                                       |
| ------------------- | --------------------------------------------------- |
| `hero.webp`         | Apertura del inicio                                 |
| `kitchen.webp`      | Cocinas y sector restaurantes                       |
| `cold.webp`         | Tarjeta de cuartos fríos                            |
| `cold-service.webp` | Intervención de cuartos fríos en su ficha           |
| `transport.webp`    | Vehículos de alimentos                              |
| `tanks.webp`        | Tanques de almacenamiento                           |
| `atp.webp`          | Verificación con ATP                                |
| `production.webp`   | Servicio de plantas y sector industrial             |
| `drainage.webp`     | Limpieza de drenajes y puntos críticos              |
| `extraction.webp`   | Limpieza de campanas y filtros                      |
| `team.webp`         | Preparación del equipo en Nosotros                  |
| `verification.webp` | Verificación técnica en Respaldo                    |
| `consultation.webp` | Conversación de planificación en Contacto           |
| `planning.webp`     | Planificación de instalación en Cotizar             |
| `beverages.webp`    | Sector bebidas                                      |
| `hospitality.webp`  | Sector hotelero                                     |
| `healthcare.webp`   | Área de alimentación institucional del sector salud |

Las once imágenes añadidas en la extensión a interiores sustituyen los recursos
genéricos repetidos y aportan escenas asociadas a la actividad de cada página.
Los ocho servicios del catálogo utilizan ocho imágenes distintas. Cuartos fríos
dispone además de una fotografía de intervención específica para su cabecera.

`scripts/optimize-images.mjs` genera versiones de 640 y 960 px antes del desarrollo
y de la compilación. `Photo.astro` controla forma, encuadre, carga y pie de imagen.
`imagePosition` permite ajustar el punto focal de una ficha sin modificar el archivo.
`heroImage` permite separar la fotografía de cabecera de la tarjeta del catálogo.

Las imágenes no representan instalaciones, personal, clientes ni equipos reales de
INOCUAR. Se identifican como ilustrativas en las composiciones editoriales y la política
del sitio. Pueden sustituirse por fotografías reales cuando estén disponibles.
