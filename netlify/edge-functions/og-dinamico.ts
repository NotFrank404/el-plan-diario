// ============================================================================
// EL PLAN DIARIO — FUNCIÓN EDGE PARA VISTAS PREVIAS Y SEO POR EMOCIÓN (FASE 25)
// ============================================================================
// Esta Netlify Edge Function intercepta peticiones HTML con parámetros de plan
// (?de=...&a=...&tipo=...&peli=...) e inyecta <title>, <meta name="description">,
// <link rel="canonical"> y etiquetas Open Graph / Twitter dinámicas.
//
// Si el usuario entra a la portada normal ("/") o solo trae parámetros de
// campaña (?utm_source=...), no modifica nada y deja pasar el index.html estático.
//
// Además, está escrita con TypeScript estándar compatible con Node.js 26+ para
// que servidor-local.mjs pueda reutilizar exactamente la misma lógica en tu PC.
// ============================================================================

import type { Config, Context } from "@netlify/edge-functions";

export const URL_SITIO_BASE = "https://el-plan-diario.netlify.app";
export const IMAGEN_OG_POR_DEFECTO = `${URL_SITIO_BASE}/og-image.png`;
export const TITULO_BASE_SITIO = "El Plan Diario — Cine y series según cómo late tu día";
export const DESCRIPCION_BASE_SITIO =
  "Descubre qué película o serie ver hoy según cómo te sientes y cómo quieres sentirte al terminar. Tu puente emocional de cine y series con recomendaciones reales.";

const MARCA_INICIO_SEO = "<!-- INICIO_SEO_DINAMICO -->";
const MARCA_FIN_SEO = "<!-- FIN_SEO_DINAMICO -->";
const TIMEOUT_TMDB_OG_MS = 2500;
const TTL_CACHE_MEMORIA_MS = 60 * 60 * 1000; // 1 hora
const MAX_ENTRADAS_CACHE_MEMORIA = 200;
const NOMBRE_CACHE_EDGE = "el-plan-diario-og-tmdb-v1";

/**
 * Cabeceras de seguridad idénticas a netlify.toml.
 * Cuando una Edge Function devuelve un new Response(...) modificado, Netlify no
 * re-aplica las cabeceras estáticas de [[headers]], así que las incluimos aquí.
 */
export const CABECERAS_SEGURIDAD_HTML: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), geolocation=(), microphone=()",
  "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://unpkg.com https://esm.run; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' https://image.tmdb.org data: blob:; connect-src 'self' https://api.themoviedb.org https://image.tmdb.org https://unpkg.com; frame-src https://www.youtube-nocookie.com https://www.youtube.com; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; upgrade-insecure-requests"
};

export interface EmocionSeoInfo {
  nombre: string;
  inicioFrase: string;
}

export interface DestinoSeoInfo {
  nombre: string;
  metaFrase: string;
  detalleSeo: string;
}

export interface PuenteDestacadoSeo {
  tituloBase: string;
  descripcion: string;
}

export interface ParametrosPlanSeo {
  de: string | null;
  a: string | null;
  tipo: "movie" | "tv" | "all";
  tipoExplicito: boolean;
  peli: number | null;
  tieneParametrosSeo: boolean;
}

export interface DetalleTmdbOg {
  titulo: string;
  anio: string;
  nota: number | null;
  sinopsis: string;
  backdropPath: string;
  posterPath: string;
  tipo: "movie" | "tv";
}

export interface MetadatosSeo {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogType: "website" | "video.movie" | "video.tv_show";
  ogUrl: string;
  ogImage: string;
  ogImageType: string;
  ogImageWidth: string;
  ogImageHeight: string;
  ogImageAlt: string;
  twitterCard: "summary_large_image";
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  twitterImageAlt: string;
}

