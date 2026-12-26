/* ==========================================================================
   EL PLAN DIARIO — SERVIDOR LOCAL DEL ESTUDIO ANÓNIMO (servidor-estudio.mjs)
   ==========================================================================
   Este servidor funciona SOLO en tu ordenador (http://127.0.0.1:8090).
   Nunca se sube a Netlify ni expone tus audios o vídeos a internet.
   ========================================================================== */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ_PROYECTO = path.resolve(__dirname, "..");

/* --------------------------------------------------------------------------
   ZONA PERSONALIZABLE: Puerto, carpetas, voces y tamaño de subtítulos
   -------------------------------------------------------------------------- */
const HOST = "127.0.0.1";
const PUERTO = Number(process.env.ESTUDIO_PORT) || 8090;

const RUTA_ENTRADAS = path.join(__dirname, "entradas");
const RUTA_SALIDAS = path.join(__dirname, "salidas");

// Voces neuronales gratuitas en español (sin API Key)
const VOCES_PERMITIDAS = new Map([
  ["es-ES-AlvaroNeural", "Álvaro · España (Masculina cercana y cálida)"],
  ["es-ES-ElviraNeural", "Elvira · España (Femenina clara y natural)"],
  ["es-MX-JorgeNeural", "Jorge · México / LATAM (Masculina dinámica)"],
  ["es-MX-DaliaNeural", "Dalia · México / LATAM (Femenina cálida)"]
]);

const VOZ_POR_DEFECTO = "es-ES-AlvaroNeural";
const VELOCIDAD_POR_DEFECTO = "+10%";
const PALABRAS_SUBTITULO_POR_DEFECTO = 5;

// Creamos las carpetas privadas si todavía no existen
fs.mkdirSync(RUTA_ENTRADAS, { recursive: true });
fs.mkdirSync(RUTA_SALIDAS, { recursive: true });

const TIPOS_MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
  ".srt": "application/x-subrip; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

/**
 * Envía una respuesta JSON limpia.
 */
function responderJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

/**
 * Lee el cuerpo JSON de una petición POST con límite de tamaño seguro.
 */
function leerCuerpoJson(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    const trozos = [];
    let total = 0;

    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error("El texto enviado es demasiado grande."));
        req.destroy();
        return;
      }
      trozos.push(chunk);
    });

    req.on("end", () => {
      try {
        const texto = Buffer.concat(trozos).toString("utf8");
        resolve(texto ? JSON.parse(texto) : {});
      } catch {
        reject(new Error("Formato JSON no válido."));
      }
    });

    req.on("error", (err) => reject(err));
  });
}

/**
 * Valida la velocidad de locución entre -10% y +25% (formato "+10%").
 */
function normalizarVelocidad(valor) {
  if (typeof valor !== "string") return VELOCIDAD_POR_DEFECTO;
  const limpia = valor.trim();
  if (!/^[+-]\d{1,2}%$/.test(limpia)) return VELOCIDAD_POR_DEFECTO;
  const numero = Number.parseInt(limpia.slice(0, -1), 10);
  if (Number.isNaN(numero) || numero < -10 || numero > 25) {
    return VELOCIDAD_POR_DEFECTO;
  }
  return `${numero >= 0 ? "+" : ""}${numero}%`;
}

/**
 * Limpia marcado Markdown o saltos excesivos conservando signos españoles.
 */
