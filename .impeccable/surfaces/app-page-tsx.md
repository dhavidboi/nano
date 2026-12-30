---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/laminas/page.tsx","app/accesorios/page.tsx","app/seguridad-vehicular/page.tsx"]
---

# Landing NanoWindowsFilm (+ páginas de categoría)

- Scope: app/page.tsx y components/* (landing), más /laminas, /accesorios, /seguridad-vehicular; favicon nuevo; SEO local.
- Mode: Persuade.
- Audience: dueños de autos e instaladores/talleres en Guayaquil, Samborondón y Durán (ver PRODUCT.md).
- Job: entender en segundos qué se vende y pedir cotización por WhatsApp.
- Proof: UV hasta 100 %, rechazo de calor hasta 85 %, 20+ productos, entrega GYE/Samb./Durán, fotos reales de producto en public/images.
- Constraints (pinned by user): azul de marca, fondo oscuro, logotipo de texto NanoWindowsFilm con "Windows" resaltado. No afirmar garantía de 5 años ni certificación técnica; no afirmar que se instala.
- Quality bar: LLumar (sitio de láminas automotrices): comparativas de tonos y beneficios claros.

## Direction contract

THESIS: La web de polarizado que el visitante espera (canon elegido por el usuario), ejecutada al nivel de LLumar: foto de auto, titular claro, cotización a un toque, catálogo por categorías. Rechaza el relleno genérico: nada de cuadrículas de tarjetas con icono, stats de plantilla ni etiquetas sobre los titulares.

OWN-WORLD: Fondo azul tinta casi negro, superficies un paso más claras, un solo azul de marca saturado reservado para acciones y estados activos, texto blanco frío. Archivo (con eje de ancho) para titulares y texto. Fotos reales de producto sobre superficies oscuras, bordes finos, radios pequeños (6 px).

STORY: El visitante entiende que aquí compra lámina AK/BK, las herramientas para instalarla y la seguridad para su equipo, todo en un proveedor de Guayaquil; ve la diferencia de tonos; elige categoría o producto y cotiza por WhatsApp.

FIRST VIEWPORT: Header con logotipo, enlaces a las 3 categorías y botón WhatsApp. Foto de auto a ancho completo con oscurecido a la izquierda; titular H1 de 2-3 líneas a la izquierda (~64 px), una frase de apoyo, botón principal "Cotizar por WhatsApp" y secundario "Ver catálogo". Al pie del viewport, las tres categorías como franja de enlaces con foto real, no como tarjetas de iconos.

FORM: canon (category standard) — seed:df7d04eb7d2f870a; standing exit chosen over assigned candidate 5.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Recorded deviations

- Hero photo: hero-car.jpg (film being squeegeed onto glass) instead of a parked car. It shows the two things the business sells, the film and the tool, which speaks to both audiences, including workshops; the H1/subcopy and the "¿Ustedes instalan?" FAQ state plainly that the business sells and does not install. The mobile overlay was darkened so the printed squeegee text does not compete with the paragraph. Swap to a parked-car photo if the owner prefers.
- Secondary hero action: "Comparar tonos de lámina" (to the tint comparator) instead of "Ver catálogo"; the category strip at the foot of the viewport already is the catalog entry.