// ============================================================================
// AQUÍ PUEDES PERSONALIZAR LOS TEXTOS DE EMOCIONES Y DESTINOS PARA GOOGLE/WHATSAPP
// ============================================================================
export const EMOCIONES_SEO: Record<string, EmocionSeoInfo> = {
  agotado: { nombre: "Agotado", inicioFrase: "Llegas agotado" },
  estresado: { nombre: "Estresado", inicioFrase: "Tuviste un día intenso" },
  melancolico: { nombre: "Triste", inicioFrase: "Estás sensible hoy" },
  aburrido: { nombre: "Aburrido", inicioFrase: "Buscas salir de la rutina" },
  feliz: { nombre: "Feliz", inicioFrase: "Vienes con buen humor" },
  curioso: { nombre: "Curioso", inicioFrase: "Tienes la mente despierta" }
};

export const DESTINOS_SEO: Record<string, DestinoSeoInfo> = {
  reir: {
    nombre: "Pasarlo bien",
    metaFrase: "desconectar entre risas",
    detalleSeo: "comedias ágiles, luminosas y sin dramas pesados"
  },
  abrazo: {
    nombre: "Sofá y manta",
    metaFrase: "una historia tierna y acogedora",
    detalleSeo: "historias cálidas, amables y con final luminoso"
  },
  catarsis: {
    nombre: "Desahogarme",
    metaFrase: "emocionarte y soltar tensión",
    detalleSeo: "dramas honestos y relatos con alma para quedarte en paz"
  },
  aventura: {
    nombre: "Con adrenalina",
    metaFrase: "un viaje lleno de ritmo",
    detalleSeo: "aventuras vibrantes, fantasía y mundos fascinantes"
  },
  inspiracion: {
    nombre: "Inspiración",
    metaFrase: "terminar con ilusión",
    detalleSeo: "música, creatividad e historias que devuelven las ganas de soñar"
  },
  misterio: {
    nombre: "Misterio",
    metaFrase: "un buen enigma que te atrape",
    detalleSeo: "pistas bien hiladas, suspense inteligente y giros sorprendentes"
  }
};

// ============================================================================
// AQUÍ PUEDES PERSONALIZAR LOS TÍTULOS Y DESCRIPCIONES SEO DE LAS 8 RUTAS DEL SITEMAP
// ============================================================================
export const SEO_PUENTES_DESTACADOS: Record<string, PuenteDestacadoSeo> = {
  "agotado+reir": {
    tituloBase: "Películas para reír si estás agotado",
    descripcion:
      "¿Llegas sin batería tras un día largo? Descubre comedias ligeras, ágiles y sin dramas pesados para desconectar entre risas hoy en El Plan Diario."
  },
  "melancolico+abrazo": {
    tituloBase: "Cine reconfortante para días tristes",
    descripcion:
      "¿Estás sensible hoy? Encuentra películas y series tiernas, luminosas y acogedoras que sientan como sofá, manta y un abrazo en El Plan Diario."
  },
  "estresado+abrazo": {
    tituloBase: "Películas suaves para desconectar del estrés",
    descripcion:
      "Baja revoluciones tras un día intenso con historias cálidas, amables y sin sobresaltos. Tu cartelera tranquila de cine y series en El Plan Diario."
  },
  "aburrido+aventura": {
    tituloBase: "Cine de aventura para salir del aburrimiento",
    descripcion:
      "Sacude la rutina con películas y series vibrantes de aventura, fantasía y ciencia ficción llenas de ritmo para perder la noción del reloj."
  },
  "curioso+misterio": {
    tituloBase: "Películas de misterio para mentes curiosas",
    descripcion:
      "¿Tienes la mente despierta? Explora enigmas elegantes, suspense inteligente y giros que atrapan de principio a fin sin recurrir al terror."
  },
  "melancolico+catarsis": {
    tituloBase: "Dramas emotivos para desahogarte",
    descripcion:
      "Historias honestas, profundas y con alma para emocionarte de verdad, soltar tensión y terminar en paz. Recomendaciones reales en El Plan Diario."
  },
  "agotado+inspiracion": {
    tituloBase: "Historias inspiradoras para recargar pilas",
    descripcion:
      "Recupera la ilusión sin agotarte con películas, música y relatos luminosos que te devuelven las ganas de crear y soñar en El Plan Diario."
  },
  "feliz+reir": {
    tituloBase: "Comedias luminosas para alargar un buen día",
    descripcion:
      "¿Vienes de buen humor? Mantén la buena energía con comedias ingeniosas, personajes con chispa y planes divertidos en El Plan Diario."
  }
};

