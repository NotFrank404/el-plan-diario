
/**
 * Devuelve "tv" si el elemento es una serie o "movie" si es una película.
 */
function obtenerTipoContenido(item) {
  if (!item) return "movie";
  if (item.media_type === "tv" || item.media_type === "movie") return item.media_type;
  if (item.first_air_date || item.name || typeof item.number_of_seasons === "number") return "tv";
  return "movie";
}

/**
 * Clave única para distinguir películas y series en localStorage (evita colisiones de ID en TMDB).
 */
function obtenerClaveItem(itemOId, tipoPorDefecto = "movie") {
  if (itemOId && typeof itemOId === "object") {
    const tipo = obtenerTipoContenido(itemOId);
    return `${tipo}:${Number(itemOId.id)}`;
  }
  return `${tipoPorDefecto}:${Number(itemOId)}`;
}

/**
 * Normaliza un objeto de TMDB (película o serie) para usar campos consistentes en toda la web.
 */
function normalizarItemTMDB(item, tipoForzado = null) {
  const mediaType = tipoForzado || obtenerTipoContenido(item);
  const titulo =
    item.title ||
    item.name ||
    item.original_title ||
    item.original_name ||
    (mediaType === "tv" ? "Serie sin título" : "Película sin título");
  const tituloOriginal = item.original_title || item.original_name || titulo;
  const fecha = item.release_date || item.first_air_date || "";
  const genreIds = Array.isArray(item.genre_ids)
    ? item.genre_ids
    : Array.isArray(item.genres)
      ? item.genres.map((g) => Number(g.id)).filter(Boolean)
      : [];

  return {
    ...item,
    id: Number(item.id),
    media_type: mediaType,
    title: titulo,
    original_title: tituloOriginal,
    release_date: fecha,
    genre_ids: genreIds,
    number_of_seasons:
      typeof item.number_of_seasons === "number" ? item.number_of_seasons : null,
    number_of_episodes:
      typeof item.number_of_episodes === "number" ? item.number_of_episodes : null
  };
}
/**
 * Puntúa en cliente cada película o serie según su encaje emocional con la receta activa.
 * AQUÍ PUEDES AJUSTAR EL PESO DE GÉNEROS, PUREZA TONAL, NOTA Y RECONOCIMIENTO.
 */
function puntuarEncajeEmocional(item, perfil) {
  const generosItem = Array.isArray(item.genre_ids) ? item.genre_ids : [];
  const ideales = Array.isArray(perfil?.ideales) ? perfil.ideales : [];
  const bonus = Array.isArray(perfil?.bonus) ? perfil.bonus : [];
  const penalizar = Array.isArray(perfil?.penalizar) ? perfil.penalizar : [];
  const imprescindibles = Array.isArray(perfil?.imprescindiblesIds)
    ? perfil.imprescindiblesIds
    : [];

  const idealesSet = new Set(ideales);
  const bonusSet = new Set(bonus);
  const penalizarSet = new Set(penalizar);

  let puntos = (Number(item.vote_average) || 0) * 10;

  let tieneIdeal = false;
  let todoPermitido = generosItem.length > 0;

  generosItem.forEach((gid) => {
    if (idealesSet.has(gid)) {
      puntos += 12;
      tieneIdeal = true;
    }
    if (bonusSet.has(gid)) {
      puntos += 8;
    }
    if (penalizarSet.has(gid)) {
      puntos -= 12;
    }
    if (!idealesSet.has(gid) && !bonusSet.has(gid)) {
      todoPermitido = false;
    }
  });

  // En "Abrazo cálido" para Series, priorizamos títulos familiares y tiernos sobre comedias ácidas
  if (perfil?.destinoId === "abrazo" && item.media_type === "tv" && generosItem.includes(10751)) {
    puntos += 16;
  }

  // Afinidad curada para títulos emblemáticos de este estado de ánimo
  if (imprescindibles.includes(Number(item.id))) {
    puntos += 20;
  }

  // Penalizamos títulos casi sin actividad reciente para evitar rarezas regionales con nota inflada
  if ((Number(item.popularity) || 0) < 8) {
    puntos -= 18;
  }

  // Bonus de pureza tonal cuando todos sus géneros encajan en la receta sin mezclas extrañas
  if (tieneIdeal && todoPermitido) {
    puntos += 10;
  }

  // Desempate por reconocimiento público (sin aplastar el encaje emocional)
  const votos = Math.max(10, Number(item.vote_count) || 10);
  puntos += Math.min(12, Math.log10(votos) * 3);

  // Priorizamos fichas con sinopsis legible en español
  if (item.overview && item.overview.trim().length > 20) {
    puntos += 4;
  }

  return puntos;
}