function limpiarTextoParaLocucion(texto) {
  return String(texto || "")
    .replace(/[*_`~#>]/g, " ")
    .replace(/\r?\n+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/**
 * Normaliza una palabra para compararla sin tildes ni puntuación.
 */
function normalizarTokenComparacion(token) {
  return String(token || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ]/g, "");
}

/**
 * Formatea milisegundos al estándar SubRip (.srt): HH:MM:SS,mmm
 */
function formatearTiempoSrt(ms) {
  const seguro = Math.max(0, Math.round(ms));
  const horas = Math.floor(seguro / 3600000);
  const minutos = Math.floor((seguro % 3600000) / 60000);
  const segundos = Math.floor((seguro % 60000) / 1000);
  const milis = seguro % 1000;
  return (
    String(horas).padStart(2, "0") +
    ":" +
    String(minutos).padStart(2, "0") +
    ":" +
    String(segundos).padStart(2, "0") +
    "," +
    String(milis).padStart(3, "0")
  );
}

/**
 * Escapa caracteres XML antes de insertarlos en el SSML de MsEdgeTTS.
 */
function escaparXmlParaSsml(texto) {
  return String(texto || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Sintetiza audio y marcas WordBoundary usando MsEdgeTTS (Sec-MS-GEC v2)
 * con cierre seguro del WebSocket al terminar.
 */
async function sintetizarLocucionNeuronal(textoLimpio, voz, velocidad) {
  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 12000,
    synthesisTimeoutMs: 30000
  });

  try {
    await tts.setMetadata(voz, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, {
      wordBoundaryEnabled: true,
      sentenceBoundaryEnabled: false
    });

    const textoXml = escaparXmlParaSsml(textoLimpio);
    const { audioStream, metadataStream } = tts.toStream(textoXml, {
      rate: velocidad,
      volume: "+0%",
      pitch: "+0Hz"
    });

    const audioChunks = [];
    const wordBoundaries = [];

    await Promise.all([
      new Promise((resolve, reject) => {
        audioStream.on("data", (chunk) => audioChunks.push(Buffer.from(chunk)));
        audioStream.once("end", resolve);
        audioStream.once("close", resolve);
        audioStream.once("error", reject);
      }),
      new Promise((resolve, reject) => {
        if (!metadataStream) return resolve();
        metadataStream.on("data", (chunk) => {
          try {
            const parsed = JSON.parse(Buffer.from(chunk).toString("utf8"));
            const items = Array.isArray(parsed?.Metadata) ? parsed.Metadata : [];
            for (const item of items) {
              if (item?.Type === "WordBoundary" && item?.Data) {
                wordBoundaries.push({
                  offset: Number(item.Data.Offset) || 0,
                  duration: Number(item.Data.Duration) || 0,
                  text: String(item.Data.text?.Text || "")
                });
              }
            }
          } catch {}
        });
        metadataStream.once("end", resolve);
        metadataStream.once("close", resolve);
        metadataStream.once("error", reject);
      })
    ]);

    return {
      audioBuffer: Buffer.concat(audioChunks),
      wordBoundaries
    };
  } finally {
    try {
      tts.close();
    } catch {}
  }
}

/**
 * Alinea las marcas WordBoundary (en unidades de 100 ns) con los tokens reales
 * del guion (conservando tildes y puntuación española) y los agrupa en bloques
 * cortos de 3 a 6 palabras ideales para lectura rápida en móvil.
 */
function agruparSubtitulosFrasesCortas(textoOriginal, wordBoundaries, maxPalabras = 5) {
  const limitePalabras = Math.min(6, Math.max(4, Number(maxPalabras) || PALABRAS_SUBTITULO_POR_DEFECTO));
  const maxCaracteres = 38;

  if (!Array.isArray(wordBoundaries) || wordBoundaries.length === 0) {
    return { bloques: [], srt: "", duracionSegundos: 0 };
  }

  // Extraemos palabras visibles del texto original conservando signos pegados
  const tokensOriginales = String(textoOriginal || "")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length > 0 && /[a-zA-Z0-9áéíóúüñÁÉÍÓÚÜÑ]/.test(t));

  // Acoplamos secuencialmente cada marca WordBoundary con su token con puntuación
  const palabrasConTiempo = [];
  let cursorTexto = 0;

  for (const wb of wordBoundaries) {
    const textoWb = String(wb?.text || "").trim();
    if (!textoWb) continue;

    const normWb = normalizarTokenComparacion(textoWb);
    let textoVisible = textoWb;

    if (normWb && cursorTexto < tokensOriginales.length) {
      let encontradoEn = -1;
      const topeBusqueda = Math.min(tokensOriginales.length, cursorTexto + 4);
      for (let j = cursorTexto; j < topeBusqueda; j++) {
        const normOrig = normalizarTokenComparacion(tokensOriginales[j]);
        if (normOrig === normWb || (normWb.length >= 2 && normOrig.includes(normWb))) {
          encontradoEn = j;
          break;
        }
      }
      if (encontradoEn !== -1) {
        textoVisible = tokensOriginales[encontradoEn];
        cursorTexto = encontradoEn + 1;
      }
    }

    palabrasConTiempo.push({
      texto: textoVisible,
      offset: Number(wb.offset) || 0,
      duration: Number(wb.duration) || 0
    });
  }

  if (palabrasConTiempo.length === 0) {
    return { bloques: [], srt: "", duracionSegundos: 0 };
  }

  // Agrupamos en bloques cortos respetando puntuación y pausas naturales
  const grupos = [];
  let grupoActual = [];

  for (let i = 0; i < palabrasConTiempo.length; i++) {
    const palabra = palabrasConTiempo[i];
    grupoActual.push(palabra);

    const esUltima = i === palabrasConTiempo.length - 1;
    const textoAcumulado = grupoActual.map((p) => p.texto).join(" ");
    const terminaFuerte = /[.?!:…;]["»)]*$/.test(palabra.texto);
    const terminaComa = /[,]["»)]*$/.test(palabra.texto);

    let pausaMs = 0;
    if (!esUltima) {
      const finActualMs = (palabra.offset + palabra.duration) / 10000;
      const inicioSiguienteMs = palabrasConTiempo[i + 1].offset / 10000;
      pausaMs = inicioSiguienteMs - finActualMs;
    }

    const debeCerrar =
      esUltima ||
      grupoActual.length >= limitePalabras ||
      textoAcumulado.length >= maxCaracteres ||
      (terminaFuerte && grupoActual.length >= 2) ||
      (terminaComa && grupoActual.length >= 3) ||
      (pausaMs > 320 && grupoActual.length >= 2);

    if (debeCerrar) {
      grupos.push(grupoActual);
      grupoActual = [];
    }
  }

  // Evitamos bloques huérfanos de 1 sola palabra al final si el anterior cabe bien
  const gruposLimpios = [];
  for (const grupo of grupos) {
    if (
      grupo.length === 1 &&
      gruposLimpios.length > 0 &&
      gruposLimpios[gruposLimpios.length - 1].length <= Math.max(4, limitePalabras - 1)
    ) {
      gruposLimpios[gruposLimpios.length - 1].push(grupo[0]);
    } else {
      gruposLimpios.push(grupo);
    }
  }

  // Convertimos a bloques con tiempos en milisegundos sin solapamientos
  const bloques = gruposLimpios.map((grupo, indice) => {
    const primera = grupo[0];
    const ultima = grupo[grupo.length - 1];
    const inicioMs = Math.max(0, Math.round(primera.offset / 10000));
    const finMs = Math.max(inicioMs + 140, Math.round((ultima.offset + ultima.duration) / 10000));
    return {
      indice: indice + 1,
      inicioMs,
      finMs,
      inicioSrt: formatearTiempoSrt(inicioMs),
      finSrt: formatearTiempoSrt(finMs),
      texto: grupo.map((p) => p.texto).join(" ")
    };
  });

  for (let i = 0; i < bloques.length - 1; i++) {
    if (bloques[i].finMs > bloques[i + 1].inicioMs) {
      bloques[i].finMs = Math.max(bloques[i].inicioMs + 80, bloques[i + 1].inicioMs - 10);
      bloques[i].finSrt = formatearTiempoSrt(bloques[i].finMs);
    }
  }

  const srt = bloques
    .map((b) => `${b.indice}\n${b.inicioSrt} --> ${b.finSrt}\n${b.texto}\n`)
    .join("\n");

  const ultimoFinMs = bloques[bloques.length - 1]?.finMs || 0;
  const duracionSegundos = Number((ultimoFinMs / 1000).toFixed(1));

  return { bloques, srt, duracionSegundos };
}

/**
 * Construye una marca temporal legible para nombrar archivos en salidas/.
 */
function marcaTemporalArchivo() {
  const ahora = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${ahora.getFullYear()}${pad(ahora.getMonth() + 1)}${pad(ahora.getDate())}-` +
    `${pad(ahora.getHours())}${pad(ahora.getMinutes())}${pad(ahora.getSeconds())}`
  );
}

/**
 * Lista los últimos archivos de locución generados en salidas/.
 */
function listarRecientes() {
  try {
    const archivos = fs
      .readdirSync(RUTA_SALIDAS)
      .filter((nombre) => nombre.endsWith(".json"))
      .sort()
      .reverse()
      .slice(0, 8);

    return archivos
      .map((nombre) => {
        try {
          const meta = JSON.parse(fs.readFileSync(path.join(RUTA_SALIDAS, nombre), "utf8"));
          return {
            id: meta.id,
            fecha: meta.fecha,
            voz: meta.voz,
            velocidad: meta.velocidad,
            duracionSegundos: meta.duracionSegundos,
            archivoMp3: `${meta.id}.mp3`,
            archivoSrt: `${meta.id}.srt`
          };
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

/**
 * Sirve archivos de salidas/ con soporte de rangos HTTP para saltar de tiempo en <audio>.
 */
function servirArchivoSalida(req, res, urlEntrante) {
  const nombreSeguro = path.basename(decodeURIComponent(urlEntrante.pathname.slice("/salidas/".length)));
  if (!nombreSeguro || !/\.(mp3|srt|json)$/i.test(nombreSeguro)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Archivo no encontrado");
  }

  const rutaArchivo = path.join(RUTA_SALIDAS, nombreSeguro);
  if (!rutaArchivo.startsWith(RUTA_SALIDAS + path.sep) || !fs.existsSync(rutaArchivo)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Archivo no encontrado");
  }

  const ext = path.extname(nombreSeguro).toLowerCase();
  const mime = TIPOS_MIME[ext] || "application/octet-stream";
  const stat = fs.statSync(rutaArchivo);
  const forzarDescarga = urlEntrante.searchParams.get("descargar") === "1";

  const cabecerasBase = {
    "Content-Type": mime,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store"
  };

  if (forzarDescarga) {
    cabecerasBase["Content-Disposition"] = `attachment; filename="${nombreSeguro}"`;
  }

  const rango = req.headers.range;
  if (rango && !forzarDescarga) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rango);
    if (match) {
      const inicio = match[1] ? Number.parseInt(match[1], 10) : 0;
      const fin = match[2] ? Math.min(stat.size - 1, Number.parseInt(match[2], 10)) : stat.size - 1;
      if (inicio <= fin && inicio < stat.size) {
        res.writeHead(206, {
          ...cabecerasBase,
          "Content-Range": `bytes ${inicio}-${fin}/${stat.size}`,
          "Content-Length": fin - inicio + 1
        });
        return fs.createReadStream(rutaArchivo, { start: inicio, end: fin }).pipe(res);
      }
    }
  }

  res.writeHead(200, {
    ...cabecerasBase,
    "Content-Length": stat.size
  });
  if (req.method === "HEAD") return res.end();
  fs.createReadStream(rutaArchivo).pipe(res);
}

const servidor = http.createServer(async (req, res) => {
  let urlEntrante;
  try {
    urlEntrante = new URL(req.url || "/", `http://${HOST}:${PUERTO}`);
  } catch {
    return responderJson(res, 400, { ok: false, error: "URL no válida" });
  }

  // 1. Estado del estudio y lista de últimos audios
  if (req.method === "GET" && urlEntrante.pathname === "/api/salud") {
    return responderJson(res, 200, {
      ok: true,
      carpetaSalidas: RUTA_SALIDAS,
      recientes: listarRecientes()
    });
  }

  // 2. Abrir la carpeta salidas/ en el Explorador de Windows
  if (req.method === "POST" && urlEntrante.pathname === "/api/abrir-carpeta") {
    try {
      spawn("explorer.exe", [RUTA_SALIDAS], { detached: true, stdio: "ignore" }).unref();
      return responderJson(res, 200, { ok: true, carpetaSalidas: RUTA_SALIDAS });
    } catch {
      return responderJson(res, 500, { ok: false, error: "No se pudo abrir la carpeta." });
    }
  }

  // 3. Generar locución neuronal gratuita (.mp3) + subtítulos sincronizados (.srt)
  if (req.method === "POST" && urlEntrante.pathname === "/api/locutar") {
    try {
      const body = await leerCuerpoJson(req);
      const textoOriginal = String(body?.texto || "").trim();
      const textoLimpio = limpiarTextoParaLocucion(textoOriginal);

      if (textoLimpio.length < 3) {
        return responderJson(res, 400, {
          ok: false,
          error: "Escribe al menos una frase corta antes de generar la voz."
        });
      }
      if (textoLimpio.length > 1800) {
        return responderJson(res, 400, {
          ok: false,
          error: "El guion es demasiado largo para un vídeo corto (máximo 1800 caracteres)."
        });
      }

      const voz = VOCES_PERMITIDAS.has(body?.voz) ? body.voz : VOZ_POR_DEFECTO;
      const velocidad = normalizarVelocidad(body?.velocidad);
      const maxPalabras = Number(body?.maxPalabras) || PALABRAS_SUBTITULO_POR_DEFECTO;
      const slugLimpio =
        String(body?.slugGuion || "guion")
          .toLowerCase()
          .replace(/[^a-z0-9_-]/g, "-")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, "")
          .slice(0, 32) || "guion";

      const { audioBuffer, wordBoundaries } = await sintetizarLocucionNeuronal(
        textoLimpio,
        voz,
        velocidad
      );

      if (!audioBuffer.length) {
        return responderJson(res, 502, {
          ok: false,
          error: "El servicio gratuito de voz no devolvió audio. Inténtalo de nuevo."
        });
      }

      const { bloques, srt, duracionSegundos } = agruparSubtitulosFrasesCortas(
        textoOriginal,
        wordBoundaries,
        maxPalabras
      );

      const nombreBase = `locucion-${slugLimpio}-${marcaTemporalArchivo()}`;
      const archivoMp3 = `${nombreBase}.mp3`;
      const archivoSrt = `${nombreBase}.srt`;
      const archivoJson = `${nombreBase}.json`;

      fs.writeFileSync(path.join(RUTA_SALIDAS, archivoMp3), audioBuffer);
      fs.writeFileSync(path.join(RUTA_SALIDAS, archivoSrt), srt, "utf8");
      fs.writeFileSync(
        path.join(RUTA_SALIDAS, archivoJson),
        JSON.stringify(
          {
            id: nombreBase,
            fecha: new Date().toISOString(),
            voz,
            velocidad,
            maxPalabras,
            texto: textoOriginal,
            duracionSegundos,
            totalBloques: bloques.length,
            bloques
          },
          null,
          2
        ),
        "utf8"
      );

      return responderJson(res, 200, {
        ok: true,
        id: nombreBase,
        voz,
        velocidad,
        archivoMp3,
        archivoSrt,
        urlMp3: `/salidas/${encodeURIComponent(archivoMp3)}`,
        urlSrt: `/salidas/${encodeURIComponent(archivoSrt)}`,
        duracionSegundos,
        totalBloques: bloques.length,
        srt,
        bloques,
        carpetaSalidas: RUTA_SALIDAS
      });
    } catch (error) {
      return responderJson(res, 500, {
        ok: false,
        error: error?.message || "No se pudo generar la locución. Comprueba tu conexión a internet."
      });
    }
  }

  // 4. Servir archivos generados en salidas/
  if ((req.method === "GET" || req.method === "HEAD") && urlEntrante.pathname.startsWith("/salidas/")) {
    return servirArchivoSalida(req, res, urlEntrante);
  }

  // 5. Servir la interfaz estática del Estudio (solo archivos permitidos)
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Método no permitido");
  }

  const rutaLimpia = urlEntrante.pathname === "/" ? "/index.html" : urlEntrante.pathname;
  if (rutaLimpia === "/icon.svg") {
    const rutaIcono = path.join(RAIZ_PROYECTO, "icon.svg");
    if (fs.existsSync(rutaIcono)) {
      res.writeHead(200, { "Content-Type": TIPOS_MIME[".svg"], "Cache-Control": "no-store" });
      return fs.createReadStream(rutaIcono).pipe(res);
    }
  }

  const permitidos = new Set(["/index.html", "/estudio.css", "/estudio.js"]);
  if (!permitidos.has(rutaLimpia)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("No encontrado");
  }

  const archivoStatic = path.join(__dirname, rutaLimpia.slice(1));
  const ext = path.extname(archivoStatic).toLowerCase();
  fs.readFile(archivoStatic, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Archivo no encontrado");
    }
    res.writeHead(200, {
      "Content-Type": TIPOS_MIME[ext] || "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    });
    if (req.method === "HEAD") return res.end();
    res.end(data);
  });
});

servidor.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.log(`El Estudio de Locución ya estaba encendido en http://${HOST}:${PUERTO}`);
    process.exit(0);
  }
  console.error("Error al iniciar el Estudio:", err.message);
  process.exit(1);
});

servidor.listen(PUERTO, HOST, () => {
  console.log(`Estudio Privado de Locución listo en http://${HOST}:${PUERTO}`);
  console.log(`Carpeta de salidas privadas: ${RUTA_SALIDAS}`);
});
