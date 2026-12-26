/* ==========================================================================
   EL PLAN DIARIO — SERVICE WORKER LIGERO (FASE 33)
   Cachea los archivos básicos de la interfaz para que la app cargue rápido
   y muestre una pantalla cuidada (offline.html) si te quedas sin internet.
   Nunca cachea /api/tmdb para no servir datos antiguos de la cartelera.
   ========================================================================== */

// AQUÍ PUEDES SUBIR LA VERSIÓN (ej. v2) SI QUIERES FORZAR LIMPIEZA DE CACHÉ
const NOMBRE_CACHE = "el-plan-diario-v4";

// Archivos esenciales de la interfaz que se guardan al instalar el Service Worker
const ARCHIVOS_INTERFAZ = [
  "./",
  "./index.html",
  "./offline.html",
  "./styles.css",
  "./recetas.js",
  "./cartelera.js",
  "./app.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

// 1. INSTALACIÓN: guardamos los archivos básicos de la interfaz en caché
self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches
      .open(NOMBRE_CACHE)
      .then((cache) => cache.addAll(ARCHIVOS_INTERFAZ))
      .then(() => self.skipWaiting())
  );
});

// 2. ACTIVACIÓN: borramos cachés antiguas de versiones anteriores
self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nombres) =>
        Promise.all(
          nombres
            .filter((nombre) => nombre !== NOMBRE_CACHE)
            .map((nombre) => caches.delete(nombre))
        )
      )
      .then(() => self.clients.claim())
  );
});

// 3. PETICIONES DE RED:
//    - Nunca tocamos /api/tmdb ni dominios externos (TMDB, YouTube, analítica)
//    - Estrategia network-first para HTML, CSS, JS e iconos locales
//    - Si el usuario navega sin conexión, mostramos offline.html
self.addEventListener("fetch", (evento) => {
  const { request } = evento;

  // Solo gestionamos peticiones GET
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Ignoramos otros orígenes (TMDB, Google Fonts, YouTube, polyfills)
  if (url.origin !== self.location.origin) return;

  // Nunca cacheamos el proxy de TMDB ni llamadas a /api/ para mantener datos frescos
  if (url.pathname.startsWith("/api/")) return;

  // Navegación entre páginas (ej. abrir la web o recargar sin conexión)
  if (request.mode === "navigate") {
    evento.respondWith(
      fetch(request)
        .then((respuesta) => {
          // Guardamos en caché solo la portada limpia si la respuesta es correcta
          if (respuesta && respuesta.ok && (url.pathname === "/" || url.pathname === "/index.html") && !url.search) {
            const copia = respuesta.clone();
            caches.open(NOMBRE_CACHE).then((cache) => cache.put("./index.html", copia)).catch(() => {});
          }
          return respuesta;
        })
        .catch(() => caches.match("./offline.html"))
    );
    return;
  }

  // Archivos estáticos de la interfaz (styles.css, app.js, iconos, manifest):
  // Network-first: intenta siempre la versión más reciente y usa la caché si no hay red
  evento.respondWith(
    fetch(request)
      .then((respuesta) => {
        if (respuesta && respuesta.ok && respuesta.type === "basic") {
          const copia = respuesta.clone();
          caches.open(NOMBRE_CACHE).then((cache) => cache.put(request, copia)).catch(() => {});
        }
        return respuesta;
      })
      .catch(() => caches.match(request))
  );
});
