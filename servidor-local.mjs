/* ==========================================================================
   EL PLAN DIARIO — SERVIDOR LOCAL PARA TU ORDENADOR (servidor-local.mjs)
   ==========================================================================
   Sirve tu página web desde tu propio ordenador en http://127.0.0.1:8080
   y también incluye el puente seguro /api/tmdb para que tus amigos vean
   películas reales si guardas tu llave en un archivo .env (opcional).
   ========================================================================== */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  extraerParametrosPlan,
  consultarDetalleTmdbParaOg,
  construirMetadatosSeo,
  inyectarMetadatosEnHtml
} from "./netlify/edge-functions/og-dinamico.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUERTO = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || "127.0.0.1";

const TMDB_API_BASE = "https://api.themoviedb.org/3";
const RUTAS_TMDB_PERMITIDAS =
  /^\/(discover\/(movie|tv)|(movie|tv)\/[1-9]\d{0,9}(\/(videos|recommendations|similar|credits))?)$/;

const TIMEOUT_TMDB_LOCAL_MS = 10000;

const PARAMETROS_TMDB_PERMITIDOS = new Set([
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

const APPEND_TMDB_PERMITIDOS = new Set([
  "videos,watch/providers,credits",
  "videos,watch/providers"
]);

const CABECERAS_SEGURIDAD_LOCAL = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY"
};

/* Tipos de archivo permitidos para servir públicamente */
const TIPOS_MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

/* Archivos privados que NUNCA se entregan a visitantes externos (en minúsculas para Windows) */
const ARCHIVOS_BLOQUEADOS = new Set([
  ".env",
  ".gitignore",
  "netlify.toml",
  "servidor-local.mjs",
  "iniciar-servidor.bat",
  "abrir-servidor-publico.bat",
  "agents.md",
  "plan_de_fases.md"
]);

/**
 * Lee TMDB_API_KEY desde variables de entorno o desde un archivo local .env
 * (si el usuario crea uno con: TMDB_API_KEY=tu_clave_aqui).
 */
function leerClaveTmdb() {
  if (process.env.TMDB_API_KEY?.trim()) {
    return process.env.TMDB_API_KEY.trim();
  }
  const rutaEnv = path.join(__dirname, ".env");
  if (!fs.existsSync(rutaEnv)) return "";
  try {
    const lineas = fs.readFileSync(rutaEnv, "utf8").split(/\r?\n/);
    for (const linea of lineas) {
      const limpia = linea.trim();
      if (!limpia || limpia.startsWith("#")) continue;
      const idx = limpia.indexOf("=");
      if (idx === -1) continue;
      const clave = limpia.slice(0, idx).trim();
      const valor = limpia.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
      if (clave === "TMDB_API_KEY" && valor) return valor;
    }
  } catch {
    return "";
  }
  return "";
}

/**
 * Puente local /api/tmdb (igual que la función de Netlify, pero en tu PC).
 */
async function manejarProxyTmdb(req, res, urlEntrante) {
  const apiKey = leerClaveTmdb();
  if (!apiKey) {
    res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(
      JSON.stringify({
        error: "Falta configurar TMDB_API_KEY en el archivo .env de tu ordenador"
      })
    );
  }

  const rutaTmdb = (urlEntrante.searchParams.get("path") || "").trim();
  if (!RUTAS_TMDB_PERMITIDAS.test(rutaTmdb)) {
    res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ error: "Ruta TMDB no permitida" }));
  }

  const paramsTmdb = new URLSearchParams();
  for (const [clave, valor] of urlEntrante.searchParams.entries()) {
    if (!PARAMETROS_TMDB_PERMITIDOS.has(clave)) continue;
    if (clave === "include_adult") continue;
    if (clave === "append_to_response" && !APPEND_TMDB_PERMITIDOS.has(valor)) continue;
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
      signal: AbortSignal.timeout(TIMEOUT_TMDB_LOCAL_MS)
    });
    const texto = await respuestaTmdb.text();
    const cabeceras = {
      ...CABECERAS_SEGURIDAD_LOCAL,
      "Content-Type": "application/json; charset=utf-8"
    };
    if (respuestaTmdb.ok) {
      cabeceras["Cache-Control"] = "public, max-age=300";
    }
    res.writeHead(respuestaTmdb.status, cabeceras);
    res.end(texto);
  } catch (error) {
    const esTimeout = error?.name === "TimeoutError" || error?.name === "AbortError";
    res.writeHead(esTimeout ? 504 : 502, {
      ...CABECERAS_SEGURIDAD_LOCAL,
      "Content-Type": "application/json; charset=utf-8"
    });
    res.end(
      JSON.stringify({
        error: esTimeout
          ? "TMDB tardó demasiado en responder desde tu ordenador"
          : "No se pudo conectar con TMDB desde tu ordenador"
      })
    );
  }
}

