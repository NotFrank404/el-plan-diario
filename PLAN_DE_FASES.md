# Plan de Fases — El Plan Diario

## Inicio rápido en Codex

- **C3 · Créditos de TMDB ✅ COMPLETADA.** Logo oficial y aviso de atribución en «Acerca de y sugerencias».
- **C2 · Portada editorial ✅ COMPLETADA.** Primera versión con póster fijo protagonista, ficha destacada y Plan para dos justo antes de las preguntas. Pendiente de valoración visual.
- **C1 · Mantenimiento de la web ✅ COMPLETADA.** Nota mínima estricta, plataformas agrupadas, cierre accesible y preguntas antes del Plan del Día. Se verificaron películas, series y portada móvil en local.
- **Fase 38 · Editor de vídeo ✅ COMPLETADA.** El Estudio exporta vídeos MP4 verticales con gancho, recorte, locución y subtítulos sincronizados. Se verificaron la vista previa y la descarga en Chrome.
- **Fase 39 · Plan FYP de 14 días ⏳ SIGUIENTE.** Modelo recomendado según la tabla, Gemini 3 Flash (o Gemini Carbon Low).
- **Frase para la próxima sesión** — `Ejecuta la Fase 39 de PLAN_DE_FASES.md`
- **Para ahorrar tokens**, lee primero solo las 10 primeras líneas de este plan y busca el apartado de la fase activa por su encabezado. Consulta el historial únicamente si hace falta. Al cerrar una fase, actualiza este resumen y la tabla.
- **Mapa de la web** — `recetas.js` contiene emociones y filtros, `cartelera.js` selecciona y ordena títulos, `app.js` controla la interfaz. Ejecuta `node --test pruebas/cartelera.test.mjs` para comprobar las 36 combinaciones y las reglas de selección sin usar TMDB.

> **Cómo usar este archivo para ahorrar tokens:**
> Cada vez que termines una fase, abre una **nueva conversación (nueva sesión)** en Antigravity, elige el **modelo recomendado** de la tabla de abajo y escribe únicamente la **Frase de Arranque** de la fase que te toca.

---

## Estado Actual del Proyecto

| Fase | Nombre | Estado | Modelo recomendado (ahorro de tokens) | Por qué ese modelo |
| :--- | :--- | :--- | :--- | :--- |
| **Fase 1** | El Escenario y el Puente Emocional | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 2** | La Receta Emocional (El Traductor) | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 3** | Conexión en Tiempo Real con TMDB | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 4** | Detalles de Cine, Tráilers y "¿Dónde verla?" | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 5** | **Toques Mágicos y Publicación** | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 6** | **Modo Cine Nocturno** 🌙 | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 7** | **Películas y Series** 📺 | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 8** | **Versión Móvil y Publicación en Netlify** 📱 | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 9** | **Botón superior de «Filtros opcionales»** 🪄 | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 10** | **Corrección de errores críticos (Contraste Modo Noche y Proxy seguro TMDB)** 🛡️ | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 11** | **Botón «📤 Compartir plan» (WhatsApp / Copiar)** 📤 | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 12** | **Pulido de calidad, accesibilidad, SEO y móvil** ✨ | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 13** | **Experiencia Cine Premium (Esqueletos animados + Reparto y dirección)** 🎭 | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 14** | **«Deshacer» al vaciar Botiquín/Vistos y control de caja API Key** ↩️ | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Cambio pequeño y acotado en `app.js`, `styles.css` e `index.html`. |
| **Fase 15** | **Botón «🎲 Sorpréndeme hoy» (1 clic)** 🎲 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Botón en cabecera que elige un puente acogedor al azar, carga TMDB y abre 1 recomendación aleatoria lista para ver. |
| **Fase 16** | **Panel modal «💊 Mi Botiquín»** 💊 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Convierte Mi Botiquín en un panel modal `<dialog>` que se abre directamente desde la cabecera en lugar de estar al final de la página. |
| **Fase 17** | **Rediseño visual «Taquilla y Entrada de Cine Clásica» (local)** 🎟️ | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Rediseño completo a estética de programa de mano / entrada de cine clásica (papel crema, tinta oscura, tipografía serifa + monoespaciada, modo 35mm nocturno), probado en local sin publicar aún en Netlify. |
| **Fase 18** | **Menos texto y mayor legibilidad (local)** ✨ | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Recorte de texto en toda la página (sobre todo en las 12 tarjetas de emociones) y mejora de legibilidad: fondo limpio sin trama de puntos, adiós al abuso de mayúsculas/monoespaciada, sombras suaves, alto contraste en día/noche y cuadrícula simétrica 3×2. |
| **Fase 19** | **Filtro de plataformas de streaming y país (España / LATAM)** 🌍 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Extiende los filtros opcionales existentes (`with_watch_providers` y `watch_region` en TMDB) y guarda las plataformas/país en `localStorage`. Cambio muy acotado que ahorra tokens en esfuerzo bajo. |
| **Fase 20** | **Enlaces directos compartibles e imagen «Entrada de cine»** 🎟️ | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Genera URLs directas al plan/película (`?de=...&a=...&peli=...`) y dibuja una imagen vertical tipo entrada de cine en `<canvas>` para WhatsApp/Instagram Stories; el esfuerzo medio evita reintentos de diseño. |
| **Fase 21** | **SEO real para Google (`sitemap.xml`, `robots.txt`, Open Graph y accesos por emoción)** 🔍 | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 22** *(Día 1)* | **Identidad coherente, iconos reales de app y página `404.html`** 🎟️ | ✅ **COMPLETADA** | *(Ya realizada)* | — |
| **Fase 23** *(Día 2)* | **Blindaje para tráfico real (caché CDN y seguridad)** 🛡️ | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Activa caché CDN en `netlify/functions/tmdb.mjs`, cabeceras de seguridad en `netlify.toml` y botón «Reintentar» en errores de red. |
| **Fase 24** *(Día 3)* | **Enganche en 5 segundos: atajos rápidos y «El Plan del Día»** ⚡ | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Añade 4 atajos de 1 clic en portada y el bloque determinista «El Plan del Día» según la fecha actual con acceso directo a ficha y cartelera. |
| **Fase 25** *(Día 4)* | **Vistas previas dinámicas al compartir y SEO real por emoción** 🔗 | ✅ **COMPLETADA** | **Gemini 4 Neon High** *(o Medium)* | Añade una Netlify Edge Function para inyectar `<title>`, `description`, `canonical` y Open Graph dinámicos en enlaces `?de=...&a=...&peli=...`. |
| **Fase 26** *(Día 5)* | **Confianza y legalidad: Privacidad, Acerca de y Buzón de sugerencias** 📄 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Crea `privacidad.html`, `sobre.html` y formulario de contacto/sugerencias con Netlify Forms, enlazados en el pie de página. |
| **Fase 27** *(Día 6)* | **Analítica sin cookies y rastreo de campañas (`UTM`)** 📊 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Integra analítica gratuita sin cookies (GoatCounter / Cloudflare Web Analytics) y eventos clave + lectura de `utm_source`/`utm_campaign`. |
| **Fase 28** *(Día 7)* | **Limpieza final, auditoría móvil, Search Console y lanzamiento suave** 🚀 | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Limpia restos CSS antiguos, optimiza carga móvil (`360px–390px`), publica en Netlify, registra Google Search Console y abre puertas a las primeras visitas. |
| **Fase 29** *(Día 8)* | **Función viral: «Modo 2 personas / En pareja»** 👥 | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Permite elegir el plan entre 2 personas calculando automáticamente un Puente Punto Medio ideal para los dos. |
| **Fase 30** *(Día 9)* | **Recomendaciones más finas: «Joyas ocultas» y filtro por época + «El Plan del Día» destacado** 💎 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Añade selector de época y modo «Solo joyas ocultas» dentro de *Filtros opcionales*, y destaca «El Plan del Día» con póster grande clicable. |
| **Fase 31** *(Día 10)* | **«Entrada de cine» optimizada para Stories, Reels y WhatsApp** 🎬 | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Añade formato cuadrado además del vertical (`1080×1920`), enlace limpio/QR discreto y acabado listo para compartir. |
| **Fase 32** *(Día 11)* | **«Mi Botiquín» nivel pro: filtros, respaldo y compartir lista** 💊 | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Añade filtros Películas/Series en *Mi Botiquín*, exportar/importar respaldo y compartir lista de favoritas por enlace. |
| **Fase 33** *(Día 12)* | **App instalable completa (Service Worker y aviso offline)** 📱 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Añade Service Worker ligero (interfaz rápida, TMDB siempre fresco), pantalla sin conexión y aviso discreto para instalar la app. |
| **Fase 34** *(Día 13)* | **Dominio propio (opcional) y ajustes guiados por datos reales** 🌐 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini 4 Neon Low)* | Revisa métricas y feedback de la Semana 2 para aplicar 2–3 mejoras de impacto y, si hay dominio propio, lo conecta en Netlify y actualiza SEO. |
| **Fase 35** *(Día 14)* | **Kit de lanzamiento y primer test publicitario medible** 📣 | ✅ **COMPLETADA** | **Gemini 4 Neon Medium** | Crea `KIT_LANZAMIENTO.md` con 3 guiones cortos (TikTok/Reels/Shorts), posts para comunidades y guía paso a paso del primer test de anuncios con enlaces `UTM`. |
| **Fase 36** | **Termómetro rápido de opinión en la web (1 clic + comentario)** 💬 | ✅ **COMPLETADA** | **Gemini 3 Flash** *(o Gemini Carbon Low)* | Tarjeta ligera bajo las recomendaciones conectada a Netlify Forms y GoatCounter con `utm_*`; cambio acotado en `index.html`, `styles.css` y `app.js`. |
| **Fase 37** | **Estudio Local Anónimo (Parte 1): Locutor con voces naturales y tiempos** 🎙️ | ✅ **COMPLETADA** | **Gemini Carbon Medium** *(o Neon Medium)* | Crea `estudio-videos/` privado en PC (`abrir-estudio.bat` + servidor Node) con voces neuronales gratuitas en español (`.mp3` + subtítulos sincronizados) sin ensuciar Netlify. |
| **C1** | Mantenimiento del recomendador | ✅ **COMPLETADA** | — | Correcciones, portada, separación del código y pruebas automáticas. |
| **C2** | Primera versión de la portada editorial | ✅ **COMPLETADA** | — | Póster del día con imagen fija de respaldo, cabecera compacta y flujo de pareja por turnos. |
| **C3** | Créditos de TMDB | ✅ **COMPLETADA** | — | Logo oficial enlazado y aviso de atribución en la página «Acerca de y sugerencias». |
| **Fase 38** | **Estudio Local Anónimo (Parte 2): Auto-Editor de pantalla a MP4 9:16** 🎬 | ✅ **COMPLETADA** | **Gemini Carbon Medium** *(o Neon Medium)* | Añade `ffmpeg-static` local para recortar barra de batería, ajustar ritmo, encuadrar en `1080×1920` con cartel-gancho, quemar subtítulos grandes y mezclar la voz en 1 clic. |
| **Fase 39** | **Plan Maestro FYP de 14 Días, 10 Guiones Precargados y Carruseles** 📈 | ⏳ **SIGUIENTE** | **Gemini 3 Flash** *(o Gemini Carbon Low)* | Crea `PLAN_PUBLICIDAD_FYP.md`, precarga 10 guiones en el Auto-Editor, guía de 4 carruseles con *Entradas de cine* y estrategia de comentarios para TikTok/Reels. |

