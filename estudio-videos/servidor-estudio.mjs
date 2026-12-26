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
import { randomUUID } from "node:crypto";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import ffmpegPath from "ffmpeg-static";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const RAIZ_PROYECTO = path.resolve(__dirname, "..");

/* --------------------------------------------------------------------------
   ZONA PERSONALIZABLE: Puerto, carpetas, voces y tamaño de subtítulos
   -------------------------------------------------------------------------- */
const HOST = "127.0.0.1";
const PUERTO = Number(process.env.ESTUDIO_PORT) || 8090;

const RUTA_ENTRADAS = path.join(__dirname, "entradas");
const RUTA_SALIDAS = path.join(__dirname, "salidas");

// Voces destacadas «Anti-Anuncio» (menos vistas en TikTok y tono más conversacional)
const VOCES_ANTI_ANUNCIO = [
  { id: "es-ES-XimenaNeural", etiqueta: "Ximena · España (Nueva, suave y muy natural ★)" },
  { id: "en-US-BrianMultilingualNeural", etiqueta: "Brian Multilingüe (Tono charla / pódcast relajado ★)" },
  { id: "en-US-EmmaMultilingualNeural", etiqueta: "Emma Multilingüe (Cercana, cero tono comercial ★)" },
  { id: "en-US-AvaMultilingualNeural", etiqueta: "Ava Multilingüe (Joven y conversacional)" },
  { id: "en-AU-WilliamMultilingualNeural", etiqueta: "William Multilingüe (Grave sereno, estilo historia)" },
  { id: "es-AR-TomasNeural", etiqueta: "Tomás · Argentina (Natural y cotidiano)" },
  { id: "es-AR-ElenaNeural", etiqueta: "Elena · Argentina (Cercana y tranquila)" },
  { id: "es-CO-SalomeNeural", etiqueta: "Salomé · Colombia (Cálida y amigable)" },
  { id: "es-CO-GonzaloNeural", etiqueta: "Gonzalo · Colombia (Sereno y creíble)" },
  { id: "es-CL-CatalinaNeural", etiqueta: "Catalina · Chile (Fresca y natural)" },
  { id: "es-UY-MateoNeural", etiqueta: "Mateo · Uruguay (Pausado, cero anuncio)" },
  { id: "es-US-AlonsoNeural", etiqueta: "Alonso · Neutro (Suave, estilo relato)" },
  { id: "es-US-PalomaNeural", etiqueta: "Paloma · Neutro (Clara y cotidiana)" }
];

const VOCES_CLASICAS = [
  { id: "es-ES-ElviraNeural", etiqueta: "Elvira · España (Clara clásica)" },
  { id: "es-ES-AlvaroNeural", etiqueta: "Álvaro · España (Clásica — muy vista en TikTok)" },
  { id: "es-MX-DaliaNeural", etiqueta: "Dalia · México (Cálida clásica)" },
  { id: "es-MX-JorgeNeural", etiqueta: "Jorge · México (Dinámica — muy vista en TikTok)" }
];

const NOMBRES_PAIS_ES = {
  AR: "Argentina",
  BO: "Bolivia",
  CL: "Chile",
  CO: "Colombia",
  CR: "Costa Rica",
  CU: "Cuba",
  DO: "Rep. Dominicana",
  EC: "Ecuador",
  ES: "España",
  GQ: "Guinea Ecuatorial",
  GT: "Guatemala",
  HN: "Honduras",
  MX: "México",
  NI: "Nicaragua",
  PA: "Panamá",
  PE: "Perú",
  PR: "Puerto Rico",
  PY: "Paraguay",
  SV: "El Salvador",
  US: "EE. UU. / Neutro",
  UY: "Uruguay",
  VE: "Venezuela"
};

const VOZ_POR_DEFECTO = "es-ES-XimenaNeural";
const VELOCIDAD_POR_DEFECTO = "+5%";
const TONO_POR_DEFECTO = "-3Hz";
const PALABRAS_SUBTITULO_POR_DEFECTO = 5;

// Ajustes personalizables del Auto-Editor MP4 9:16 (Fase 38)
const MAX_BYTES_VIDEO = 250 * 1024 * 1024; // 250 MB máximo por grabación local
const RECORTE_BARRA_SUPERIOR_PCT = 0.06;   // Recorta el 6 % superior (batería, hora y avisos)
const SELLO_WEB_POR_DEFECTO = "el-plan-diario.netlify.app";
const RUTA_AMBIENTE_LOCAL = path.join(RUTA_ENTRADAS, "ambiente-cine-suave.wav");

let cacheCatalogoVoces = null;
let generacionAmbiente;

// Creamos las carpetas privadas si todavía no existen
fs.mkdirSync(RUTA_ENTRADAS, { recursive: true });
fs.mkdirSync(RUTA_SALIDAS, { recursive: true });

