# Neicy Ortiz | Soluciones Contables y Educativas

Sitio web estático de presentación profesional para Neicy Yuliana Ortiz.

## Vista local

Abre `index.html` en un navegador. No requiere instalación ni proceso de compilación.

## Publicación

El sitio está preparado para publicarse desde GitHub Pages seleccionando la rama `main` y la carpeta raíz (`/`) en la configuración **Settings → Pages** del repositorio.

## Personalización

- El contenido principal está en `index.html`.
- Los estilos adaptables están en `styles.css`.
- El menú móvil, la guía por necesidades, las preguntas desplegables, la protección de imágenes, la analítica y las animaciones están en `script.js`.
- El selector de tema permite alternar entre modo claro y oscuro; recuerda la preferencia en el navegador.
- El logotipo y las imágenes visibles usan versiones optimizadas en WebP dentro de `assets/`. Los archivos originales se conservan como respaldo.
- La imagen para compartir en WhatsApp y redes es `assets/og-neicy-ortiz.jpg` (1200 × 630).
- El botón «Mis logros» abre los diplomas protegidos de UNIMINUTO y SENA, guardados en `assets/`.
- La sección de contacto muestra el acceso a WhatsApp y el correo `solucionescontablesyeducativas@gmail.com`; el número de contacto solo se utiliza dentro de los enlaces de WhatsApp.
- El formulario de contacto prepara un mensaje de WhatsApp en el navegador y no guarda la consulta en el sitio. Los detalles escritos no se incluyen en eventos de analítica; el visitante revisa el mensaje en WhatsApp antes de decidir si lo envía.
- Cada servicio incluye información sobre su alcance inicial y cómo prepararse para la consulta. El valor se acuerda antes de empezar, de acuerdo con el alcance y la complejidad.
- La política de privacidad y tratamiento de datos está en `privacidad.html` y se enlaza desde el contacto y el pie de página. Conviene revisarla con un asesor legal y actualizar la fecha cuando cambie.

## SEO y URL base

La URL configurada actualmente es `https://nocontable.github.io/Ncontable/`. Si el sitio cambia de dominio, actualiza esta dirección en:

- `index.html` y `privacidad.html`: `canonical`, etiquetas `og:url`, `og:image` y `twitter:image`.
- `index.html`: datos estructurados JSON-LD.
- `sitemap.xml` y `robots.txt`.

Para Google Search Console, verifica la propiedad con el archivo `google379fa6fa0c5c1690.html` de la raíz del sitio y envía el sitemap `https://nocontable.github.io/Ncontable/sitemap.xml`.

## Analítica de clics

Google Analytics 4 se carga solo después de aceptar el consentimiento mediante el ID de medición configurado en `<meta name="ga-measurement-id">` en `index.html` y `privacidad.html`. El código registra visitas y clics de contacto. Plausible permanece desactivado; no configures ambos proveedores a la vez.

Eventos registrados: `whatsapp_click` y `email_click`. Incluyen `link_context`, `service` (cuando aplica), `guide_need` (si viene de la guía) y `link_text`; no incluyen el texto del mensaje ni los detalles escritos en el formulario. En GA4 puedes marcar `whatsapp_click` como evento clave para ver conversiones. No instales además una etiqueta GA4 dentro de Google Tag Manager sin desactivar la medición directa, para evitar eventos duplicados.