---

## Frases de Arranque Rápido

### Semana 1 (Días 1–7: lista para abrir puertas)
- **Día 1 (Fase 22):** `Ejecuta la Fase 22 de PLAN_DE_FASES.md`
- **Día 2 (Fase 23):** `Ejecuta la Fase 23 de PLAN_DE_FASES.md`
- **Día 3 (Fase 24):** `Ejecuta la Fase 24 de PLAN_DE_FASES.md`
- **Día 4 (Fase 25):** `Ejecuta la Fase 25 de PLAN_DE_FASES.md`
- **Día 5 (Fase 26):** `Ejecuta la Fase 26 de PLAN_DE_FASES.md`
- **Día 6 (Fase 27):** `Ejecuta la Fase 27 de PLAN_DE_FASES.md`
- **Día 7 (Fase 28):** `Ejecuta la Fase 28 de PLAN_DE_FASES.md`

### Semana 2 (Días 8–14: primeras visitas, viralidad y publicidad)
- **Día 8 (Fase 29):** `Ejecuta la Fase 29 de PLAN_DE_FASES.md`
- **Día 9 (Fase 30):** `Ejecuta la Fase 30 de PLAN_DE_FASES.md`
- **Día 10 (Fase 31):** `Ejecuta la Fase 31 de PLAN_DE_FASES.md`
- **Día 11 (Fase 32):** `Ejecuta la Fase 32 de PLAN_DE_FASES.md`
- **Día 12 (Fase 33):** `Ejecuta la Fase 33 de PLAN_DE_FASES.md`
- **Día 13 (Fase 34):** `Ejecuta la Fase 34 de PLAN_DE_FASES.md`
- **Día 14 (Fase 35):** `Ejecuta la Fase 35 de PLAN_DE_FASES.md`

### Publicidad Orgánica Anónima Coste 0 € (TikTok FYP + Instagram Reels + Opiniones)
- **Fase 36 (Opiniones en 1 clic):** `Ejecuta la Fase 36 de PLAN_DE_FASES.md`
- **Fase 37 (Locutor anónimo en PC):** `Ejecuta la Fase 37 de PLAN_DE_FASES.md`
- **Fase 38 (Auto-Editor de vídeos 9:16):** `Ejecuta la Fase 38 de PLAN_DE_FASES.md`
- **Fase 39 (Plan FYP 14 días + 10 guiones):** `Ejecuta la Fase 39 de PLAN_DE_FASES.md`