const TIPOS_MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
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
 * Valida la velocidad de locución entre -15% y +25% (formato "+5%").
 */
function normalizarVelocidad(valor) {
  if (typeof valor !== "string") return VELOCIDAD_POR_DEFECTO;
  const limpia = valor.trim();
  if (!/^[+-]\d{1,2}%$/.test(limpia)) return VELOCIDAD_POR_DEFECTO;
  const numero = Number.parseInt(limpia.slice(0, -1), 10);
  if (Number.isNaN(numero) || numero < -15 || numero > 25) {
    return VELOCIDAD_POR_DEFECTO;
  }
  return `${numero >= 0 ? "+" : ""}${numero}%`;
}

/**
 * Valida el matiz/timbre de voz entre -12Hz y +12Hz (formato "-3Hz").
 */
function normalizarTono(valor) {
  if (typeof valor !== "string") return TONO_POR_DEFECTO;
  const limpia = valor.trim();
  if (!/^[+-]\d{1,2}Hz$/.test(limpia)) return TONO_POR_DEFECTO;
  const numero = Number.parseInt(limpia.slice(0, -2), 10);
  if (Number.isNaN(numero) || numero < -12 || numero > 12) {
    return TONO_POR_DEFECTO;
  }
  return `${numero >= 0 ? "+" : ""}${numero}Hz`;
}

/**
 * Comprueba que el identificador de voz corresponde a una voz en español o multilingüe válida.
 */
function esVozPermitida(voz) {
  return (
    typeof voz === "string" &&
    /^(es-[A-Z]{2}-[A-Za-z0-9]+Neural|en-(US|AU)-(Brian|Emma|Ava|William|Andrew)MultilingualNeural)$/.test(
      voz
    )
  );
}

/**
 * Construye y cachea el catálogo de +50 voces en español y multilingües.
 */