/**
 * Extrae la raíz aproximada de una franquicia para evitar varias entregas seguidas en el Lote 1.
 */
function obtenerRaizFranquicia(titulo) {
  const limpio = String(titulo || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  let raiz = limpio.split(/[:(]|\s+-\s+/)[0].trim();
  const sinNumero = raiz.replace(/\s+(?:parte\s+\w+|ii+|iv|v|vi+|ix|x|\d+)$/i, "").trim();
  if (sinNumero.length >= 5) {
    raiz = sinNumero;
  }
  return raiz.length >= 4 ? raiz : limpio;
}

/**
 * Mantiene como máximo 1 entrega por franquicia dentro de los primeros puestos del lote,
 * desplazando secuelas o spin-offs a puestos posteriores sin perder ningún resultado.
 */
function aplicarVariedadFranquicias(lista, limiteObjetivo) {
  const principales = [];
  const diferidos = [];
  const raicesEnLote = new Set();

  lista.forEach((item) => {
    const raiz = obtenerRaizFranquicia(item.title || item.original_title);
    if (principales.length < limiteObjetivo && !raicesEnLote.has(raiz)) {
      raicesEnLote.add(raiz);
      principales.push(item);
    } else {
      diferidos.push(item);
    }
  });

  return [...principales, ...diferidos];
}
/**
 * Consulta `/discover/movie` o `/discover/tv` en TMDB, evita repeticiones entre lotes
 * y ordena los candidatos según su precisión emocional.
 */
async function consultarDiscoverPorTipo(
  tipo,
  params,
  apiKey,
  paginaInicial,
  colaInicial,
  vistasClaves,
  clavesMostradas,
  limiteObjetivo,
  perfilPuntuacion,
  totalPaginasPrevio = 1
) {
  const ruta = tipo === "tv" ? "/discover/tv" : "/discover/movie";
  const pool = [];
  const clavesPool = new Set();

  // La misma nota se exige a la búsqueda, los lotes pendientes y los títulos destacados.
  const agregarSiElegible = (item) => {
    if (!(Number(item.vote_average) >= Number(params.vote_average_gte))) return false;
    const clave = obtenerClaveItem(item);
    if (vistasClaves.has(clave) || clavesMostradas.has(clave) || clavesPool.has(clave)) {
      return false;
    }
    clavesPool.add(clave);
    pool.push(item);
    return true;
  };

  if (Array.isArray(colaInicial)) {
    colaInicial.forEach((item) => {
      agregarSiElegible(item);
    });
  }

  const parametrosBase = {
    language: params.language,
    sort_by: params.sort_by || "popularity.desc",
    include_adult: "false",
    with_genres: params.with_genres,
    without_genres: params.without_genres,
    "vote_average.gte": String(params.vote_average_gte),
    "vote_count.gte": String(params.vote_count_gte)
  };
  if (params.without_keywords) {
    parametrosBase.without_keywords = params.without_keywords;
  }
  if (params.with_runtime_gte) {
    parametrosBase["with_runtime.gte"] = String(params.with_runtime_gte);
  }
  if (params.with_runtime_lte) {
    parametrosBase["with_runtime.lte"] = String(params.with_runtime_lte);
  }
  if (params.with_watch_providers) {
    parametrosBase.watch_region = params.watch_region || CONFIG_TMDB.paisStreaming;
    parametrosBase.with_watch_providers = params.with_watch_providers;
    parametrosBase.with_watch_monetization_types =
      params.with_watch_monetization_types || "flatrate|free|ads";
  }
  if (params.vote_count_lte) {
    parametrosBase["vote_count.lte"] = String(params.vote_count_lte);
  }
  if (tipo === "movie") {
    if (params.primary_release_date_gte) {
      parametrosBase["primary_release_date.gte"] = params.primary_release_date_gte;
    }
    if (params.primary_release_date_lte) {
      parametrosBase["primary_release_date.lte"] = params.primary_release_date_lte;
    }
  } else {
    if (params.first_air_date_gte) {
      parametrosBase["first_air_date.gte"] = params.first_air_date_gte;
    }
    if (params.first_air_date_lte) {
      parametrosBase["first_air_date.lte"] = params.first_air_date_lte;
    }
  }

  let paginaCursor = Math.max(1, Number(paginaInicial) || 1);
  let totalPaginas = Math.max(1, Number(totalPaginasPrevio) || 1);
  let limitePaginas = paginaCursor === 1 ? 20 : Math.min(totalPaginas, 20);
  let peticionesHechas = 0;
  const tamanoPoolObjetivo = Math.max(limiteObjetivo * 2, 24);

  const pedirPaginaDiscover = async (sortOverride, pageNum) => {
    const { url, opcionesFetch } = prepararPeticionTMDB(ruta, apiKey, {
      ...parametrosBase,
      sort_by: sortOverride || parametrosBase.sort_by,
      page: String(pageNum)
    });
    const respuesta = await fetchConTimeout(url, opcionesFetch);

    if (!respuesta.ok) {
      if (respuesta.status === 401 || respuesta.status === 403) {
        throw new Error("CLAVE_INVALIDA");
      }
      throw new Error(`HTTP_${respuesta.status}`);
    }

    const datos = await respuesta.json();
    totalPaginas = Math.max(1, Number(datos.total_pages) || totalPaginas);
    limitePaginas = Math.min(totalPaginas, 20);

    if (Array.isArray(datos.results)) {
      datos.results.forEach((raw) => {
        agregarSiElegible(normalizarItemTMDB(raw, tipo));
      });
    }
  };

  if (paginaCursor === 1) {
    if (params.vote_count_lte) {
      // En modo «Solo joyas ocultas» pedimos páginas 1 y 2 ordenadas por nota sin sesgar a los más votados
      await pedirPaginaDiscover(parametrosBase.sort_by, 1);
      if (totalPaginas >= 2 && pool.length < tamanoPoolObjetivo) {
        await pedirPaginaDiscover(parametrosBase.sort_by, 2);
        paginaCursor = 3;
      } else {
        paginaCursor = 2;
      }
    } else {
      // En Lote 1 combinamos dos perspectivas en TMDB: el orden emocional elegido + los más votados
      await pedirPaginaDiscover(parametrosBase.sort_by, 1);
      if (totalPaginas >= 1) {
        const segundoOrden =
          parametrosBase.sort_by === "vote_count.desc" ? "popularity.desc" : "vote_count.desc";
        await pedirPaginaDiscover(segundoOrden, 1);
      }
      paginaCursor = 2;
    }
  } else {
    while (
      peticionesHechas < 2 &&
      pool.length < tamanoPoolObjetivo &&
      paginaCursor <= limitePaginas
    ) {
      await pedirPaginaDiscover(parametrosBase.sort_by, paginaCursor);
      peticionesHechas += 1;
      paginaCursor += 1;
    }
  }

  // Integramos los imprescindibles curados en la misma sección cuando no hay filtros restrictivos
  const listaImprescindibles = Array.isArray(perfilPuntuacion?.imprescindiblesIds)
    ? perfilPuntuacion.imprescindiblesIds
    : [];
  const imprescindiblesSet = new Set(listaImprescindibles);

  const esLoteInicialLimpio =
    Number(paginaInicial) === 1 && (!Array.isArray(colaInicial) || colaInicial.length === 0);
  const sinFiltrosRestrictivos =
    !params.with_watch_providers &&
    !params.with_runtime_gte &&
    !params.with_runtime_lte &&
    !params.vote_count_lte &&
    !params.primary_release_date_gte &&
    !params.primary_release_date_lte &&
    !params.first_air_date_gte &&
    !params.first_air_date_lte &&
    estado.filtros.compania !== "familia";

  if (esLoteInicialLimpio && sinFiltrosRestrictivos && listaImprescindibles.length > 0) {
    const faltantes = listaImprescindibles
      .filter((id) => {
        const clave = `${tipo}:${Number(id)}`;
        return !clavesPool.has(clave) && !vistasClaves.has(clave) && !clavesMostradas.has(clave);
      })
      .slice(0, 3);

    if (faltantes.length > 0) {
      const respuestasDetalle = await Promise.allSettled(
        faltantes.map(async (id) => {
          const { url, opcionesFetch } = prepararPeticionTMDB(`/${tipo}/${id}`, apiKey, {
            language: params.language
          });
          const resp = await fetchConTimeout(url, opcionesFetch, 6000);
          if (!resp.ok) return null;
          return resp.json();
        })
      );

      const notaMinimaImprescindible =
        estado.notaMinimaPersonalizada !== null ? Number(params.vote_average_gte) : 7.0;

      respuestasDetalle.forEach((res) => {
        if (res.status !== "fulfilled" || !res.value || !res.value.id) return;
        const item = normalizarItemTMDB(res.value, tipo);
        if ((Number(item.vote_average) || 0) >= notaMinimaImprescindible) {
          item.esImprescindible = true;
          agregarSiElegible(item);
        }
      });
    }
  }

  pool.forEach((item) => {
    if (imprescindiblesSet.has(Number(item.id))) {
      item.esImprescindible = true;
    }
  });

  // Reordenamos por precisión emocional y aplicamos variedad para no apilar sagas repetidas
  pool.sort(
    (a, b) =>
      puntuarEncajeEmocional(b, perfilPuntuacion) -
      puntuarEncajeEmocional(a, perfilPuntuacion)
  );
  const poolVariado = aplicarVariedadFranquicias(pool, limiteObjetivo);

  const seleccionados = poolVariado.slice(0, limiteObjetivo);
  const restantes = poolVariado.slice(limiteObjetivo);

  return {
    seleccionados,
    restantes,
    paginaSiguiente: paginaCursor,
    totalPaginas
  };
}

/**
 * Intercala películas y series en modo "Todo" para una cartelera equilibrada.
 */
function intercalarResultados(listaPeliculas, listaSeries) {
  const combinados = [];
  const maxLen = Math.max(listaPeliculas.length, listaSeries.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (i < listaPeliculas.length) combinados.push(listaPeliculas[i]);
    if (i < listaSeries.length) combinados.push(listaSeries[i]);
  }
  return combinados;
}


// Agrupa los planes de una marca sin juntar servicios distintos que comparten enlace.
function agruparPlataformas(lista) {
  const marcas = new Map();
  for (const proveedor of lista || []) {
    const nombre = proveedor?.provider_name?.trim();
    if (!nombre) continue;
    const marca = nombre.replace(/ Standard with Ads$/i, "");
    const clave = marca.toLowerCase();
    if (!marcas.has(clave) || marca === nombre) marcas.set(clave, proveedor);
  }
  return [...marcas.values()];
}