---

## Especificación Detallada por Fase (Para el Agente)

### ✅ Fase 1: El Escenario y el Puente Emocional — COMPLETADA
- **Archivos creados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Selector de 6 emociones actuales (*Paso 1*) y 6 destinos emocionales (*Paso 2*), cambio dinámico de color ambiental acogedor y resumen del **Puente Emocional**.

---

### ✅ Fase 2: La Receta Emocional (El Traductor) — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Traduce las 36 combinaciones posibles del Puente Emocional en una tarjeta visual (**"Tu Receta de Cine para Hoy"**) con géneros ideales y géneros a evitar (con nombres legibles e IDs oficiales de TMDB), ajuste fino según cómo llegas hoy (resolviendo conflictos sin contradicciones), ritmo/tono sugerido, nota mínima y botón preparado para conectar TMDB en la siguiente fase.

---

### ✅ Fase 3: Conexión en Tiempo Real con TMDB — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Incluye la caja interactiva para pegar, mostrar/ocultar, guardar o borrar la API Key gratuita de TMDB en `localStorage` (con guía desplegable de 4 pasos en 2 minutos), se conecta en tiempo real a `/3/discover/movie` en español (`language=es-ES`) filtrando por géneros ideales (`with_genres`), géneros evitados (`without_genres`), nota mínima (`vote_average.gte`) y votos mínimos (`vote_count.gte`), y dibuja la cartelera acogedora con pósters reales, año, puntuación y sinopsis corta.

---

### ✅ Fase 4: Detalles de Cine, Tráilers y "¿Dónde verla?" — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Al pulsar en cualquier película (póster o botón *"🎬 Ver detalles y tráiler"*), abre un `<dialog>` nativo moderno y acogedor (`showModal()` + `closedby="any"` con respaldo para Safari y bloqueo de scroll por CSS) que muestra sinopsis completa, duración, géneros, plataformas de streaming en España (`/movie/{id}/watch/providers`), tráiler embebido de YouTube (`/movie/{id}/videos` con respaldo en inglés) y botones para **"✨ Dame otra parecida"** y **"👁️ Ya la vi"**. Además, añade el botón **"🔄 Ver otro lote de películas"** para navegar por más páginas de TMDB.

---

### ✅ Fase 5: Toques Mágicos y Publicación — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Añade la caja opcional de **Toques Mágicos** dentro de la receta (*⏱️ Tiempo disponible*, *🧠 Nivel de energía mental* y *👥 ¿Con quién la ves?*) conectados en vivo a TMDB (`with_runtime.gte` / `with_runtime.lte` y ajuste inteligente de géneros), crea **"💊 Mi Botiquín de Películas"** con persistencia en `localStorage` (botón rápido en la cabecera, guardado desde la cartelera o desde el modal de detalles, etiqueta del puente emocional y notificaciones toast accesibles con `popover="manual"`), y deja la web lista para publicarse gratis en internet (ej. Netlify Drop o GitHub Pages).

---

### ✅ Fase 6: Modo Cine Nocturno — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Añade un botón compacto (`🌙 Modo noche` / `☀️ Modo día`) en la barra superior junto a *Mi Botiquín*, aplica una paleta oscura cálida ("sofá y manta", sin negro puro agresivo) con colores emocionales en modo luz tenue usando `color-scheme` y `light-dark()`, respeta la preferencia del sistema la primera vez, evita parpadeos al cargar y guarda la elección del usuario en `localStorage` (sincronizada entre pestañas).

---

### ✅ Fase 7: Películas y Series — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Añade un selector rápido (**🎬 Películas** | **📺 Series** | **✨ Todo**) en la cabecera, adapta el Traductor Emocional y los *Toques Mágicos* a los géneros y endpoints de TV de TMDB (`/3/discover/tv`, `/3/tv/{id}`), combina e intercala películas y series en modo *Todo*, muestra temporadas y episodios en tarjetas y modal de detalles, y etiqueta los elementos guardados en *Mi Botiquín* y en *Títulos vistos* como película o serie sin colisiones de ID.

---

### ✅ Fase 8: Versión Móvil y Publicación en Netlify — COMPLETADA
- **Archivos actualizados / creados:** `index.html`, `styles.css`, `manifest.webmanifest`, `icon.svg`, `.gitignore`
- **Qué hace:** Adapta toda la web a pantallas móviles (`360px–430px`) con cabecera ordenada, selector de formato en 3 columnas iguales, cuadrícula emocional de 2 columnas, tamaños táctiles cómodos (`44px`), ventana modal respetando `dvh` y `safe-area-inset`, añade manifiesto PWA (`manifest.webmanifest`) e icono (`icon.svg`) para *"Añadir a pantalla de inicio"*, y publica la web en Netlify (`https://el-plan-diario.netlify.app`).

---

### ✅ Fase 9: Botón superior de «Filtros opcionales» — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Añade el botón compacto **«🪄 Filtros opcionales»** en la barra superior (junto a *Mi Botiquín* y *Modo noche*) con contador dinámico de filtros activos, retira la caja fija de *Toques Mágicos* de dentro de la tarjeta de receta para liberar espacio vertical y la muestra dentro de una ventana modal `<dialog>` accesible (`commandfor`/`command` con polyfill condicional y `closedby="any"` con respaldo para Safari), conservando intacta la conexión con TMDB, el botón de limpiar filtros, el *Modo noche* y el diseño móvil (`390×844`), y republica la actualización en **Netlify** (`https://el-plan-diario.netlify.app`).

---

### ✅ Fase 10: Corrección de errores críticos (Contraste Modo Noche y Proxy seguro TMDB) — COMPLETADA
- **Archivos actualizados / creados:** `styles.css`, `app.js`, `netlify/functions/tmdb.mjs`, `netlify.toml`
- **Qué hace:** Define los tokens de contraste `--on-accent-light` (`#ffffff`) y `--on-accent-dark` (`#191622`) con `light-dark()` y respaldos para que todos los botones principales, selector de formato y chips activos tengan texto oscuro legible sobre los acentos luminosos en Modo Noche; oculta `.tmdb-key-box[hidden]` correctamente; retira la API Key pública de `app.js` y crea la Netlify Function `netlify/functions/tmdb.mjs` (`/api/tmdb`) leyendo `TMDB_API_KEY` desde el entorno de Netlify; bloquea el acceso estático a `/netlify/*` en `netlify.toml` y republica la web en **Netlify** (`https://el-plan-diario.netlify.app`).

---