const servidor = http.createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Método no permitido");
  }

  let urlEntrante;
  try {
    urlEntrante = new URL(req.url || "/", `http://${HOST}:${PUERTO}`);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Solicitud no válida");
  }

  // Ruta del puente TMDB
  if (urlEntrante.pathname === "/api/tmdb") {
    return manejarProxyTmdb(req, res, urlEntrante);
  }

  let rutaSolicitada;
  try {
    rutaSolicitada = decodeURIComponent(urlEntrante.pathname);
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Ruta no válida");
  }

  const relativa = rutaSolicitada === "/" ? "index.html" : rutaSolicitada.replace(/^\/+/, "");
  const relativaMin = relativa.toLowerCase();
  const primerSegmentoMin = path.normalize(relativaMin).split(path.sep)[0];

  // Bloqueamos carpetas ocultas, carpeta netlify/ y archivos privados (sin distinguir mayúsculas)
  if (
    primerSegmentoMin.startsWith(".") ||
    primerSegmentoMin === "netlify" ||
    primerSegmentoMin === "estudio-videos" ||
    ARCHIVOS_BLOQUEADOS.has(relativaMin) ||
    ARCHIVOS_BLOQUEADOS.has(path.basename(relativaMin))
  ) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("No encontrado");
  }

  const archivo = path.resolve(__dirname, relativa);
  if (archivo !== __dirname && !archivo.startsWith(__dirname + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Acceso denegado");
  }

  const ext = path.extname(archivo).toLowerCase();
  if (!TIPOS_MIME[ext]) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("No encontrado");
  }

  fs.readFile(archivo, async (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("No encontrado");
    }

    // Reutilizamos la misma lógica que la Edge Function en producción cuando hay ?de=...&a=...&peli=...
    if (relativa === "index.html") {
      const paramsSeo = extraerParametrosPlan(urlEntrante);
      if (paramsSeo.tieneParametrosSeo) {
        try {
          const detalleTmdb = paramsSeo.peli
            ? await consultarDetalleTmdbParaOg(
                paramsSeo.peli,
                paramsSeo.tipo === "tv" ? "tv" : "movie",
                leerClaveTmdb()
              )
            : null;
          const metadatos = construirMetadatosSeo(paramsSeo, detalleTmdb);
          const htmlFinal = inyectarMetadatosEnHtml(data.toString("utf8"), metadatos);
          res.writeHead(200, {
            ...CABECERAS_SEGURIDAD_LOCAL,
            "Content-Type": TIPOS_MIME[ext],
            "Cache-Control": "no-store"
          });
          if (req.method === "HEAD") {
            return res.end();
          }
          return res.end(htmlFinal);
        } catch {
          // Si falla la transformación local, servimos el index.html original sin bloquear la página
        }
      }
    }

    res.writeHead(200, {
      ...CABECERAS_SEGURIDAD_LOCAL,
      "Content-Type": TIPOS_MIME[ext],
      "Cache-Control": "no-store"
    });
    if (req.method === "HEAD") {
      return res.end();
    }
    res.end(data);
  });
});

servidor.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log(`El servidor ya estaba encendido en http://${HOST}:${PUERTO}`);
    process.exit(0);
  }
  console.error("Error al iniciar el servidor:", err.message);
  process.exit(1);
});

servidor.listen(PUERTO, HOST, () => {
  console.log(`El Plan Diario listo en http://${HOST}:${PUERTO}`);
  if (leerClaveTmdb()) {
    console.log("Puente /api/tmdb activo con tu archivo .env local.");
  } else {
    console.log("Aviso: si quieres que tus amigos busquen peliculas sin meter API Key, crea un archivo .env con TMDB_API_KEY=tu_clave");
  }
});
