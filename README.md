# INOCUAR · Sitio corporativo en Astro

Implementación de las 16 páginas de la propuesta, más página 404. Incluye catálogo
filtrable, ocho fichas, cotizador de tres pasos, contacto contextual, SEO técnico y
preferencias de medición. Las fotografías son imágenes generadas e ilustrativas.

La dirección del inicio se aplica al catálogo, las ocho fichas, Nosotros, Sectores,
Respaldo, Contacto, Cotizar y Legal. Hay 17 fotografías diferentes, once de ellas
generadas para la extensión de las páginas interiores. No hay breadcrumbs en la
web. El tema oscuro y las guías horizontales compartidas se definen en `theme.css`.
La vista previa de sectores utiliza dos capas y un fundido continuo con precarga.

## Desarrollo

Requiere Node.js compatible con Astro 7 (desarrollado con Node 24).

```sh
npm install
npm run dev
```

Abrir http://localhost:4321.

```sh
npm run check
npm run build
npm run preview
npx playwright install chromium
npx playwright test
```

Las pruebas se ejecutan sobre `dist/` con un servidor de previsualización en el puerto 4323. Ejecute `npm run build` antes de ellas si cambió archivos.

Para formatear: `npm run format`. La carpeta `dist/` contiene el resultado estático.

## Contenido y edición

- `src/data/services.json`: ocho fichas, imágenes, sectores y preguntas.
- `src/data/clients.json`: clientes con autorización; inicialmente vacío.
- `src/data/site.ts`: contactos, sectores y método.
- `public/images/`: logo original y fotografías generadas en WebP.
- `.pages.yml`: formularios de edición para servicios y clientes con Pages CMS.

Para activar Pages CMS, subir estos cambios al repositorio, conectar el repositorio
desde https://app.pagescms.org y autorizar a los editores. El CMS se apoya en los
permisos de GitHub. El proveedor de hosting debe reconstruir el sitio cuando cambie el
contenido. No se ha autorizado una conexión externa desde esta sesión.

No publique logos de clientes sin su autorización. La propiedad `authorized` controla
la aparición de cada logo. Mantenga los slugs de servicios estables al editar.

## Publicación e integraciones pendientes

1. Validar textos contra el Catálogo y Brand Book; confirmar misión, visión y soportes.
2. Aprobar la política de datos y completar NIT, domicilio y procedimientos.
3. El dominio predeterminado es `https://inocuar-blond.vercel.app/`. Para cambiarlo,
   configurar `SITE_URL` y reconstruir.
4. Contratar/configurar hosting estático, dominio y HTTPS; verificar redirecciones.
5. Configurar `PUBLIC_GTM_ID` si procede. Dentro de GTM, configurar GA4 y eventos,
   verificar que no se recopilen datos de formularios y revisar consentimiento.
6. Verificar Search Console y el perfil de empresa de Google con las cuentas reales.
7. Conectar Pages CMS, comprobar permisos y realizar la capacitación.
8. Probar en el dominio final WhatsApp, correo y rendimiento móvil.

El cotizador prepara mensajes para WhatsApp y correo (`mailto:`). La persona completa
el envío en la aplicación correspondiente. No hay API de correo, entrega automática
simultánea ni persistencia de solicitudes en servidor. Para esos requisitos se debe
conectar un backend y proveedores de mensajería; no se simula recepción.

La analítica registra `quote_step`, `quote_prepared`, `quote_channel_opened` y
`contact_click` exclusivamente con consentimiento. Abrir un canal no equivale a envío
confirmado. Los eventos no incluyen empresa, nombre, teléfono ni correo del visitante.

La preferencia de medición es el único valor persistido en localStorage por la app.
Los datos del formulario permanecen en memoria y se pierden al recargar la página.

## Análisis y verificación

`docs/analisis-propuesta.md` contiene el análisis de los doce apartados del PDF,
el mapa de rutas, decisiones de UX, alcance implementado y dependencias pendientes.

Los tests de Playwright cubren las 16 rutas en móvil/escritorio, imágenes, filtros,
cotización, consentimiento y accesibilidad automatizada con axe. Las comprobaciones
automatizadas no sustituyen una auditoría manual ni una validación legal.

Las dependencias `css-select` y `css-what` de SVGO se actualizan mediante overrides
para evitar los avisos de seguridad de las versiones transitivas originales. La
compilación y las pruebas deben repetirse al actualizar Astro.

La vista previa para compartir usa `public/images/inocuar-social.jpg` (1200 × 630),
con el logo de la marca. Los metadatos Open Graph se generan en el HTML de todas
las páginas, sin depender de JavaScript. Usan por defecto el dominio público
`https://inocuar-blond.vercel.app/`; `SITE_URL` permite sustituirlo. WhatsApp no
puede leer localhost. Para regenerar la tarjeta:
`node scripts/generate-social-card.mjs`.
