// Función serverless de Netlify que actúa como puente seguro hacia la API de TMDB.
// Lee la clave secreta desde la variable de entorno TMDB_API_KEY sin exponerla al navegador.

const TMDB_API_BASE = "https://api.themoviedb.org/3";
const RUTAS_PERMITIDAS =
  /^\/(discover\/(movie|tv)|(movie|tv)\/[1-9]\d{0,9}(\/(videos|recommendations|similar|credits))?)$/;

// Lista blanca estricta de parámetros permitidos hacia TMDB (evita envenenamiento de caché y abuso)
const PARAMETROS_PERMITIDOS = new Set([
  "language",
  "sort_by",
  "include_adult",
  "with_genres",
  "without_genres",
  "without_keywords",
  "with_keywords",
  "vote_average.gte",
  "vote_count.gte",
  "vote_count.lte",
  "primary_release_date.gte",
  "primary_release_date.lte",
  "first_air_date.gte",
  "first_air_date.lte",
  "page",
  "with_runtime.gte",
  "with_runtime.lte",
  "watch_region",
  "with_watch_providers",
  "with_watch_monetization_types",
  "append_to_response"
]);

const APPEND_PERMITIDOS = new Set([
  "videos,watch/providers,credits",
  "videos,watch/providers"
]);

// Tiempo máximo de espera (en milisegundos) al consultar TMDB desde el servidor
const TIMEOUT_TMDB_MS = 10000;

// Parámetros exactos que cambian la respuesta de TMDB (ignora utm_*, fbclid, etc. en la caché)
const NETLIFY_VARY_QUERY =
  "query=path|language|sort_by|include_adult|with_genres|without_genres|without_keywords|with_keywords|vote_average.gte|vote_count.gte|vote_count.lte|primary_release_date.gte|primary_release_date.lte|first_air_date.gte|first_air_date.lte|page|with_runtime.gte|with_runtime.lte|watch_region|with_watch_providers|with_watch_monetization_types|append_to_response";

// AQUÍ PUEDES AJUSTAR LOS TIEMPOS DE CACHÉ EN NETLIFY CDN Y EN EL NAVEGADOR (EN SEGUNDOS)
const CACHE_DISCOVER = {
  cdn: "public, durable, max-age=900, stale-while-revalidate=3600",
  navegador: "public, max-age=300, stale-while-revalidate=600"
};

const CACHE_DETALLE = {
  cdn: "public, durable, max-age=3600, stale-while-revalidate=86400",
  navegador: "public, max-age=600, stale-while-revalidate=1800"
};

/**
 * Construye las cabeceras comunes de seguridad, caché y variación para todas las respuestas.
 */
function crearCabecerasBase(cacheDirectivas = null) {
  return {
    "Content-Type": "application/json; charset=utf-8",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Netlify-Vary": NETLIFY_VARY_QUERY,
    "Cache-Control": cacheDirectivas ? cacheDirectivas.navegador : "no-store",
    "Netlify-CDN-Cache-Control": cacheDirectivas ? cacheDirectivas.cdn : "no-store"
  };
}

export default async (req) => {
  // Bloqueo ligero de peticiones cross-site desde otros dominios
  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return Response.json(
      { error: "Origen no permitido" },
      { status: 403, headers: crearCabecerasBase(null) }
    );
  }

  const apiKey = Netlify.env.get("TMDB_API_KEY")?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "Falta configurar TMDB_API_KEY en Netlify" },
      { status: 500, headers: crearCabecerasBase(null) }
    );
  }

  const urlEntrante = new URL(req.url);
  const rutaTmdb = (urlEntrante.searchParams.get("path") || "").trim();

  if (!RUTAS_PERMITIDAS.test(rutaTmdb)) {
    return Response.json(
      { error: "Ruta TMDB no permitida" },
      { status: 400, headers: crearCabecerasBase(null) }
    );
  }

  // Reenviamos únicamente parámetros de nuestra lista blanca para proteger la caché y la API
  const paramsTmdb = new URLSearchParams();
  for (const [clave, valor] of urlEntrante.searchParams.entries()) {
    if (!PARAMETROS_PERMITIDOS.has(clave)) continue;
    if (clave === "include_adult") continue;
    if (clave === "append_to_response" && !APPEND_PERMITIDOS.has(valor)) continue;
    paramsTmdb.set(clave, valor.slice(0, 120));
  }
  if (rutaTmdb.startsWith("/discover/")) {
    paramsTmdb.set("include_adult", "false");
  }

  const esTokenBearer = apiKey.startsWith("eyJ") && apiKey.length > 60;
  const headers = { Accept: "application/json" };

  if (esTokenBearer) {
    headers.Authorization = `Bearer ${apiKey}`;
  } else {
    paramsTmdb.set("api_key", apiKey);
  }

  const queryString = paramsTmdb.toString();
  const urlDestino = queryString
    ? `${TMDB_API_BASE}${rutaTmdb}?${queryString}`
    : `${TMDB_API_BASE}${rutaTmdb}`;

  try {
    const respuestaTmdb = await fetch(urlDestino, {
      method: "GET",
      headers,
      signal: AbortSignal.timeout(TIMEOUT_TMDB_MS)
    });
    const texto = await respuestaTmdb.text();

    let cacheElegida = null;
    if (respuestaTmdb.ok) {
      cacheElegida = rutaTmdb.startsWith("/discover/") ? CACHE_DISCOVER : CACHE_DETALLE;
    }

    return new Response(texto, {
      status: respuestaTmdb.status,
      headers: crearCabecerasBase(cacheElegida)
    });
  } catch (error) {
    const esTimeout = error?.name === "TimeoutError" || error?.name === "AbortError";
    return Response.json(
      {
        error: esTimeout
          ? "TMDB tardó demasiado en responder desde el proxy"
          : "No se pudo conectar con TMDB desde el proxy"
      },
      {
        status: esTimeout ? 504 : 502,
        headers: crearCabecerasBase(null)
      }
    );
  }
};

export const config = {
  path: "/api/tmdb",
  method: ["GET"]
};