async function obtenerCatalogoVoces() {
  if (cacheCatalogoVoces) return cacheCatalogoVoces;

  const idsDestacadas = new Set([
    ...VOCES_ANTI_ANUNCIO.map((v) => v.id),
    ...VOCES_CLASICAS.map((v) => v.id)
  ]);

  const gruposBase = [
    {
      id: "anti-anuncio",
      titulo: "★ Recomendadas anti-anuncio (conversacionales)",
      voces: VOCES_ANTI_ANUNCIO
    },
    {
      id: "clasicas",
      titulo: "Clásicas muy conocidas",
      voces: VOCES_CLASICAS
    }
  ];

  try {
    const todas = await new MsEdgeTTS({ connectionTimeoutMs: 8000 }).getVoices();
    const otras = todas
      .filter((v) => v?.Locale?.startsWith("es-") && !idsDestacadas.has(v.ShortName))
      .map((v) => {
        const codigoPais = String(v.Locale.split("-")[1] || "").toUpperCase();
        const pais = NOMBRES_PAIS_ES[codigoPais] || codigoPais;
        const nombreCorto = String(v.ShortName.split("-")[2] || v.ShortName).replace(/Neural$/, "");
        const genero = v.Gender === "Female" ? "Femenina" : "Masculina";
        return {
          id: v.ShortName,
          etiqueta: `${nombreCorto} · ${pais} (${genero})`
        };
      })
      .sort((a, b) => a.etiqueta.localeCompare(b.etiqueta, "es"));

    if (otras.length > 0) {
      gruposBase.push({
        id: "otras",
        titulo: `Más voces en español (${otras.length} países y registros)`,
        voces: otras
      });
    }
    cacheCatalogoVoces = gruposBase;
  } catch {
    // Si falla el listado remoto, devolvemos las destacadas verificadas sin romper nada
    return gruposBase;
  }

  return cacheCatalogoVoces;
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
 * Ejecuta una síntesis individual con MsEdgeTTS (Sec-MS-GEC v2).
 */
async function ejecutarSintesisUnica(textoLimpio, voz, velocidad, tono, conSubtitulos) {
  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 12000,
    synthesisTimeoutMs: 30000
  });

  try {
    const opcionesMeta = {
      wordBoundaryEnabled: conSubtitulos,
      sentenceBoundaryEnabled: false
    };
    if (!voz.startsWith("es-")) {
      // En voces multilingües fijamos el idioma español para que números y acentos suenen nativos
      opcionesMeta.voiceLocale = "es-ES";
    }

    await tts.setMetadata(voz, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3, opcionesMeta);

    const textoXml = escaparXmlParaSsml(textoLimpio);
    const { audioStream, metadataStream } = tts.toStream(textoXml, {
      rate: velocidad,
      volume: "+0%",
      pitch: tono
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
 * Sintetiza audio y marcas WordBoundary con 1 reintento automático ante cortes puntuales.
 */
async function sintetizarLocucionNeuronal(
  textoLimpio,
  voz,
  velocidad,
  tono = TONO_POR_DEFECTO,
  conSubtitulos = true
) {
  let ultimoError = null;
  for (let intento = 1; intento <= 2; intento++) {
    try {
      const res = await ejecutarSintesisUnica(textoLimpio, voz, velocidad, tono, conSubtitulos);
      if (res.audioBuffer.length > 0) return res;
      ultimoError = new Error("Audio vacío recibido del servidor de voz.");
    } catch (error) {
      ultimoError = error;
    }
    if (intento < 2) {
      await new Promise((r) => setTimeout(r, 350));
    }
  }
  throw ultimoError || new Error("No se pudo sintetizar la voz.");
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
      .filter((nombre) => nombre.endsWith(".json") && !nombre.endsWith(".video.json"))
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
 * Lista los últimos vídeos MP4 9:16 montados en salidas/.
 */
function listarVideosRecientes() {
  try {
    const archivos = fs
      .readdirSync(RUTA_SALIDAS)
      .filter((nombre) => nombre.endsWith(".video.json"))
      .sort()
      .reverse()
      .slice(0, 6);

    return archivos
      .map((nombre) => {
        try {
          const meta = JSON.parse(fs.readFileSync(path.join(RUTA_SALIDAS, nombre), "utf8"));
          const rutaMp4 = path.join(RUTA_SALIDAS, meta.archivoMp4 || "");
          if (!meta.archivoMp4 || !fs.existsSync(rutaMp4)) return null;
          return {
            id: meta.id,
            fecha: meta.fecha,
            archivoMp4: meta.archivoMp4,
            urlMp4: `/salidas/${encodeURIComponent(meta.archivoMp4)}`,
            duracionSegundos: meta.duracionSegundos,
            temaVisual: meta.temaVisual,
            gancho: meta.gancho || ""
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

/* --------------------------------------------------------------------------
   MOTOR DE AUTO-EDICIÓN MP4 9:16 CON FFMPEG-STATIC (FASE 38)
   -------------------------------------------------------------------------- */

/**
 * Ejecuta FFmpeg local capturando stderr para diagnósticos claros.
 */
function ejecutarFfmpeg(args, { cwd = RUTA_SALIDAS, permitirErrorSalida = false } = {}) {
  return new Promise((resolve, reject) => {
    if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
      return reject(new Error("No se encontró ffmpeg-static en estudio-videos/node_modules."));
    }

    const proc = spawn(ffmpegPath, args, {
      cwd,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"]
    });

    let stderr = "";
    proc.stderr.on("data", (chunk) => {
      stderr += chunk.toString("utf8");
      if (stderr.length > 40000) stderr = stderr.slice(-40000);
    });

    proc.on("error", (err) => reject(err));
    proc.on("close", (code) => {
      if (code === 0 || permitirErrorSalida) {
        return resolve({ code, stderr });
      }
      const lineas = stderr
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      const detalle = lineas.slice(-4).join(" | ");
      reject(new Error(`FFmpeg terminó con error (${code}): ${detalle || "revisa el archivo de entrada."}`));
    });
  });
}

/**
 * Inspecciona un vídeo o audio local con FFmpeg para conocer su duración y resolución.
 */
async function inspeccionarMedio(rutaArchivo) {
  const { stderr } = await ejecutarFfmpeg(["-hide_banner", "-i", rutaArchivo], {
    permitirErrorSalida: true
  });

  let duracionSegundos = 0;
  const matchDur = /Duration:\s*(\d{2}):(\d{2}):(\d{2}\.\d+)/.exec(stderr);
  if (matchDur) {
    duracionSegundos = Number(
      (
        Number(matchDur[1]) * 3600 +
        Number(matchDur[2]) * 60 +
        Number.parseFloat(matchDur[3])
      ).toFixed(2)
    );
  }

  let ancho = 0;
  let alto = 0;
  const matchVideo = /Video:.*?,\s*(\d{2,5})x(\d{2,5})[\s,]/.exec(stderr);
  if (matchVideo) {
    ancho = Number.parseInt(matchVideo[1], 10);
    alto = Number.parseInt(matchVideo[2], 10);
  }

  const tieneAudio = /Stream #\d+:\d+.*Audio:/.test(stderr);
  return { duracionSegundos, ancho, alto, tieneAudio };
}

/**
 * Genera una pista ambiental cálida libre de derechos (100 % local, sin copyright)
 * si todavía no existe en entradas/.
 */
async function asegurarPistaAmbientalLocal() {
  if (!generacionAmbiente && fs.existsSync(RUTA_AMBIENTE_LOCAL) && fs.statSync(RUTA_AMBIENTE_LOCAL).size > 10000) {
    return RUTA_AMBIENTE_LOCAL;
  }

  // Acorde cálido de cine nocturno (Cmaj7 suave con modulación lenta y filtro pasa-bajos)
  const expr =
    "0.18*sin(2*PI*130.81*t)+0.14*sin(2*PI*196.00*t)+0.12*sin(2*PI*246.94*t)" +
    "+0.10*sin(2*PI*329.63*t)*(0.65+0.35*sin(2*PI*0.18*t))";

  generacionAmbiente ??= ejecutarFfmpeg([
    "-y",
    "-f", "lavfi",
    "-i", `aevalsrc=${expr}:s=44100:d=45`,
    "-af", "lowpass=f=680,afade=t=in:st=0:d=1.5,afade=t=out:st=43:d=2,volume=0.14",
    "-ar", "44100",
    "-ac", "2",
    RUTA_AMBIENTE_LOCAL
  ]).catch((error) => {
    fs.rmSync(RUTA_AMBIENTE_LOCAL, { force: true });
    throw error;
  }).finally(() => {
    generacionAmbiente = undefined;
  });
  await generacionAmbiente;

  return RUTA_AMBIENTE_LOCAL;
}

/**
 * Formatea segundos al formato ASS (H:MM:SS.cc).
 */
function formatearTiempoAss(segundos) {
  const seguro = Math.max(0, Number(segundos) || 0);
  const horas = Math.floor(seguro / 3600);
  const minutos = Math.floor((seguro % 3600) / 60);
  const segs = Math.floor(seguro % 60);
  const centesimas = Math.min(99, Math.round((seguro - Math.floor(seguro)) * 100));
  return (
    `${horas}:${String(minutos).padStart(2, "0")}:${String(segs).padStart(2, "0")}.` +
    `${String(centesimas).padStart(2, "0")}`
  );
}

/**
 * Escapa llaves y saltos de línea para texto ASS seguro.
 */
function escaparTextoAss(texto) {
  return String(texto || "")
    .replace(/\\/g, "\\\\")
    .replace(/\{/g, "(")
    .replace(/\}/g, ")")
    .replace(/\r?\n+/g, " ")
    .trim();
}

/**
 * Divide un gancho largo en 2 líneas equilibradas si supera 26 caracteres.
 */
function ajustarLineasGancho(texto) {
  const limpio = escaparTextoAss(texto);
  if (limpio.length <= 26) return limpio;
  const palabras = limpio.split(/\s+/);
  const mitad = Math.ceil(limpio.length / 2);
  let linea1 = "";
  let i = 0;
  while (i < palabras.length && (linea1.length === 0 || linea1.length + palabras[i].length + 1 <= mitad + 4)) {
    linea1 = linea1 ? `${linea1} ${palabras[i]}` : palabras[i];
    i++;
  }
  const linea2 = palabras.slice(i).join(" ");
  return linea2 ? `${linea1}\\N${linea2}` : linea1;
}

/**
 * Crea el archivo .ass con el cartel-gancho superior, sello inferior discreto
 * y los subtítulos grandes sincronizados (respetando zonas seguras de TikTok/Reels).
 */
function construirContenidoAss({ temaVisual, gancho, sello, bloques, duracionTotal }) {
  const esCrema = temaVisual === "crema";

  // Colores ASS en formato &HAABBGGRR (orden BGR, no RGB)
  const ganchoTexto = esCrema ? "&H00F8F5EE" : "&H00101214";     // Blanco crema vs Carbón
  const ganchoCaja = esCrema ? "&H002733B8" : "&H0044A3E5";      // Rojo editorial vs Ámbar cine
  const selloTexto = esCrema ? "&H0038332E" : "&H00CFC8BC";      // Tinta suave vs Crema tenue
  const selloBorde = esCrema ? "&H00E4EFF4" : "&H00101214";      // Fondo crema vs Fondo oscuro
  const subTexto = "&H00FFFFFF";                                 // Blanco puro alto contraste
  const subBorde = "&H00101214";                                 // Contorno carbón grueso

  const finVideo = formatearTiempoAss(Math.max(1, duracionTotal + 0.5));
  const eventos = [];

  if (gancho) {
    eventos.push(
      `Dialogue: 2,0:00:00.00,${finVideo},Gancho,,0,0,0,,${ajustarLineasGancho(gancho)}`
    );
  }

  if (sello) {
    eventos.push(
      `Dialogue: 1,0:00:00.00,${finVideo},Sello,,0,0,0,,${escaparTextoAss(sello)}`
    );
  }

  if (Array.isArray(bloques)) {
    for (const b of bloques) {
      const ini = formatearTiempoAss((Number(b.inicioMs) || 0) / 1000);
      const fin = formatearTiempoAss(Math.max((Number(b.inicioMs) || 0) + 180, Number(b.finMs) || 0) / 1000);
      const txt = escaparTextoAss(b.texto);
      if (txt) {
        eventos.push(`Dialogue: 3,${ini},${fin},Subtitulo,,0,0,0,,${txt}`);
      }
    }
  }

  return [
    "[Script Info]",
    "ScriptType: v4.00+",
    "PlayResX: 1080",
    "PlayResY: 1920",
    "WrapStyle: 0",
    "ScaledBorderAndShadow: yes",
    "",
    "[V4+ Styles]",
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
    // Cartel-gancho superior fijo (debajo de la barra superior de TikTok)
    `Style: Gancho,Segoe UI,50,${ganchoTexto},&H000000FF,${ganchoCaja},${ganchoCaja},-1,0,0,0,100,100,0,0,3,16,0,8,72,72,145,1`,
    // Sello web discreto justo por encima de la descripción de TikTok/Reels
    `Style: Sello,Consolas,30,${selloTexto},&H000000FF,${selloBorde},&H90101214,-1,0,0,0,100,100,1,0,1,3,0,2,60,60,340,1`,
    // Subtítulos grandes quemados de alto contraste en zona segura inferior-media
    `Style: Subtitulo,Segoe UI,60,${subTexto},&H000000FF,${subBorde},&H80000000,-1,0,0,0,100,100,0,0,1,6,3,2,82,82,420,1`,
    "",
    "[Events]",
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    ...eventos,
    ""
  ].join("\r\n");
}

/**
 * Recibe un vídeo en streaming y lo guarda de forma segura en entradas/.
 */
function guardarVideoSubido(req, nombreOriginal) {
  return new Promise((resolve, reject) => {
    const ext = path.extname(nombreOriginal || "").toLowerCase();
    const permitidas = new Set([".mp4", ".mov", ".webm"]);
    if (!permitidas.has(ext)) {
      return reject(new Error("Formato no compatible. Usa grabaciones en .mp4, .mov o .webm."));
    }

    const idArchivo = `grabacion-${marcaTemporalArchivo()}-${randomUUID().slice(0, 8)}${ext}`;
    const rutaDestino = path.join(RUTA_ENTRADAS, idArchivo);
    const salida = fs.createWriteStream(rutaDestino);
    let totalBytes = 0;
    let abortado = false;

    req.on("data", (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BYTES_VIDEO && !abortado) {
        abortado = true;
        salida.destroy();
        fs.rm(rutaDestino, { force: true }, () => {});
        reject(new Error("El vídeo supera el límite de 250 MB. Recórtalo un poco antes de subirlo."));
        req.destroy();
      }
    });

    req.pipe(salida);

    salida.on("finish", () => {
      if (abortado) return;
      if (totalBytes < 1024) {
        fs.rm(rutaDestino, { force: true }, () => {});
        return reject(new Error("El archivo de vídeo está vacío o dañado."));
      }
      resolve({ idArchivo, rutaDestino, tamanoBytes: totalBytes });
    });

    salida.on("error", (err) => {
      if (!abortado) reject(err);
    });
    req.on("error", (err) => {
      if (!abortado) reject(err);
    });
  });
}

/**
 * Sirve archivos de salidas/ con soporte de rangos HTTP para saltar de tiempo en <audio>.
 */
function servirArchivoSalida(req, res, urlEntrante) {
  const nombreSeguro = path.basename(decodeURIComponent(urlEntrante.pathname.slice("/salidas/".length)));
  if (!nombreSeguro || !/\.(mp3|mp4|srt|json)$/i.test(nombreSeguro)) {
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

  // 1. Estado del estudio y lista de últimos audios y vídeos
  if (req.method === "GET" && urlEntrante.pathname === "/api/salud") {
    return responderJson(res, 200, {
      ok: true,
      carpetaSalidas: RUTA_SALIDAS,
      ffmpegDisponible: Boolean(ffmpegPath && fs.existsSync(ffmpegPath)),
      recientes: listarRecientes(),
      videosRecientes: listarVideosRecientes()
    });
  }

  // 1b. Catálogo completo de +50 voces en español y multilingües
  if (req.method === "GET" && urlEntrante.pathname === "/api/voces") {
    const grupos = await obtenerCatalogoVoces();
    return responderJson(res, 200, { ok: true, vozPorDefecto: VOZ_POR_DEFECTO, grupos });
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

  // 2b. Muestra rápida de 3 s en memoria (sin ensuciar salidas/)
  if (req.method === "POST" && urlEntrante.pathname === "/api/probar-voz") {
    try {
      const body = await leerCuerpoJson(req);
      const voz = esVozPermitida(body?.voz) ? body.voz : VOZ_POR_DEFECTO;
      const velocidad = normalizarVelocidad(body?.velocidad);
      const tono = normalizarTono(body?.tono);
      const muestraCruda = limpiarTextoParaLocucion(body?.textoMuestra);
      const frase =
        muestraCruda.length >= 12
          ? muestraCruda.slice(0, 115)
          : "Oye, anoche por fin elegimos película en cinco segundos sin discutir nada.";

      const { audioBuffer } = await sintetizarLocucionNeuronal(frase, voz, velocidad, tono, false);
      res.writeHead(200, {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.length,
        "Cache-Control": "no-store"
      });
      return res.end(audioBuffer);
    } catch (error) {
      return responderJson(res, 500, {
        ok: false,
        error: error?.message || "No se pudo reproducir la muestra de voz."
      });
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

      const voz = esVozPermitida(body?.voz) ? body.voz : VOZ_POR_DEFECTO;
      const velocidad = normalizarVelocidad(body?.velocidad);
      const tono = normalizarTono(body?.tono);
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
        velocidad,
        tono,
        true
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
            tono,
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
        tono,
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

  // 3b. Subir grabación de pantalla local (.mp4, .mov, .webm) a entradas/
  if (req.method === "POST" && urlEntrante.pathname === "/api/subir-video") {
    let rutaSubida;
    try {
      const nombreCrudo = req.headers["x-file-name"]
        ? decodeURIComponent(String(req.headers["x-file-name"]))
        : "grabacion.mp4";
      const { idArchivo, rutaDestino, tamanoBytes } = await guardarVideoSubido(req, nombreCrudo);
      rutaSubida = rutaDestino;
      const info = await inspeccionarMedio(rutaDestino);
      if (!info.ancho || !info.alto || !info.duracionSegundos) {
        throw new Error("No se pudo leer el vídeo. Elige una grabación válida en MP4, MOV o WebM.");
      }

      return responderJson(res, 200, {
        ok: true,
        idArchivo,
        nombreOriginal: path.basename(nombreCrudo),
        tamanoBytes,
        duracionSegundos: info.duracionSegundos,
        ancho: info.ancho,
        alto: info.alto,
        tieneAudio: info.tieneAudio
      });
    } catch (error) {
      if (rutaSubida) fs.rm(rutaSubida, { force: true }, () => {});
      return responderJson(res, 400, {
        ok: false,
        error: error?.message || "No se pudo subir la grabación de pantalla."
      });
    }
  }

  // 3c. Montar y mejorar vídeo 9:16 (1080x1920) con FFmpeg local
  if (req.method === "POST" && urlEntrante.pathname === "/api/montar-video") {
    let rutaAssTemporal = "";
    let rutaMp4Temporal = "";
    try {
      const body = await leerCuerpoJson(req, 128 * 1024);
      const nombreEntrada = path.basename(String(body?.archivoEntrada || ""));
      if (!nombreEntrada || !/\.(mp4|mov|webm)$/i.test(nombreEntrada)) {
        return responderJson(res, 400, {
          ok: false,
          error: "Primero arrastra o selecciona una grabación de pantalla (.mp4, .mov o .webm)."
        });
      }

      const rutaVideoEntrada = path.join(RUTA_ENTRADAS, nombreEntrada);
      if (!rutaVideoEntrada.startsWith(RUTA_ENTRADAS + path.sep) || !fs.existsSync(rutaVideoEntrada)) {
        return responderJson(res, 404, {
          ok: false,
          error: "No se encontró el archivo de vídeo subido. Vuelve a seleccionarlo."
        });
      }

      const infoVideo = await inspeccionarMedio(rutaVideoEntrada);
      const duracionOriginal = infoVideo.duracionSegundos;

      // Recorte opcional de inicio y fin en segundos
      const recorteInicio = Number(body?.recorteInicio ?? 0);
      const recorteFin = Math.min(duracionOriginal, Number(body?.recorteFin || duracionOriginal));
      const duracionClipRecortado = Number((recorteFin - recorteInicio).toFixed(2));
      if (recorteInicio < 0 || !Number.isFinite(duracionClipRecortado) || duracionClipRecortado < 0.1) {
        return responderJson(res, 400, {
          ok: false,
          error: "Elige un inicio y un fin dentro del vídeo que dejen al menos 0,1 s de grabación."
        });
      }

      // Locución opcional (por defecto se usa la generada en la Fase 37)
      const idLocucion = path.basename(String(body?.idLocucion || "").trim());
      let rutaVoz = "";
      let duracionVoz = 0;
      let bloquesSubtitulos = [];

      if (idLocucion) {
        const candidatoMp3 = path.join(RUTA_SALIDAS, `${idLocucion}.mp3`);
        const candidatoJson = path.join(RUTA_SALIDAS, `${idLocucion}.json`);
        if (candidatoMp3.startsWith(RUTA_SALIDAS + path.sep) && fs.existsSync(candidatoMp3)) {
          rutaVoz = candidatoMp3;
          const infoVoz = await inspeccionarMedio(rutaVoz);
          duracionVoz = infoVoz.duracionSegundos || 0;
          if (fs.existsSync(candidatoJson)) {
            try {
              const metaLoc = JSON.parse(fs.readFileSync(candidatoJson, "utf8"));
              if (!duracionVoz && metaLoc.duracionSegundos) duracionVoz = Number(metaLoc.duracionSegundos);
              if (Array.isArray(metaLoc.bloques)) bloquesSubtitulos = metaLoc.bloques;
            } catch {}
          }
        }
      }

      // Cálculo de velocidad / ritmo ágil sin deformar la imagen
      const modoRitmo = String(body?.modoRitmo || "auto");
      let factorVelocidad = 1;
      if (modoRitmo === "agil") {
        factorVelocidad = 1.2;
      } else if (modoRitmo === "rapido") {
        factorVelocidad = 1.35;
      } else if (modoRitmo === "auto" && duracionVoz > 1) {
        factorVelocidad = Math.min(2.0, Math.max(0.8, duracionClipRecortado / duracionVoz));
      }
      factorVelocidad = Number(factorVelocidad.toFixed(3));

      const duracionVideoTrasRitmo = duracionClipRecortado / factorVelocidad;
      const duracionObjetivo =
        duracionVoz > 0 ? Math.max(1, Number(duracionVoz.toFixed(2))) : Number(duracionVideoTrasRitmo.toFixed(2));

      // Si el vídeo queda algo más corto que la locución, congelamos suavemente el último fotograma
      const rellenoFinalSeg =
        duracionVoz > duracionVideoTrasRitmo + 0.15
          ? Number((duracionVoz - duracionVideoTrasRitmo + 0.25).toFixed(2))
          : 0;

      // Estética editorial (Modo Cine Nocturno o Papel Crema)
      const temaVisual = body?.temaVisual === "crema" ? "crema" : "oscuro";
      const colorFondo = temaVisual === "crema" ? "0xf4efe4" : "0x141210";
      const colorMarco = temaVisual === "crema" ? "0xcfc8bc" : "0x38332c";
      const recortarBarraSuperior = body?.recortarBarraSuperior !== false;
      const quemarSubtitulos = body?.quemarSubtitulos !== false && bloquesSubtitulos.length > 0;
      const musicaAmbiente = Boolean(body?.musicaAmbiente);

      const gancho = String(body?.gancho || "").trim().slice(0, 90);
      const sello = String(body?.sello ?? SELLO_WEB_POR_DEFECTO).trim().slice(0, 60);

      const slugLimpio =
        String(body?.slugGuion || "reel")
          .toLowerCase()
          .replace(/[^a-z0-9_-]/g, "-")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, "")
          .slice(0, 28) || "reel";

      const idVideo = `video-${slugLimpio}-${marcaTemporalArchivo()}-${randomUUID().slice(0, 8)}`;
      const archivoMp4 = `${idVideo}.mp4`;
      const nombreMp4Temporal = `tmp-${archivoMp4}`;
      rutaMp4Temporal = path.join(RUTA_SALIDAS, nombreMp4Temporal);
      const nombreAssTemporal = `tmp-${idVideo}.ass`;
      rutaAssTemporal = path.join(RUTA_SALIDAS, nombreAssTemporal);

      // Generamos el guion ASS (gancho fijo + sello inferior + subtítulos sincronizados)
      const contenidoAss = construirContenidoAss({
        temaVisual,
        gancho,
        sello,
        bloques: quemarSubtitulos ? bloquesSubtitulos : [],
        duracionTotal: duracionObjetivo
      });
      fs.writeFileSync(rutaAssTemporal, contenidoAss, "utf8");

      // Preparamos entradas FFmpeg
      const args = ["-y", "-hide_banner"];
      if (recorteInicio > 0) {
        args.push("-ss", String(recorteInicio));
      }
      if (recorteFin < duracionOriginal) {
        args.push("-t", String(duracionClipRecortado));
      }
      args.push("-i", rutaVideoEntrada);

      let indiceVoz = -1;
      let indiceAmbiente = -1;
      let siguienteIndice = 1;

      if (rutaVoz) {
        args.push("-i", rutaVoz);
        indiceVoz = siguienteIndice++;
      }

      if (musicaAmbiente) {
        const rutaAmb = await asegurarPistaAmbientalLocal();
        args.push("-stream_loop", "-1", "-i", rutaAmb);
        indiceAmbiente = siguienteIndice++;
      }

      // Cadena de filtros de vídeo: limpieza de barra superior -> ritmo -> encuadre 1080x1920 -> ASS
      const filtrosClip = [];
      if (recortarBarraSuperior) {
        const altoFactor = (1 - RECORTE_BARRA_SUPERIOR_PCT).toFixed(2);
        const yFactor = RECORTE_BARRA_SUPERIOR_PCT.toFixed(2);
        filtrosClip.push(`crop=iw:ih*${altoFactor}:0:ih*${yFactor}`);
      }
      filtrosClip.push(`setpts=(PTS-STARTPTS)/${factorVelocidad}`);
      if (rellenoFinalSeg > 0) {
        filtrosClip.push(`tpad=stop_mode=clone:stop_duration=${rellenoFinalSeg}`);
      }
      // Escalamos el móvil centrado dejando espacio arriba (gancho) y abajo (zona segura TikTok/Reels)
      filtrosClip.push("scale=832:1180:force_original_aspect_ratio=decrease:flags=lanczos");
      filtrosClip.push("scale=trunc(iw/2)*2:trunc(ih/2)*2");
      filtrosClip.push(`pad=iw+10:ih+10:5:5:color=${colorMarco}`);
      filtrosClip.push("fps=30");

      const filtrosComplejos = [
        `color=c=${colorFondo}:s=1080x1920:r=30:d=${(duracionObjetivo + 0.5).toFixed(2)}[bg]`,
        `[0:v]${filtrosClip.join(",")}[clip]`,
        `[bg][clip]overlay=(W-w)/2:320+(1190-h)/2:shortest=0,ass=${nombreAssTemporal},format=yuv420p[vout]`
      ];

      // Cadena de filtros de audio: nivelación broadcast (loudnorm) + pista ambiental opcional
      let mapaAudio = "";
      const audioPrincipal = indiceVoz !== -1
        ? `[${indiceVoz}:a]`
        : infoVideo.tieneAudio ? `[0:a]atempo=${factorVelocidad},` : "";
      const filtroNivel = "loudnorm=I=-14:TP=-1.5:LRA=11";
      if (audioPrincipal && indiceAmbiente !== -1) {
        filtrosComplejos.push(
          `${audioPrincipal}${filtroNivel}[principal]`,
          `[${indiceAmbiente}:a]volume=0.22[amb]`,
          `[principal][amb]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95:level=0[aout]`
        );
        mapaAudio = "[aout]";
      } else if (audioPrincipal) {
        filtrosComplejos.push(`${audioPrincipal}${filtroNivel}[aout]`);
        mapaAudio = "[aout]";
      } else if (indiceAmbiente !== -1) {
        filtrosComplejos.push(`[${indiceAmbiente}:a]volume=0.35[aout]`);
        mapaAudio = "[aout]";
      }

      args.push("-filter_complex", filtrosComplejos.join(";"));
      args.push("-map", "[vout]");
      if (mapaAudio) {
        args.push("-map", mapaAudio);
        args.push("-c:a", "aac", "-b:a", "192k", "-ar", "44100");
      } else {
        args.push("-an");
      }

      args.push(
        "-t", String(duracionObjetivo),
        "-c:v", "libx264",
        "-preset", "veryfast",
        "-crf", "20",
        "-pix_fmt", "yuv420p",
        "-movflags", "+faststart",
        nombreMp4Temporal
      );

      await ejecutarFfmpeg(args, { cwd: RUTA_SALIDAS });

      const rutaFinalMp4 = path.join(RUTA_SALIDAS, archivoMp4);
      fs.renameSync(rutaMp4Temporal, rutaFinalMp4);
      const statFinal = fs.statSync(rutaFinalMp4);
      const infoFinal = await inspeccionarMedio(rutaFinalMp4);

      const metaVideo = {
        id: idVideo,
        fecha: new Date().toISOString(),
        archivoMp4,
        duracionSegundos: infoFinal.duracionSegundos || duracionObjetivo,
        tamanoBytes: statFinal.size,
        temaVisual,
        factorVelocidad,
        gancho,
        idLocucion: idLocucion || null
      };

      fs.writeFileSync(
        path.join(RUTA_SALIDAS, `${idVideo}.video.json`),
        JSON.stringify(metaVideo, null, 2),
        "utf8"
      );

      return responderJson(res, 200, {
        ok: true,
        ...metaVideo,
        urlMp4: `/salidas/${encodeURIComponent(archivoMp4)}`,
        carpetaSalidas: RUTA_SALIDAS
      });
    } catch (error) {
      return responderJson(res, 500, {
        ok: false,
        error: error?.message || "No se pudo montar el vídeo MP4."
      });
    } finally {
      if (rutaMp4Temporal) fs.rm(rutaMp4Temporal, { force: true }, () => {});
      if (rutaAssTemporal) {
        fs.rm(rutaAssTemporal, { force: true }, () => {});
      }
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