### ✅ Fase 11: Botón «📤 Compartir plan» (WhatsApp / Copiar) — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Añade el botón **«📤 Compartir plan»** (`#dialog-share-btn`) en `.movie-dialog-footer` dentro de la ficha modal de detalles; construye un mensaje acogedor con título y año, nota de TMDB, plataformas disponibles en España, puente emocional activo y enlace a `https://el-plan-diario.netlify.app`; usa `navigator.share` en móviles (ignorando `AbortError` al cancelar) y respaldo automático al portapapeles (`navigator.clipboard.writeText` + `execCommand` seguro preservando foco) en escritorio con confirmación visual en el propio botón (`✅ ¡Plan copiado!`) y anuncio accesible, republicado en **Netlify** (`https://el-plan-diario.netlify.app`).

---

### ✅ Fase 12: Pulido de calidad, accesibilidad, SEO y móvil — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Corrige el mínimo de votos mostrado en la receta cuando está activo el modo **Series** (`parametrosTMDBTv.vote_count_gte`), unifica las tarjetas de la cartelera y de *Mi Botiquín* en una función compartida `crearTarjetaBase()` eliminando código duplicado, envuelve los pósters clicables en un `<button type="button" class="movie-poster-btn">` accesible por teclado, añade metaetiquetas básicas de SEO y Open Graph (`description`, `og:*`, `twitter:*`), fija el pie del modal de *Filtros opcionales* (`position: sticky; bottom: 0`) para que el botón *«✓ Listo, aplicar filtros»* sea visible sin hacer scroll en móvil (`390×844`) y sustituye los textos internos de desarrollo ("Fase 9...") por textos de producto final.

---

### ✅ Fase 13: Experiencia Cine Premium (Esqueletos animados + Reparto y dirección) — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`, `netlify/functions/tmdb.mjs`
- **Qué hace:** Añade esqueletos de carga animados con brillo suave (`mostrarEsqueletosCartelera` en la cartelera principal y `mostrarEsqueletosModal` en la ficha modal, respetando `prefers-reduced-motion` y `aria-busy`), solicita `credits` junto a vídeos y plataformas en `append_to_response`, y muestra el nuevo bloque **«🎭 Reparto y dirección»** en la ficha modal con la dirección (o creación en series) y hasta 6 intérpretes principales con foto circular o inicial de respaldo, adaptado a Modo Día, Modo Cine Nocturno y móvil.

---

### ✅ Fase 14: «Deshacer» al vaciar Botiquín/Vistos y control de caja API Key — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Amplía `mostrarToast()` para admitir un botón de acción opcional (`.toast-action-btn`) con pausa automática al pasar el cursor o enfocar el toast; añade **«↩️ Deshacer»** al vaciar *Mi Botiquín* y al restaurar *Títulos vistos* para recuperar la lista con un clic; y marca `#tmdb-key-box` como `hidden` por defecto en `index.html` para evitar cualquier destello inicial en producción (Netlify).

---

### ✅ Fase 15: Botón «🎲 Sorpréndeme hoy» (1 clic) — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Añade el botón **«🎲 Sorpréndeme hoy»** (`#surprise-today-btn`) en la cabecera bajo el selector de formato (*Películas / Series / Todo*). Con 1 solo clic elige al azar un puente emocional acogedor de `PUENTES_SORPRESA_ACOGEDORES` (sin repetir el activo), marca las tarjetas del Paso 1 y Paso 2, despliega automáticamente la Receta Emocional, muestra un aviso *toast* con el puente elegido, consulta la cartelera en TMDB y abre directamente la ficha modal de 1 recomendación aleatoria lista para darle al play (dejando el resto de la cartelera detrás). Adaptado a Modo Cine Nocturno, móvil (`390×844`) y `prefers-reduced-motion`.

---

### ✅ Fase 16: Panel modal «💊 Mi Botiquín» — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Retira la sección fija `#botiquin-section` del final de la página y la convierte en un panel modal nativo `<dialog id="botiquin-dialog">` (`closedby="any"` con respaldo Safari y `commandfor`/`command`) que se abre directamente al pulsar **«💊 Mi Botiquín»** en la cabecera, mostrando todas las películas y series guardadas con cabecera, contador, botón de vaciar con *Deshacer* y pie fijo (`sticky`), adaptado a escritorio, Modo Cine Nocturno y móvil (`390×844`).


---

### ✅ Fase 17: Rediseño visual «Taquilla y Entrada de Cine Clásica» (local) — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Sustituye la estética pastel redondeada con emojis por un diseño artesanal de **taquilla y entrada de cine clásica** (papel prensa `#f4efe4`, tinta oscura `#1b1917`, bordes definidos con sombra seca desplazada, tipografía editorial `Fraunces` + `DM Sans` + `IBM Plex Mono`, códigos numerados `01–06` y `A–F` en las emociones, y **Modo Cine Nocturno 35mm** en carbón cálido `#141210` y ámbar). Mantiene intactas todas las funciones (Puente Emocional, Receta, TMDB, Películas/Series, Sorpréndeme hoy, Filtros y Mi Botiquín) y queda servido en local (`http://127.0.0.1:8080`) pendiente de revisión antes de publicar en Netlify.

---

### ✅ Fase 18: Menos texto y mayor legibilidad (local) — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:** Reduce drásticamente el texto en toda la página —eliminando las descripciones largas y códigos `01–06` / `A–F` de las 12 tarjetas de emociones, acortando subtítulos, pasos, resumen del puente y encabezados de receta— y mejora la legibilidad sustituyendo el fondo de puntos y las sombras negras duras por un fondo liso con degradado ambiental muy sutil, tarjetas blancas de alto contraste (`> 15:1` en día y `> 14:1` en noche), tipografía `DM Sans` sin mayúsculas forzadas y cuadrícula simétrica 3×2 en escritorio (2×3 en móvil). Probado en local (`http://127.0.0.1:8080`) pendiente de confirmación antes de publicar en Netlify.

---

### ✅ Fase 19: Filtro de plataformas de streaming y país (España / LATAM) — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js` (revisado `netlify/functions/tmdb.mjs`, que ya reenvía todos los parámetros de TMDB automáticamente).
- **Qué hace:** Añade dentro del modal **«Filtros opcionales»** (`#magic-filters-dialog`) un **selector de país** (`ES`, `MX`, `AR`, `CO`, `CL`, `PE`, `US`) y 11 chips multiselección de **«Mis plataformas»** (Netflix, Prime Video, Disney+, Max, Apple TV+, Movistar Plus+, Filmin, SkyShowtime, RTVE Play, Paramount+, Crunchyroll); guarda ambas preferencias en `localStorage` (`el_plan_diario_streaming_prefs`); envía `watch_region`, `with_watch_providers` (unidos por `|`) y `with_watch_monetization_types=flatrate|free|ads` a `/3/discover/movie` y `/3/discover/tv`; actualiza automáticamente *«¿Dónde verla?»* y *«Compartir plan»* al país elegido; y respeta Modo Día, Modo Cine Nocturno y móvil (`390×844`).

---