// Respaldo instantáneo con los títulos curados de «El Plan del Día» por si no hay
// conexión con TMDB o en pruebas locales sin TMDB_API_KEY.
export const TITULOS_CURADOS_CONOCIDOS: Record<string, DetalleTmdbOg> = {
  "movie:346648": {
    titulo: "Paddington 2",
    anio: "2017",
    nota: 7.5,
    sinopsis: "Ternura, humor amable y color cálido para recargar pilas sin exigirte nada.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:120467": {
    titulo: "El gran hotel Budapest",
    anio: "2014",
    nota: 8.0,
    sinopsis: "Comedia visual con ritmo ágil y personajes inolvidables para desconectar del ruido.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:129": {
    titulo: "El viaje de Chihiro",
    anio: "2001",
    nota: 8.5,
    sinopsis: "Un billete de ida a un mundo mágico lleno de asombro, detalle y pura aventura.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:546554": {
    titulo: "Puñales por la espalda",
    anio: "2019",
    nota: 7.8,
    sinopsis: "Un enigma elegante, divertido y lleno de giros para jugar a detective desde el sofá.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "tv:97546": {
    titulo: "Ted Lasso",
    anio: "2020",
    nota: 8.4,
    sinopsis: "Optimismo contagioso y humor con corazón en capítulos que sientan como un abrazo.",
    backdropPath: "",
    posterPath: "",
    tipo: "tv"
  },
  "movie:77338": {
    titulo: "Intocable",
    anio: "2011",
    nota: 8.3,
    sinopsis: "Una amistad luminosa que combina emoción real con risas sinceras.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:508442": {
    titulo: "Soul",
    anio: "2020",
    nota: 8.1,
    sinopsis: "Música, calma y una invitación preciosa a volver a disfrutar las cosas pequeñas.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:137": {
    titulo: "Atrapado en el tiempo",
    anio: "1993",
    nota: 7.6,
    sinopsis: "Un clásico ingenioso y entrañable perfecto para alargar un buen día.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "tv:107113": {
    titulo: "Solo asesinatos en el edificio",
    anio: "2021",
    nota: 8.4,
    sinopsis: "Misterio acogedor en Nueva York con química brillante y humor muy fino.",
    backdropPath: "",
    posterPath: "",
    tipo: "tv"
  },
  "movie:324857": {
    titulo: "Spider-Man: Un nuevo universo",
    anio: "2018",
    nota: 8.4,
    sinopsis: "Energía desbordante, banda sonora increíble y animación que te atrapa al instante.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:207": {
    titulo: "El club de los poetas muertos",
    anio: "1989",
    nota: 8.3,
    sinopsis: "Una historia con alma para emocionarte de verdad y terminar con el pecho en paz.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:1584": {
    titulo: "Escuela de rock",
    anio: "2003",
    nota: 7.1,
    sinopsis: "Risas fáciles, buena música y cero dramas para levantar el ánimo en minutos.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:313369": {
    titulo: "La La Land",
    anio: "2016",
    nota: 7.9,
    sinopsis: "Color, música y sueños grandes en una película hecha para enamorarse del cine.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  },
  "movie:157336": {
    titulo: "Interstellar",
    anio: "2014",
    nota: 8.4,
    sinopsis: "Ciencia ficción épica y emotiva para perder la noción del tiempo.",
    backdropPath: "",
    posterPath: "",
    tipo: "movie"
  }
};

interface EntradaCacheMemoria {
  expiraEn: number;
  datos: DetalleTmdbOg | null;
}

const cacheTmdbMemoria = new Map<string, EntradaCacheMemoria>();

/**
 * Escapa caracteres especiales HTML y limpia saltos de línea para atributos meta.
 */
export function escaparHtml(valor: string): string {
  return String(valor || "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Recorta un texto largo sin partir palabras a la mitad para descripciones OG/SEO.
 */
function recortarTextoLimpio(texto: string, maxCaracteres = 165): string {
  const limpio = String(texto || "").replace(/\s+/g, " ").trim();
  if (limpio.length <= maxCaracteres) return limpio;
  const corte = limpio.slice(0, maxCaracteres - 1);
  const ultimoEspacio = corte.lastIndexOf(" ");
  const base = ultimoEspacio > 40 ? corte.slice(0, ultimoEspacio) : corte;
  return `${base}…`;
}

/**
 * Extrae y valida estrictamente los parámetros de la URL contra listas blancas.
 * Ignora parámetros de campaña (utm_*, fbclid, etc.) o valores inválidos.
 */
export function extraerParametrosPlan(url: URL): ParametrosPlanSeo {
  const deRaw = (url.searchParams.get("de") || "").trim();
  const aRaw = (url.searchParams.get("a") || "").trim();
  const tipoRaw = (url.searchParams.get("tipo") || "").trim();
  const peliRaw = (url.searchParams.get("peli") || "").trim();

  const de = Object.hasOwn(EMOCIONES_SEO, deRaw) ? deRaw : null;
  const a = Object.hasOwn(DESTINOS_SEO, aRaw) ? aRaw : null;

  const tipoExplicito = tipoRaw === "movie" || tipoRaw === "tv" || tipoRaw === "all";
  const tipo: "movie" | "tv" | "all" = tipoExplicito ? tipoRaw : "movie";

  const peli = /^[1-9]\d{0,9}$/.test(peliRaw) ? Number(peliRaw) : null;
  const tieneParametrosSeo = Boolean(de || a || peli || tipo === "tv" || tipo === "all");

  return {
    de,
    a,
    tipo,
    tipoExplicito,
    peli,
    tieneParametrosSeo
  };
}

/**
 * Construye la URL canónica limpia en orden fijo (de, a, tipo, peli),
 * coincidiendo exactamente con sitemap.xml y app.js.
 */
export function construirUrlCanonica(
  params: ParametrosPlanSeo,
  baseSitio: string = URL_SITIO_BASE
): string {
  const baseLimpia = baseSitio.replace(/\/+$/, "");
  const query = new URLSearchParams();

  if (params.de && Object.hasOwn(EMOCIONES_SEO, params.de)) {
    query.set("de", params.de);
  }
  if (params.a && Object.hasOwn(DESTINOS_SEO, params.a)) {
    query.set("a", params.a);
  }

  if (params.peli) {
    query.set("tipo", params.tipo === "tv" ? "tv" : "movie");
    query.set("peli", String(params.peli));
  } else if (params.tipo === "tv" || params.tipo === "all") {
    query.set("tipo", params.tipo);
  }

  const qs = query.toString();
  return qs ? `${baseLimpia}/?${qs}` : `${baseLimpia}/`;
}

/**
 * Consulta la ficha mínima en TMDB para generar vistas previas reales con póster,
 * año y nota. Usa caché en memoria + Cache API de Netlify Edge (si está disponible)
 * y cae suavemente al catálogo curado local si TMDB no responde a tiempo.
 */
export async function consultarDetalleTmdbParaOg(
  peliId: number,
  tipo: "movie" | "tv",
  apiKey: string
): Promise<DetalleTmdbOg | null> {
  const clave = `${tipo}:${peliId}`;
  const respaldoLocal = TITULOS_CURADOS_CONOCIDOS[clave] || null;
  const ahora = Date.now();

  const enMemoria = cacheTmdbMemoria.get(clave);
  if (enMemoria && enMemoria.expiraEn > ahora) {
    return enMemoria.datos ?? respaldoLocal;
  }

  const claveLimpia = (apiKey || "").trim();
  if (!claveLimpia) {
    return respaldoLocal;
  }

  // En Netlify Edge podemos guardar la respuesta normalizada en Cache API (sin api_key)
  let cacheEdge: Cache | null = null;
  const reqCacheSintetica = new Request(
    `https://og-cache.el-plan-diario.internal/tmdb/${tipo}/${peliId}?lang=es-ES`
  );
  if (typeof caches !== "undefined" && typeof caches.open === "function") {
    try {
      cacheEdge = await caches.open(NOMBRE_CACHE_EDGE);
      const hit = await cacheEdge.match(reqCacheSintetica);
      if (hit) {
        const datosCache = (await hit.json()) as DetalleTmdbOg;
        cacheTmdbMemoria.set(clave, { expiraEn: ahora + TTL_CACHE_MEMORIA_MS, datos: datosCache });
        return datosCache;
      }
    } catch {
      cacheEdge = null;
    }
  }

  const esTokenBearer = claveLimpia.startsWith("eyJ") && claveLimpia.length > 60;
  const urlTmdb = new URL(`https://api.themoviedb.org/3/${tipo}/${peliId}`);
  urlTmdb.searchParams.set("language", "es-ES");
  const headers: Record<string, string> = { Accept: "application/json" };

  if (esTokenBearer) {
    headers.Authorization = `Bearer ${claveLimpia}`;
  } else {
    urlTmdb.searchParams.set("api_key", claveLimpia);
  }

  try {
    const resp = await fetch(urlTmdb.toString(), {
      method: "GET",
      headers,
      signal: AbortSignal.timeout(TIMEOUT_TMDB_OG_MS)
    });

    if (!resp.ok) {
      return respaldoLocal;
    }

    const raw = (await resp.json()) as Record<string, unknown>;
    const titulo = String((tipo === "tv" ? raw.name : raw.title) || raw.title || raw.name || "").trim();
    if (!titulo) {
      return respaldoLocal;
    }

    const fechaRaw = String((tipo === "tv" ? raw.first_air_date : raw.release_date) || "");
    const anio = /^\d{4}/.test(fechaRaw) ? fechaRaw.slice(0, 4) : "";
    const notaRaw = typeof raw.vote_average === "number" && raw.vote_average > 0 ? raw.vote_average : null;
    const sinopsis = String(raw.overview || "").trim();
    const regexImagenTmdb = /^\/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp)$/i;
    const backdropPath =
      typeof raw.backdrop_path === "string" && regexImagenTmdb.test(raw.backdrop_path)
        ? raw.backdrop_path
        : "";
    const posterPath =
      typeof raw.poster_path === "string" && regexImagenTmdb.test(raw.poster_path)
        ? raw.poster_path
        : "";

    const detalle: DetalleTmdbOg = {
      titulo,
      anio,
      nota: notaRaw,
      sinopsis,
      backdropPath,
      posterPath,
      tipo
    };

    if (cacheTmdbMemoria.size >= MAX_ENTRADAS_CACHE_MEMORIA) {
      const primeraClave = cacheTmdbMemoria.keys().next().value;
      if (primeraClave) cacheTmdbMemoria.delete(primeraClave);
    }
    cacheTmdbMemoria.set(clave, { expiraEn: ahora + TTL_CACHE_MEMORIA_MS, datos: detalle });

    if (cacheEdge) {
      cacheEdge
        .put(
          reqCacheSintetica,
          new Response(JSON.stringify(detalle), {
            headers: {
              "Content-Type": "application/json; charset=utf-8",
              "Cache-Control": "public, max-age=86400"
            }
          })
        )
        .catch(() => {});
    }

    return detalle;
  } catch {
    return respaldoLocal;
  }
}

/**
 * Construye todos los metadatos SEO y Open Graph según los parámetros del plan
 * y la ficha opcional de TMDB.
 */
export function construirMetadatosSeo(
  params: ParametrosPlanSeo,
  detalleTmdb: DetalleTmdbOg | null = null,
  baseSitio: string = URL_SITIO_BASE
): MetadatosSeo {
  const canonical = construirUrlCanonica(params, baseSitio);
  const origenInfo = params.de ? EMOCIONES_SEO[params.de] : null;
  const destinoInfo = params.a ? DESTINOS_SEO[params.a] : null;
  const puenteTexto = origenInfo && destinoInfo ? `${origenInfo.nombre} ➔ ${destinoInfo.nombre}` : "";
  const etiquetaFormato =
    params.tipo === "tv" ? "Series" : params.tipo === "all" ? "Películas y series" : "Películas";

  let title = TITULO_BASE_SITIO;
  let description = DESCRIPCION_BASE_SITIO;
  let ogType: "website" | "video.movie" | "video.tv_show" = "website";
  let ogImage = IMAGEN_OG_POR_DEFECTO;
  let ogImageType = "image/png";
  let ogImageWidth = "1200";
  let ogImageHeight = "630";
  let ogImageAlt =
    "El Plan Diario: cartelera emocional para elegir películas y series según cómo te sientes hoy";

  // CASO A: Enlace directo a una película o serie con ficha conocida (TMDB o catálogo local)
  if (params.peli && detalleTmdb) {
    const tituloConAnio = detalleTmdb.anio
      ? `${detalleTmdb.titulo} (${detalleTmdb.anio})`
      : detalleTmdb.titulo;
    const etiquetaTipoFicha = detalleTmdb.tipo === "tv" ? "Serie" : "Película";

    title = puenteTexto
      ? `${tituloConAnio} · Plan ${puenteTexto} | El Plan Diario`
      : `${tituloConAnio} — ${etiquetaTipoFicha} y dónde verla | El Plan Diario`;

    const partesDesc: string[] = [];
    if (detalleTmdb.nota) {
      partesDesc.push(`★ ${detalleTmdb.nota.toFixed(1)}/10`);
    }
    if (puenteTexto) {
      partesDesc.push(`Plan ${puenteTexto}`);
    }
    const resumenSinopsis = detalleTmdb.sinopsis
      ? recortarTextoLimpio(detalleTmdb.sinopsis, 140)
      : "Consulta el tráiler, reparto y en qué plataforma verla hoy en El Plan Diario.";
    partesDesc.push(resumenSinopsis);
    description = partesDesc.join(" · ");

    ogType = detalleTmdb.tipo === "tv" ? "video.tv_show" : "video.movie";

    if (detalleTmdb.backdropPath) {
      ogImage = `https://image.tmdb.org/t/p/w1280${detalleTmdb.backdropPath}`;
      ogImageType = "image/jpeg";
      ogImageWidth = "1280";
      ogImageHeight = "720";
      ogImageAlt = `Imagen de ${tituloConAnio} en El Plan Diario`;
    } else if (detalleTmdb.posterPath) {
      ogImage = `https://image.tmdb.org/t/p/w780${detalleTmdb.posterPath}`;
      ogImageType = "image/jpeg";
      ogImageWidth = "780";
      ogImageHeight = "1170";
      ogImageAlt = `Póster de ${tituloConAnio} en El Plan Diario`;
    }
  }
  // CASO B: Enlace directo con ?peli=... sin respuesta de TMDB
  else if (params.peli) {
    const tipoSingular = params.tipo === "tv" ? "serie" : "película";
    title = puenteTexto
      ? `Plan ${puenteTexto}: ${tipoSingular} recomendada | El Plan Diario`
      : `Plan de ${tipoSingular} compartido | El Plan Diario`;
    description = puenteTexto
      ? `Abre esta recomendación pensada para pasar de ${origenInfo?.nombre.toLowerCase()} a ${destinoInfo?.nombre.toLowerCase()}, con tráiler y dónde verla hoy.`
      : `Descubre esta recomendación compartida en El Plan Diario con su tráiler, nota y plataformas donde verla.`;
  }
  // CASO C: Puente emocional completo (?de=...&a=...)
  else if (origenInfo && destinoInfo) {
    const clavePuente = `${params.de}+${params.a}`;
    const destacado = SEO_PUENTES_DESTACADOS[clavePuente];

    if (destacado && params.tipo === "movie") {
      title = `${destacado.tituloBase} (${puenteTexto}) | El Plan Diario`;
      description = destacado.descripcion;
    } else {
      title = `${etiquetaFormato} para pasar de ${origenInfo.nombre} a ${destinoInfo.nombre} | El Plan Diario`;
      description = `${origenInfo.inicioFrase} y buscas ${destinoInfo.metaFrase}. Descubre ${etiquetaFormato.toLowerCase()} con ${destinoInfo.detalleSeo} en El Plan Diario.`;
    }
    ogImageAlt = `${title} — El Plan Diario`;
  }
  // CASO D: Parámetro parcial (solo de, solo a o solo tipo=tv|all)
  else if (origenInfo) {
    title = `${etiquetaFormato} si estás ${origenInfo.nombre.toLowerCase()} hoy | El Plan Diario`;
    description = `${origenInfo.inicioFrase}. Elige cómo quieres sentirte al terminar y descubre tu cartelera personalizada de ${etiquetaFormato.toLowerCase()} en El Plan Diario.`;
  } else if (destinoInfo) {
    title = `${etiquetaFormato} para sentir ${destinoInfo.nombre.toLowerCase()} | El Plan Diario`;
    description = `¿Buscas ${destinoInfo.metaFrase}? Explora recomendaciones reales con ${destinoInfo.detalleSeo} en El Plan Diario.`;
  } else if (params.tipo === "tv" || params.tipo === "all") {
    title = `${etiquetaFormato} según cómo late tu día | El Plan Diario`;
    description = `Elige cómo te sientes hoy y cómo quieres sentirte al terminar para descubrir ${etiquetaFormato.toLowerCase()} ideales con tráiler y plataformas.`;
  }

  return {
    title,
    description,
    canonical,
    ogTitle: title,
    ogDescription: description,
    ogType,
    ogUrl: canonical,
    ogImage,
    ogImageType,
    ogImageWidth,
    ogImageHeight,
    ogImageAlt,
    twitterCard: "summary_large_image",
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: ogImage,
    twitterImageAlt: ogImageAlt
  };
}

/**
 * Genera el bloque HTML seguro de metadatos SEO / Open Graph / Twitter
 * conservando los mismos IDs de index.html.
 */
function construirBloqueHtmlSeo(meta: MetadatosSeo): string {
  return `${MARCA_INICIO_SEO}
  <title>${escaparHtml(meta.title)}</title>
  <!-- Metaetiquetas SEO reales para Google y vista previa enriquecida en redes sociales -->
  <meta
    id="meta-description"
    name="description"
    content="${escaparHtml(meta.description)}"
  />
  <meta name="robots" content="index, follow" />
  <link id="link-canonical" rel="canonical" href="${escaparHtml(meta.canonical)}" />
  <meta property="og:site_name" content="El Plan Diario" />
  <meta id="meta-og-title" property="og:title" content="${escaparHtml(meta.ogTitle)}" />
  <meta
    id="meta-og-description"
    property="og:description"
    content="${escaparHtml(meta.ogDescription)}"
  />
  <meta id="meta-og-type" property="og:type" content="${escaparHtml(meta.ogType)}" />
  <meta id="meta-og-url" property="og:url" content="${escaparHtml(meta.ogUrl)}" />
  <meta property="og:locale" content="es_ES" />
  <meta id="meta-og-image" property="og:image" content="${escaparHtml(meta.ogImage)}" />
  <meta id="meta-og-image-type" property="og:image:type" content="${escaparHtml(meta.ogImageType)}" />
  <meta id="meta-og-image-width" property="og:image:width" content="${escaparHtml(meta.ogImageWidth)}" />
  <meta id="meta-og-image-height" property="og:image:height" content="${escaparHtml(meta.ogImageHeight)}" />
  <meta
    id="meta-og-image-alt"
    property="og:image:alt"
    content="${escaparHtml(meta.ogImageAlt)}"
  />
  <meta id="meta-twitter-card" name="twitter:card" content="${escaparHtml(meta.twitterCard)}" />
  <meta id="meta-twitter-title" name="twitter:title" content="${escaparHtml(meta.twitterTitle)}" />
  <meta
    id="meta-twitter-description"
    name="twitter:description"
    content="${escaparHtml(meta.twitterDescription)}"
  />
  <meta id="meta-twitter-image" name="twitter:image" content="${escaparHtml(meta.twitterImage)}" />
  <meta
    id="meta-twitter-image-alt"
    name="twitter:image:alt"
    content="${escaparHtml(meta.twitterImageAlt)}"
  />
  ${MARCA_FIN_SEO}`;
}

/**
 * Inyecta de forma segura el bloque SEO entre las marcas de index.html.
 * Usa indexOf + slice en lugar de replace() para evitar interpretaciones de "$".
 */
export function inyectarMetadatosEnHtml(html: string, meta: MetadatosSeo): string {
  const idxInicio = html.indexOf(MARCA_INICIO_SEO);
  const idxFin = html.indexOf(MARCA_FIN_SEO);
  if (idxInicio === -1 || idxFin === -1 || idxFin < idxInicio) {
    return html;
  }

  const antes = html.slice(0, idxInicio);
  const despues = html.slice(idxFin + MARCA_FIN_SEO.length);
  return `${antes}${construirBloqueHtmlSeo(meta)}${despues}`;
}

/**
 * Handler principal de Netlify Edge Function.
 */
export default async (request: Request, context: Context): Promise<Response | undefined> => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return;
  }

  const url = new URL(request.url);
  const params = extraerParametrosPlan(url);
  if (!params.tieneParametrosSeo) {
    return;
  }

  const apiKey =
    typeof Netlify !== "undefined" && Netlify?.env ? (Netlify.env.get("TMDB_API_KEY") || "").trim() : "";

  const [originResponse, detalleTmdb] = await Promise.all([
    context.next(),
    params.peli
      ? consultarDetalleTmdbParaOg(params.peli, params.tipo === "tv" ? "tv" : "movie", apiKey)
      : Promise.resolve(null)
  ]);

  const contentType = originResponse.headers.get("content-type") || "";
  if (originResponse.status !== 200 || !contentType.includes("text/html")) {
    return originResponse;
  }

  const headers = new Headers(originResponse.headers);
  headers.delete("content-length");
  headers.delete("etag");
  headers.set("content-type", "text/html; charset=utf-8");
  headers.set("cache-control", "public, max-age=0, must-revalidate");

  for (const [clave, valor] of Object.entries(CABECERAS_SEGURIDAD_HTML)) {
    headers.set(clave, valor);
  }

  if (request.method === "HEAD") {
    return new Response(null, { status: 200, headers });
  }

  const htmlOriginal = await originResponse.text();
  const metadatos = construirMetadatosSeo(params, detalleTmdb, URL_SITIO_BASE);
  const htmlFinal = inyectarMetadatosEnHtml(htmlOriginal, metadatos);

  return new Response(htmlFinal, {
    status: 200,
    headers
  });
};

export const config: Config = {
  path: ["/", "/index.html"],
  onError: "bypass"
};