### ✅ Fase 20: Enlaces directos compartibles e imagen «Entrada de cine» — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:**
  1. **URLs directas (Deep linking):** Sincroniza automáticamente la barra de direcciones (`?de=...&a=...&tipo=...&peli=...`) y genera enlaces directos reales al pulsar *«Compartir plan»*. Al abrir ese enlace, la web selecciona automáticamente las emociones, despliega la receta, consulta la cartelera y abre directamente la ficha de la película/serie compartida.
  2. **Imagen «Entrada de cine» (`1080×1920`):** Añade el botón **«🎟️ Guardar entrada»** (`#dialog-ticket-btn`) dentro de la ficha modal para dibujar una entrada vertical estilo taquilla clásica en `<canvas>` (con póster o respaldo tipográfico si falla CORS, título, año, nota, puente emocional, plataformas y URL), compartible directamente en móvil (`navigator.share`) o descargable como PNG en escritorio, respetando Modo Día, Modo Cine Nocturno y móvil (`390×844`).

---

### ✅ Fase 21: SEO real para Google (`sitemap.xml`, `robots.txt`, Open Graph y accesos por emoción) — COMPLETADA
- **Archivos creados / actualizados:** `robots.txt`, `sitemap.xml`, `og-image.png`, `index.html`, `styles.css`, `app.js`, `servidor-local.mjs`
- **Qué hace:**
  1. Crea `robots.txt` (permitiendo la indexación pública y bloqueando `/api/`) y `sitemap.xml` apuntando a `https://el-plan-diario.netlify.app/` y a los 8 enlaces temáticos por estado de ánimo.
  2. Genera `og-image.png` (`1200×630`) con el diseño editorial de *El Plan Diario* y actualiza `og:image`, `twitter:card` (`summary_large_image`), `canonical` y `robots` en `index.html`.
  3. Añade datos estructurados **JSON-LD** (`WebApplication` + `FAQPage`) en `index.html` y una barra discreta de **accesos rápidos por estado de ánimo** en el pie de página (`footer.site-footer`) conectada en `app.js` con título de pestaña dinámico.
  4. Publica en **Netlify** (`https://el-plan-diario.netlify.app`) todas las mejoras acumuladas (Fases 17–21) y verifica producción.

---

## Plan de 14 Días para Lanzamiento y Publicidad (Fases 22 a 35)

> **Estrategia en 2 bloques:**
> - **Semana 1 (Días 1–7 · Fases 22–28):** Dejar la web técnicamente blindada, rápida, legal, medible y con enganche en 5 segundos para hacer un **primer lanzamiento suave al terminar el Día 7**.
> - **Semana 2 (Días 8–14 · Fases 29–35):** Mientras ya entran las primeras visitas reales y el SEO empieza a rodar, añadir funciones virales, pulir según datos reales y preparar la primera campaña publicitaria medible.

---

### ✅ Fase 22 (Día 1): Identidad coherente, iconos reales de app y página `404.html` — COMPLETADA
- **Archivos creados / actualizados:** `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `manifest.webmanifest`, `index.html`, `404.html`, `styles.css`
- **Qué hace:**
  1. Rediseña `icon.svg` con la estética de **Taquilla y Entrada de Cine Clásica** (papel crema `#f4efe4`, tinta oscura `#1b1917`, talón rojo editorial `#b83327` y proyección ámbar `#e5a344`) respetando la zona segura para iconos `maskable`.
  2. Genera los iconos PNG reales (`icon-192.png`, `icon-512.png` y `apple-touch-icon.png` de `180×180`), actualiza `manifest.webmanifest` (`background_color`, `theme_color` y entradas `any` y `maskable` separadas) y conecta los enlaces de iconos en `index.html`.
  3. Crea `404.html` con diseño de entrada de cine clásica, soporte automático para Modo Día / Modo Cine Nocturno y botón directo **«Volver a la cartelera»** cerrando las redirecciones de `netlify.toml`.

---

### ✅ Fase 23 (Día 2): Blindaje para tráfico real (caché CDN y seguridad) — COMPLETADA
- **Archivos actualizados:** `netlify/functions/tmdb.mjs`, `netlify.toml`, `app.js`, `styles.css`
- **Qué hace:**
  1. Activa caché CDN durable en `netlify/functions/tmdb.mjs` (`Netlify-CDN-Cache-Control` y `Cache-Control` con `stale-while-revalidate` diferenciados para `/discover/` y fichas de detalle, `Netlify-Vary` por parámetros de TMDB ignorando `utm_*`/`fbclid`, timeout de 10 s con respuestas `504`/`502` y `no-store` en errores).
  2. Añade `$schema` y cabeceras estándar de seguridad en `netlify.toml` (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security` y `Content-Security-Policy` compatible con Google Fonts, TMDB, YouTube y `<canvas>`).
  3. Añade `fetchConTimeout` (12 s), detección clara de errores de red/proxy/límite de peticiones y el botón accesible **«↻ Reintentar»** en la cartelera, la ficha modal y «Dame otra parecida» (`app.js` y `styles.css`).

---

### ✅ Fase 24 (Día 3): Enganche en 5 segundos: atajos rápidos y «El Plan del Día» — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:**
  1. Añade en la cabecera de la portada 4 **atajos rápidos de 1 clic** (*Agotado ➔ Reír*, *Estrés ➔ Abrazo*, *Aburrido ➔ Aventura* y *Curioso ➔ Misterio*) sincronizados con el estado activo (`aria-pressed`), que despliegan la receta y cargan la cartelera de inmediato (con desplazamiento horizontal suave y *scroll snap* en móvil sin desbordar la página).
  2. Crea el bloque compacto **«El Plan del Día»** (`#daily-plan-card`), que selecciona una combinación emocional y un título destacado determinista según la fecha actual (`Temporal.Now.plainDateISO()` con respaldo local `Date`), se enriquece en segundo plano con póster y nota real de TMDB cuando hay conexión, e incluye accesos directos a **«Ver ficha de hoy»** y **«Ver más de este plan»**.

---

### ✅ Fase 25 (Día 4): Vistas previas dinámicas al compartir y SEO real por emoción — COMPLETADA
- **Archivos creados / actualizados:** `netlify/edge-functions/og-dinamico.ts`, `netlify.toml`, `index.html`, `app.js`, `servidor-local.mjs`, `sitemap.xml`
- **Qué hace:**
  1. Crea la Netlify Edge Function `netlify/edge-functions/og-dinamico.ts` (declarada en `netlify.toml` para `/` y `/index.html`), que intercepta peticiones HTML con parámetros válidos (`?de=...&a=...`, `&tipo=...` y `&peli=...`) e inyecta `<title>`, `<meta name="description">`, `<link rel="canonical">` limpia (ignorando `utm_*`/`fbclid`) y etiquetas Open Graph / Twitter específicas del puente emocional o de la película/serie compartida (consultando TMDB con caché Edge + respaldo en catálogo local, y conservando intacta la portada base sin parámetros).
  2. Sincroniza el SEO dinámico en `app.js` al navegar entre emociones o abrir/cerrar fichas, actualiza las fechas de `sitemap.xml` y conecta la misma transformación en `servidor-local.mjs` para probarlo idéntico en local.

---

### ✅ Fase 26 (Día 5): Confianza y legalidad: Privacidad, Acerca de y Buzón de sugerencias — COMPLETADA
- **Archivos creados / actualizados:** `privacidad.html`, `sobre.html`, `index.html`, `styles.css`, `sitemap.xml`
- **Qué hace:**
  1. Crea `privacidad.html` en español claro explicando que no hay cuentas ni cookies publicitarias, qué se guarda localmente (`localStorage`), cómo funciona el proxy de TMDB (`/api/tmdb`), el formulario de sugerencias y la atribución legal a TMDB/JustWatch.
  2. Crea `sobre.html` explicando qué es *El Plan Diario* e incluye un formulario de **Contacto / Sugerencias** compatible con **Netlify Forms** (`data-netlify="true"` y honeypot `bot-field`, sin backend extra).
  3. Enlaza ambas páginas desde el pie de página de `index.html` (`nav.footer-legal-nav`), añade los estilos adaptativos (Día/Noche y móvil `390×844`) en `styles.css` e incluye ambas URLs en `sitemap.xml`.

---

### ✅ Fase 27 (Día 6): Analítica sin cookies y rastreo de campañas (`UTM`) — COMPLETADA
- **Archivos actualizados:** `index.html`, `app.js`, `privacidad.html`
- **Qué hace:**
  1. Deja preparado el snippet ligero **sin cookies ni banners** de GoatCounter en `index.html` (listo para descomentar con tu subdominio gratuito).
  2. Añade `capturarParametrosUTM()` (guardando `utm_source`, `utm_medium` y `utm_campaign` solo en `sessionStorage` durante la sesión) y `registrarEvento()` a prueba de bloqueadores de anuncios en `app.js`.
  3. Registra los 6 eventos clave anónimos: `puente-elegido`, `sorprendeme-hoy`, `atajo-rapido`, `abrir-ficha`, `compartir-plan` y `descargar-entrada`.
  4. Actualiza `privacidad.html` explicando con transparencia la analítica sin cookies y los parámetros `UTM` temporales.

---

### ✅ Fase 28 (Día 7): Limpieza final, auditoría móvil, Search Console y lanzamiento suave — COMPLETADA
- **Archivos actualizados:** `styles.css`, `app.js`, `index.html`, `netlify.toml` (y verificación en `http://127.0.0.1:8080` y `https://el-plan-diario.netlify.app`)
- **Qué hace:**
  1. Elimina 16 clases CSS heredadas sin uso de fases anteriores (`-142` líneas aprox.), añade `font-size-adjust: from-font` para estabilidad tipográfica (`visually-stable-font-fallbacks`), añade el enlace accesible **«Saltar al contenido»** (`#contenido-principal`) corrigiendo `.visually-hidden:where(:not(:focus-within, :active))` y optimiza carga/decodificación asíncrona de pósters y logos (`decoding="async"`, `loading="lazy"`, `alt=""` en logos decorativos).
  2. Corrige `netlify.toml` (`method = ["GET"]` en las Edge Functions en lugar de `["GET", "HEAD"]`, que `netlify-cli` rechazaba como inválido).
  3. Verifica en escritorio (`1280×800`), móvil (`390×844`) y móvil estrecho (`360×740`) en Modo Día y Modo Noche 35mm sin desbordamiento horizontal ni errores JS, sube los cambios a GitHub y deja lista la guía para **Google Search Console** y el **primer lanzamiento suave**.

---

### ✅ Fase 29 (Día 8): Función viral: «Modo 2 personas / En pareja» — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:**
  1. Añade el selector discreto **«Plan para 2 personas / En pareja»** (`<input type="checkbox" switch>` con polyfill condicional `input-switch-polyfill`) y el panel de turno **Persona 1 / Persona 2** justo sobre el Paso 1, mostrando insignias `P1`, `P2` y `1+2` en las tarjetas de emociones.
  2. Calcula en `app.js` (`construirRecetaPareja` + `PUNTOS_MEDIOS_DESTINOS`) un **Puente Punto Medio** equilibrado para las 15 combinaciones de destinos (más coincidencia directa), evitando conflictos entre géneros ideales y evitados, y explicando en 1 frase por qué es buena idea para los dos.
  3. Sincroniza y permite compartir el plan doble con enlace directo (`?modo=pareja&p1de=...&p1a=...&p2de=...&p2a=...`) mediante el botón **«Compartir plan doble»**, la ficha de detalles y la imagen *Entrada de cine*, verificado en Modo Día, Modo Cine Nocturno y móvil (`390×844`).

---

### ✅ Fase 30 (Día 9): Recomendaciones más finas: «Joyas ocultas» y filtro por época + «El Plan del Día» destacado — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`, `netlify/functions/tmdb.mjs`
- **Qué hace:**
  1. Añade dentro del modal **«Filtros opcionales»** un selector de **Época** (*Cualquiera*, *Recientes (2018+)*, *2000–2017*, *Clásicos (antes del 2000)*) conectado a `primary_release_date` (películas) y `first_air_date` (series) en TMDB, tanto en modo individual como en modo pareja.
  2. Añade el interruptor nativo **«Solo joyas ocultas»** (`<input type="checkbox" switch>`) que prioriza títulos con nota alta y volumen de votos acotado (`vote_count.lte` y `vote_average.desc`), actualizando la caché `Netlify-Vary` en `netlify/functions/tmdb.mjs` y el contador/limpieza de filtros activos.
  3. Rediseña y destaca **«El Plan del Día»** en portada con marco editorial acentuado, título más grande y póster clicable en alta nitidez (`w342`/`w500`, `188×281px` en escritorio y centrado en móvil) que abre directamente la ficha de la película del día.

---

### ✅ Fase 31 (Día 10): «Entrada de cine» optimizada para Stories, Reels y WhatsApp — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:**
  1. Convierte **«🎟️ Guardar entrada»** en un panel desplegable nativo (`popover="auto"` con `commandfor`/`command` y anclaje CSS progresivo) para elegir entre **Vertical (`1080×1920`, 9:16)** para Stories/Reels/TikTok y **Cuadrado (`1080×1080`, 1:1)** para WhatsApp, X o feed, además de la casilla opcional **«Incluir QR discreto en el pie»**.
  2. Añade en el pie de ambas entradas en `<canvas>` la marca editorial limpia de *El Plan Diario*, el enlace corto legible (`el-plan-diario.netlify.app`), el número de sesión y un código **QR real 100 % escaneable** generado en JavaScript puro (o código de barras minimalista si se desactiva el QR), respetando Modo Día y Modo Cine Nocturno 35mm.
  3. Corrige la carga del póster (`CONFIG_TMDB.urlBasePoster`) y el recorte limpio con puntos suspensivos (`…`), verificado visualmente en los 4 PNG (Vertical/Cuadrado × Día/Noche) y en móvil (`390×844`).

---

### ✅ Fase 32 (Día 11): «Mi Botiquín» nivel pro: filtros, respaldo y compartir lista — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:**
  1. Añade pestañas accesibles de filtro rápido (**Todo**, **Películas**, **Series**) con contadores dinámicos dentro de *Mi Botiquín* (`focusgroup="tablist nomemory"` + polyfill condicional y navegación por flechas), visibles automáticamente cuando hay títulos guardados.
  2. Añade una barra discreta de herramientas con **Exportar respaldo** (descarga `.json` ligero con fecha) e **Importar respaldo** (valida, sanea y combina sin duplicar títulos al cambiar de móvil o navegador).
  3. Añade **«🔗 Compartir mi lista»** generando un enlace compacto (`?botiquin=m550,t1396,...`) que al abrirse muestra la vista previa **«Lista compartida contigo»** con carga real desde TMDB y botones para guardar títulos sueltos o añadir toda la lista sin sobrescribir tu propio Botiquín.

---

### ✅ Fase 33 (Día 12): App instalable completa (Service Worker y aviso offline) — COMPLETADA
- **Archivos creados / actualizados:** `sw.js`, `offline.html`, `index.html`, `styles.css`, `app.js`, `netlify.toml`
- **Qué hace:**
  1. Crea y registra el Service Worker ligero `sw.js` (`el-plan-diario-v1`) con precaché de la interfaz (`index.html`, `offline.html`, `styles.css`, `app.js`, `manifest.webmanifest` e iconos), estrategia *network-first* para archivos estáticos locales y exclusión estricta de `/api/` y dominios externos para mantener TMDB siempre fresco.
  2. Crea `offline.html` con diseño de entrada de cine clásica (respetando Modo Día y Modo Cine Nocturno 35mm, con botones *«Reintentar»* e *«Ir a la portada»* y recarga automática al volver la conexión) y añade el aviso discreto de instalación (`#install-app-banner`) activado solo cuando el navegador dispara `beforeinstallprompt` y recordando el descarte en `localStorage`.
  3. Añade `Cache-Control: no-cache, no-store, must-revalidate` para `/sw.js` y `worker-src 'self'` en la CSP de `netlify.toml`.

---

### ✅ Fase 34 (Día 13): Dominio propio (opcional) y ajustes guiados por datos reales — COMPLETADA
- **Archivos actualizados:** `app.js`, `index.html`, `sitemap.xml`, `sw.js`
- **Qué hace:**
  1. Mantiene `https://el-plan-diario.netlify.app` sin dominio propio por ahora y aplica 3 mejoras concretas de calidad tras auditar UX, SEO y PWA: protección **IME-safe** (`isComposing` / `keyCode === 229`) en el envío con `Enter` de `app.js`, ampliación del **JSON-LD `FAQPage`** en `index.html` con el *Modo 2 personas / En pareja* y actualización de `<lastmod>` (`2026-12-22`) en `sitemap.xml`, más incremento de caché del Service Worker (`el-plan-diario-v2` en `sw.js`) para renovar los archivos en apps instaladas.
  2. Verificado en local (`http://127.0.0.1:8080`) y producción (`https://el-plan-diario.netlify.app`) sin errores JS y subido a GitHub (`main`) para despliegue automático en Netlify.

---

### ✅ Fase 35 (Día 14): Kit de lanzamiento y primer test publicitario medible — COMPLETADA
- **Archivos creados / actualizados:** `KIT_LANZAMIENTO.md`, `PLAN_DE_FASES.md`
- **Qué hace:**
  1. Crea `KIT_LANZAMIENTO.md` con un **Paso 0** para activar GoatCounter en 1 línea antes de promocionar, **3 guiones cortos de 20–30 segundos** listos para grabar en TikTok, Reels y YouTube Shorts (*Modo 2 personas / En pareja*, *Entrada de cine con QR* y *Atajos rápidos / Sorpréndeme hoy*), y textos naturales para comunidades (Reddit, X/Twitter, WhatsApp y Telegram).
  2. Incluye una tabla con **13 enlaces `UTM` ya construidos** (combinando portada, `?modo=pareja` y puentes emocionales) y una guía paso a paso para lanzar el primer test publicitario pequeño (9–15 € en 3 días) con semáforo de métricas (CTR, CPC, `puente-elegido`, `abrir-ficha` y viralidad).
  3. Verificados en vivo los enlaces `UTM` en local (`http://127.0.0.1:8080`) y producción (`https://el-plan-diario.netlify.app`) confirmando HTTP 200, cero errores JS, activación automática de Modo 2 personas, carga real de 12 películas de TMDB y `canonical` limpio sin `utm_*`.

---

## Plan de Publicidad Orgánica Anónima y Coste 0 € (TikTok FYP & Instagram Reels — Fases 36 a 39)

> **Reglas de este bloque:**
> - **100 % anónimo:** sin salir en cámara ni usar tu voz real.
> - **Coste 0 €:** sin anuncios pagados ni herramientas con suscripción o marcas de agua.
> - **Cero edición manual pesada:** sin tener que editar a mano en YouTube ni en editores complejos.
> - **Web pública siempre ligera:** todo el software de vídeo y audio vivirá únicamente en la carpeta privada `estudio-videos/` en tu PC local (ignorada en `.gitignore` para archivos pesados y bloqueada con `404` en `netlify.toml`), manteniendo la web pública rápida y limpia en Netlify.

---

### ✅ Fase 36: Termómetro rápido de opinión en la web (1 clic + comentario) — COMPLETADA
- **Archivos actualizados:** `index.html`, `styles.css`, `app.js`
- **Qué hace:**
  1. Debajo de `#movies-batch-actions` dentro de `#movies-section` (visible tras cargar recomendaciones reales o *Sorpréndeme hoy*), añade una tarjeta discreta y acogedora (`#quick-feedback-card`) con diseño de taquilla clásica (compatible con Modo Día, Modo Cine Nocturno 35mm y móvil `390×844`):
     - Pregunta corta: **«¿Acertamos con tu plan de hoy?»**
     - 3 botones accesibles de reacción en 1 clic: **«🎯 Clavado»** (`clavado`), **«🤔 Normal»** (`normal`) y **«😕 No encaja»** (`no_encaja`).
  2. Al pulsar cualquiera de los 3 botones:
     - Registra al instante un evento anónimo en GoatCounter (`registrarEvento("opinion-plan", ...)` incluyendo la reacción, el puente o modo pareja activo y el `utm_campaign`/`utm_source` de la visita si viene de TikTok/Instagram).
     - Despliega suavemente dentro de la misma tarjeta un formulario estático real de **Netlify Forms** (`name="opinion-rapida"`, `data-netlify="true"`, `netlify-honeypot="bot-field"` declarado en `index.html` para que Netlify lo detecte al desplegar) con campos ocultos (`reaccion`, `puente`, `origen_utm`), un campo opcional de 1 línea (`comentario`, `maxlength="280"`, placeholder *«¿Qué te gustó o qué mejorarías? (opcional)»*) y botón *«Enviar opinión»* por `fetch("/", ...)` sin recargar la página (enviando también el voto inicial silenciosamente o al confirmar, evitando duplicados por sesión/puente y mostrando un agradecimiento cálido: *«¡Gracias! Tu opinión nos ayuda a afinar la cartelera.»*).
  3. Ejecuta `modern-web-guidance` al inicio de la fase, verifica en vivo en `http://127.0.0.1:8080` con el subagente `browser` (`Model: "flash"`) en escritorio, móvil y Modo Noche, y sube los cambios a GitHub (`git push origin main`).

---

### ✅ Fase 37: Estudio Local Anónimo (Parte 1): Locutor con voces naturales y tiempos — COMPLETADA
- **Archivos creados / actualizados:** `estudio-videos/package.json`, `estudio-videos/servidor-estudio.mjs`, `estudio-videos/index.html`, `estudio-videos/estudio.css`, `estudio-videos/estudio.js`, `abrir-estudio.bat`, `.gitignore`, `netlify.toml`
- **Qué hace:**
  1. Blinda `.gitignore` (`estudio-videos/node_modules/`, `estudio-videos/entradas/`, `estudio-videos/salidas/`, `*.mp4`, `*.mov`, `*.webm`, `*.mp3`, `*.srt`, `*.vtt`) y `netlify.toml` (`404` forzado en `/estudio-videos` y `/estudio-videos/*`) para no subir jamás archivos pesados ni personales a GitHub o Netlify.
  2. Crea en `estudio-videos/` una app local privada en Node.js (`http://127.0.0.1:8090`, arrancada con doble clic en `abrir-estudio.bat`) conectada a **49 voces neuronales gratuitas en español y multilingües conversacionales** con `msedge-tts` (destacando *Ximena*, *Brian Multilingüe*, *Emma Multilingüe*, *Tomás*, *Salomé*, etc.), buscador rápido, control de **ritmo** (`+5%` por defecto) y **timbre/matiz** (`-3Hz` por defecto), más botón **«🔊 Probar voz (3 s)»** sin guardar basura en disco.
  3. Incluye 4 guiones precargados con interruptor **«🗣️ Modo Amigo / Historia real» vs «⚡ Modo Directo»** (guía visual anónima, cartel-gancho, enlace `UTM` y sugerencia opcional de plano recurso 9:16 para **DJI Osmo 4P**), editor con contador de tiempo en vivo y aviso automático si pasa de **25 s**, reproductor `<audio>` con vista previa de subtítulo móvil sincronizada, lista interactiva de bloques cortos de **3–6 palabras** con puntuación española conservada y descarga en 1 clic de `.mp3` + `.srt`.

---

### ✅ Fase 38: Estudio Local Anónimo (Parte 2): Auto-Editor de pantalla a MP4 9:16 — COMPLETADA
- **Archivos actualizados:** `abrir-estudio.bat`, `estudio-videos/package.json`, `estudio-videos/package-lock.json`, `estudio-videos/servidor-estudio.mjs`, `estudio-videos/index.html`, `estudio-videos/estudio.css`, `estudio-videos/estudio.js`, `servidor-local.mjs`
- **Qué hace:**
  1. Integra `ffmpeg-static` localmente dentro de `estudio-videos/` (cero instalación manual en Windows) para procesar cualquier grabación de pantalla del móvil (`.mp4`, `.mov`, `.webm`) arrastrada a la página del Estudio.
  2. Al pulsar **«✨ Montar y mejorar vídeo»**, ejecuta automáticamente el pipeline completo de edición:
     - **Limpieza visual:** opción activada por defecto para recortar el margen superior de la barra de estado del móvil (batería, hora y notificaciones) y recorte fácil de inicio/fin.
     - **Ritmo ágil:** opción para ajustar automáticamente la velocidad del vídeo para cuadrar con la duración de la locución (o acelerar ligeramente pausas lentas `1.1x–1.35x`) sin deformar la imagen.
     - **Encuadre editorial `1080×1920` (9:16):** fondo cálido estilo *El Plan Diario* (Modo Cine Nocturno `#141210` o Crema `#f4efe4`), cartel superior fijo con la **frase-gancho** del vídeo (ej. *«¿40 min eligiendo peli?»*), vídeo centrado con bordes limpios y sello inferior discreto `el-plan-diario.netlify.app` respetando las zonas seguras de botones de TikTok e Instagram Reels.
     - **Subtítulos automáticos quemados + mezcla de audio:** subtítulos grandes de alto contraste sincronizados automáticamente con cada frase de la voz generada en la Fase 37, nivelación de volumen (`loudnorm`) y pista ambiental suave opcional libre de derechos incluida localmente.
  3. Muestra la vista previa del `.mp4` terminado en la propia pantalla y ofrece botón para abrir la carpeta `estudio-videos/salidas/` o descargarlo listo para subir a TikTok y Reels sin tocar editores externos.
  4. Pruebas realizadas con MP4, MOV y WebM, recorte y velocidad, locución neuronal, subtítulos quemados y ambiente opcional. Chrome reprodujo el MP4 vertical y comprobó el enlace de descarga. La portada local cargó y el servidor actualizado devolvió 404 para el Estudio.

---

### ⏳ Fase 39: Plan Maestro FYP de 14 Días, 10 Guiones Precargados y Carruseles — SIGUIENTE
- **Archivos a crear / actualizar:** `PLAN_PUBLICIDAD_FYP.md`, `estudio-videos/guiones-fyp.mjs` (o catálogo en `estudio.js`)
- **Qué hace:**
  1. Precarga en el Auto-Editor **10 guiones cortos (15–22 s)** diseñados específicamente para retención en el *For You Page* (gancho en los primeros 2 segundos, demostración visual concreta y cierre con pregunta de debate), cubriendo ángulos distintos: *pelea de pareja eligiendo peli*, *cansancio extremo post-trabajo*, *joyas ocultas que no salen en portada de Netflix*, *entrada de cine con QR para invitar por WhatsApp*, *domingo de lluvia sofá y manta*, *misterio que engancha en 10 min*, etc.
  2. Crea `PLAN_PUBLICIDAD_FYP.md` en lenguaje sencillo paso a paso con:
     - Configuración completa del perfil 100 % anónimo en **TikTok** e **Instagram** (nombre de usuario sugerido, avatar usando `icon-512.png`, bio de 2 líneas y enlaces `UTM` exactos para distinguir tráfico de TikTok vs Instagram en GoatCounter).
     - **Pack de 4 Carruseles sin vídeo (Photo Mode de TikTok + Carrusel de Instagram)** usando directamente las imágenes `1080×1920` / `1080×1080` del botón **«🎟️ Guardar entrada»** de la web (formato de altísimo alcance orgánico en cuentas nuevas).
     - **Guía de comentarios-gancho:** qué comentario fijar debajo de cada publicación para provocar respuestas reales (que disparan el algoritmo y te dicen qué opina la gente) y rutina de 10 minutos cada 3 días para revisar juntos **Comentarios + GoatCounter + Termómetro Netlify Forms**.
