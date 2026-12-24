/* ==========================================================================
   EL PLAN DIARIO — EL CEREBRO DE LA PÁGINA (app.js)
   ==========================================================================
   Aquí guardamos la "personalidad" de cada emoción, sus colores ambientales
   y las instrucciones para reaccionar cuando haces clic en las tarjetas.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CONFIGURACIÓN DE EMOCIONES (AQUÍ PUEDES CAMBIAR TEXTOS Y COLORES)
   -------------------------------------------------------------------------- */
const EMOCIONES_ACTUALES = {
  agotado: {
    nombre: "Agotado",
    emoji: "",
    inicioFrase: "Llegas agotado",
    colorFondo1: "#ebe0cf",
    colorFondo2: "#e4d7c3",
    colorAcento: "#b84a27",
    colorSuave: "#f6e7df",
    colorFondo1Noche: "rgba(235, 140, 99, 0.14)",
    colorFondo2Noche: "rgba(214, 169, 128, 0.1)",
    colorAcentoNoche: "#eb8c63",
    colorSuaveNoche: "#2f231d"
  },
  estresado: {
    nombre: "Estresado",
    emoji: "",
    inicioFrase: "Tuviste un día intenso",
    colorFondo1: "#eddcd9",
    colorFondo2: "#e8dfd2",
    colorAcento: "#b92d34",
    colorSuave: "#f7e4e4",
    colorFondo1Noche: "rgba(240, 123, 128, 0.14)",
    colorFondo2Noche: "rgba(238, 152, 108, 0.1)",
    colorAcentoNoche: "#f07b80",
    colorSuaveNoche: "#302022"
  },
  melancolico: {
    nombre: "Triste",
    emoji: "",
    inicioFrase: "Estás sensible hoy",
    colorFondo1: "#dde5ec",
    colorFondo2: "#e4e0eb",
    colorAcento: "#1f5c99",
    colorSuave: "#e4edf5",
    colorFondo1Noche: "rgba(124, 180, 235, 0.14)",
    colorFondo2Noche: "rgba(167, 139, 250, 0.1)",
    colorAcentoNoche: "#7cb4eb",
    colorSuaveNoche: "#1e2732"
  },
  aburrido: {
    nombre: "Aburrido",
    emoji: "",
    inicioFrase: "Buscas salir de la rutina",
    colorFondo1: "#dde8e0",
    colorFondo2: "#ebe5d2",
    colorAcento: "#1f6f50",
    colorSuave: "#e3f0e9",
    colorFondo1Noche: "rgba(104, 201, 157, 0.14)",
    colorFondo2Noche: "rgba(229, 163, 68, 0.1)",
    colorAcentoNoche: "#68c99d",
    colorSuaveNoche: "#1d2b24"
  },
  feliz: {
    nombre: "Feliz",
    emoji: "",
    inicioFrase: "Vienes con buen humor",
    colorFondo1: "#efe6cc",
    colorFondo2: "#ecdcd0",
    colorAcento: "#a8680a",
    colorSuave: "#f5ecd6",
    colorFondo1Noche: "rgba(229, 163, 68, 0.15)",
    colorFondo2Noche: "rgba(235, 140, 99, 0.1)",
    colorAcentoNoche: "#e5a344",
    colorSuaveNoche: "#2f271a"
  },
  curioso: {
    nombre: "Curioso",
    emoji: "",
    inicioFrase: "Tienes la mente despierta",
    colorFondo1: "#e5dfec",
    colorFondo2: "#dde6ec",
    colorAcento: "#623b8c",
    colorSuave: "#ece5f4",
    colorFondo1Noche: "rgba(183, 148, 232, 0.14)",
    colorFondo2Noche: "rgba(124, 180, 235, 0.1)",
    colorAcentoNoche: "#b794e8",
    colorSuaveNoche: "#282133"
  }
};

const DESTINOS_EMOCIONALES = {
  reir: {
    nombre: "Pasarlo bien",
    emoji: "",
    metaFrase: "desconectar entre risas",
    colorFondo2: "#efe6cc",
    colorAcento: "#a8680a",
    colorSuave: "#f5ecd6",
    colorFondo2Noche: "rgba(229, 163, 68, 0.14)",
    colorAcentoNoche: "#e5a344",
    colorSuaveNoche: "#2f271a"
  },
  abrazo: {
    nombre: "Sofá y manta",
    emoji: "",
    metaFrase: "una historia tierna y acogedora",
    colorFondo2: "#ebe0cf",
    colorAcento: "#b84a27",
    colorSuave: "#f6e7df",
    colorFondo2Noche: "rgba(235, 140, 99, 0.14)",
    colorAcentoNoche: "#eb8c63",
    colorSuaveNoche: "#2f231d"
  },
  catarsis: {
    nombre: "Desahogarme",
    emoji: "",
    metaFrase: "emocionarte y soltar tensión",
    colorFondo2: "#dde5ec",
    colorAcento: "#1f5c99",
    colorSuave: "#e4edf5",
    colorFondo2Noche: "rgba(124, 180, 235, 0.14)",
    colorAcentoNoche: "#7cb4eb",
    colorSuaveNoche: "#1e2732"
  },
  aventura: {
    nombre: "Con adrenalina",
    emoji: "",
    metaFrase: "un viaje lleno de ritmo",
    colorFondo2: "#eddcd9",
    colorAcento: "#b92d34",
    colorSuave: "#f7e4e4",
    colorFondo2Noche: "rgba(240, 123, 128, 0.14)",
    colorAcentoNoche: "#f07b80",
    colorSuaveNoche: "#302022"
  },
  inspiracion: {
    nombre: "Inspiración",
    emoji: "",
    metaFrase: "terminar con ilusión",
    colorFondo2: "#dde8e0",
    colorAcento: "#1f6f50",
    colorSuave: "#e3f0e9",
    colorFondo2Noche: "rgba(104, 201, 157, 0.14)",
    colorAcentoNoche: "#68c99d",
    colorSuaveNoche: "#1d2b24"
  },
  misterio: {
    nombre: "Misterio",
    emoji: "",
    metaFrase: "un buen enigma que te atrape",
    colorFondo2: "#e5dfec",
    colorAcento: "#623b8c",
    colorSuave: "#ece5f4",
    colorFondo2Noche: "rgba(183, 148, 232, 0.14)",
    colorAcentoNoche: "#b794e8",
    colorSuaveNoche: "#282133"
  }
};

/* Mensajes cortos para combinaciones habituales */
const MENSAJES_ESPECIALES = {
  "agotado+abrazo": "Plan de sofá y manta: una historia suave y sin sobresaltos.",
  "estresado+reir": "Antiestrés inmediato: risas ligeras para soltar tensiones.",
  "estresado+abrazo": "Una historia cálida y tranquila para bajar revoluciones.",
  "melancolico+catarsis": "Una historia honesta para emocionarte y desahogarte a gusto.",
  "aburrido+aventura": "Ritmo y mundos nuevos para sacudir la rutina.",
  "curioso+misterio": "Pistas y giros inteligentes para atrapar tu atención."
};

/* --------------------------------------------------------------------------
   2. EL TRADUCTOR DE RECETAS EMOCIONALES (FASE 2 — DICCIONARIOS DE CINE)
   --------------------------------------------------------------------------
   Aquí puedes personalizar los géneros, el ritmo, el tono y la nota mínima
   de cada receta. Los números (28, 35, 16...) son los códigos oficiales que
   usa la base de datos de cine TMDB que conectaremos en la Fase 3.
   -------------------------------------------------------------------------- */
const GENEROS_TMDB = {
  28: { nombre: "Acción", emoji: "💥" },
  12: { nombre: "Aventura", emoji: "🧭" },
  16: { nombre: "Animación", emoji: "🎨" },
  35: { nombre: "Comedia", emoji: "😂" },
  80: { nombre: "Crimen", emoji: "🕵️" },
  99: { nombre: "Documental", emoji: "🌍" },
  18: { nombre: "Drama", emoji: "🎭" },
  10751: { nombre: "Familia", emoji: "🏡" },
  14: { nombre: "Fantasía", emoji: "🪄" },
  36: { nombre: "Historia", emoji: "📜" },
  27: { nombre: "Terror", emoji: "👻" },
  10402: { nombre: "Música", emoji: "🎵" },
  9648: { nombre: "Misterio", emoji: "🧩" },
  10749: { nombre: "Romance", emoji: "💛" },
  878: { nombre: "Ciencia ficción", emoji: "🚀" },
  53: { nombre: "Suspense", emoji: "⚡" },
  10752: { nombre: "Bélica", emoji: "🪖" }
};

/* Géneros oficiales de SERIES (TV) en TMDB (Fase 7) */
const GENEROS_TMDB_TV = {
  10759: { nombre: "Acción y Aventura", emoji: "💥" },
  16: { nombre: "Animación", emoji: "🎨" },
  35: { nombre: "Comedia", emoji: "😂" },
  80: { nombre: "Crimen", emoji: "🕵️" },
  99: { nombre: "Documental", emoji: "🌍" },
  18: { nombre: "Drama", emoji: "🎭" },
  10751: { nombre: "Familia", emoji: "🏡" },
  10762: { nombre: "Infantil", emoji: "🧸" },
  9648: { nombre: "Misterio", emoji: "🧩" },
  10763: { nombre: "Noticias", emoji: "📰" },
  10764: { nombre: "Reality", emoji: "📺" },
  10765: { nombre: "Sci-Fi y Fantasía", emoji: "🚀" },
  10766: { nombre: "Telenovela", emoji: "💔" },
  10767: { nombre: "Talk Show", emoji: "🎙️" },
  10768: { nombre: "Guerra y Política", emoji: "🪖" },
  37: { nombre: "Western", emoji: "🤠" }
};

/* Géneros de TV que son ruido para ficción/entretenimiento emocional (siempre excluidos en TMDB, ocultos en pastillas para no saturar) */
const GENEROS_RUIDO_TV_SIEMPRE_OCULTOS = [10763, 10767, 10764, 10766, 10762];

/* Palabras clave oficiales de TMDB (without_keywords) para blindar el tono emocional
   cuando los géneros amplios de TMDB mezclan terror, zombis, tragedia o humor cruel */
const KEYWORDS_EVITAR_POR_DESTINO = {
  // Evita terror, zombis, slasher, gore, suicidio, enfermedad terminal, tragedia y ataques de pánico
  reir: "315058,12377,186565,12339,10292,236,6564,10614,189150,231500",
  // Evita todo lo anterior + familia disfuncional, humor escatológico/oscuro, drogas y animación adulta
  abrazo:
    "315058,12377,186565,12339,10292,10327,250593,209568,256183,295907,236,6564,10614,189150,10041,9964,10123,11475,14964,231500,161919",
  // Evita terror, zombis, postapocalipsis/infección (p. ej. The Last of Us) y juegos mortales
  catarsis: "315058,12377,186565,12339,10292,10327,4458,359337,4884,17995,250593,295702",
  // Evita zombis, slasher, gore y antologías de terror (sin quitar 315058 para conservar Stranger Things)
  aventura: "12377,186565,12339,10292,10327,250593,209568,295907,3358,295702",
  // Evita terror, asesinos en serie, sectas y narcotráfico en documentales/biografías
  inspiracion: "315058,12377,12339,10292,10714,6158,14964",
  // Evita slashers (Crystal Lake), antologías de terror (American Horror Story) y zombis
  misterio: "12339,250593,12377,186565,10327"
};

/* Selección curada de títulos emblemáticos 100 % fieles a cada destino emocional.
   Se integran directamente en la misma cartelera (#movies-grid) junto al buscador de TMDB. */
const IMPRESCINDIBLES_POR_DESTINO = {
  tv: {
    reir: [2316, 1668, 1421, 48891, 8592], // The Office, Friends, Modern Family, Brooklyn Nine-Nine, Parks & Rec
    abrazo: [97546, 4586, 124834, 70785, 61662], // Ted Lasso, Las chicas Gilmore, Heartstopper, Anne with an E, Schitt's Creek
    catarsis: [67136, 87108, 65494, 87739], // This Is Us, Chernobyl, The Crown, Gambito de dama
    aventura: [66732, 82856, 37854, 246], // Stranger Things, The Mandalorian, One Piece, Avatar: La leyenda de Aang
    inspiracion: [68595, 83880, 58474, 79525], // Planeta Tierra II, Nuestro planeta, Cosmos, El último baile
    misterio: [70523, 19885, 95396, 4607, 46648, 107113] // Dark, Sherlock, Separación, Perdidos, True Detective, Solo asesinatos en el edificio
  },
  movie: {
    reir: [120467, 137, 8363, 18785, 445571, 1584], // El gran hotel Budapest, Atrapado en el tiempo, Supersalidos, Resacón en Las Vegas, Noche de juegos, Escuela de rock
    abrazo: [77338, 194, 346648, 8392, 354912, 122906], // Intocable, Amelie, Paddington 2, Mi vecino Totoro, Coco, Una cuestión de tiempo
    catarsis: [278, 1402, 489, 207, 637, 492188], // Cadena perpetua, En busca de la felicidad, El indomable Will Hunting, El club de los poetas muertos, La vida es bella, Historia de un matrimonio
    aventura: [120, 85, 693134, 157336, 129, 324857], // El Señor de los Anillos, En busca del arca perdida, Dune: Parte dos, Interstellar, El viaje de Chihiro, Spider-Man: Un nuevo universo
    inspiracion: [508442, 71, 244786, 381284, 313369, 37165], // Soul, Billy Elliot, Whiplash, Figuras ocultas, La La Land, El show de Truman
    misterio: [546554, 11324, 1124, 210577, 807, 146233] // Puñales por la espalda, Shutter Island, El prestigio, Perdida, Seven, Prisioneros
  }
};

/* Receta base de CINE según cómo quieres sentirte al terminar la película (Paso 2) */
const RECETAS_BASE_POR_DESTINO = {
  reir: {
    tituloReceta: "Dosis de risas ligeras",
    generosIdeales: [35],
    generosBonus: [10751, 10749],
    generosPenalizar: [18, 80, 53, 28, 878],
    generosEvitar: [27, 10752, 53, 99],
    ritmo: "Ágil y desenfadado",
    tono: "Luminoso, ingenioso y sin dramas pesados",
    notaMinima: 6.8,
    votosMinimos: 500,
    explicacionBase:
      "Buscamos humor amable, personajes con chispa y situaciones divertidas para despejar la cabeza."
  },
  abrazo: {
    tituloReceta: "Cine manta y taza caliente",
    generosIdeales: [10751, 16, 10749],
    generosBonus: [35, 14, 10402],
    generosPenalizar: [18, 878],
    generosEvitar: [27, 53, 80, 10752, 28, 9648],
    ritmo: "Tranquilo y envolvente",
    tono: "Tierno, humano y con final luminoso",
    notaMinima: 7.0,
    votosMinimos: 450,
    explicacionBase:
      "Priorizamos historias amables, relaciones cercanas y esa sensación acogedora que te cuida."
  },
  catarsis: {
    tituloReceta: "Emoción honesta para desahogarse",
    generosIdeales: [18],
    generosBonus: [10749, 10402, 36],
    generosPenalizar: [35, 14, 878, 12],
    generosEvitar: [27, 28, 35, 16, 878, 12, 10752, 37, 53],
    ritmo: "Pausado y profundo",
    tono: "Sensible, sincero y liberador",
    notaMinima: 7.3,
    votosMinimos: 550,
    explicacionBase:
      "Elegimos relatos con alma y sensibilidad para emocionarte de verdad y quedarte en paz al terminar."
  },
  aventura: {
    tituloReceta: "Billete de ida a otro mundo",
    generosIdeales: [12, 14, 878],
    generosBonus: [28, 16],
    generosPenalizar: [80, 18, 10749],
    generosEvitar: [99, 10752, 27],
    ritmo: "Vibrante y dinámico",
    tono: "Épico, entretenido y lleno de descubrimientos",
    notaMinima: 6.9,
    votosMinimos: 600,
    explicacionBase:
      "Apostamos por viajes inmersivos, mundos fascinantes y ritmo constante para desconectar del reloj."
  },
  inspiracion: {
    tituloReceta: "Chispa creativa y pura ilusión",
    generosIdeales: [10402, 36, 99],
    generosBonus: [18, 10751, 16],
    generosPenalizar: [28, 878],
    generosEvitar: [27, 53, 80, 10752, 28],
    ritmo: "Fluido y estimulante",
    tono: "Esperanzador, bello visualmente y motivador",
    notaMinima: 7.2,
    votosMinimos: 450,
    explicacionBase:
      "Combinamos música, imaginación e historias luminosas que te devuelven las ganas de crear y soñar."
  },
  misterio: {
    tituloReceta: "Enigma elegante de principio a fin",
    generosIdeales: [9648],
    generosBonus: [53, 80, 878],
    generosPenalizar: [35, 10749],
    generosEvitar: [27, 10751, 16, 10752],
    ritmo: "Intrigante y bien medido",
    tono: "Astuto, absorbente y con giros inteligentes",
    notaMinima: 7.1,
    votosMinimos: 550,
    explicacionBase:
      "Te proponemos pistas bien hiladas y suspense inteligente para atrapar tu mente sin recurrir al terror."
  }
};

/* Receta base propia de SERIES (TV) en TMDB según cómo quieres sentirte (Paso 2) */
const RECETAS_BASE_TV_POR_DESTINO = {
  reir: {
    generosIdeales: [35],
    generosBonus: [10751],
    generosPenalizar: [16, 9648, 10765],
    generosEvitar: [18, 10759, 10768, 99],
    votosMinimosTv: 350
  },
  abrazo: {
    generosIdeales: [10751, 35],
    generosBonus: [10751],
    generosPenalizar: [37],
    generosEvitar: [10759, 10765, 9648, 80, 10768, 16, 99],
    votosMinimosTv: 450
  },
  catarsis: {
    generosIdeales: [18],
    generosBonus: [10751],
    generosPenalizar: [9648, 80, 37],
    generosEvitar: [35, 16, 10759, 10765, 10768, 99],
    votosMinimosTv: 450
  },
  aventura: {
    generosIdeales: [10759, 10765],
    generosBonus: [10759, 10765],
    generosPenalizar: [],
    generosEvitar: [99, 10768, 80],
    votosMinimosTv: 350
  },
  inspiracion: {
    generosIdeales: [99, 10751],
    generosBonus: [99, 10751],
    generosPenalizar: [16, 80, 9648],
    generosEvitar: [80, 10759, 10765, 10768],
    ordenPreferidoTv: "vote_average.desc",
    votosMinimosTv: 350
  },
  misterio: {
    generosIdeales: [9648],
    generosBonus: [80, 10765, 18],
    generosPenalizar: [35, 10759],
    generosEvitar: [10751, 16, 10768, 99],
    votosMinimosTv: 350
  }
};

/* Ajustes finos según cómo llegas hoy (Paso 1) para proteger tu energía */
const AJUSTES_POR_ESTADO_ACTUAL = {
  agotado: {
    etiquetaAjuste: "Filtro sofá y manta",
    emojiAjuste: "🛋️",
    evitarExtra: [53, 10752, 27, 80],
    evitarExtraTv: [10768, 9648, 10759],
    sortBy: "popularity.desc",
    ritmoExtra: "fácil de seguir y sin tramas enrevesadas",
    ajusteNota: 0,
    consejoExtra:
      "Como hoy llegas agotado, evitamos sustos y giros agotadores para que disfrutes sin esfuerzo."
  },
  estresado: {
    etiquetaAjuste: "Escudo antiestrés",
    emojiAjuste: "🛡️",
    evitarExtra: [27, 53, 10752, 18, 80],
    evitarExtraTv: [10768, 18, 80, 9648, 10759],
    sortBy: "popularity.desc",
    ritmoExtra: "sin tensión innecesaria ni dramas duros",
    ajusteNota: 0.1,
    consejoExtra:
      "Activamos el escudo antiestrés para mantener a raya la tensión y cuidar tu descanso mental."
  },
  melancolico: {
    etiquetaAjuste: "Cuidado emocional",
    emojiAjuste: "💙",
    evitarExtra: [27, 10752, 80, 28],
    evitarExtraTv: [10768, 80, 10759],
    sortBy: "vote_average.desc",
    ritmoExtra: "delicado, cálido y respetuoso con tu momento",
    ajusteNota: 0.2,
    consejoExtra:
      "Subimos un punto la exigencia de calidad y apartamos historias crudas que puedan dejarte mal cuerpo."
  },
  aburrido: {
    etiquetaAjuste: "Chispa antirutina",
    emojiAjuste: "⚡",
    evitarExtra: [99],
    evitarExtraTv: [99],
    sortBy: "popularity.desc",
    bonusGenerosCine: [12, 28, 878, 9648],
    bonusGenerosTv: [10759, 10765, 9648],
    ritmoExtra: "con gancho desde los primeros minutos",
    ajusteNota: 0,
    consejoExtra:
      "Priorizamos películas con arranque atractivo para sacudir la monotonía desde el minuto uno."
  },
  feliz: {
    etiquetaAjuste: "Modo celebración",
    emojiAjuste: "🎉",
    evitarExtra: [10752, 27, 18],
    evitarExtraTv: [10768, 18],
    sortBy: "popularity.desc",
    bonusGenerosCine: [35, 10402, 10751, 14],
    bonusGenerosTv: [35, 10751],
    ritmoExtra: "alegre, expansivo y con buena energía",
    ajusteNota: 0,
    consejoExtra:
      "Protegemos tu buen humor dejando fuera temáticas bélicas o sombrías para alargar la buena vibra."
  },
  curioso: {
    etiquetaAjuste: "Toque de autor y descubrimiento",
    emojiAjuste: "🔍",
    evitarExtra: [],
    evitarExtraTv: [],
    sortBy: "vote_average.desc",
    ritmoExtra: "original, estimulante y con detalles por descubrir",
    ajusteNota: 0.3,
    consejoExtra:
      "Como vienes curioso, subimos el listón de nota mínima para encontrar joyas con personalidad propia."
  }
};

/* --------------------------------------------------------------------------
   3. CONFIGURACIÓN DE TMDB Y ESTADO ACTUAL (FASE 3)
   --------------------------------------------------------------------------
   Aquí están las direcciones oficiales de TMDB y el nombre con el que
   guardamos tu API Key en tu navegador (localStorage) para no pedirla siempre.
   -------------------------------------------------------------------------- */
const CONFIG_TMDB = {
  claveStorage: "el_plan_diario_tmdb_api_key",
  claveVistasStorage: "el_plan_diario_peliculas_vistas",
  claveBotiquinStorage: "el_plan_diario_botiquin_favoritas",
  claveStreamingStorage: "el_plan_diario_streaming_prefs",
  // En producción usamos el proxy seguro de Netlify (/api/tmdb); aquí no guardamos ninguna clave pública
  llavePorDefecto: "",
  urlProxyServidor: "/api/tmdb",
  urlBaseApi: "https://api.themoviedb.org/3",
  urlDiscover: "https://api.themoviedb.org/3/discover/movie",
  urlBasePoster: "https://image.tmdb.org/t/p/w500",
  urlBaseLogo: "https://image.tmdb.org/t/p/w92",
  // País activo para "¿Dónde verla?" y el filtro de plataformas (se actualiza con el selector de la Fase 19)
  paisStreaming: "ES",
  nombrePaisStreaming: "España",
  maximoPeliculas: 12
};

/* AQUÍ PUEDES AÑADIR O MODIFICAR LOS PAÍSES Y PLATAFORMAS DE STREAMING (FASE 19) */
const PAISES_STREAMING = {
  ES: "España",
  MX: "México",
  AR: "Argentina",
  CO: "Colombia",
  CL: "Chile",
  PE: "Perú",
  US: "Estados Unidos"
};

const PLATAFORMAS_STREAMING = {
  "8": "Netflix",
  "119": "Prime Video",
  "337": "Disney+",
  "1899": "Max",
  "350": "Apple TV+",
  "149": "Movistar Plus+",
  "63": "Filmin",
  "1773": "SkyShowtime",
  "541": "RTVE Play",
  "531": "Paramount+",
  "283": "Crunchyroll"
};

/* --------------------------------------------------------------------------
   3B. TOQUES MÁGICOS: REGLAS DE LOS FILTROS RÁPIDOS OPCIONALES (FASE 5)
   --------------------------------------------------------------------------
   Aquí puedes personalizar los minutos de cada duración o cómo afecta cada
   filtro opcional a tu receta de cine.
   -------------------------------------------------------------------------- */
const FILTROS_MAGICOS = {
  tiempo: {
    cualquiera: { etiqueta: "" },
    corta: {
      etiqueta: "⏱️ Cortita (≤ 95 min)",
      etiquetaTv: "⏱️ Episodios cortos (≤ 35 min)",
      runtimeLte: 95,
      runtimeLteTv: 35,
      notaTexto: "Buscamos historias cortitas de máximo 95 minutos (o episodios de hasta 35 min)."
    },
    normal: {
      etiqueta: "⏱️ Estándar (95–125 min)",
      etiquetaTv: "⏱️ Episodios estándar (35–55 min)",
      runtimeGte: 95,
      runtimeLte: 125,
      runtimeGteTv: 35,
      runtimeLteTv: 55,
      notaTexto: "Ajustamos la duración a un formato estándar muy cómodo de ver."
    },
    larga: {
      etiqueta: "⏱️ Maratón (> 125 min)",
      etiquetaTv: "⏱️ Episodios largos (> 55 min)",
      runtimeGte: 125,
      runtimeGteTv: 55,
      notaTexto: "Vamos a por una historia larga para sumergirte sin prisas."
    }
  },
  energia: {
    cualquiera: { etiqueta: "" },
    ligera: {
      etiqueta: "☁️ Energía ligera",
      evitarExtra: [18, 99, 36, 10752],
      runtimeLteSugerido: 115,
      notaTexto: "Aligeramos la receta evitando temáticas densas para desconectar sin esfuerzo."
    },
    media: {
      etiqueta: "⚖️ Energía media",
      evitarExtra: [],
      notaTexto: "Mantenemos un equilibrio cómodo entre entretenimiento y trama."
    },
    intensa: {
      etiqueta: "🔥 Energía intensa",
      evitarExtra: [],
      ajusteNota: 0.2,
      notaTexto: "Subimos un poco el listón de nota para historias con más miga y profundidad."
    }
  },
  compania: {
    cualquiera: { etiqueta: "" },
    solo: {
      etiqueta: "🎧 A solas",
      evitarExtra: [],
      notaTexto: "Plan personal a tu ritmo."
    },
    pareja: {
      etiqueta: "💛 En pareja",
      evitarExtra: [27, 10752],
      notaTexto: "Ideal para compartir en pareja evitando temáticas demasiado duras."
    },
    amigos: {
      etiqueta: "🍕 Con amigos",
      evitarExtra: [99],
      notaTexto: "Pensada para comentar y disfrutar en grupo."
    },
    familia: {
      etiqueta: "🏡 En familia",
      incluirExtra: [10751, 16],
      evitarForzado: [27, 80, 10752, 53],
      notaTexto: "Priorizamos cine familiar y animación apto para ver en compañía de todos."
    }
  },
  // Fase 30: Filtro de época / década (conectado a primary_release_date / first_air_date en TMDB)
  epoca: {
    cualquiera: { etiqueta: "", fechaGte: null, fechaLte: null },
    recientes: {
      etiqueta: "🗓️ Recientes (2018+)",
      fechaGte: "2018-01-01",
      fechaLte: null,
      notaTexto: "Nos centramos en estrenos recientes a partir de 2018."
    },
    "2000s": {
      etiqueta: "🗓️ 2000–2017",
      fechaGte: "2000-01-01",
      fechaLte: "2017-12-31",
      notaTexto: "Viajamos a títulos estrenados entre 2000 y 2017."
    },
    clasicos: {
      etiqueta: "🎞️ Clásicos (antes del 2000)",
      fechaGte: null,
      fechaLte: "1999-12-31",
      notaTexto: "Buscamos clásicos estrenados antes del año 2000."
    }
  }
};

const estado = {
  tipoContenido: "movie", // "movie" | "tv" | "all" (Fase 7)
  actual: null,
  destino: null,
  // Modo 2 personas / En pareja (Fase 29)
  modoPareja: false,
  personaActiva: 1, // 1 | 2
  pareja: {
    p1: { actual: null, destino: null },
    p2: { actual: null, destino: null }
  },
  recetaVisible: false,
  recetaActual: null,
  notaMinimaPersonalizada: null,
  filtros: {
    tiempo: "cualquiera",
    energia: "cualquiera",
    compania: "cualquiera",
    epoca: "cualquiera",
    joyasOcultas: false,
    pais: "ES",
    plataformas: []
  },
  buscandoPeliculas: false,
  peliculasCandidatas: [],
  paginaActualTMDB: 1,
  totalPaginasTMDB: 1,
  loteActual: 1,
  siguientePaginaMovie: 1,
  siguientePaginaTv: 1,
  colaPendientesMovie: [],
  colaPendientesTv: [],
  clavesMostradasEnLotes: new Set(),
  peliculaModalActual: null,
  cargandoDetalleId: null,
  historialSimilares: []
};

/* --------------------------------------------------------------------------
   4. REFERENCIAS A ELEMENTOS DEL HTML
   -------------------------------------------------------------------------- */
/* Referencias de la Fase 7: Selector Películas / Series / Todo */
const radiosTipoContenido = document.querySelectorAll('input[name="media-type"]');
const leyendaFiltroTiempo = document.getElementById("filter-time-legend");
const labelTiempoCorta = document.getElementById("label-time-short");
const labelTiempoNormal = document.getElementById("label-time-normal");
const labelTiempoLarga = document.getElementById("label-time-long");

const botonesActual = document.querySelectorAll("[data-current]");
const botonesDestino = document.querySelectorAll("[data-target]");

const tituloPuente = document.getElementById("bridge-heading");
const capsulaActual = document.getElementById("capsule-current");
const etiquetaCapsulaActual = document.getElementById("capsule-current-label");
const valorCapsulaActual = document.getElementById("capsule-current-value");
const flechaPuente = document.getElementById("bridge-arrow");
const capsulaDestino = document.getElementById("capsule-target");
const etiquetaCapsulaDestino = document.getElementById("capsule-target-label");
const valorCapsulaDestino = document.getElementById("capsule-target-value");
const mensajePuente = document.getElementById("bridge-message");

const botonSiguienteFase = document.getElementById("next-phase-btn");
const botonCompartirPlanDoble = document.getElementById("share-duo-plan-btn");
const botonReiniciar = document.getElementById("reset-btn");

/* Referencias del Modo 2 personas / En pareja (Fase 29) */
const barraModoPareja = document.querySelector(".duo-mode-bar");
const switchModoPareja = document.getElementById("duo-mode-toggle");
const panelPersonasPareja = document.getElementById("duo-person-panel");
const botonPersona1 = document.getElementById("duo-person-1-btn");
const botonPersona2 = document.getElementById("duo-person-2-btn");
const resumenPersona1 = document.getElementById("duo-person-1-summary");
const resumenPersona2 = document.getElementById("duo-person-2-summary");
const instruccionTurnoPareja = document.getElementById("duo-turn-instruction");

/* Referencias de la Zona 5: Tarjeta de la Receta Emocional */
const pasoActualSeccion = document.getElementById("step-current-heading");
const pasoDestinoSeccion = document.getElementById("step-target-heading");
const tarjetaReceta = document.getElementById("recipe-card");
const badgeAjusteReceta = document.getElementById("recipe-adjustment-badge");
const tituloReceta = document.getElementById("recipe-heading");
const subtituloReceta = document.getElementById("recipe-subtitle");
const listaIdeales = document.getElementById("recipe-include-list");
const listaEvitar = document.getElementById("recipe-exclude-list");
const textoRitmo = document.getElementById("recipe-pace");
const textoTono = document.getElementById("recipe-tone");
const textoNota = document.getElementById("recipe-rating");
const inputNotaMinima = document.getElementById("recipe-rating-input");
const pistaNotaMinima = document.getElementById("recipe-rating-hint");
const botonRestaurarNota = document.getElementById("reset-rating-btn");
const explicacionReceta = document.getElementById("recipe-explanation");
const avisoFase3 = document.getElementById("phase3-notice");
const botonBuscarPeliculas = document.getElementById("search-movies-btn");
const botonCambiarEmociones = document.getElementById("change-recipe-btn");

/* Referencias de la Configuración de API Key de TMDB y Zona 6 (Cartelera) */
const cajaLlaveTmdb = document.getElementById("tmdb-key-box");
const estadoLlaveTmdb = document.getElementById("tmdb-key-status");
const formularioLlaveTmdb = document.getElementById("tmdb-key-form");
const inputLlaveTmdb = document.getElementById("tmdb-api-key-input");
const botonAlternarFormularioLlave = document.getElementById("toggle-key-form-btn");
const botonVisibilidadLlave = document.getElementById("toggle-key-visibility-btn");
const botonGuardarLlave = document.getElementById("save-tmdb-key-btn");
const botonBorrarLlave = document.getElementById("clear-tmdb-key-btn");

const seccionPeliculas = document.getElementById("movies-section");
const tituloPeliculas = document.getElementById("movies-heading");
const subtituloPeliculas = document.getElementById("movies-subtitle");
const badgeContadorPeliculas = document.getElementById("movies-count-badge");
const feedbackPeliculas = document.getElementById("movies-feedback");
const cuadriculaPeliculas = document.getElementById("movies-grid");

const cajonPeliculasVistas = document.getElementById("watched-drawer");
const contadorPeliculasVistas = document.getElementById("watched-count");
const listaPeliculasVistas = document.getElementById("watched-list");
const botonLimpiarVistas = document.getElementById("clear-watched-btn");

/* Referencias de la Zona 7: Botón de otro lote y Ventana Modal de Detalles (Fase 4) */
const barraOtroLote = document.getElementById("movies-batch-actions");
const botonOtroLote = document.getElementById("next-batch-btn");
const infoPaginaPeliculas = document.getElementById("movies-page-info");

const dialogDetalle = document.getElementById("movie-detail-dialog");
const eyebrowDialog = document.getElementById("movie-dialog-eyebrow");
const tituloDialog = document.getElementById("movie-dialog-title");
const estadoDialog = document.getElementById("movie-dialog-status");
const cuerpoDialog = document.getElementById("movie-dialog-body");
const contenedorPosterDialog = document.getElementById("movie-dialog-poster-wrap");
const metaDialog = document.getElementById("movie-dialog-meta");
const generosDialog = document.getElementById("movie-dialog-genres");
const fraseDialog = document.getElementById("movie-dialog-tagline");
const sinopsisDialog = document.getElementById("movie-dialog-overview");
const seccionCreditosDialog = document.getElementById("movie-dialog-credits-section");
const creditosDialog = document.getElementById("movie-dialog-credits");
const paisDialog = document.getElementById("movie-dialog-country");
const proveedoresDialog = document.getElementById("movie-dialog-providers");
const enlaceYoutubeDialog = document.getElementById("movie-dialog-youtube-link");
const trailerDialog = document.getElementById("movie-dialog-trailer");
const botonOtraParecida = document.getElementById("dialog-similar-btn");
const botonYaVistaDialog = document.getElementById("dialog-watched-btn");
const botonFavoritoDialog = document.getElementById("dialog-favorite-btn");
const botonCompartirDialog = document.getElementById("dialog-share-btn");
const botonEntradaDialog = document.getElementById("dialog-ticket-btn");
const panelFormatoEntrada = document.getElementById("ticket-format-popover");
const botonesFormatoEntrada = document.querySelectorAll(".ticket-format-option");
const checkboxQrEntrada = document.getElementById("ticket-include-qr");

/* Referencias de la Fase 5: Filtros rápidos, Mi Botiquín y Notificaciones Toast */
const botonNavFiltros = document.getElementById("hero-filters-btn");
const contadorNavFiltros = document.getElementById("hero-filters-count");
const dialogFiltros = document.getElementById("magic-filters-dialog");
const botonNavBotiquin = document.getElementById("hero-botiquin-btn");
const contadorNavBotiquin = document.getElementById("hero-botiquin-count");
const radiosFiltroTiempo = document.querySelectorAll('input[name="filter-time"]');
const radiosFiltroEnergia = document.querySelectorAll('input[name="filter-energy"]');
const radiosFiltroCompania = document.querySelectorAll('input[name="filter-company"]');
const radiosFiltroEpoca = document.querySelectorAll('input[name="filter-era"]');
const switchJoyasOcultas = document.getElementById("filter-hidden-gems");
const selectPaisStreaming = document.getElementById("filter-country-select");
const checkboxesPlataformas = document.querySelectorAll('input[name="filter-platform"]');
const badgeFiltrosActivos = document.getElementById("active-filters-badge");
const botonLimpiarFiltros = document.getElementById("reset-filters-btn");

const dialogBotiquin = document.getElementById("botiquin-dialog");
const tituloBotiquin = document.getElementById("botiquin-heading");
const subtituloBotiquin = document.getElementById("botiquin-dialog-subtitle");
const badgeContadorBotiquin = document.getElementById("botiquin-count-badge");
const bannerBotiquinCompartido = document.getElementById("botiquin-shared-banner");
const descBotiquinCompartido = document.getElementById("botiquin-shared-desc");
const botonGuardarCompartidos = document.getElementById("botiquin-save-shared-btn");
const botonSalirCompartidos = document.getElementById("botiquin-exit-shared-btn");
const barraHerramientasBotiquin = document.getElementById("botiquin-tools-bar");
const botonCompartirBotiquin = document.getElementById("share-botiquin-btn");
const botonExportarBotiquin = document.getElementById("export-botiquin-btn");
const botonImportarBotiquin = document.getElementById("import-botiquin-btn");
const inputImportarBotiquin = document.getElementById("import-botiquin-input");
const estadoBotiquinLive = document.getElementById("botiquin-status");
const pestanasFiltroBotiquin = document.getElementById("botiquin-filter-tabs");
const botonesPestanaBotiquin = Array.from(document.querySelectorAll(".botiquin-tab"));
const contadorTabTodo = document.getElementById("botiquin-tab-count-all");
const contadorTabPelis = document.getElementById("botiquin-tab-count-movie");
const contadorTabSeries = document.getElementById("botiquin-tab-count-tv");
const estadoVacioBotiquin = document.getElementById("botiquin-empty");
const estadoVacioFiltroBotiquin = document.getElementById("botiquin-filter-empty");
const textoVacioFiltroBotiquin = document.getElementById("botiquin-filter-empty-text");
const botonResetFiltroBotiquin = document.getElementById("botiquin-filter-reset-btn");
const cuadriculaBotiquin = document.getElementById("botiquin-grid");
const botonVaciarBotiquin = document.getElementById("clear-botiquin-btn");

const regionToast = document.getElementById("toast-region");
const respaldoLiveToast = document.getElementById("toast-live-fallback");

/* Referencias de la Fase 36: Termómetro rápido de opinión en 1 clic */
const tarjetaOpinionRapida = document.getElementById("quick-feedback-card");
const botonesReaccionOpinion = Array.from(document.querySelectorAll("[data-feedback-reaction]"));
const formularioOpinionRapida = document.getElementById("quick-feedback-form");
const inputReaccionOpinion = document.getElementById("quick-feedback-reaccion");
const inputPuenteOpinion = document.getElementById("quick-feedback-puente");
const inputUtmOpinion = document.getElementById("quick-feedback-utm");
const inputComentarioOpinion = document.getElementById("quick-feedback-comment");
const botonEnviarOpinion = document.getElementById("quick-feedback-submit-btn");
const estadoOpinionRapida = document.getElementById("quick-feedback-status");

/* Cargamos el polyfill de Popover SOLO si el navegador no tiene soporte nativo */
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {
    // Si falla la red, el aviso igualmente se comunica en la interfaz y región live
  });
}

/* Cargamos el polyfill del atributo nativo switch SOLO si el navegador no lo soporta (versión fijada) */
if (!("switch" in HTMLInputElement.prototype)) {
  import("https://unpkg.com/input-switch-polyfill@1.12.0/input-switch-polyfill.js").catch(() => {
    // Si falla la red, el checkbox nativo sigue siendo 100 % accesible y funcional
  });
}

/* --------------------------------------------------------------------------
   5. FUNCIONES QUE CONSTRUYEN Y ACTUALIZAN LA PÁGINA
   -------------------------------------------------------------------------- */

/**
 * Traduce la pareja de emociones elegidas en una Receta de Cine completa
 * y deja preparados los parámetros oficiales que usaremos en la Fase 3 con TMDB.
 */
function construirReceta(actualId, destinoId) {
  const infoActual = EMOCIONES_ACTUALES[actualId];
  const infoDestino = DESTINOS_EMOCIONALES[destinoId];
  const base = RECETAS_BASE_POR_DESTINO[destinoId];
  const baseTv = RECETAS_BASE_TV_POR_DESTINO[destinoId];
  const ajuste = AJUSTES_POR_ESTADO_ACTUAL[actualId];

  const filtroTiempo = FILTROS_MAGICOS.tiempo[estado.filtros.tiempo] || FILTROS_MAGICOS.tiempo.cualquiera;
  const filtroEnergia = FILTROS_MAGICOS.energia[estado.filtros.energia] || FILTROS_MAGICOS.energia.cualquiera;
  const filtroCompania = FILTROS_MAGICOS.compania[estado.filtros.compania] || FILTROS_MAGICOS.compania.cualquiera;

  // 1A. Géneros ideales y a evitar para CINE
  let idealesIds = [...new Set([...base.generosIdeales, ...(filtroCompania.incluirExtra || [])])];

  // Si se eligió "En familia", sacamos géneros duros incluso de los ideales
  if (Array.isArray(filtroCompania.evitarForzado) && filtroCompania.evitarForzado.length > 0) {
    idealesIds = idealesIds.filter((id) => !filtroCompania.evitarForzado.includes(id));
  }

  const evitarBruto = [
    ...base.generosEvitar,
    ...ajuste.evitarExtra,
    ...(filtroEnergia.evitarExtra || []),
    ...(filtroCompania.evitarExtra || []),
    ...(filtroCompania.evitarForzado || [])
  ];
  const evitarIds = [...new Set(evitarBruto)].filter((id) => !idealesIds.includes(id));

  // 1B. Géneros ideales y a evitar propios para SERIES (TV)
  const esModoFamilia = estado.filtros.compania === "familia";
  let idealesTvIds = [
    ...new Set([
      ...baseTv.generosIdeales,
      ...(esModoFamilia ? [10751, 16] : [])
    ])
  ];
  if (esModoFamilia) {
    idealesTvIds = idealesTvIds.filter((id) => ![80, 10768, 9648].includes(id));
  }

  const evitarExtraEnergiaTv = estado.filtros.energia === "ligera" ? [18, 99, 10768] : [];
  const evitarExtraCompaniaTv =
    estado.filtros.compania === "pareja"
      ? [10768]
      : estado.filtros.compania === "amigos"
        ? [99]
        : esModoFamilia
          ? [80, 10768, 9648]
          : [];

  let evitarBaseTv = [...baseTv.generosEvitar];
  if (esModoFamilia) {
    // Si busca ver en familia, permitimos animación y familia en TV
    evitarBaseTv = evitarBaseTv.filter((id) => id !== 16 && id !== 10751);
  }

  const evitarTvSinRuido = [
    ...new Set([
      ...evitarBaseTv,
      ...(ajuste.evitarExtraTv || []),
      ...evitarExtraEnergiaTv,
      ...evitarExtraCompaniaTv
    ])
  ].filter((id) => !idealesTvIds.includes(id));

  const ruidoOcultoTv = GENEROS_RUIDO_TV_SIEMPRE_OCULTOS.filter(
    (id) => !idealesTvIds.includes(id) && (!esModoFamilia || id !== 10762)
  );
  const evitarTvIds = [...new Set([...evitarTvSinRuido, ...ruidoOcultoTv])];

  const mapearGenero = (id) => ({
    id,
    nombre: GENEROS_TMDB[id]?.nombre || `Género ${id}`,
    emoji: GENEROS_TMDB[id]?.emoji || "🎬"
  });

  const mapearGeneroTv = (id) => ({
    id,
    nombre: GENEROS_TMDB_TV[id]?.nombre || `Género ${id}`,
    emoji: GENEROS_TMDB_TV[id]?.emoji || "📺"
  });

  const esSoloTv = estado.tipoContenido === "tv";
  const generosIdealesMostrar = esSoloTv
    ? idealesTvIds.map(mapearGeneroTv)
    : idealesIds.map(mapearGenero);
  const generosEvitarMostrar = esSoloTv
    ? evitarTvSinRuido.map(mapearGeneroTv)
    : evitarIds.map(mapearGenero);

  // 3. Nota mínima sugerida (teniendo en cuenta el filtro de energía intensa)
  const extraNotaEnergia = filtroEnergia.ajusteNota || 0;
  const notaSugerida = Math.min(
    9.0,
    Number((base.notaMinima + ajuste.ajusteNota + extraNotaEnergia).toFixed(1))
  );
  const notaActiva = estado.notaMinimaPersonalizada ?? notaSugerida;

  // 4. Duración en minutos para TMDB según "Tiempo disponible" (cine y episodios de TV)
  let runtimeGte = filtroTiempo.runtimeGte || null;
  let runtimeLte = filtroTiempo.runtimeLte || null;
  if (!runtimeGte && !runtimeLte && filtroEnergia.runtimeLteSugerido) {
    runtimeLte = filtroEnergia.runtimeLteSugerido;
  }

  let runtimeGteTv = filtroTiempo.runtimeGteTv || null;
  let runtimeLteTv = filtroTiempo.runtimeLteTv || null;
  if (!runtimeGteTv && !runtimeLteTv && filtroEnergia.runtimeLteSugerido) {
    runtimeLteTv = 45;
  }

  // 5. Resumen legible de los Toques Mágicos activos
  const filtroEpoca = FILTROS_MAGICOS.epoca[estado.filtros.epoca] || FILTROS_MAGICOS.epoca.cualquiera;
  const esJoyasOcultas = Boolean(estado.filtros.joyasOcultas);
  const etiquetaJoyas = esJoyasOcultas ? "💎 Solo joyas ocultas" : "";
  const notaJoyas = esJoyasOcultas
    ? "Activamos el modo joyas ocultas: títulos con nota alta y menos masivos para descubrir algo distinto."
    : "";

  const etiquetaTiempo = esSoloTv
    ? filtroTiempo.etiquetaTv || filtroTiempo.etiqueta
    : filtroTiempo.etiqueta;
  const nombresPlataformas = estado.filtros.plataformas
    .map((id) => PLATAFORMAS_STREAMING[id])
    .filter(Boolean);
  const etiquetaPlataformas =
    nombresPlataformas.length > 0
      ? `📺 ${nombresPlataformas.slice(0, 3).join(", ")}${nombresPlataformas.length > 3 ? ` +${nombresPlataformas.length - 3}` : ""}`
      : "";
  const notaPlataformas =
    nombresPlataformas.length > 0
      ? `Filtramos para mostrar títulos disponibles en ${nombresPlataformas.join(", ")} (${CONFIG_TMDB.nombrePaisStreaming}).`
      : "";

  const etiquetasFiltros = [
    etiquetaTiempo,
    filtroEnergia.etiqueta,
    filtroCompania.etiqueta,
    filtroEpoca.etiqueta,
    etiquetaJoyas,
    etiquetaPlataformas
  ].filter(Boolean);

  const notasFiltros = [
    filtroTiempo.notaTexto,
    filtroEnergia.notaTexto,
    filtroCompania.notaTexto,
    filtroEpoca.notaTexto,
    notaJoyas,
    notaPlataformas
  ].filter(Boolean);

  const explicacionCompleta = [
    base.explicacionBase,
    ajuste.consejoExtra,
    ...notasFiltros
  ].join(" ");

  const baseVotosTv = baseTv.votosMinimosTv || Math.max(120, Math.round(base.votosMinimos * 0.45));

  // Parámetros de plataformas y país para TMDB (Fase 19)
  const watchRegion = estado.filtros.pais || CONFIG_TMDB.paisStreaming;
  const withWatchProviders =
    estado.filtros.plataformas.length > 0 ? estado.filtros.plataformas.join("|") : "";
  const withWatchMonetization = withWatchProviders ? "flatrate|free|ads" : "";

  let sortByCine = ajuste.sortBy || "popularity.desc";
  let sortByTv =
    baseTv.ordenPreferidoTv && actualId !== "aburrido"
      ? baseTv.ordenPreferidoTv
      : ajuste.sortBy || "popularity.desc";

  // Si filtra por plataformas pequeñas, relajamos votos mínimos; si ordena por nota, exigimos más votos para evitar notas infladas
  let votosMinimosCine = base.votosMinimos;
  let votosMinimosTv = baseVotosTv;
  let votosMaximosCine = null;
  let votosMaximosTv = null;
  let notaFinalCine = notaActiva;
  let notaFinalTv = notaActiva;

  if (esJoyasOcultas) {
    // Modo «Solo joyas ocultas» (Fase 30): nota alta con votos acotados para evitar los éxitos masivos
    sortByCine = "vote_average.desc";
    sortByTv = "vote_average.desc";
    notaFinalCine = Math.max(notaActiva, 7.4);
    notaFinalTv = Math.max(notaActiva, 7.5);
    votosMinimosCine = estado.filtros.plataformas.length > 0 ? 35 : 60;
    votosMaximosCine = estado.filtros.plataformas.length > 0 ? 2500 : 1800;
    votosMinimosTv = estado.filtros.plataformas.length > 0 ? 20 : 30;
    votosMaximosTv = estado.filtros.plataformas.length > 0 ? 1300 : 900;
  } else if (estado.filtros.plataformas.length > 0) {
    votosMinimosCine = Math.max(100, Math.round(votosMinimosCine * 0.4));
    votosMinimosTv = Math.max(80, Math.round(votosMinimosTv * 0.4));
  } else {
    if (sortByCine === "vote_average.desc") {
      votosMinimosCine = Math.max(votosMinimosCine, 800);
    }
    if (sortByTv === "vote_average.desc") {
      votosMinimosTv =
        destinoId === "inspiracion"
          ? Math.max(votosMinimosTv, 350)
          : Math.max(votosMinimosTv, 550);
    }
  }

  // Los clásicos anteriores al 2000 suelen tener menos votos totales en TMDB
  if (!esJoyasOcultas && estado.filtros.epoca === "clasicos") {
    votosMinimosCine = Math.min(votosMinimosCine, 250);
    votosMinimosTv = Math.min(votosMinimosTv, 90);
  }

  const keywordsEvitar = KEYWORDS_EVITAR_POR_DESTINO[destinoId] || "";

  const bonusCine = [
    ...new Set([...(base.generosBonus || []), ...(ajuste.bonusGenerosCine || [])])
  ].filter((id) => !evitarIds.includes(id));
  const penalizarCine = (base.generosPenalizar || []).filter((id) => !idealesIds.includes(id));

  const bonusTv = [
    ...new Set([...(baseTv.generosBonus || []), ...(ajuste.bonusGenerosTv || [])])
  ].filter((id) => !evitarTvIds.includes(id));
  const penalizarTv = (baseTv.generosPenalizar || []).filter((id) => !idealesTvIds.includes(id));

  return {
    titulo: base.tituloReceta,
    subtitulo: `De ${infoActual.nombre} ➔ a ${infoDestino.nombre}`,
    etiquetaAjuste: ajuste.etiquetaAjuste,
    generosIdeales: generosIdealesMostrar,
    generosEvitar: generosEvitarMostrar,
    ritmo: `${base.ritmo} · ${ajuste.ritmoExtra}`,
    tono: base.tono,
    notaMinima: notaActiva,
    notaSugerida,
    explicacion: explicacionCompleta,
    etiquetasFiltros,
    perfilPuntuacion: {
      movie: {
        ideales: idealesIds,
        bonus: bonusCine,
        penalizar: penalizarCine,
        imprescindiblesIds: IMPRESCINDIBLES_POR_DESTINO.movie[destinoId] || [],
        actualId,
        destinoId
      },
      tv: {
        ideales: idealesTvIds,
        bonus: bonusTv,
        penalizar: penalizarTv,
        imprescindiblesIds: IMPRESCINDIBLES_POR_DESTINO.tv[destinoId] || [],
        actualId,
        destinoId
      }
    },
    // En TMDB, "|" en with_genres significa "cualquiera de estos" y "," en without_genres excluye todos.
    parametrosTMDB: {
      language: "es-ES",
      sort_by: sortByCine,
      with_genres: idealesIds.join("|"),
      without_genres: evitarIds.join(","),
      without_keywords: keywordsEvitar,
      vote_average_gte: notaFinalCine,
      vote_count_gte: votosMinimosCine,
      vote_count_lte: votosMaximosCine,
      primary_release_date_gte: filtroEpoca.fechaGte,
      primary_release_date_lte: filtroEpoca.fechaLte,
      with_runtime_gte: runtimeGte,
      with_runtime_lte: runtimeLte,
      watch_region: watchRegion,
      with_watch_providers: withWatchProviders,
      with_watch_monetization_types: withWatchMonetization
    },
    parametrosTMDBTv: {
      language: "es-ES",
      sort_by: sortByTv,
      with_genres: idealesTvIds.join("|"),
      without_genres: evitarTvIds.join(","),
      without_keywords: keywordsEvitar,
      vote_average_gte: notaFinalTv,
      vote_count_gte: votosMinimosTv,
      vote_count_lte: votosMaximosTv,
      first_air_date_gte: filtroEpoca.fechaGte,
      first_air_date_lte: filtroEpoca.fechaLte,
      with_runtime_gte: runtimeGteTv,
      with_runtime_lte: runtimeLteTv,
      watch_region: watchRegion,
      with_watch_providers: withWatchProviders,
      with_watch_monetization_types: withWatchMonetization
    }
  };
}

/* ==========================================================================
   FASE 29: MODO 2 PERSONAS / EN PAREJA — PUENTE PUNTO MEDIO
   ==========================================================================
   AQUÍ PUEDES PERSONALIZAR LOS TEXTOS Y GÉNEROS DE CADA COMBINACIÓN DOBLE.
   Cada clave une los dos destinos emocionales ordenados alfabéticamente.
   ========================================================================== */
const DESTINO_SUGERIDO_POR_ACTUAL = {
  agotado: "abrazo",
  estresado: "abrazo",
  melancolico: "abrazo",
  aburrido: "aventura",
  feliz: "reir",
  curioso: "misterio"
};

const PUNTOS_MEDIOS_DESTINOS = {
  "abrazo+reir": {
    tituloReceta: "Comedia tierna para los dos",
    generosIdeales: [35, 10751, 10749],
    generosIdealesTv: [35, 10751],
    generosBonus: [16, 10402],
    generosBonusTv: [10751, 35],
    generosEvitar: [27, 10752, 53, 80],
    generosEvitarTv: [10768, 80, 9648, 99],
    ritmo: "Ágil pero acogedor",
    tono: "Divertido, cálido y con final luminoso",
    explicacionPareja:
      "Equilibra humor amable y calidez de sofá y manta para que uno desconecte entre risas y el otro se sienta arropado."
  },
  "abrazo+aventura": {
    tituloReceta: "Aventura acogedora con magia",
    generosIdeales: [12, 14, 16, 10751],
    generosIdealesTv: [10759, 10765, 10751],
    generosBonus: [35, 10402],
    generosBonusTv: [35, 16],
    generosEvitar: [27, 10752, 80, 53],
    generosEvitarTv: [10768, 80, 99],
    ritmo: "Entretenido y sin sobresaltos duros",
    tono: "Mágico, amable y lleno de descubrimientos",
    explicacionPareja:
      "Combina mundos fantásticos y buen ritmo sin violencia cruda, ideal para disfrutar de la aventura sin perder el abrigo."
  },
  "abrazo+misterio": {
    tituloReceta: "Misterio elegante y acogedor",
    generosIdeales: [9648, 35, 12],
    generosIdealesTv: [9648, 35],
    generosBonus: [10751, 14],
    generosBonusTv: [10751, 18],
    generosEvitar: [27, 10752, 53],
    generosEvitarTv: [10768, 99],
    ritmo: "Intrigante pero ligero",
    tono: "Ingenioso, cercano y sin sustos",
    explicacionPareja:
      "Propone enigmas con encanto y cero crudeza para jugar a detectives juntos sin romper la calma del sofá."
  },
  "abrazo+catarsis": {
    tituloReceta: "Drama luminoso que reconforta",
    generosIdeales: [18, 10749, 10751],
    generosIdealesTv: [18, 10751],
    generosBonus: [10402, 35],
    generosBonusTv: [35],
    generosEvitar: [27, 10752, 28, 53, 80],
    generosEvitarTv: [10768, 10759, 80],
    ritmo: "Pausado y envolvente",
    tono: "Emotivo, humano y esperanzador",
    explicacionPareja:
      "Une emoción honesta con ternura real: toca la fibra para desahogarse pero os deja a los dos con buena sensación."
  },
  "abrazo+inspiracion": {
    tituloReceta: "Historias cálidas que iluminan",
    generosIdeales: [10751, 10402, 16],
    generosIdealesTv: [10751, 35, 99],
    generosBonus: [35, 18],
    generosBonusTv: [18],
    generosEvitar: [27, 10752, 53, 80, 28],
    generosEvitarTv: [10768, 80, 10759],
    ritmo: "Suave y estimulante",
    tono: "Tierno, bello y lleno de ilusión",
    explicacionPareja:
      "Mezcla calma acogedora con una chispa de motivación para recargar pilas juntos y terminar con una sonrisa."
  },
  "aventura+reir": {
    tituloReceta: "Aventura divertida con chispa",
    generosIdeales: [12, 35, 14],
    generosIdealesTv: [10759, 35],
    generosBonus: [28, 16],
    generosBonusTv: [10765, 10751],
    generosEvitar: [27, 10752, 99, 18],
    generosEvitarTv: [10768, 99, 18],
    ritmo: "Dinámico y muy entretenido",
    tono: "Vibrante, ingenioso y desenfadado",
    explicacionPareja:
      "Junta acción ligera y diálogos con humor para mantener la adrenalina arriba sin dejar de reír juntos."
  },
  "misterio+reir": {
    tituloReceta: "Comedia de misterio con giros",
    generosIdeales: [9648, 35, 80],
    generosIdealesTv: [9648, 35],
    generosBonus: [12, 53],
    generosBonusTv: [80],
    generosEvitar: [27, 10752, 99],
    generosEvitarTv: [10768, 99],
    ritmo: "Ágil y con gancho",
    tono: "Astuto, divertido y lleno de pistas",
    explicacionPareja:
      "Combina pistas inteligentes con humor fino para comentar teorías entre risas de principio a fin."
  },
  "catarsis+reir": {
    tituloReceta: "Dramedia honesta y luminosa",
    generosIdeales: [35, 18, 10749],
    generosIdealesTv: [35, 18],
    generosBonus: [10751, 10402],
    generosBonusTv: [10751],
    generosEvitar: [27, 10752, 28, 53],
    generosEvitarTv: [10768, 10759, 99],
    ritmo: "Equilibrado y cercano",
    tono: "Sensible pero con chispa y alivio cómico",
    explicacionPareja:
      "Encuentra el punto exacto entre emoción sincera y toques de comedia para conmover sin resultar pesada."
  },
  "inspiracion+reir": {
    tituloReceta: "Comedia vitalista y optimista",
    generosIdeales: [35, 10402, 10751],
    generosIdealesTv: [35, 10751],
    generosBonus: [18, 16],
    generosBonusTv: [99],
    generosEvitar: [27, 10752, 53, 80],
    generosEvitarTv: [10768, 80, 10759],
    ritmo: "Fluido y alegre",
    tono: "Divertido, luminoso y motivador",
    explicacionPareja:
      "Suma risas fáciles con historias llenas de ilusión para pasar un rato genial y salir con energía renovada."
  },
  "aventura+misterio": {
    tituloReceta: "Aventura con enigma y ritmo",
    generosIdeales: [12, 9648, 878],
    generosIdealesTv: [10759, 9648, 10765],
    generosBonus: [28, 53, 14],
    generosBonusTv: [80],
    generosEvitar: [27, 10752, 99],
    generosEvitarTv: [10768, 99],
    ritmo: "Intenso y absorbente",
    tono: "Épico, intrigante y lleno de secretos",
    explicacionPareja:
      "Mezcla viajes trepidantes con misterios por descifrar para manteneros a los dos pegados a la pantalla."
  },
  "aventura+catarsis": {
    tituloReceta: "Épica emotiva con corazón",
    generosIdeales: [12, 18, 878],
    generosIdealesTv: [10759, 18, 10765],
    generosBonus: [14, 36],
    generosBonusTv: [10751],
    generosEvitar: [27, 99],
    generosEvitarTv: [99],
    ritmo: "Inmersivo y profundo",
    tono: "Aventurero pero con personajes que emocionan",
    explicacionPareja:
      "Ofrece un gran viaje lleno de ritmo con una historia humana potente en el centro para satisfacer a los dos."
  },
  "aventura+inspiracion": {
    tituloReceta: "Viaje épico e inspirador",
    generosIdeales: [12, 14, 10402],
    generosIdealesTv: [10759, 10765, 99],
    generosBonus: [16, 36, 18],
    generosBonusTv: [10751],
    generosEvitar: [27, 10752, 80],
    generosEvitarTv: [10768, 80],
    ritmo: "Vibrante y estimulante",
    tono: "Asombroso, esperanzador y visualmente rico",
    explicacionPareja:
      "Une aventura y superación para disfrutar de un viaje emocionante que además deja ganas de soñar."
  },
  "catarsis+misterio": {
    tituloReceta: "Intriga psicológica con alma",
    generosIdeales: [9648, 18, 53],
    generosIdealesTv: [9648, 18],
    generosBonus: [80, 878],
    generosBonusTv: [80, 10765],
    generosEvitar: [27, 35, 16, 10751],
    generosEvitarTv: [35, 16, 10751, 99],
    ritmo: "Atrapante y reflexivo",
    tono: "Profundo, intrigante y muy humano",
    explicacionPareja:
      "Combina un enigma bien construido con emoción de verdad para pensar, sentir y comentarla al acabar."
  },
  "inspiracion+misterio": {
    tituloReceta: "Ingenio, historia y misterio",
    generosIdeales: [9648, 36, 99],
    generosIdealesTv: [9648, 99, 18],
    generosBonus: [18, 878],
    generosBonusTv: [10765],
    generosEvitar: [27, 10752],
    generosEvitarTv: [10768],
    ritmo: "Curioso y estimulante",
    tono: "Inteligente, revelador y fascinante",
    explicacionPareja:
      "Apuesta por mentes brillantes y secretos apasionantes que atrapan la curiosidad y terminan inspirando."
  },
  "catarsis+inspiracion": {
    tituloReceta: "Historia humana que eleva el ánimo",
    generosIdeales: [18, 10402, 36],
    generosIdealesTv: [18, 99, 10751],
    generosBonus: [10751, 10749],
    generosBonusTv: [35],
    generosEvitar: [27, 10752, 28, 53],
    generosEvitarTv: [10768, 10759],
    ritmo: "Sentido y creciente",
    tono: "Sincero, conmovedor y lleno de esperanza",
    explicacionPareja:
      "Permite emocionarse con una historia de verdad y terminar con el corazón arriba y llenos de ilusión."
  }
};

function tieneSeleccionPersona(persona) {
  return Boolean(persona && (persona.actual || persona.destino));
}

function obtenerDestinoEfectivoPersona(persona) {
  if (!persona) return null;
  if (persona.destino && DESTINOS_EMOCIONALES[persona.destino]) return persona.destino;
  if (persona.actual && DESTINO_SUGERIDO_POR_ACTUAL[persona.actual]) {
    return DESTINO_SUGERIDO_POR_ACTUAL[persona.actual];
  }
  return null;
}

function formatearResumenPersona(persona) {
  if (!persona) return "Sin elegir";
  const infoA = persona.actual ? EMOCIONES_ACTUALES[persona.actual] : null;
  const infoD = persona.destino ? DESTINOS_EMOCIONALES[persona.destino] : null;
  if (infoA && infoD) return `${infoA.nombre} ➔ ${infoD.nombre}`;
  if (infoA) return infoA.nombre;
  if (infoD) return infoD.nombre;
  return "Sin elegir";
}

function hayPlanActivo() {
  if (estado.modoPareja) {
    return (
      tieneSeleccionPersona(estado.pareja.p1) &&
      tieneSeleccionPersona(estado.pareja.p2)
    );
  }
  return Boolean(estado.actual && estado.destino);
}

/**
 * Calcula un Puente Punto Medio equilibrado para 2 personas sin conflictos de géneros.
 */
function construirRecetaPareja(p1, p2) {
  const d1 = obtenerDestinoEfectivoPersona(p1) || "reir";
  const d2 = obtenerDestinoEfectivoPersona(p2) || "abrazo";
  const base1 = RECETAS_BASE_POR_DESTINO[d1];
  const base2 = RECETAS_BASE_POR_DESTINO[d2];
  const baseTv1 = RECETAS_BASE_TV_POR_DESTINO[d1];
  const baseTv2 = RECETAS_BASE_TV_POR_DESTINO[d2];
  const ajuste1 = p1.actual ? AJUSTES_POR_ESTADO_ACTUAL[p1.actual] : null;
  const ajuste2 = p2.actual ? AJUSTES_POR_ESTADO_ACTUAL[p2.actual] : null;

  const clavePar = [d1, d2].sort().join("+");
  const puntoMedio = d1 === d2 ? null : PUNTOS_MEDIOS_DESTINOS[clavePar] || null;

  const filtroTiempo = FILTROS_MAGICOS.tiempo[estado.filtros.tiempo] || FILTROS_MAGICOS.tiempo.cualquiera;
  const filtroEnergia = FILTROS_MAGICOS.energia[estado.filtros.energia] || FILTROS_MAGICOS.energia.cualquiera;
  const filtroCompania = FILTROS_MAGICOS.compania[estado.filtros.compania] || FILTROS_MAGICOS.compania.cualquiera;

  // 1A. Géneros ideales y a evitar para CINE (sin contradicciones entre ambos)
  const idealesBaseCine = puntoMedio ? puntoMedio.generosIdeales : base1.generosIdeales;
  let idealesIds = [...new Set([...idealesBaseCine, ...(filtroCompania.incluirExtra || [])])];

  if (Array.isArray(filtroCompania.evitarForzado) && filtroCompania.evitarForzado.length > 0) {
    idealesIds = idealesIds.filter((id) => !filtroCompania.evitarForzado.includes(id));
  }

  // Solo aplicamos protecciones suaves de estados cansados/estresados sin bloquear los ideales del punto medio
  const evitarEstadosCine = [
    ...(ajuste1 ? ajuste1.evitarExtra : []),
    ...(ajuste2 ? ajuste2.evitarExtra : [])
  ].filter((id) => id === 27 || id === 10752 || (p1.actual !== "curioso" && p2.actual !== "curioso" && id === 53));

  const evitarBruto = [
    ...(puntoMedio ? puntoMedio.generosEvitar : base1.generosEvitar),
    ...evitarEstadosCine,
    ...(filtroEnergia.evitarExtra || []),
    ...(filtroCompania.evitarExtra || []),
    ...(filtroCompania.evitarForzado || [])
  ];
  const evitarIds = [...new Set(evitarBruto)].filter((id) => !idealesIds.includes(id));

  // 1B. Géneros ideales y a evitar para SERIES (TV)
  const esModoFamilia = estado.filtros.compania === "familia";
  const idealesBaseTv = puntoMedio ? puntoMedio.generosIdealesTv : baseTv1.generosIdeales;
  let idealesTvIds = [
    ...new Set([...idealesBaseTv, ...(esModoFamilia ? [10751, 16] : [])])
  ];
  if (esModoFamilia) {
    idealesTvIds = idealesTvIds.filter((id) => ![80, 10768, 9648].includes(id));
  }

  const evitarExtraEnergiaTv = estado.filtros.energia === "ligera" ? [18, 99, 10768] : [];
  const evitarExtraCompaniaTv =
    estado.filtros.compania === "pareja"
      ? [10768]
      : estado.filtros.compania === "amigos"
        ? [99]
        : esModoFamilia
          ? [80, 10768, 9648]
          : [];

  let evitarBaseTv = [...(puntoMedio ? puntoMedio.generosEvitarTv : baseTv1.generosEvitar)];
  if (esModoFamilia) {
    evitarBaseTv = evitarBaseTv.filter((id) => id !== 16 && id !== 10751);
  }

  const evitarTvSinRuido = [
    ...new Set([...evitarBaseTv, ...evitarExtraEnergiaTv, ...evitarExtraCompaniaTv])
  ].filter((id) => !idealesTvIds.includes(id));

  const ruidoOcultoTv = GENEROS_RUIDO_TV_SIEMPRE_OCULTOS.filter(
    (id) => !idealesTvIds.includes(id) && (!esModoFamilia || id !== 10762)
  );
  const evitarTvIds = [...new Set([...evitarTvSinRuido, ...ruidoOcultoTv])];

  const mapearGenero = (id) => ({
    id,
    nombre: GENEROS_TMDB[id]?.nombre || `Género ${id}`,
    emoji: GENEROS_TMDB[id]?.emoji || "🎬"
  });
  const mapearGeneroTv = (id) => ({
    id,
    nombre: GENEROS_TMDB_TV[id]?.nombre || `Género ${id}`,
    emoji: GENEROS_TMDB_TV[id]?.emoji || "📺"
  });

  const esSoloTv = estado.tipoContenido === "tv";
  const generosIdealesMostrar = esSoloTv
    ? idealesTvIds.map(mapearGeneroTv)
    : idealesIds.map(mapearGenero);
  const generosEvitarMostrar = esSoloTv
    ? evitarTvSinRuido.map(mapearGeneroTv)
    : evitarIds.map(mapearGenero);

  // Nota mínima equilibrada entre ambos destinos
  const notaBaseMedia = (base1.notaMinima + base2.notaMinima) / 2;
  const extraEstado = Math.max(ajuste1?.ajusteNota || 0, ajuste2?.ajusteNota || 0) * 0.5;
  const extraNotaEnergia = filtroEnergia.ajusteNota || 0;
  const notaSugerida = Math.min(
    8.5,
    Number((notaBaseMedia + extraEstado + extraNotaEnergia).toFixed(1))
  );
  const notaActiva = estado.notaMinimaPersonalizada ?? notaSugerida;

  let runtimeGte = filtroTiempo.runtimeGte || null;
  let runtimeLte = filtroTiempo.runtimeLte || null;
  if (!runtimeGte && !runtimeLte && filtroEnergia.runtimeLteSugerido) {
    runtimeLte = filtroEnergia.runtimeLteSugerido;
  }

  let runtimeGteTv = filtroTiempo.runtimeGteTv || null;
  let runtimeLteTv = filtroTiempo.runtimeLteTv || null;
  if (!runtimeGteTv && !runtimeLteTv && filtroEnergia.runtimeLteSugerido) {
    runtimeLteTv = 45;
  }

  const etiquetaTiempo = esSoloTv
    ? filtroTiempo.etiquetaTv || filtroTiempo.etiqueta
    : filtroTiempo.etiqueta;
  const nombresPlataformas = estado.filtros.plataformas
    .map((id) => PLATAFORMAS_STREAMING[id])
    .filter(Boolean);
  const etiquetaPlataformas =
    nombresPlataformas.length > 0
      ? `📺 ${nombresPlataformas.slice(0, 3).join(", ")}${nombresPlataformas.length > 3 ? ` +${nombresPlataformas.length - 3}` : ""}`
      : "";
  const notaPlataformas =
    nombresPlataformas.length > 0
      ? `Filtramos para mostrar títulos disponibles en ${nombresPlataformas.join(", ")} (${CONFIG_TMDB.nombrePaisStreaming}).`
      : "";

  const filtroEpoca = FILTROS_MAGICOS.epoca[estado.filtros.epoca] || FILTROS_MAGICOS.epoca.cualquiera;
  const esJoyasOcultas = Boolean(estado.filtros.joyasOcultas);
  const etiquetaJoyas = esJoyasOcultas ? "💎 Solo joyas ocultas" : "";
  const notaJoyas = esJoyasOcultas
    ? "Activamos el modo joyas ocultas: títulos con nota alta y menos masivos para descubrir algo distinto."
    : "";

  const etiquetasFiltros = [
    etiquetaTiempo,
    filtroEnergia.etiqueta,
    filtroCompania.etiqueta,
    filtroEpoca.etiqueta,
    etiquetaJoyas,
    etiquetaPlataformas
  ].filter(Boolean);

  const notasFiltros = [
    filtroTiempo.notaTexto,
    filtroEnergia.notaTexto,
    filtroCompania.notaTexto,
    filtroEpoca.notaTexto,
    notaJoyas,
    notaPlataformas
  ].filter(Boolean);

  const explicacionPareja = puntoMedio
    ? puntoMedio.explicacionPareja
    : `Los dos coincidís en buscar ${DESTINOS_EMOCIONALES[d1].metaFrase}, así que vamos a tiro hecho cuidando vuestro estado de hoy.`;

  const explicacionCompleta = [explicacionPareja, ...notasFiltros].join(" ");

  const watchRegion = estado.filtros.pais || CONFIG_TMDB.paisStreaming;
  const withWatchProviders =
    estado.filtros.plataformas.length > 0 ? estado.filtros.plataformas.join("|") : "";
  const withWatchMonetization = withWatchProviders ? "flatrate|free|ads" : "";

  let sortByParejaCine = "popularity.desc";
  let sortByParejaTv = "popularity.desc";
  let votosMinimosCine = Math.round((base1.votosMinimos + base2.votosMinimos) / 2);
  let votosMinimosTv = Math.round(
    ((baseTv1.votosMinimosTv || 350) + (baseTv2.votosMinimosTv || 350)) / 2
  );
  let votosMaximosCine = null;
  let votosMaximosTv = null;
  let notaFinalCine = notaActiva;
  let notaFinalTv = notaActiva;

  if (esJoyasOcultas) {
    sortByParejaCine = "vote_average.desc";
    sortByParejaTv = "vote_average.desc";
    notaFinalCine = Math.max(notaActiva, 7.4);
    notaFinalTv = Math.max(notaActiva, 7.5);
    votosMinimosCine = estado.filtros.plataformas.length > 0 ? 35 : 60;
    votosMaximosCine = estado.filtros.plataformas.length > 0 ? 2500 : 1800;
    votosMinimosTv = estado.filtros.plataformas.length > 0 ? 20 : 30;
    votosMaximosTv = estado.filtros.plataformas.length > 0 ? 1300 : 900;
  } else if (estado.filtros.plataformas.length > 0) {
    votosMinimosCine = Math.max(100, Math.round(votosMinimosCine * 0.4));
    votosMinimosTv = Math.max(80, Math.round(votosMinimosTv * 0.4));
  }

  if (!esJoyasOcultas && estado.filtros.epoca === "clasicos") {
    votosMinimosCine = Math.min(votosMinimosCine, 250);
    votosMinimosTv = Math.min(votosMinimosTv, 90);
  }

  // Intercalamos imprescindibles de ambos destinos para enriquecer la cartelera doble
  const impMovie1 = IMPRESCINDIBLES_POR_DESTINO.movie[d1] || [];
  const impMovie2 = IMPRESCINDIBLES_POR_DESTINO.movie[d2] || [];
  const imprescindiblesMovie = [...new Set(impMovie1.flatMap((id, i) => (impMovie2[i] ? [id, impMovie2[i]] : [id])))];

  const impTv1 = IMPRESCINDIBLES_POR_DESTINO.tv[d1] || [];
  const impTv2 = IMPRESCINDIBLES_POR_DESTINO.tv[d2] || [];
  const imprescindiblesTv = [...new Set(impTv1.flatMap((id, i) => (impTv2[i] ? [id, impTv2[i]] : [id])))];

  const tituloRecetaTexto = puntoMedio ? puntoMedio.tituloReceta : base1.tituloReceta;
  const resumenP1 = formatearResumenPersona(p1);
  const resumenP2 = formatearResumenPersona(p2);

  return {
    esModoPareja: true,
    titulo: tituloRecetaTexto,
    subtitulo: `Persona 1 (${resumenP1}) + Persona 2 (${resumenP2})`,
    etiquetaAjuste: "Punto medio para 2",
    generosIdeales: generosIdealesMostrar,
    generosEvitar: generosEvitarMostrar,
    ritmo: puntoMedio ? puntoMedio.ritmo : base1.ritmo,
    tono: puntoMedio ? puntoMedio.tono : base1.tono,
    notaMinima: notaActiva,
    notaSugerida,
    explicacion: explicacionCompleta,
    explicacionPareja,
    etiquetasFiltros,
    perfilPuntuacion: {
      movie: {
        ideales: idealesIds,
        bonus: (puntoMedio?.generosBonus || base1.generosBonus || []).filter((id) => !evitarIds.includes(id)),
        penalizar: [],
        imprescindiblesIds: imprescindiblesMovie,
        actualId: p1.actual || p2.actual || "feliz",
        destinoId: d1
      },
      tv: {
        ideales: idealesTvIds,
        bonus: (puntoMedio?.generosBonusTv || baseTv1.generosBonus || []).filter((id) => !evitarTvIds.includes(id)),
        penalizar: [],
        imprescindiblesIds: imprescindiblesTv,
        actualId: p1.actual || p2.actual || "feliz",
        destinoId: d1
      }
    },
    parametrosTMDB: {
      language: "es-ES",
      sort_by: sortByParejaCine,
      with_genres: idealesIds.join("|"),
      without_genres: evitarIds.join(","),
      without_keywords: KEYWORDS_EVITAR_POR_DESTINO[d1] || "",
      vote_average_gte: notaFinalCine,
      vote_count_gte: votosMinimosCine,
      vote_count_lte: votosMaximosCine,
      primary_release_date_gte: filtroEpoca.fechaGte,
      primary_release_date_lte: filtroEpoca.fechaLte,
      with_runtime_gte: runtimeGte,
      with_runtime_lte: runtimeLte,
      watch_region: watchRegion,
      with_watch_providers: withWatchProviders,
      with_watch_monetization_types: withWatchMonetization
    },
    parametrosTMDBTv: {
      language: "es-ES",
      sort_by: sortByParejaTv,
      with_genres: idealesTvIds.join("|"),
      without_genres: evitarTvIds.join(","),
      without_keywords: KEYWORDS_EVITAR_POR_DESTINO[d1] || "",
      vote_average_gte: notaFinalTv,
      vote_count_gte: votosMinimosTv,
      vote_count_lte: votosMaximosTv,
      first_air_date_gte: filtroEpoca.fechaGte,
      first_air_date_lte: filtroEpoca.fechaLte,
      with_runtime_gte: runtimeGteTv,
      with_runtime_lte: runtimeLteTv,
      watch_region: watchRegion,
      with_watch_providers: withWatchProviders,
      with_watch_monetization_types: withWatchMonetization
    }
  };
}

/**
 * Construye la receta correcta según esté activo el modo individual o el modo 2 personas.
 */
function construirRecetaActiva() {
  if (estado.modoPareja) {
    return construirRecetaPareja(estado.pareja.p1, estado.pareja.p2);
  }
  return construirReceta(estado.actual, estado.destino);
}

/* Comprueba si el navegador soporta transicionar display: none de forma nativa */
let soportaTransicionDisplay;
function canTransitionDisplay() {
  if (soportaTransicionDisplay !== undefined) return soportaTransicionDisplay;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  soportaTransicionDisplay = getComputedStyle(probe).display === "block";
  probe.remove();
  return soportaTransicionDisplay;
}

function showElement(el) {
  el.removeAttribute("data-closing");
  el.hidden = false;
}

async function hideElement(el) {
  if (el.hidden) return;
  if (canTransitionDisplay()) {
    el.hidden = true;
  } else {
    el.setAttribute("data-closing", "");
  }

  const animations = el.getAnimations();
  if (animations.length > 0) {
    await Promise.race([
      Promise.allSettled(animations.map((a) => a.finished)),
      new Promise((resolve) => setTimeout(resolve, 2000))
    ]);
  }

  // Solo ocultamos si no se volvió a abrir durante la animación de cierre
  if (el.hasAttribute("data-closing")) {
    el.removeAttribute("data-closing");
    el.hidden = true;
  }
}

/**
 * Crea una pastilla visual segura para mostrar cada género en la receta.
 */
function crearEtiquetaGenero(genero, tipo) {
  const item = document.createElement("li");
  item.className = `genre-pill genre-pill-${tipo}`;
  item.dataset.tmdbId = String(genero.id);
  item.textContent = genero.nombre;
  return item;
}

/**
 * Devuelve una frase simpática según la nota mínima elegida por el usuario.
 * AQUÍ PUEDES PERSONALIZAR LOS MENSAJES DEL DESLIZADOR DE NOTA.
 */
function describirNotaMinima(nota) {
  if (nota < 4) {
    return "🍿 Placer culpable: ¡hoy vale todo, incluso cine malísimo!";
  }
  if (nota < 6) {
    return "🎲 Sin prejuicios: abierta a pelis entretenidas sin exigir mucho";
  }
  if (nota < 7.5) {
    return "👍 Buena y fiable: películas disfrutables y bien valoradas";
  }
  if (nota < 8.3) {
    return "🌟 Muy buena: solo películas con muy buena fama";
  }
  return "🏆 Obra maestra: únicamente lo mejor valorado por el público";
}

/**
 * Actualiza el texto, el deslizador y el botón de restaurar la nota sugerida.
 */
function actualizarVistaNota(notaActiva, notaSugerida, votosMinimos) {
  textoNota.textContent = `${notaActiva.toFixed(1)} / 10 (mín. ${votosMinimos} votos)`;
  inputNotaMinima.value = notaActiva.toFixed(1);
  pistaNotaMinima.textContent = describirNotaMinima(notaActiva);

  const esPersonalizada = estado.notaMinimaPersonalizada !== null;
  botonRestaurarNota.hidden = !esPersonalizada;
  if (esPersonalizada) {
    botonRestaurarNota.textContent = `Sugerida (${notaSugerida.toFixed(1)})`;
  }
}

/**
 * Rellena la Zona 5 con los datos de la receta calculada.
 */
function pintarReceta(receta) {
  badgeAjusteReceta.textContent = receta.etiquetaAjuste;
  tituloReceta.textContent = receta.titulo;
  subtituloReceta.textContent = receta.subtitulo;

  listaIdeales.replaceChildren(
    ...receta.generosIdeales.map((genero) => crearEtiquetaGenero(genero, "include"))
  );
  listaEvitar.replaceChildren(
    ...receta.generosEvitar.map((genero) => crearEtiquetaGenero(genero, "exclude"))
  );

  textoRitmo.textContent = receta.ritmo;
  textoTono.textContent = receta.tono;
  const votosMinimosMostrados =
    estado.tipoContenido === "tv"
      ? receta.parametrosTMDBTv.vote_count_gte
      : receta.parametrosTMDB.vote_count_gte;
  actualizarVistaNota(
    receta.notaMinima,
    receta.notaSugerida,
    votosMinimosMostrados
  );
  explicacionReceta.textContent = receta.explicacion;

  avisoFase3.hidden = true;
}

/**
 * Comprueba si el usuario prefiere evitar desplazamientos suaves de pantalla.
 */
function comportamientoScroll() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/**
 * Cambia los colores del fondo y de los acentos según las emociones elegidas
 * (en modo 2 personas combina el color de Persona 1 con el de Persona 2).
 */
function actualizarTemaVisual() {
  const raiz = document.documentElement;
  let infoActual = estado.actual ? EMOCIONES_ACTUALES[estado.actual] : null;
  let infoDestino = estado.destino ? DESTINOS_EMOCIONALES[estado.destino] : null;

  if (estado.modoPareja) {
    const p1 = estado.pareja.p1;
    const p2 = estado.pareja.p2;
    const d1 = obtenerDestinoEfectivoPersona(p1);
    const d2 = obtenerDestinoEfectivoPersona(p2);
    infoActual = p1.actual
      ? EMOCIONES_ACTUALES[p1.actual]
      : d1
        ? {
            colorFondo1: DESTINOS_EMOCIONALES[d1].colorFondo2,
            colorFondo2: DESTINOS_EMOCIONALES[d1].colorFondo2,
            colorAcento: DESTINOS_EMOCIONALES[d1].colorAcento,
            colorSuave: DESTINOS_EMOCIONALES[d1].colorSuave,
            colorFondo1Noche: DESTINOS_EMOCIONALES[d1].colorFondo2Noche,
            colorFondo2Noche: DESTINOS_EMOCIONALES[d1].colorFondo2Noche,
            colorAcentoNoche: DESTINOS_EMOCIONALES[d1].colorAcentoNoche,
            colorSuaveNoche: DESTINOS_EMOCIONALES[d1].colorSuaveNoche
          }
        : null;
    infoDestino = d2
      ? DESTINOS_EMOCIONALES[d2]
      : d1
        ? DESTINOS_EMOCIONALES[d1]
        : null;
  }

  const fondo1 = infoActual ? infoActual.colorFondo1 : "#ffe2cc";
  const fondo2 = infoDestino
    ? infoDestino.colorFondo2
    : infoActual
      ? infoActual.colorFondo2
      : "#d8f3dc";
  const acento = infoDestino
    ? infoDestino.colorAcento
    : infoActual
      ? infoActual.colorAcento
      : "#e76f51";
  const suave = infoDestino
    ? infoDestino.colorSuave
    : infoActual
      ? infoActual.colorSuave
      : "#fff0e6";

  const fondo1Noche = infoActual ? infoActual.colorFondo1Noche : "rgba(231, 111, 81, 0.2)";
  const fondo2Noche = infoDestino
    ? infoDestino.colorFondo2Noche
    : infoActual
      ? infoActual.colorFondo2Noche
      : "rgba(94, 196, 152, 0.16)";
  const acentoNoche = infoDestino
    ? infoDestino.colorAcentoNoche
    : infoActual
      ? infoActual.colorAcentoNoche
      : "#f4977b";
  const suaveNoche = infoDestino
    ? infoDestino.colorSuaveNoche
    : infoActual
      ? infoActual.colorSuaveNoche
      : "#362823";

  raiz.style.setProperty("--mood-bg-1-light", fondo1);
  raiz.style.setProperty("--mood-bg-2-light", fondo2);
  raiz.style.setProperty("--mood-accent-light", acento);
  raiz.style.setProperty("--mood-accent-soft-light", suave);

  raiz.style.setProperty("--mood-bg-1-dark", fondo1Noche);
  raiz.style.setProperty("--mood-bg-2-dark", fondo2Noche);
  raiz.style.setProperty("--mood-accent-dark", acentoNoche);
  raiz.style.setProperty("--mood-accent-soft-dark", suaveNoche);
}

/**
 * Construye una frase acogedora para cualquiera de las 36 combinaciones posibles.
 */
function generarMensajePuente(actualId, destinoId) {
  const clave = `${actualId}+${destinoId}`;
  if (MENSAJES_ESPECIALES[clave]) {
    return MENSAJES_ESPECIALES[clave];
  }

  const infoActual = EMOCIONES_ACTUALES[actualId];
  const infoDestino = DESTINOS_EMOCIONALES[destinoId];
  return `${infoActual.inicioFrase} y buscas ${infoDestino.metaFrase}.`;
}

/**
 * Marca visualmente el botón elegido en un grupo y actualiza la pantalla.
 */
function actualizarBotones(listaBotones, atributo, valorElegido) {
  listaBotones.forEach((boton) => {
    const estaElegido = boton.dataset[atributo] === valorElegido;
    boton.setAttribute("aria-pressed", estaElegido ? "true" : "false");
  });
}

/**
 * Sincroniza la barra de Modo 2 personas, las pestañas Persona 1/2 y las insignias en tarjetas.
 */
function actualizarInterfazModoPareja() {
  if (barraModoPareja) {
    barraModoPareja.classList.toggle("is-active", estado.modoPareja);
  }
  if (switchModoPareja && switchModoPareja.checked !== estado.modoPareja) {
    switchModoPareja.checked = estado.modoPareja;
  }
  if (panelPersonasPareja) {
    panelPersonasPareja.hidden = !estado.modoPareja;
  }

  if (estado.modoPareja) {
    const p1 = estado.pareja.p1;
    const p2 = estado.pareja.p2;
    const personaActualObj = estado.personaActiva === 1 ? p1 : p2;

    if (botonPersona1) {
      botonPersona1.setAttribute("aria-pressed", estado.personaActiva === 1 ? "true" : "false");
    }
    if (botonPersona2) {
      botonPersona2.setAttribute("aria-pressed", estado.personaActiva === 2 ? "true" : "false");
    }

    if (resumenPersona1) {
      const txt1 = formatearResumenPersona(p1);
      resumenPersona1.textContent = txt1;
      resumenPersona1.classList.toggle("is-empty", !tieneSeleccionPersona(p1));
    }
    if (resumenPersona2) {
      const txt2 = formatearResumenPersona(p2);
      resumenPersona2.textContent = txt2;
      resumenPersona2.classList.toggle("is-empty", !tieneSeleccionPersona(p2));
    }

    if (instruccionTurnoPareja) {
      instruccionTurnoPareja.innerHTML =
        `Turno de <strong>Persona ${estado.personaActiva}</strong>: marca cómo estás (Paso 1), qué te apetece (Paso 2), o ambos.`;
    }

    if (pasoActualSeccion) {
      pasoActualSeccion.textContent = `¿Cómo está Persona ${estado.personaActiva}?`;
    }
    if (pasoDestinoSeccion) {
      pasoDestinoSeccion.textContent = `¿Cómo quiere sentirse Persona ${estado.personaActiva}?`;
    }
    if (botonSiguienteFase) {
      botonSiguienteFase.textContent = "Ver receta para los dos";
    }

    // Marcamos aria-pressed para la persona activa y data-duo-badge para que ambos vean sus elecciones
    botonesActual.forEach((boton) => {
      const val = boton.dataset.current;
      const elegidoP1 = p1.actual === val;
      const elegidoP2 = p2.actual === val;
      boton.setAttribute("aria-pressed", personaActualObj.actual === val ? "true" : "false");
      if (elegidoP1 && elegidoP2) {
        boton.dataset.duoBadge = "1+2";
      } else if (elegidoP1) {
        boton.dataset.duoBadge = "P1";
      } else if (elegidoP2) {
        boton.dataset.duoBadge = "P2";
      } else {
        delete boton.dataset.duoBadge;
      }
    });

    botonesDestino.forEach((boton) => {
      const val = boton.dataset.target;
      const elegidoP1 = p1.destino === val;
      const elegidoP2 = p2.destino === val;
      boton.setAttribute("aria-pressed", personaActualObj.destino === val ? "true" : "false");
      if (elegidoP1 && elegidoP2) {
        boton.dataset.duoBadge = "1+2";
      } else if (elegidoP1) {
        boton.dataset.duoBadge = "P1";
      } else if (elegidoP2) {
        boton.dataset.duoBadge = "P2";
      } else {
        delete boton.dataset.duoBadge;
      }
    });
  } else {
    if (pasoActualSeccion) {
      pasoActualSeccion.textContent = "¿Cómo estás hoy?";
    }
    if (pasoDestinoSeccion) {
      pasoDestinoSeccion.textContent = "¿Cómo quieres sentirte?";
    }
    if (botonSiguienteFase) {
      botonSiguienteFase.textContent = "Ver mi receta";
    }

    botonesActual.forEach((boton) => {
      delete boton.dataset.duoBadge;
    });
    botonesDestino.forEach((boton) => {
      delete boton.dataset.duoBadge;
    });
    actualizarBotones(botonesActual, "current", estado.actual);
    actualizarBotones(botonesDestino, "target", estado.destino);
  }
}

/**
 * Dibuja el resumen del Puente Emocional en la Zona 4 (modo individual o modo 2 personas).
 */
function actualizarResumen() {
  avisoFase3.hidden = true;
  actualizarInterfazModoPareja();

  if (estado.modoPareja) {
    const p1 = estado.pareja.p1;
    const p2 = estado.pareja.p2;
    const p1Ok = tieneSeleccionPersona(p1);
    const p2Ok = tieneSeleccionPersona(p2);

    if (etiquetaCapsulaActual) etiquetaCapsulaActual.textContent = "Persona 1";
    if (flechaPuente) flechaPuente.textContent = "+";
    if (etiquetaCapsulaDestino) etiquetaCapsulaDestino.textContent = "Persona 2";

    valorCapsulaActual.textContent = formatearResumenPersona(p1);
    capsulaActual.classList.toggle("is-empty", !p1Ok);

    valorCapsulaDestino.textContent = formatearResumenPersona(p2);
    capsulaDestino.classList.toggle("is-empty", !p2Ok);

    const hayAlgunaSeleccion = Boolean(p1Ok || p2Ok);
    botonReiniciar.hidden = !hayAlgunaSeleccion;

    if (p1Ok && p2Ok) {
      const recetaPreview = construirRecetaPareja(p1, p2);
      tituloPuente.textContent = `Punto medio: ${recetaPreview.titulo}`;
      mensajePuente.textContent = recetaPreview.explicacionPareja;
      botonSiguienteFase.disabled = false;
      if (botonCompartirPlanDoble) {
        botonCompartirPlanDoble.hidden = false;
      }

      if (estado.recetaVisible) {
        estado.recetaActual = recetaPreview;
        pintarReceta(estado.recetaActual);
        seccionPeliculas.hidden = true;
      }
    } else {
      if (botonCompartirPlanDoble) {
        botonCompartirPlanDoble.hidden = true;
      }
      if (estado.recetaVisible) {
        hideElement(tarjetaReceta);
        estado.recetaVisible = false;
        estado.recetaActual = null;
        botonSiguienteFase.setAttribute("aria-expanded", "false");
      }
      seccionPeliculas.hidden = true;
      botonSiguienteFase.disabled = true;

      if (p1Ok && !p2Ok) {
        tituloPuente.textContent = "Persona 1 lista · falta Persona 2";
        mensajePuente.innerHTML =
          'Pulsa en <strong>Persona 2</strong> arriba y elige cómo está o qué le apetece ver.';
      } else if (!p1Ok && p2Ok) {
        tituloPuente.textContent = "Falta Persona 1 · Persona 2 lista";
        mensajePuente.innerHTML =
          'Pulsa en <strong>Persona 1</strong> arriba y elige cómo está o qué le apetece ver.';
      } else {
        tituloPuente.textContent = "Plan para 2 personas";
        mensajePuente.innerHTML =
          'Cada persona elige su emoción en el <strong>Paso 1</strong> o <strong>Paso 2</strong> y calculamos el punto medio.';
      }
    }

    actualizarTemaVisual();
    actualizarTituloDocumento();
    sincronizarAtajosRapidos();
    sincronizarUrlActual();
    return;
  }

  // Modo individual (comportamiento clásico intacto)
  if (etiquetaCapsulaActual) etiquetaCapsulaActual.textContent = "Ahora";
  if (flechaPuente) flechaPuente.textContent = "➔";
  if (etiquetaCapsulaDestino) etiquetaCapsulaDestino.textContent = "Destino";
  if (botonCompartirPlanDoble) botonCompartirPlanDoble.hidden = true;

  const infoActual = estado.actual ? EMOCIONES_ACTUALES[estado.actual] : null;
  const infoDestino = estado.destino ? DESTINOS_EMOCIONALES[estado.destino] : null;

  // Actualizamos cápsula 1 (Cómo llegas hoy)
  if (infoActual) {
    valorCapsulaActual.textContent = infoActual.nombre;
    capsulaActual.classList.remove("is-empty");
  } else {
    valorCapsulaActual.textContent = "Sin elegir";
    capsulaActual.classList.add("is-empty");
  }

  // Actualizamos cápsula 2 (Cómo quieres sentirte)
  if (infoDestino) {
    valorCapsulaDestino.textContent = infoDestino.nombre;
    capsulaDestino.classList.remove("is-empty");
  } else {
    valorCapsulaDestino.textContent = "Sin elegir";
    capsulaDestino.classList.add("is-empty");
  }

  // Mostramos u ocultamos botones y mensaje según lo que falte por elegir
  const hayAlgunaSeleccion = Boolean(infoActual || infoDestino);
  botonReiniciar.hidden = !hayAlgunaSeleccion;

  if (infoActual && infoDestino) {
    tituloPuente.textContent = `${infoActual.nombre} ➔ ${infoDestino.nombre}`;
    mensajePuente.textContent = generarMensajePuente(estado.actual, estado.destino);
    botonSiguienteFase.disabled = false;

    // Si la tarjeta de receta ya está abierta, la actualizamos en vivo con la nueva combinación
    if (estado.recetaVisible) {
      estado.recetaActual = construirReceta(estado.actual, estado.destino);
      pintarReceta(estado.recetaActual);
      seccionPeliculas.hidden = true;
    }
  } else {
    if (estado.recetaVisible) {
      hideElement(tarjetaReceta);
      estado.recetaVisible = false;
      estado.recetaActual = null;
      botonSiguienteFase.setAttribute("aria-expanded", "false");
    }
    seccionPeliculas.hidden = true;

    if (infoActual) {
      tituloPuente.textContent = `${infoActual.nombre} ➔ falta destino`;
      mensajePuente.textContent = "Ahora elige cómo quieres sentirte en el Paso 2.";
      botonSiguienteFase.disabled = true;
    } else if (infoDestino) {
      tituloPuente.textContent = `Falta cómo estás ➔ ${infoDestino.nombre}`;
      mensajePuente.textContent = "Ahora elige cómo estás hoy en el Paso 1.";
      botonSiguienteFase.disabled = true;
    } else {
      tituloPuente.textContent = "Elige dos emociones";
      mensajePuente.innerHTML =
        'Marca una emoción del <strong>Paso 1</strong> y otra del <strong>Paso 2</strong>.';
      botonSiguienteFase.disabled = true;
    }
  }

  actualizarTemaVisual();
  actualizarTituloDocumento();
  sincronizarAtajosRapidos();
  sincronizarUrlActual();
}

const TITULO_BASE_DOCUMENTO = "El Plan Diario — Cine y series según cómo late tu día";
const DESCRIPCION_BASE_DOCUMENTO =
  "Descubre qué película o serie ver hoy según cómo te sientes y cómo quieres sentirte al terminar. Tu puente emocional de cine y series con recomendaciones reales.";
const IMAGEN_OG_BASE_DOCUMENTO = "https://el-plan-diario.netlify.app/og-image.png";
const ALT_OG_BASE_DOCUMENTO =
  "El Plan Diario: cartelera emocional para elegir películas y series según cómo te sientes hoy";

// AQUÍ PUEDES EDITAR LOS TEXTOS SEO EN CLIENTE PARA LAS 8 RUTAS DEL SITEMAP
// (mantener sincronizado con netlify/edge-functions/og-dinamico.ts)
const SEO_PUENTES_DESTACADOS_CLIENTE = {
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

function recortarTextoSeoCliente(texto, maxCaracteres = 140) {
  const limpio = String(texto || "").replace(/\s+/g, " ").trim();
  if (limpio.length <= maxCaracteres) return limpio;
  const corte = limpio.slice(0, maxCaracteres - 1);
  const ultimoEspacio = corte.lastIndexOf(" ");
  const base = ultimoEspacio > 40 ? corte.slice(0, ultimoEspacio) : corte;
  return `${base}…`;
}

/**
 * Actualiza <title>, canonical, description y etiquetas Open Graph / Twitter en el DOM
 * para que coincidan exactamente con la Netlify Edge Function al navegar por la SPA.
 */
function actualizarMetadatosSeoDocumento() {
  if (inicializandoDesdeUrl) return;

  const infoActual = estado.actual ? EMOCIONES_ACTUALES[estado.actual] : null;
  const infoDestino = estado.destino ? DESTINOS_EMOCIONALES[estado.destino] : null;
  const esPlanParejaCompleto = estado.modoPareja && hayPlanActivo();
  const recetaParejaSeo = esPlanParejaCompleto
    ? construirRecetaPareja(estado.pareja.p1, estado.pareja.p2)
    : null;
  const puenteTexto = esPlanParejaCompleto
    ? `Plan para 2: ${recetaParejaSeo.titulo}`
    : infoActual && infoDestino
      ? `${infoActual.nombre} ➔ ${infoDestino.nombre}`
      : "";
  const etiquetaFormato =
    estado.tipoContenido === "tv"
      ? "Series"
      : estado.tipoContenido === "all"
        ? "Películas y series"
        : "Películas";

  const peliculaActiva = estado.peliculaModalActual;
  const esFichaRealCargada = Boolean(
    peliculaActiva &&
      peliculaActiva.id &&
      peliculaActiva.title &&
      peliculaActiva.title !== "Cargando plan compartido..."
  );

  let titulo = TITULO_BASE_DOCUMENTO;
  let descripcion = DESCRIPCION_BASE_DOCUMENTO;
  let ogType = "website";
  let ogImage = IMAGEN_OG_BASE_DOCUMENTO;
  let ogImageType = "image/png";
  let ogImageWidth = "1200";
  let ogImageHeight = "630";
  let ogImageAlt = ALT_OG_BASE_DOCUMENTO;

  if (esFichaRealCargada) {
    const normalizada = normalizarItemTMDB(peliculaActiva);
    const anio = normalizada.release_date ? normalizada.release_date.slice(0, 4) : "";
    const tituloConAnio = anio ? `${normalizada.title} (${anio})` : normalizada.title;
    const etiquetaTipo = normalizada.media_type === "tv" ? "Serie" : "Película";

    titulo = puenteTexto
      ? `${tituloConAnio} · Plan ${puenteTexto} | El Plan Diario`
      : `${tituloConAnio} — ${etiquetaTipo} y dónde verla | El Plan Diario`;

    const partesDesc = [];
    if (typeof normalizada.vote_average === "number" && normalizada.vote_average > 0) {
      partesDesc.push(`★ ${normalizada.vote_average.toFixed(1)}/10`);
    }
    if (puenteTexto) {
      partesDesc.push(`Plan ${puenteTexto}`);
    }
    partesDesc.push(
      normalizada.overview && normalizada.overview.trim()
        ? recortarTextoSeoCliente(normalizada.overview, 140)
        : "Consulta el tráiler, reparto y en qué plataforma verla hoy en El Plan Diario."
    );
    descripcion = partesDesc.join(" · ");
    ogType = normalizada.media_type === "tv" ? "video.tv_show" : "video.movie";

    if (normalizada.backdrop_path) {
      ogImage = `https://image.tmdb.org/t/p/w1280${normalizada.backdrop_path}`;
      ogImageType = "image/jpeg";
      ogImageWidth = "1280";
      ogImageHeight = "720";
      ogImageAlt = `Imagen de ${tituloConAnio} en El Plan Diario`;
    } else if (normalizada.poster_path) {
      ogImage = `https://image.tmdb.org/t/p/w780${normalizada.poster_path}`;
      ogImageType = "image/jpeg";
      ogImageWidth = "780";
      ogImageHeight = "1170";
      ogImageAlt = `Póster de ${tituloConAnio} en El Plan Diario`;
    }
  } else if (peliculaActiva && peliculaActiva.id) {
    // Mientras carga el detalle desde TMDB en un enlace compartido, conservamos el <title> SSR si existe
    return;
  } else if (esPlanParejaCompleto) {
    titulo = `${etiquetaFormato} para 2: ${recetaParejaSeo.titulo} | El Plan Diario`;
    descripcion = `${recetaParejaSeo.subtitulo}. ${recetaParejaSeo.explicacionPareja}`;
    ogImageAlt = `${titulo} — El Plan Diario`;
  } else if (infoActual && infoDestino) {
    const clavePuente = `${estado.actual}+${estado.destino}`;
    const destacado = SEO_PUENTES_DESTACADOS_CLIENTE[clavePuente];
    if (destacado && estado.tipoContenido === "movie") {
      titulo = `${destacado.tituloBase} (${puenteTexto}) | El Plan Diario`;
      descripcion = destacado.descripcion;
    } else {
      titulo = `${etiquetaFormato} para pasar de ${infoActual.nombre} a ${infoDestino.nombre} | El Plan Diario`;
      descripcion = `${infoActual.inicioFrase} y buscas ${infoDestino.metaFrase}. Descubre ${etiquetaFormato.toLowerCase()} ideales para hoy en El Plan Diario.`;
    }
    ogImageAlt = `${titulo} — El Plan Diario`;
  } else if (infoActual) {
    titulo = `${etiquetaFormato} si estás ${infoActual.nombre.toLowerCase()} hoy | El Plan Diario`;
    descripcion = `${infoActual.inicioFrase}. Elige cómo quieres sentirte al terminar y descubre tu cartelera personalizada en El Plan Diario.`;
  } else if (infoDestino) {
    titulo = `${etiquetaFormato} para sentir ${infoDestino.nombre.toLowerCase()} | El Plan Diario`;
    descripcion = `¿Buscas ${infoDestino.metaFrase}? Explora recomendaciones reales en El Plan Diario.`;
  } else if (estado.tipoContenido === "tv" || estado.tipoContenido === "all") {
    titulo = `${etiquetaFormato} según cómo late tu día | El Plan Diario`;
    descripcion = `Elige cómo te sientes hoy y cómo quieres sentirte al terminar para descubrir ${etiquetaFormato.toLowerCase()} ideales con tráiler y plataformas.`;
  }

  const canonical = construirEnlaceDirectoPlan(esFichaRealCargada ? peliculaActiva : null, false);

  document.title = titulo;

  const setMetaContent = (id, valor) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute("content", valor);
  };
  const linkCanonical = document.getElementById("link-canonical");
  if (linkCanonical) linkCanonical.setAttribute("href", canonical);

  setMetaContent("meta-description", descripcion);
  setMetaContent("meta-og-title", titulo);
  setMetaContent("meta-og-description", descripcion);
  setMetaContent("meta-og-type", ogType);
  setMetaContent("meta-og-url", canonical);
  setMetaContent("meta-og-image", ogImage);
  setMetaContent("meta-og-image-type", ogImageType);
  setMetaContent("meta-og-image-width", ogImageWidth);
  setMetaContent("meta-og-image-height", ogImageHeight);
  setMetaContent("meta-og-image-alt", ogImageAlt);
  setMetaContent("meta-twitter-title", titulo);
  setMetaContent("meta-twitter-description", descripcion);
  setMetaContent("meta-twitter-image", ogImage);
  setMetaContent("meta-twitter-image-alt", ogImageAlt);
}

/**
 * Actualiza el título y metadatos de la pestaña según el puente emocional activo.
 */
function actualizarTituloDocumento() {
  actualizarMetadatosSeoDocumento();
}

/* --------------------------------------------------------------------------
   6. GESTIÓN DE LA API KEY DE TMDB Y CONSULTA EN TIEMPO REAL (FASE 3)
   -------------------------------------------------------------------------- */

/**
 * Indica si estamos en un entorno con servidor (/api/tmdb en Netlify o servidor-local.mjs)
 * frente a abrir el archivo suelto (file://).
 */
function usarProxyServidor() {
  return window.location.protocol === "https:" || window.location.protocol === "http:";
}

/**
 * Lee la API Key guardada en este navegador (o usa la llave configurada por defecto si existe).
 */
function obtenerLlaveTmdb() {
  try {
    const guardada = (localStorage.getItem(CONFIG_TMDB.claveStorage) || "").trim();
    if (guardada) return guardada;
  } catch {
    // Si localStorage no está disponible, usamos la llave por defecto
  }
  return (CONFIG_TMDB.llavePorDefecto || "").trim();
}

/**
 * Muestra solo los últimos 4 caracteres de la llave para confirmar que está guardada.
 */
function enmascararLlave(llave) {
  if (llave.length <= 6) return "••••";
  return `••••${llave.slice(-4)}`;
}

/**
 * Actualiza el aspecto de la cajita de la API Key según esté configurada o pendiente.
 */
function actualizarEstadoVisualLlave(mostrarFormularioForzado = false) {
  if (usarProxyServidor()) {
    // En producción (Netlify) las llamadas pasan por /api/tmdb, así que el usuario no necesita clave
    cajaLlaveTmdb.hidden = true;
    return;
  }

  cajaLlaveTmdb.hidden = false;
  const llaveGuardada = obtenerLlaveTmdb();
  const tieneLlave = Boolean(llaveGuardada);

  cajaLlaveTmdb.classList.toggle("is-configured", tieneLlave);
  botonBorrarLlave.hidden = !tieneLlave;
  botonAlternarFormularioLlave.hidden = !tieneLlave;

  if (tieneLlave) {
    estadoLlaveTmdb.textContent = `✅ Llave lista en tu navegador (${enmascararLlave(llaveGuardada)}). Ya puedes buscar películas reales.`;
    if (!inputLlaveTmdb.value) {
      inputLlaveTmdb.value = llaveGuardada;
    }
    formularioLlaveTmdb.hidden = !mostrarFormularioForzado;
    botonAlternarFormularioLlave.textContent = formularioLlaveTmdb.hidden
      ? "Cambiar llave"
      : "Ocultar";
  } else {
    estadoLlaveTmdb.textContent =
      "Introduce tu API Key gratuita de TMDB para conectar la cartelera en español.";
    formularioLlaveTmdb.hidden = false;
  }
}

/**
 * Guarda la llave escrita por el usuario en localStorage.
 */
function guardarLlaveDesdeInput() {
  const valor = inputLlaveTmdb.value.trim();
  if (!valor) {
    avisoFase3.textContent =
      "🔑 Escribe o pega primero tu API Key de TMDB en la cajita para poder guardarla.";
    avisoFase3.hidden = false;
    inputLlaveTmdb.focus();
    return false;
  }

  try {
    localStorage.setItem(CONFIG_TMDB.claveStorage, valor);
  } catch {
    // Si el navegador bloquea localStorage, la mantenemos en el input igualmente
  }

  avisoFase3.textContent =
    "✅ ¡API Key guardada en tu navegador! Pulsa «Buscar películas reales con esta receta» para ver tu cartelera.";
  avisoFase3.hidden = false;
  actualizarEstadoVisualLlave(false);
  return true;
}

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
 * Formatea temporadas y episodios de una serie (ej. "3 temp. · 24 ep.").
 */
function formatearResumenTemporadas(temporadas, episodios, corto = true) {
  const partes = [];
  if (typeof temporadas === "number" && temporadas > 0) {
    partes.push(
      corto
        ? `${temporadas} temp.`
        : temporadas === 1
          ? "1 temporada"
          : `${temporadas} temporadas`
    );
  }
  if (typeof episodios === "number" && episodios > 0) {
    partes.push(
      corto
        ? `${episodios} ep.`
        : episodios === 1
          ? "1 episodio"
          : `${episodios} episodios`
    );
  }
  return partes.join(" · ");
}

/**
 * Crea una insignia visual de formato (🎬 Película o 📺 Serie).
 */
function crearInsigniaFormato(mediaType) {
  const badge = document.createElement("span");
  badge.className = `media-type-badge ${mediaType === "tv" ? "media-type-tv" : "media-type-movie"}`;
  badge.textContent = mediaType === "tv" ? "📺 Serie" : "🎬 Película";
  return badge;
}

/**
 * Actualiza los textos de botones y filtros según el formato elegido (Películas / Series / Todo).
 */
function actualizarTextosPorFormato() {
  const modo = estado.tipoContenido;

  if (modo === "tv") {
    botonBuscarPeliculas.textContent = "📺 Buscar series reales con esta receta";
    tituloPeliculas.textContent = "Series recomendadas para tu plan de hoy";
    botonOtroLote.textContent = "🔄 Ver otro lote de series";
    if (leyendaFiltroTiempo) leyendaFiltroTiempo.textContent = "⏱️ Duración por episodio";
    if (labelTiempoCorta) labelTiempoCorta.textContent = "Cortito (≤ 35 min)";
    if (labelTiempoNormal) labelTiempoNormal.textContent = "Estándar (35–55 min)";
    if (labelTiempoLarga) labelTiempoLarga.textContent = "Largo (> 55 min)";
  } else if (modo === "all") {
    botonBuscarPeliculas.textContent = "✨ Buscar películas y series con esta receta";
    tituloPeliculas.textContent = "Películas y series recomendadas para hoy";
    botonOtroLote.textContent = "🔄 Ver otro lote de películas y series";
    if (leyendaFiltroTiempo) leyendaFiltroTiempo.textContent = "⏱️ Tiempo disponible";
    if (labelTiempoCorta) labelTiempoCorta.textContent = "Cortita (≤ 95 min / ep. ≤ 35)";
    if (labelTiempoNormal) labelTiempoNormal.textContent = "Estándar (95–125 min)";
    if (labelTiempoLarga) labelTiempoLarga.textContent = "Maratón (> 125 min)";
  } else {
    botonBuscarPeliculas.textContent = "🎬 Buscar películas reales con esta receta";
    tituloPeliculas.textContent = "Películas recomendadas para tu plan de hoy";
    botonOtroLote.textContent = "🔄 Ver otro lote de películas";
    if (leyendaFiltroTiempo) leyendaFiltroTiempo.textContent = "⏱️ Tiempo disponible";
    if (labelTiempoCorta) labelTiempoCorta.textContent = "Cortita (≤ 95 min)";
    if (labelTiempoNormal) labelTiempoNormal.textContent = "Estándar (95–125 min)";
    if (labelTiempoLarga) labelTiempoLarga.textContent = "Maratón (> 125 min)";
  }
}

/**
 * Función compartida que construye la estructura base de una tarjeta <article class="movie-card">
 * (póster envuelto en <button> accesible, cabecera con metadatos, sinopsis y pie con botón de detalles).
 * Se reutiliza tanto en la cartelera principal como en "Mi Botiquín" para evitar código duplicado.
 */
function crearTarjetaBase(itemBruto, opciones = {}) {
  const pelicula = normalizarItemTMDB(itemBruto);
  const esSerie = pelicula.media_type === "tv";
  const tarjeta = document.createElement("article");
  tarjeta.className = "movie-card";

  const titulo = pelicula.title;
  const anio = pelicula.release_date ? pelicula.release_date.slice(0, 4) : "Año s/d";
  const puntuacion =
    typeof pelicula.vote_average === "number" && pelicula.vote_average > 0
      ? `⭐ ${pelicula.vote_average.toFixed(1)}`
      : "⭐ Sin nota";
  const sinopsisPorDefecto =
    opciones.sinopsisVacia ||
    (esSerie
      ? "TMDB aún no tiene una descripción en español para esta serie, pero encaja con los géneros y la nota de tu receta de hoy."
      : "TMDB aún no tiene una descripción en español para esta película, pero encaja de maravilla con los géneros y la nota de tu receta de hoy.");
  const sinopsis =
    pelicula.overview && pelicula.overview.trim().length > 0
      ? pelicula.overview.trim()
      : sinopsisPorDefecto;

  // 1. Región Media: Botón accesible con el póster o su respaldo visual
  const botonPoster = document.createElement("button");
  botonPoster.type = "button";
  botonPoster.className = "movie-poster-btn";
  botonPoster.setAttribute("aria-label", `Ver detalles, tráiler y dónde ver ${titulo}`);
  botonPoster.addEventListener("click", () => {
    abrirDetallesPelicula(pelicula);
  });

  if (pelicula.poster_path) {
    const imagen = document.createElement("img");
    imagen.className = "movie-poster";
    imagen.src = `${CONFIG_TMDB.urlBasePoster}${pelicula.poster_path}`;
    imagen.alt = "";
    imagen.loading = "lazy";
    imagen.decoding = "async";
    imagen.width = 500;
    imagen.height = 750;
    botonPoster.appendChild(imagen);
  } else {
    const respaldo = document.createElement("div");
    respaldo.className = "media";
    const emoji = document.createElement("span");
    emoji.className = "poster-fallback-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = esSerie ? "📺" : (opciones.emojiRespaldo || "🎬");
    const textoRespaldo = document.createElement("span");
    textoRespaldo.className = "poster-fallback-text";
    textoRespaldo.textContent = opciones.textoRespaldo || "Póster no disponible";
    respaldo.append(emoji, textoRespaldo);
    botonPoster.appendChild(respaldo);
  }
  tarjeta.appendChild(botonPoster);

  // 2. Región Header: Formato, año, nota, título y etiquetas opcionales
  const cabecera = document.createElement("header");
  cabecera.className = "movie-card-header";

  const filaMeta = document.createElement("div");
  filaMeta.className = "movie-meta-row";

  const etiquetaFormato = crearInsigniaFormato(pelicula.media_type);

  const etiquetaAnio = document.createElement("span");
  etiquetaAnio.className = "movie-year-badge";
  etiquetaAnio.textContent = anio;

  const etiquetaNota = document.createElement("span");
  etiquetaNota.className = "movie-score-badge";
  etiquetaNota.textContent = puntuacion;

  filaMeta.append(etiquetaFormato, etiquetaAnio, etiquetaNota);

  const heading = document.createElement("h3");
  heading.className = "movie-title";
  heading.textContent = titulo;

  cabecera.append(filaMeta, heading);

  // Si es serie y ya conocemos temporadas/episodios, lo mostramos en la tarjeta
  const resumenTemp = esSerie
    ? formatearResumenTemporadas(pelicula.number_of_seasons, pelicula.number_of_episodes, true)
    : "";
  if (resumenTemp) {
    const tagTemp = document.createElement("span");
    tagTemp.className = "tv-seasons-badge";
    tagTemp.textContent = `📺 ${resumenTemp}`;
    cabecera.appendChild(tagTemp);
  }

  if (!opciones.mostrarPuente && itemBruto.esImprescindible) {
    const tagImprescindible = document.createElement("span");
    tagImprescindible.className = "essential-mood-badge";
    tagImprescindible.textContent = "✨ Clave para este ánimo";
    cabecera.appendChild(tagImprescindible);
  }

  // En Mi Botiquín mostramos el Puente Emocional con el que guardaste el título
  if (opciones.mostrarPuente && pelicula.puenteLabel) {
    const puenteTag = document.createElement("span");
    puenteTag.className = "botiquin-bridge-tag";
    puenteTag.textContent = pelicula.puenteLabel;
    cabecera.appendChild(puenteTag);
  }

  // 3. Región Content: Párrafo directo con la sinopsis corta
  const parrafoSinopsis = document.createElement("p");
  parrafoSinopsis.className = "movie-synopsis";
  parrafoSinopsis.textContent = sinopsis;

  // 4. Región Footer: Botón principal de detalles + botones específicos de cada sección
  const pieTarjeta = document.createElement("footer");
  pieTarjeta.className = "movie-card-footer";

  const botonDetalles = document.createElement("button");
  botonDetalles.type = "button";
  botonDetalles.className = "btn-movie-details";
  botonDetalles.textContent = esSerie ? "📺 Ver temporadas y tráiler" : "🎬 Ver detalles y tráiler";
  botonDetalles.setAttribute("aria-label", `Ver detalles, tráiler y dónde ver ${titulo}`);
  botonDetalles.addEventListener("click", () => {
    abrirDetallesPelicula(pelicula);
  });

  pieTarjeta.appendChild(botonDetalles);
  tarjeta.append(cabecera, parrafoSinopsis, pieTarjeta);

  return { tarjeta, pieTarjeta, pelicula, titulo, anio };
}

/**
 * Construye una tarjeta <article class="movie-card"> por cada película o serie de TMDB.
 */
function crearTarjetaPelicula(itemBruto) {
  const { tarjeta, pieTarjeta, pelicula, titulo, anio } = crearTarjetaBase(itemBruto);
  const claveUnica = obtenerClaveItem(pelicula);

  const esFavorita = estaEnBotiquin(pelicula);
  const botonFavorito = document.createElement("button");
  botonFavorito.type = "button";
  botonFavorito.className = "btn-favorite";
  botonFavorito.dataset.favKey = claveUnica;
  botonFavorito.setAttribute("aria-pressed", esFavorita ? "true" : "false");
  botonFavorito.textContent = esFavorita ? "💖 En mi Botiquín" : "🤍 Guardar en mi Botiquín";
  botonFavorito.setAttribute(
    "aria-label",
    esFavorita ? `Quitar ${titulo} de Mi Botiquín` : `Guardar ${titulo} en Mi Botiquín`
  );
  botonFavorito.addEventListener("click", () => {
    alternarFavoritaEnBotiquin(pelicula, false);
  });

  const botonYaVista = document.createElement("button");
  botonYaVista.type = "button";
  botonYaVista.className = "btn-watched";
  botonYaVista.textContent = "👁️ Ya la vi (no mostrar más)";
  botonYaVista.setAttribute("aria-label", `Marcar ${titulo} como ya vista para no mostrarla más`);
  botonYaVista.addEventListener("click", () => {
    marcarPeliculaComoVista({
      id: pelicula.id,
      media_type: pelicula.media_type,
      titulo,
      anio
    });
  });

  pieTarjeta.append(botonFavorito, botonYaVista);
  return tarjeta;
}

/**
 * Lee del navegador la lista de películas que el usuario ya ha visto.
 */
function obtenerPeliculasVistas() {
  try {
    const raw = localStorage.getItem(CONFIG_TMDB.claveVistasStorage);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Guarda en el navegador la lista actualizada de películas ya vistas.
 */
function guardarPeliculasVistas(lista) {
  try {
    localStorage.setItem(CONFIG_TMDB.claveVistasStorage, JSON.stringify(lista));
  } catch {
    // Si localStorage no está disponible, se mantiene durante la sesión
  }
}

/**
 * Dibuja el cajón inferior con las películas marcadas como vistas y permite restaurarlas.
 */
function actualizarCajonPeliculasVistas() {
  const vistas = obtenerPeliculasVistas();
  contadorPeliculasVistas.textContent = String(vistas.length);

  if (vistas.length === 0) {
    cajonPeliculasVistas.hidden = true;
    listaPeliculasVistas.replaceChildren();
    return;
  }

  cajonPeliculasVistas.hidden = false;
  const elementos = vistas.map((peli) => {
    const tipo = obtenerTipoContenido(peli);
    const icono = tipo === "tv" ? "📺" : "🎬";
    const item = document.createElement("li");
    item.className = "watched-pill";

    const texto = document.createElement("span");
    texto.textContent = peli.anio && peli.anio !== "Año s/d"
      ? `${icono} ${peli.titulo} (${peli.anio})`
      : `${icono} ${peli.titulo}`;

    const botonQuitar = document.createElement("button");
    botonQuitar.type = "button";
    botonQuitar.className = "watched-remove-btn";
    botonQuitar.textContent = "Quitar";
    botonQuitar.setAttribute("aria-label", `Volver a permitir ${peli.titulo} en las recomendaciones`);
    botonQuitar.addEventListener("click", () => {
      quitarPeliculaDeVistas(peli);
    });

    item.append(texto, botonQuitar);
    return item;
  });

  listaPeliculasVistas.replaceChildren(...elementos);
}

/**
 * Filtra los títulos candidatos excluyendo los ya vistos y pinta hasta 12 en la cuadrícula.
 */
function renderizarCarteleraFiltrada() {
  const vistasClaves = new Set(obtenerPeliculasVistas().map((p) => obtenerClaveItem(p)));
  const peliculasNoVistas = estado.peliculasCandidatas
    .filter((peli) => !vistasClaves.has(obtenerClaveItem(peli)))
    .slice(0, CONFIG_TMDB.maximoPeliculas);

  actualizarCajonPeliculasVistas();

  const sustantivo =
    estado.tipoContenido === "tv"
      ? "series"
      : estado.tipoContenido === "all"
        ? "títulos"
        : "películas";

  if (peliculasNoVistas.length === 0) {
    cuadriculaPeliculas.replaceChildren();
    badgeContadorPeliculas.textContent = `0 ${sustantivo} nuevos`;
    feedbackPeliculas.classList.remove("is-error");
    feedbackPeliculas.textContent =
      estado.peliculasCandidatas.length > 0
        ? `🎉 ¡Ya has visto todos los resultados de este lote! Puedes restaurar alguno desde el cajón de abajo o bajar un poquito la «Nota mínima» para descubrir más ${sustantivo}.`
        : `🔎 No hemos encontrado ${sustantivo} con una nota tan exigente para esta combinación. Prueba a bajar un poquito el deslizador de «Nota mínima» en tu receta y vuelve a buscar.`;
    feedbackPeliculas.hidden = false;
    if (tarjetaOpinionRapida) {
      tarjetaOpinionRapida.hidden = true;
    }
  } else {
    badgeContadorPeliculas.textContent = `${peliculasNoVistas.length} ${sustantivo} para ti`;
    feedbackPeliculas.hidden = true;
    peliculasNoVistas.forEach((peli) => {
      estado.clavesMostradasEnLotes.add(obtenerClaveItem(peli));
    });
    cuadriculaPeliculas.replaceChildren(...peliculasNoVistas.map(crearTarjetaPelicula));
    actualizarTarjetaOpinionRapida();
  }
}

/**
 * Añade una película o serie a la lista de "Ya vistas" y actualiza la cartelera al instante.
 */
function marcarPeliculaComoVista(peliculaInfo) {
  const vistas = obtenerPeliculasVistas();
  const claveNueva = obtenerClaveItem(peliculaInfo);
  const yaExiste = vistas.some((p) => obtenerClaveItem(p) === claveNueva);
  if (!yaExiste) {
    vistas.unshift({
      ...peliculaInfo,
      media_type: obtenerTipoContenido(peliculaInfo)
    });
    guardarPeliculasVistas(vistas);
  }
  renderizarCarteleraFiltrada();
}

/**
 * Quita una película o serie de la lista de "Ya vistas" para que vuelva a aparecer en el buscador.
 */
function quitarPeliculaDeVistas(itemOId) {
  const claveObjetivo = obtenerClaveItem(itemOId);
  const vistas = obtenerPeliculasVistas().filter((p) => obtenerClaveItem(p) !== claveObjetivo);
  guardarPeliculasVistas(vistas);
  renderizarCarteleraFiltrada();
}

/**
 * Ejecuta fetch() con tiempo máximo de espera para evitar bloqueos infinitos en redes lentas.
 */
async function fetchConTimeout(url, opciones = {}, tiempoLimiteMs = 12000) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), tiempoLimiteMs);

  try {
    return await fetch(url, { ...opciones, signal: controlador.signal });
  } catch (error) {
    if (error && error.name === "AbortError") {
      throw new Error("TIMEOUT_RED");
    }
    throw error;
  } finally {
    clearTimeout(temporizador);
  }
}

/**
 * Traduce errores de red, límite de peticiones o proxy de TMDB a un mensaje claro en español.
 */
function obtenerMensajeErrorTmdb(error, { conProxy = false, contexto = "cartelera" } = {}) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return "📡 Parece que no tienes conexión a internet ahora mismo. Cuando recuperes la red, pulsa «Reintentar».";
  }

  const codigo = error instanceof Error ? error.message : "";

  if (codigo === "CLAVE_INVALIDA") {
    if (conProxy) {
      return "⚠️ La conexión segura del servidor con TMDB ha rechazado la clave (error 401). Revisa la variable TMDB_API_KEY en Netlify.";
    }
    return "⚠️ TMDB ha rechazado la API Key (error 401). Revisa que hayas copiado entera tu «Clave de la API (v3)» o el «Token de acceso de lectura» en la cajita de arriba sin espacios extra.";
  }

  if (codigo === "TIMEOUT_RED" || codigo === "HTTP_504") {
    return "⏱️ TMDB está tardando más de lo normal en responder. Pulsa «Reintentar» para volver a intentarlo.";
  }

  if (codigo === "HTTP_429") {
    return "🚦 Hay muchas consultas seguidas en este momento. Espera un par de segundos y pulsa «Reintentar».";
  }

  if ((codigo === "HTTP_500" || codigo === "HTTP_502" || codigo === "HTTP_503") && conProxy) {
    return "⚠️ El servidor proxy no pudo obtener respuesta de TMDB en este momento. Pulsa «Reintentar» en unos segundos.";
  }

  if (contexto === "detalle") {
    return "⚠️ No pudimos cargar los detalles extra (reparto, tráiler y streaming) desde TMDB. Comprueba tu conexión y pulsa «Reintentar».";
  }

  if (contexto === "parecida") {
    return "⚠️ No pudimos buscar una recomendación parecida por un fallo de conexión. Pulsa «Reintentar».";
  }

  return "⚠️ No pudimos conectar con TMDB en este momento. Comprueba tu conexión a internet e inténtalo de nuevo.";
}

/**
 * Muestra un aviso de error accesible (sin innerHTML) con un botón «Reintentar» opcional.
 */
function mostrarAvisoConReintento(contenedor, mensaje, alReintentar) {
  if (!contenedor) return;

  contenedor.classList.add("is-error");
  const fila = document.createElement("div");
  fila.className = "feedback-error-row";

  const texto = document.createElement("p");
  texto.className = "feedback-error-text";
  texto.textContent = mensaje;
  fila.appendChild(texto);

  if (typeof alReintentar === "function") {
    const botonReintentar = document.createElement("button");
    botonReintentar.type = "button";
    botonReintentar.className = "btn-secondary btn-small feedback-retry-btn";
    botonReintentar.textContent = "↻ Reintentar";
    botonReintentar.addEventListener("click", () => {
      alReintentar();
    });
    fila.appendChild(botonReintentar);
  }

  contenedor.replaceChildren(fila);
  contenedor.hidden = false;
}

/**
 * Prepara la URL y las cabeceras de autenticación para cualquier llamada a TMDB
 * (usa /api/tmdb en Netlify o API Key v3 / Token v4 en servidor estático local).
 */
function prepararPeticionTMDB(ruta, apiKey, parametros = {}) {
  const query = new URLSearchParams(parametros);
  const opcionesFetch = {
    method: "GET",
    headers: { Accept: "application/json" }
  };

  if (usarProxyServidor()) {
    const proxyParams = new URLSearchParams({ path: ruta });
    for (const [clave, valor] of query.entries()) {
      proxyParams.append(clave, valor);
    }
    return {
      url: `${CONFIG_TMDB.urlProxyServidor}?${proxyParams.toString()}`,
      opcionesFetch
    };
  }

  const esTokenBearer = apiKey.startsWith("eyJ") && apiKey.length > 60;

  if (esTokenBearer) {
    opcionesFetch.headers.Authorization = `Bearer ${apiKey}`;
  } else {
    query.set("api_key", apiKey);
  }

  return {
    url: `${CONFIG_TMDB.urlBaseApi}${ruta}?${query.toString()}`,
    opcionesFetch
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
 * Actualiza el botón "Ver otro lote de películas" y el indicador de lote actual.
 */
function actualizarBarraOtroLote() {
  const totalMostrar = Math.min(estado.totalPaginasTMDB, 20);
  const hayColaPendiente =
    estado.tipoContenido === "tv"
      ? estado.colaPendientesTv.length > 0
      : estado.tipoContenido === "all"
        ? estado.colaPendientesMovie.length > 0 || estado.colaPendientesTv.length > 0
        : estado.colaPendientesMovie.length > 0;
  const hayMasLotes = totalMostrar > 1 || hayColaPendiente;
  barraOtroLote.hidden = !hayMasLotes;
  if (hayMasLotes) {
    const totalVisible = Math.max(totalMostrar, estado.loteActual);
    infoPaginaPeliculas.textContent = `Lote ${estado.loteActual} de ${totalVisible}`;
  }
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

  const agregarSiElegible = (item) => {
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

  // Respaldo con los mejor valorados si la nota mínima era muy exigente, respetando filtros activos
  let completadoConMejores = false;
  if (pool.length < limiteObjetivo) {
    const parametrosRespaldo = {
      language: params.language,
      sort_by: "vote_average.desc",
      include_adult: "false",
      with_genres: params.with_genres,
      without_genres: params.without_genres,
      "vote_count.gte": tipo === "tv" ? "40" : "80",
      page: String(Math.max(1, Math.min(paginaInicial, 5)))
    };
    if (params.without_keywords) {
      parametrosRespaldo.without_keywords = params.without_keywords;
    }
    if (params.with_runtime_gte) {
      parametrosRespaldo["with_runtime.gte"] = String(params.with_runtime_gte);
    }
    if (params.with_runtime_lte) {
      parametrosRespaldo["with_runtime.lte"] = String(params.with_runtime_lte);
    }
    if (params.with_watch_providers) {
      parametrosRespaldo.watch_region = params.watch_region || CONFIG_TMDB.paisStreaming;
      parametrosRespaldo.with_watch_providers = params.with_watch_providers;
      parametrosRespaldo.with_watch_monetization_types =
        params.with_watch_monetization_types || "flatrate|free|ads";
    }
    if (params.vote_count_lte) {
      parametrosRespaldo["vote_count.lte"] = String(Math.round(params.vote_count_lte * 1.4));
    }
    if (tipo === "movie") {
      if (params.primary_release_date_gte) {
        parametrosRespaldo["primary_release_date.gte"] = params.primary_release_date_gte;
      }
      if (params.primary_release_date_lte) {
        parametrosRespaldo["primary_release_date.lte"] = params.primary_release_date_lte;
      }
    } else {
      if (params.first_air_date_gte) {
        parametrosRespaldo["first_air_date.gte"] = params.first_air_date_gte;
      }
      if (params.first_air_date_lte) {
        parametrosRespaldo["first_air_date.lte"] = params.first_air_date_lte;
      }
    }

    const { url: urlRespaldo, opcionesFetch: opcionesRespaldo } = prepararPeticionTMDB(
      ruta,
      apiKey,
      parametrosRespaldo
    );
    const respRespaldo = await fetchConTimeout(urlRespaldo, opcionesRespaldo);
    if (respRespaldo.ok) {
      const datosRespaldo = await respRespaldo.json();
      if (Array.isArray(datosRespaldo.results)) {
        datosRespaldo.results.forEach((raw) => {
          if (agregarSiElegible(normalizarItemTMDB(raw, tipo))) {
            completadoConMejores = true;
          }
        });
      }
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
    totalPaginas,
    completadoConMejores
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

/**
 * Consulta en vivo TMDB (`/3/discover/movie` y/o `/3/discover/tv`) usando la Receta Emocional.
 */
async function buscarPeliculasEnTMDB(loteSolicitado = 1) {
  if (!estado.recetaActual || estado.buscandoPeliculas) return;

  const conProxy = usarProxyServidor();
  // Si escribió la llave en la caja en modo local pero no pulsó "Guardar llave", la guardamos automáticamente
  let apiKey = obtenerLlaveTmdb();
  if (!conProxy && !apiKey && inputLlaveTmdb.value.trim()) {
    guardarLlaveDesdeInput();
    apiKey = obtenerLlaveTmdb() || inputLlaveTmdb.value.trim();
  }

  if (!apiKey && !conProxy) {
    avisoFase3.textContent =
      "🔑 Para buscar títulos reales necesitamos tu API Key gratuita de TMDB. Pégala en la cajita de arriba (o abre la guía de 2 minutos si aún no tienes una).";
    avisoFase3.hidden = false;
    formularioLlaveTmdb.hidden = false;
    inputLlaveTmdb.focus();
    return;
  }

  const esReinicio = loteSolicitado <= 1;
  if (esReinicio) {
    estado.loteActual = 1;
    estado.siguientePaginaMovie = 1;
    estado.siguientePaginaTv = 1;
    estado.colaPendientesMovie = [];
    estado.colaPendientesTv = [];
    estado.clavesMostradasEnLotes = new Set();
  } else {
    estado.loteActual = loteSolicitado;
  }

  avisoFase3.hidden = true;
  estado.buscandoPeliculas = true;
  const textoOriginalBoton = botonBuscarPeliculas.textContent;
  botonBuscarPeliculas.disabled = true;
  botonOtroLote.disabled = true;
  botonBuscarPeliculas.textContent = "⏳ Consultando cartelera en TMDB...";

  const receta = estado.recetaActual;
  const modo = estado.tipoContenido;
  const etiquetaModo =
    modo === "tv" ? "📺 Solo series" : modo === "all" ? "✨ Películas y series" : "🎬 Solo películas";

  seccionPeliculas.hidden = false;
  barraOtroLote.hidden = true;
  if (tarjetaOpinionRapida) {
    tarjetaOpinionRapida.hidden = true;
  }
  const textoFiltros =
    receta.etiquetasFiltros && receta.etiquetasFiltros.length > 0
      ? ` · ${receta.etiquetasFiltros.join(" · ")}`
      : "";
  subtituloPeliculas.textContent = `${etiquetaModo} · ${receta.titulo} (${receta.subtitulo}) · Nota mínima ${receta.notaMinima.toFixed(1)}${textoFiltros}`;
  badgeContadorPeliculas.textContent = "Conectando con TMDB...";
  mostrarEsqueletosCartelera(6);
  feedbackPeliculas.classList.remove("is-error");
  feedbackPeliculas.textContent =
    estado.loteActual > 1
      ? `🔄 Trayendo el lote ${estado.loteActual} desde TMDB...`
      : modo === "tv"
        ? "📺 Buscando en TMDB series en español que encajen con tu puente emocional..."
        : modo === "all"
          ? "✨ Buscando en TMDB películas y series en español para tu plan de hoy..."
          : "🍿 Buscando en TMDB películas en español que encajen con tu puente emocional...";
  feedbackPeliculas.hidden = false;

  seccionPeliculas.scrollIntoView({ behavior: comportamientoScroll(), block: "start" });

  try {
    const vistasClaves = new Set(obtenerPeliculasVistas().map((p) => obtenerClaveItem(p)));
    let resultadosTotales = [];
    let totalPaginas = 1;
    let completadoConMejores = false;

    if (modo === "tv") {
      const respTv = await consultarDiscoverPorTipo(
        "tv",
        receta.parametrosTMDBTv,
        apiKey,
        estado.siguientePaginaTv,
        estado.colaPendientesTv,
        vistasClaves,
        estado.clavesMostradasEnLotes,
        CONFIG_TMDB.maximoPeliculas,
        receta.perfilPuntuacion?.tv,
        estado.totalPaginasTMDB
      );
      estado.siguientePaginaTv = respTv.paginaSiguiente;
      estado.colaPendientesTv = respTv.restantes;
      resultadosTotales = [...respTv.seleccionados, ...respTv.restantes];
      totalPaginas = respTv.totalPaginas;
      completadoConMejores = respTv.completadoConMejores;
    } else if (modo === "all") {
      const mitad = Math.ceil(CONFIG_TMDB.maximoPeliculas / 2);
      const [respCine, respTv] = await Promise.all([
        consultarDiscoverPorTipo(
          "movie",
          receta.parametrosTMDB,
          apiKey,
          estado.siguientePaginaMovie,
          estado.colaPendientesMovie,
          vistasClaves,
          estado.clavesMostradasEnLotes,
          mitad,
          receta.perfilPuntuacion?.movie,
          estado.totalPaginasTMDB
        ),
        consultarDiscoverPorTipo(
          "tv",
          receta.parametrosTMDBTv,
          apiKey,
          estado.siguientePaginaTv,
          estado.colaPendientesTv,
          vistasClaves,
          estado.clavesMostradasEnLotes,
          mitad,
          receta.perfilPuntuacion?.tv,
          estado.totalPaginasTMDB
        )
      ]);
      estado.siguientePaginaMovie = respCine.paginaSiguiente;
      estado.colaPendientesMovie = respCine.restantes;
      estado.siguientePaginaTv = respTv.paginaSiguiente;
      estado.colaPendientesTv = respTv.restantes;
      const seleccionados = intercalarResultados(respCine.seleccionados, respTv.seleccionados);
      const restantes = intercalarResultados(respCine.restantes, respTv.restantes);
      resultadosTotales = [...seleccionados, ...restantes];
      totalPaginas = Math.max(respCine.totalPaginas, respTv.totalPaginas);
      completadoConMejores = respCine.completadoConMejores || respTv.completadoConMejores;
    } else {
      const respCine = await consultarDiscoverPorTipo(
        "movie",
        receta.parametrosTMDB,
        apiKey,
        estado.siguientePaginaMovie,
        estado.colaPendientesMovie,
        vistasClaves,
        estado.clavesMostradasEnLotes,
        CONFIG_TMDB.maximoPeliculas,
        receta.perfilPuntuacion?.movie,
        estado.totalPaginasTMDB
      );
      estado.siguientePaginaMovie = respCine.paginaSiguiente;
      estado.colaPendientesMovie = respCine.restantes;
      resultadosTotales = [...respCine.seleccionados, ...respCine.restantes];
      totalPaginas = respCine.totalPaginas;
      completadoConMejores = respCine.completadoConMejores;
    }

    estado.paginaActualTMDB = estado.loteActual;
    estado.totalPaginasTMDB = totalPaginas;

    if (completadoConMejores) {
      subtituloPeliculas.textContent = `${etiquetaModo} · ${receta.titulo} (${receta.subtitulo}) · Nota mínima ${receta.notaMinima.toFixed(1)}${textoFiltros} (completado con los mejor valorados)`;
    }

    estado.peliculasCandidatas = resultadosTotales;
    renderizarCarteleraFiltrada();
    actualizarBarraOtroLote();
    if (cuadriculaPeliculas.children.length > 0) {
      tituloPeliculas.focus({ preventScroll: true });
    }
  } catch (error) {
    cuadriculaPeliculas.replaceChildren();
    badgeContadorPeliculas.textContent = "Aviso de conexión";
    if (tarjetaOpinionRapida) {
      tarjetaOpinionRapida.hidden = true;
    }

    const esClaveInvalida = error instanceof Error && error.message === "CLAVE_INVALIDA";
    if (esClaveInvalida && !(conProxy && !apiKey)) {
      actualizarEstadoVisualLlave(true);
    }

    const mensaje = obtenerMensajeErrorTmdb(error, {
      conProxy: conProxy && !apiKey,
      contexto: "cartelera"
    });
    mostrarAvisoConReintento(feedbackPeliculas, mensaje, () => {
      buscarPeliculasEnTMDB(loteSolicitado);
    });
  } finally {
    cuadriculaPeliculas.setAttribute("aria-busy", "false");
    estado.buscandoPeliculas = false;
    botonBuscarPeliculas.disabled = false;
    botonOtroLote.disabled = false;
    botonBuscarPeliculas.textContent = textoOriginalBoton;
  }
}

/**
 * Dibuja tarjetas esqueleto animadas en la cartelera mientras TMDB responde (Fase 13).
 * Cada tarjeta es decorativa (aria-hidden="true") y la cuadrícula anuncia aria-busy="true".
 */
function mostrarEsqueletosCartelera(cantidad = 6) {
  cuadriculaPeliculas.setAttribute("aria-busy", "true");
  const fragmento = document.createDocumentFragment();

  for (let i = 0; i < cantidad; i += 1) {
    const tarjeta = document.createElement("div");
    tarjeta.className = "movie-card-skeleton";
    tarjeta.setAttribute("aria-hidden", "true");

    const poster = document.createElement("div");
    poster.className = "skeleton-block skeleton-poster";

    const cuerpo = document.createElement("div");
    cuerpo.className = "skeleton-card-body";

    const titulo = document.createElement("div");
    titulo.className = "skeleton-block skeleton-title";

    const meta = document.createElement("div");
    meta.className = "skeleton-meta-row";
    const pill1 = document.createElement("div");
    pill1.className = "skeleton-block skeleton-pill";
    const pill2 = document.createElement("div");
    pill2.className = "skeleton-block skeleton-pill skeleton-pill-wide";
    meta.append(pill1, pill2);

    const linea1 = document.createElement("div");
    linea1.className = "skeleton-block skeleton-line";
    const linea2 = document.createElement("div");
    linea2.className = "skeleton-block skeleton-line skeleton-line-short";

    const boton = document.createElement("div");
    boton.className = "skeleton-block skeleton-btn";

    cuerpo.append(titulo, meta, linea1, linea2, boton);
    tarjeta.append(poster, cuerpo);
    fragmento.appendChild(tarjeta);
  }

  cuadriculaPeliculas.replaceChildren(fragmento);
}

/* --------------------------------------------------------------------------
   6B. VENTANA MODAL DE DETALLES, TRÁILER Y "¿DÓNDE VERLA?" (FASE 4)
   -------------------------------------------------------------------------- */

/**
 * Convierte minutos (ej. 114) en un texto cómodo de leer (ej. "1 h 54 min").
 */
function formatearDuracion(minutos) {
  if (!minutos || Number(minutos) <= 0) return "Duración s/d";
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  if (horas === 0) return `${resto} min`;
  if (resto === 0) return `${horas} h`;
  return `${horas} h ${resto} min`;
}

/**
 * Busca el mejor tráiler de YouTube dentro de la lista de vídeos de TMDB.
 */
function elegirMejorTrailer(listaVideos) {
  if (!Array.isArray(listaVideos) || listaVideos.length === 0) return null;
  const deYoutube = listaVideos.filter((v) => v.site === "YouTube" && v.key);
  if (deYoutube.length === 0) return null;

  return (
    deYoutube.find((v) => v.type === "Trailer" && v.official) ||
    deYoutube.find((v) => v.type === "Trailer") ||
    deYoutube.find((v) => v.type === "Teaser") ||
    deYoutube[0]
  );
}

/**
 * Construye un enlace directo a la película en la plataforma correspondiente
 * (o a la ficha oficial de TMDB/JustWatch de esa película si no tenemos buscador directo).
 */
function construirEnlacePlataforma(nombrePlataforma, tituloPelicula, enlaceRespaldo) {
  const nombre = (nombrePlataforma || "").toLowerCase();
  const q = encodeURIComponent(tituloPelicula || "");

  if (nombre.includes("netflix")) return `https://www.netflix.com/search?q=${q}`;
  if (nombre.includes("amazon") || nombre.includes("prime video")) {
    return `https://www.primevideo.com/search?phrase=${q}`;
  }
  if (nombre.includes("disney")) return `https://www.disneyplus.com/es-es/search?q=${q}`;
  if (nombre.includes("max") || nombre.includes("hbo")) {
    return `https://www.max.com/es/es/search?q=${q}`;
  }
  if (nombre.includes("filmin")) return `https://www.filmin.es/buscar?q=${q}`;
  if (nombre.includes("movistar")) return `https://ver.movistarplus.es/busqueda?q=${q}`;
  if (nombre.includes("apple tv")) return `https://tv.apple.com/es/search?term=${q}`;
  if (nombre.includes("google play")) {
    return `https://play.google.com/store/search?q=${q}&c=movies`;
  }
  if (nombre.includes("rakuten")) return `https://www.rakuten.tv/es/search?q=${q}`;
  if (nombre.includes("skyshowtime")) return `https://www.skyshowtime.com/es/search?q=${q}`;
  if (nombre.includes("youtube")) {
    return `https://www.youtube.com/results?search_query=${q}+pelicula`;
  }

  return enlaceRespaldo || `https://www.themoviedb.org/search?query=${q}`;
}

/**
 * Dibuja las plataformas de streaming (suscripción, gratis y compra) para el país elegido.
 * Nota: Omitimos "Alquiler" para mantener la ficha más limpia.
 */
function pintarProveedoresStreaming(proveedoresPais, tituloPelicula) {
  proveedoresDialog.replaceChildren();
  paisDialog.textContent = `(${CONFIG_TMDB.nombrePaisStreaming})`;

  if (!proveedoresPais) {
    const aviso = document.createElement("p");
    aviso.className = "providers-empty";
    aviso.textContent = `TMDB no tiene registradas plataformas de streaming activas en ${CONFIG_TMDB.nombrePaisStreaming} para esta película en este momento.`;
    proveedoresDialog.appendChild(aviso);
    return;
  }

  // AQUÍ PUEDES ACTIVAR O QUITAR CATEGORÍAS (flatrate = suscripción, free = gratis, buy = compra)
  const categorias = [
    { clave: "flatrate", titulo: "Incluida con suscripción" },
    { clave: "free", titulo: "Gratis" },
    { clave: "buy", titulo: "Compra" }
  ];

  let hayAlguno = false;

  categorias.forEach(({ clave, titulo }) => {
    const lista = proveedoresPais[clave];
    if (!Array.isArray(lista) || lista.length === 0) return;
    hayAlguno = true;

    const grupo = document.createElement("div");
    grupo.className = "provider-group";

    const etiqueta = document.createElement("span");
    etiqueta.className = "provider-group-label";
    etiqueta.textContent = titulo;

    const ul = document.createElement("ul");
    ul.className = "provider-list";
    ul.setAttribute("role", "list");

    lista.forEach((prov) => {
      const li = document.createElement("li");

      const enlace = document.createElement("a");
      enlace.className = "provider-pill provider-pill-link";
      enlace.href = construirEnlacePlataforma(
        prov.provider_name,
        tituloPelicula,
        proveedoresPais.link
      );
      enlace.target = "_blank";
      enlace.rel = "noopener noreferrer";
      enlace.setAttribute("aria-label", `Ver ${tituloPelicula} en ${prov.provider_name}`);

      if (prov.logo_path) {
        const logo = document.createElement("img");
        logo.className = "provider-logo";
        logo.src = `${CONFIG_TMDB.urlBaseLogo}${prov.logo_path}`;
        logo.alt = "";
        logo.loading = "lazy";
        logo.decoding = "async";
        logo.width = 26;
        logo.height = 26;
        enlace.appendChild(logo);
      }

      const nombre = document.createElement("span");
      nombre.textContent = `${prov.provider_name} ↗`;
      enlace.appendChild(nombre);

      li.appendChild(enlace);
      ul.appendChild(li);
    });

    grupo.append(etiqueta, ul);
    proveedoresDialog.appendChild(grupo);
  });

  if (!hayAlguno) {
    const aviso = document.createElement("p");
    aviso.className = "providers-empty";
    aviso.textContent = `No aparece disponible en suscripción ni compra en ${CONFIG_TMDB.nombrePaisStreaming} ahora mismo.`;
    proveedoresDialog.appendChild(aviso);
  }

  if (proveedoresPais.link) {
    try {
      const urlExterna = new URL(proveedoresPais.link);
      if (urlExterna.protocol === "https:") {
        const enlace = document.createElement("a");
        enlace.className = "providers-justwatch-link";
        enlace.href = urlExterna.href;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.textContent = "Ver ficha de disponibilidad completa en TMDB / JustWatch ↗";
        proveedoresDialog.appendChild(enlace);
      }
    } catch {
      // Ignoramos URLs malformadas
    }
  }
}

/**
 * Dibuja el reproductor de YouTube del tráiler o un enlace directo si no hay tráiler oficial.
 */
function pintarTrailer(videoYoutube, tituloPelicula) {
  trailerDialog.replaceChildren();

  if (videoYoutube && videoYoutube.key) {
    const urlWatch = `https://www.youtube.com/watch?v=${encodeURIComponent(videoYoutube.key)}`;
    enlaceYoutubeDialog.href = urlWatch;
    enlaceYoutubeDialog.hidden = false;

    const marco = document.createElement("div");
    marco.className = "trailer-frame-wrap";

    const iframe = document.createElement("iframe");
    iframe.className = "trailer-frame";
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoYoutube.key)}?rel=0`;
    iframe.title = `Tráiler de ${tituloPelicula}`;
    iframe.loading = "lazy";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;

    marco.appendChild(iframe);
    trailerDialog.appendChild(marco);
  } else {
    enlaceYoutubeDialog.hidden = true;

    const aviso = document.createElement("p");
    aviso.className = "trailer-empty";
    aviso.textContent =
      "TMDB no tiene un tráiler enlazado para esta película, pero puedes buscarlo directamente en YouTube:";

    const buscarLink = document.createElement("a");
    buscarLink.className = "providers-justwatch-link";
    buscarLink.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${tituloPelicula} trailer español`)}`;
    buscarLink.target = "_blank";
    buscarLink.rel = "noopener noreferrer";
    buscarLink.textContent = `🔎 Buscar tráiler de «${tituloPelicula}» en YouTube ↗`;

    trailerDialog.append(aviso, buscarLink);
  }
}

/**
 * Dibuja la información básica de la película o serie en el modal mientras llegan los detalles completos.
 */
function pintarCabeceraBaseDialog(itemBruto) {
  const pelicula = normalizarItemTMDB(itemBruto);
  const esSerie = pelicula.media_type === "tv";
  const titulo = pelicula.title;
  const anio = pelicula.release_date ? pelicula.release_date.slice(0, 4) : "Año s/d";
  const nota =
    typeof pelicula.vote_average === "number" && pelicula.vote_average > 0
      ? `⭐ ${pelicula.vote_average.toFixed(1)}`
      : "⭐ Sin nota";

  eyebrowDialog.textContent = esSerie ? "Ficha de serie · TMDB" : "Ficha de cine · TMDB";
  tituloDialog.textContent = titulo;

  // Póster
  contenedorPosterDialog.replaceChildren();
  if (pelicula.poster_path) {
    const img = document.createElement("img");
    img.src = `${CONFIG_TMDB.urlBasePoster}${pelicula.poster_path}`;
    img.alt = `Póster de ${titulo}`;
    img.width = 500;
    img.height = 750;
    contenedorPosterDialog.appendChild(img);
  } else {
    const fallback = document.createElement("div");
    fallback.className = "movie-dialog-poster-fallback";
    const emoji = document.createElement("span");
    emoji.className = "poster-fallback-emoji";
    emoji.setAttribute("aria-hidden", "true");
    emoji.textContent = esSerie ? "📺" : "🎬";
    const txt = document.createElement("span");
    txt.className = "poster-fallback-text";
    txt.textContent = "Sin póster";
    fallback.append(emoji, txt);
    contenedorPosterDialog.appendChild(fallback);
  }

  // Metadatos iniciales
  metaDialog.replaceChildren();
  const badgeFormato = crearInsigniaFormato(pelicula.media_type);
  const badgeAnio = document.createElement("span");
  badgeAnio.className = "movie-year-badge";
  badgeAnio.textContent = anio;
  const badgeNota = document.createElement("span");
  badgeNota.className = "movie-score-badge";
  badgeNota.textContent = nota;
  metaDialog.append(badgeFormato, badgeAnio, badgeNota);

  generosDialog.replaceChildren();
  fraseDialog.hidden = true;
  sinopsisDialog.textContent =
    pelicula.overview && pelicula.overview.trim().length > 0
      ? pelicula.overview.trim()
      : "Cargando sinopsis completa...";

  proveedoresDialog.replaceChildren();
  trailerDialog.replaceChildren();
  enlaceYoutubeDialog.hidden = true;
}

/**
 * Dibuja esqueletos animados dentro de la ficha modal mientras llegan los detalles
 * (géneros, reparto/dirección, plataformas de streaming y tráiler) (Fase 13).
 */
function mostrarEsqueletosModal() {
  cuerpoDialog.setAttribute("aria-busy", "true");

  // Esqueletos de géneros
  const fragGeneros = document.createDocumentFragment();
  for (let i = 0; i < 3; i += 1) {
    const li = document.createElement("li");
    li.className = "skeleton-block skeleton-pill";
    li.setAttribute("aria-hidden", "true");
    fragGeneros.appendChild(li);
  }
  generosDialog.replaceChildren(fragGeneros);

  // Esqueletos de reparto y dirección
  if (seccionCreditosDialog && creditosDialog) {
    seccionCreditosDialog.hidden = false;
    const rejilla = document.createElement("div");
    rejilla.className = "skeleton-cast-grid";
    rejilla.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 4; i += 1) {
      const chip = document.createElement("div");
      chip.className = "skeleton-cast-chip";
      const avatar = document.createElement("div");
      avatar.className = "skeleton-block skeleton-avatar";
      const lineas = document.createElement("div");
      lineas.className = "skeleton-cast-lines";
      const l1 = document.createElement("div");
      l1.className = "skeleton-block skeleton-line";
      const l2 = document.createElement("div");
      l2.className = "skeleton-block skeleton-line skeleton-line-short";
      lineas.append(l1, l2);
      chip.append(avatar, lineas);
      rejilla.appendChild(chip);
    }
    creditosDialog.replaceChildren(rejilla);
  }

  // Esqueletos de plataformas de streaming
  const filaProv = document.createElement("div");
  filaProv.className = "skeleton-providers-row";
  filaProv.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 3; i += 1) {
    const p = document.createElement("div");
    p.className = "skeleton-block skeleton-pill skeleton-pill-wide";
    filaProv.appendChild(p);
  }
  proveedoresDialog.replaceChildren(filaProv);

  // Esqueleto 16:9 del tráiler
  const cajaTrailer = document.createElement("div");
  cajaTrailer.className = "skeleton-block skeleton-trailer-box";
  cajaTrailer.setAttribute("aria-hidden", "true");
  trailerDialog.replaceChildren(cajaTrailer);
}

/**
 * Dibuja la dirección (o creación en series) y el reparto principal usando `credits` de TMDB (Fase 13).
 * AQUÍ PUEDES CAMBIAR EL MÁXIMO DE ACTORES QUE SE MUESTRAN (por defecto 6).
 */
function pintarCreditos(detalle, esSerie) {
  if (!seccionCreditosDialog || !creditosDialog) return;

  const creditos = detalle.credits || {};
  const crew = Array.isArray(creditos.crew) ? creditos.crew : [];
  const cast = Array.isArray(creditos.cast) ? creditos.cast : [];

  // Dirección en películas; en series priorizamos "created_by" y si no hay, buscamos dirección en crew
  let etiquetaEquipo = "🎬 Dirección:";
  let nombresEquipo = [];

  if (esSerie && Array.isArray(detalle.created_by) && detalle.created_by.length > 0) {
    etiquetaEquipo = "🎬 Creación:";
    nombresEquipo = detalle.created_by.map((p) => p.name).filter(Boolean).slice(0, 3);
  } else {
    const directores = crew
      .filter((p) => p.job === "Director" && p.name)
      .map((p) => p.name);
    nombresEquipo = [...new Set(directores)].slice(0, 3);
    if (nombresEquipo.length === 0 && esSerie) {
      etiquetaEquipo = "🎬 Producción ejecutiva:";
      const prod = crew
        .filter((p) => p.job === "Executive Producer" && p.name)
        .map((p) => p.name);
      nombresEquipo = [...new Set(prod)].slice(0, 3);
    }
  }

  const repartoPrincipal = cast.filter((a) => a && a.name).slice(0, 6);

  if (nombresEquipo.length === 0 && repartoPrincipal.length === 0) {
    seccionCreditosDialog.hidden = true;
    creditosDialog.replaceChildren();
    return;
  }

  seccionCreditosDialog.hidden = false;
  const fragmento = document.createDocumentFragment();

  if (nombresEquipo.length > 0) {
    const filaDir = document.createElement("div");
    filaDir.className = "credits-director-row";

    const spanLabel = document.createElement("span");
    spanLabel.className = "credits-director-label";
    spanLabel.textContent = etiquetaEquipo;

    const spanNombres = document.createElement("span");
    spanNombres.className = "credits-director-names";
    spanNombres.textContent = nombresEquipo.join(", ");

    filaDir.append(spanLabel, spanNombres);
    fragmento.appendChild(filaDir);
  }

  if (repartoPrincipal.length > 0) {
    const listaCast = document.createElement("ul");
    listaCast.className = "credits-cast-grid";
    listaCast.setAttribute("role", "list");

    for (const actor of repartoPrincipal) {
      const li = document.createElement("li");
      li.className = "cast-card";

      if (actor.profile_path) {
        const img = document.createElement("img");
        img.className = "cast-avatar";
        img.src = `https://image.tmdb.org/t/p/w185${actor.profile_path}`;
        img.alt = actor.name;
        img.width = 44;
        img.height = 44;
        img.loading = "lazy";
        li.appendChild(img);
      } else {
        const inicial = document.createElement("span");
        inicial.className = "cast-avatar cast-avatar-fallback";
        inicial.setAttribute("aria-hidden", "true");
        inicial.textContent = actor.name.trim().charAt(0).toUpperCase() || "🎭";
        li.appendChild(inicial);
      }

      const info = document.createElement("div");
      info.className = "cast-info";

      const nombre = document.createElement("span");
      nombre.className = "cast-name";
      nombre.textContent = actor.name;
      nombre.title = actor.name;
      info.appendChild(nombre);

      if (actor.character && actor.character.trim()) {
        const personaje = document.createElement("span");
        personaje.className = "cast-character";
        personaje.textContent = actor.character.trim();
        personaje.title = actor.character.trim();
        info.appendChild(personaje);
      }

      li.appendChild(info);
      listaCast.appendChild(li);
    }

    fragmento.appendChild(listaCast);
  }

  creditosDialog.replaceChildren(fragmento);
}

/**
 * Abre el <dialog> nativo con la ficha completa de la película o serie:
 * sinopsis completa, duración o temporadas/episodios, géneros, plataformas de streaming y tráiler.
 */
async function abrirDetallesPelicula(itemBaseBruto, esDesdeParecida = false) {
  if (!itemBaseBruto || !itemBaseBruto.id) return;

  const apiKey = obtenerLlaveTmdb();
  if (!apiKey && !usarProxyServidor()) return;

  const peliculaBase = normalizarItemTMDB(itemBaseBruto);
  const esSerie = peliculaBase.media_type === "tv";
  registrarEvento("abrir-ficha", `${esSerie ? "serie" : "peli"}:${peliculaBase.id}`);
  const endpointBase = esSerie ? `/tv/${peliculaBase.id}` : `/movie/${peliculaBase.id}`;
  const claveUnica = obtenerClaveItem(peliculaBase);

  estado.peliculaModalActual = peliculaBase;
  estado.cargandoDetalleId = claveUnica;

  if (!esDesdeParecida) {
    estado.historialSimilares = [claveUnica];
  } else if (!estado.historialSimilares.includes(claveUnica)) {
    estado.historialSimilares.push(claveUnica);
  }

  pintarCabeceraBaseDialog(peliculaBase);
  mostrarEsqueletosModal();
  actualizarBotonFavoritoDialog(peliculaBase);
  restablecerBotonCompartir();
  restablecerBotonEntrada();
  sincronizarUrlActual();

  estadoDialog.classList.remove("is-error");
  estadoDialog.textContent = esSerie
    ? "⏳ Cargando reparto, temporadas, tráiler y plataformas de streaming..."
    : "⏳ Cargando reparto, duración, tráiler y plataformas de streaming...";
  estadoDialog.hidden = false;
  cuerpoDialog.hidden = false;

  if (!dialogDetalle.open) {
    dialogDetalle.showModal();
  }
  dialogDetalle.scrollTop = 0;

  try {
    const { url, opcionesFetch } = prepararPeticionTMDB(endpointBase, apiKey, {
      language: "es-ES",
      append_to_response: "videos,watch/providers,credits"
    });

    const resp = await fetchConTimeout(url, opcionesFetch);
    if (!resp.ok) {
      if (resp.status === 401 || resp.status === 403) {
        throw new Error("CLAVE_INVALIDA");
      }
      throw new Error(`HTTP_${resp.status}`);
    }
    const detalleRaw = await resp.json();
    const detalle = normalizarItemTMDB(detalleRaw, peliculaBase.media_type);

    // Si el usuario ya cambió a otro título mientras cargaba, ignoramos esta respuesta antigua
    if (estado.cargandoDetalleId !== claveUnica) return;

    estado.peliculaModalActual = detalle;
    actualizarBotonFavoritoDialog(detalle);
    actualizarMetadatosSeoDocumento();
    const titulo = detalle.title;
    const anio = detalle.release_date ? detalle.release_date.slice(0, 4) : "Año s/d";
    const nota =
      typeof detalle.vote_average === "number" && detalle.vote_average > 0
        ? `⭐ ${detalle.vote_average.toFixed(1)}`
        : "⭐ Sin nota";

    tituloDialog.textContent = titulo;
    const prefijoFicha = esSerie ? "Ficha de serie" : "Ficha de cine";
    eyebrowDialog.textContent =
      detalle.original_title && detalle.original_title !== titulo
        ? `${prefijoFicha} · Título original: ${detalle.original_title}`
        : `${prefijoFicha} · TMDB`;

    // Metadatos completos (formato, año, duración o temporadas/episodios, y nota)
    metaDialog.replaceChildren();
    const bFormato = crearInsigniaFormato(detalle.media_type);

    const bAnio = document.createElement("span");
    bAnio.className = "movie-year-badge";
    bAnio.textContent = anio;

    metaDialog.append(bFormato, bAnio);

    if (esSerie) {
      const textoTemp = formatearResumenTemporadas(
        detalle.number_of_seasons,
        detalle.number_of_episodes,
        false
      );
      if (textoTemp) {
        const bTemporadas = document.createElement("span");
        bTemporadas.className = "tv-seasons-badge";
        bTemporadas.textContent = `📺 ${textoTemp}`;
        metaDialog.appendChild(bTemporadas);
      }
      const duracionEp =
        Array.isArray(detalle.episode_run_time) && detalle.episode_run_time.length > 0
          ? detalle.episode_run_time[0]
          : null;
      if (duracionEp) {
        const bDuracionEp = document.createElement("span");
        bDuracionEp.className = "movie-year-badge";
        bDuracionEp.textContent = `⏱️ ~${duracionEp} min/ep.`;
        metaDialog.appendChild(bDuracionEp);
      }
    } else {
      const bDuracion = document.createElement("span");
      bDuracion.className = "movie-year-badge";
      bDuracion.textContent = `⏱️ ${formatearDuracion(detalle.runtime)}`;
      metaDialog.appendChild(bDuracion);
    }

    const bNota = document.createElement("span");
    bNota.className = "movie-score-badge";
    bNota.textContent = nota;
    metaDialog.appendChild(bNota);

    // Géneros del título (cine o TV)
    const diccionarioGeneros = esSerie ? GENEROS_TMDB_TV : GENEROS_TMDB;
    if (Array.isArray(detalle.genres) && detalle.genres.length > 0) {
      generosDialog.replaceChildren(
        ...detalle.genres.map((g) =>
          crearEtiquetaGenero(
            {
              id: g.id,
              nombre: diccionarioGeneros[g.id]?.nombre || g.name,
              emoji: diccionarioGeneros[g.id]?.emoji || (esSerie ? "📺" : "🎬")
            },
            "include"
          )
        )
      );
    }

    // Frase promocional (tagline) si existe
    if (detalle.tagline && detalle.tagline.trim()) {
      fraseDialog.textContent = `«${detalle.tagline.trim()}»`;
      fraseDialog.hidden = false;
    } else {
      fraseDialog.hidden = true;
    }

    // Sinopsis completa
    sinopsisDialog.textContent =
      detalle.overview && detalle.overview.trim().length > 0
        ? detalle.overview.trim()
        : esSerie
          ? "TMDB aún no tiene una sinopsis completa en español para esta serie."
          : "TMDB aún no tiene una sinopsis completa en español para esta película.";

    // Reparto principal y dirección/creación (Fase 13 · credits de TMDB)
    pintarCreditos(detalle, esSerie);

    // Plataformas de streaming en el país configurado (ej. ES)
    const mapaProveedores = detalle["watch/providers"]?.results || {};
    pintarProveedoresStreaming(mapaProveedores[CONFIG_TMDB.paisStreaming] || null, titulo);

    // Tráiler en español (y si no hay, buscamos en inglés como respaldo)
    let mejorTrailer = elegirMejorTrailer(detalle.videos?.results);
    if (!mejorTrailer) {
      const { url: urlVideosEn, opcionesFetch: opcEn } = prepararPeticionTMDB(
        `${endpointBase}/videos`,
        apiKey,
        { language: "en-US" }
      );
      const respVideosEn = await fetchConTimeout(urlVideosEn, opcEn);
      if (respVideosEn.ok) {
        const datosVideosEn = await respVideosEn.json();
        mejorTrailer = elegirMejorTrailer(datosVideosEn.results);
      }
    }

    if (estado.cargandoDetalleId !== claveUnica) return;
    pintarTrailer(mejorTrailer, titulo);

    cuerpoDialog.setAttribute("aria-busy", "false");
    estadoDialog.hidden = true;
  } catch (error) {
    if (estado.cargandoDetalleId !== claveUnica) return;
    cuerpoDialog.setAttribute("aria-busy", "false");
    if (seccionCreditosDialog && creditosDialog) {
      seccionCreditosDialog.hidden = true;
      creditosDialog.replaceChildren();
    }
    proveedoresDialog.replaceChildren();
    trailerDialog.replaceChildren();
    const mensaje = obtenerMensajeErrorTmdb(error, {
      conProxy: usarProxyServidor() && !apiKey,
      contexto: "detalle"
    });
    mostrarAvisoConReintento(estadoDialog, mensaje, () => {
      abrirDetallesPelicula(peliculaBase, esDesdeParecida);
    });
  }
}

/**
 * Busca en TMDB una película o serie parecida a la que está abierta en el modal
 * (evitando repetir títulos ya vistos o ya abiertos en este recorrido).
 */
async function abrirPeliculaParecida() {
  const actual = estado.peliculaModalActual;
  const apiKey = obtenerLlaveTmdb();
  if (!actual || !actual.id || (!apiKey && !usarProxyServidor())) return;

  const tipoActual = obtenerTipoContenido(actual);
  const endpointBase = tipoActual === "tv" ? `/tv/${actual.id}` : `/movie/${actual.id}`;

  const textoOriginal = botonOtraParecida.textContent;
  botonOtraParecida.disabled = true;
  botonOtraParecida.textContent = "⏳ Buscando parecida...";

  try {
    const vistasClaves = new Set(obtenerPeliculasVistas().map((p) => obtenerClaveItem(p)));
    const descartarClaves = new Set([...vistasClaves, ...estado.historialSimilares]);

    const { url, opcionesFetch } = prepararPeticionTMDB(
      `${endpointBase}/recommendations`,
      apiKey,
      { language: "es-ES", page: "1" }
    );
    const resp = await fetchConTimeout(url, opcionesFetch);
    if (!resp.ok && (resp.status >= 500 || resp.status === 429)) {
      throw new Error(`HTTP_${resp.status}`);
    }
    let candidatas = [];

    if (resp.ok) {
      const datos = await resp.json();
      if (Array.isArray(datos.results)) {
        candidatas = datos.results.map((item) => normalizarItemTMDB(item, tipoActual));
      }
    }

    let elegida = candidatas.find((p) => !descartarClaves.has(obtenerClaveItem(p)));

    // Si /recommendations no devuelve ninguna nueva, probamos con /similar
    if (!elegida) {
      const { url: urlSim, opcionesFetch: opcSim } = prepararPeticionTMDB(
        `${endpointBase}/similar`,
        apiKey,
        { language: "es-ES", page: "1" }
      );
      const respSim = await fetchConTimeout(urlSim, opcSim);
      if (!respSim.ok && (respSim.status >= 500 || respSim.status === 429)) {
        throw new Error(`HTTP_${respSim.status}`);
      }
      if (respSim.ok) {
        const datosSim = await respSim.json();
        if (Array.isArray(datosSim.results)) {
          elegida = datosSim.results
            .map((item) => normalizarItemTMDB(item, tipoActual))
            .find((p) => !descartarClaves.has(obtenerClaveItem(p)));
        }
      }
    }

    if (elegida) {
      await abrirDetallesPelicula(elegida, true);
    } else {
      estadoDialog.classList.remove("is-error");
      estadoDialog.textContent =
        tipoActual === "tv"
          ? "📺 No encontramos más series parecidas nuevas para esta ficha. Prueba a cerrar y ver otro lote."
          : "🎬 No encontramos más películas parecidas nuevas para esta ficha. Prueba a cerrar y pulsar «Ver otro lote».";
      estadoDialog.hidden = false;
    }
  } catch (error) {
    const mensaje = obtenerMensajeErrorTmdb(error, {
      conProxy: usarProxyServidor() && !apiKey,
      contexto: "parecida"
    });
    mostrarAvisoConReintento(estadoDialog, mensaje, () => {
      abrirPeliculaParecida();
    });
  } finally {
    botonOtraParecida.disabled = false;
    botonOtraParecida.textContent = textoOriginal;
  }
}

/* --------------------------------------------------------------------------
   6C. MI BOTIQUÍN DE PELÍCULAS, FILTROS MÁGICOS Y TOASTS (FASE 5)
   -------------------------------------------------------------------------- */

/**
 * Lee tus películas favoritas guardadas en localStorage ("Mi Botiquín").
 */
function obtenerBotiquin() {
  try {
    const raw = localStorage.getItem(CONFIG_TMDB.claveBotiquinStorage);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Guarda la lista actualizada de "Mi Botiquín" en localStorage.
 */
function guardarBotiquin(lista) {
  try {
    localStorage.setItem(CONFIG_TMDB.claveBotiquinStorage, JSON.stringify(lista));
    return true;
  } catch {
    // Si localStorage está restringido o lleno, seguimos funcionando en memoria
    return false;
  }
}

/**
 * Comprueba si una película o serie ya está guardada en "Mi Botiquín".
 */
function estaEnBotiquin(itemOId, tipoPorDefecto = "movie") {
  const claveObjetivo = obtenerClaveItem(itemOId, tipoPorDefecto);
  return obtenerBotiquin().some((p) => obtenerClaveItem(p) === claveObjetivo);
}

/**
 * Anuncia mensajes a lectores de pantalla usando ariaNotify() con respaldo aria-live.
 */
function anunciarAccesible(mensaje) {
  if (typeof document.ariaNotify === "function") {
    document.ariaNotify(mensaje);
  } else if (respaldoLiveToast) {
    respaldoLiveToast.textContent = "";
    requestAnimationFrame(() => {
      respaldoLiveToast.textContent = mensaje;
    });
  }
}

let contadorToastId = 0;

/**
 * Muestra una notificación toast accesible (popover="manual") con botón de cierre explícito
 * y soporte opcional para un botón de acción (por ejemplo, «↩️ Deshacer»).
 * Nunca se muestra mientras un diálogo modal esté abierto.
 */
function mostrarToast(mensaje, opciones = {}) {
  if (!regionToast || dialogDetalle.open) {
    anunciarAccesible(mensaje);
    return;
  }

  const {
    accionTexto = "",
    alPulsarAccion = null,
    duracionMs = accionTexto ? 6000 : 4000,
  } = opciones;

  // Retiramos toasts anteriores para evitar solapamientos
  regionToast.querySelectorAll(".toast-item").forEach((el) => {
    try {
      el.hidePopover?.();
    } catch {
      // Ignorar si ya estaba oculto
    }
    el.remove();
  });

  contadorToastId += 1;
  const toastId = `plan-diario-toast-${contadorToastId}`;
  const focoPrevio = document.activeElement;

  const toast = document.createElement("div");
  toast.id = toastId;
  toast.className = "toast-item";
  toast.setAttribute("popover", "manual");

  const texto = document.createElement("span");
  texto.className = "toast-text";
  texto.textContent = mensaje;

  const acciones = document.createElement("div");
  acciones.className = "toast-actions";

  let temporizador = null;
  let ratonEncima = false;

  const cerrarToast = (devolverFoco = false) => {
    if (temporizador) clearTimeout(temporizador);
    try {
      toast.hidePopover?.();
    } catch {
      // Respaldo si el navegador aún está cargando el polyfill
    }
    toast.remove();
    if (devolverFoco && focoPrevio instanceof HTMLElement && document.contains(focoPrevio)) {
      focoPrevio.focus();
    }
  };

  if (accionTexto && typeof alPulsarAccion === "function") {
    const btnAccion = document.createElement("button");
    btnAccion.type = "button";
    btnAccion.className = "toast-action-btn";
    btnAccion.textContent = accionTexto;
    let ejecutada = false;
    btnAccion.addEventListener("click", () => {
      if (ejecutada) return;
      ejecutada = true;
      cerrarToast(true);
      alPulsarAccion();
    });
    acciones.appendChild(btnAccion);
  }

  const btnCerrar = document.createElement("button");
  btnCerrar.type = "button";
  btnCerrar.className = "toast-close-btn";
  btnCerrar.setAttribute("popovertarget", toastId);
  btnCerrar.setAttribute("popovertargetaction", "hide");
  btnCerrar.setAttribute("aria-label", "Cerrar notificación");
  btnCerrar.textContent = "✕";

  btnCerrar.addEventListener("click", () => {
    cerrarToast(true);
  });

  acciones.appendChild(btnCerrar);
  toast.append(texto, acciones);
  regionToast.appendChild(toast);

  toast.addEventListener("pointerenter", () => {
    ratonEncima = true;
  });
  toast.addEventListener("pointerleave", () => {
    ratonEncima = false;
  });

  try {
    toast.showPopover?.();
  } catch {
    toast.classList.add(":popover-open");
  }

  anunciarAccesible(mensaje);

  // Cierre automático suave (se pausa si el usuario tiene el foco o el cursor dentro del toast)
  const programarCierre = () => {
    temporizador = setTimeout(() => {
      if (ratonEncima || toast.contains(document.activeElement)) {
        programarCierre();
      } else {
        cerrarToast(false);
      }
    }, duracionMs);
  };
  programarCierre();
}

/**
 * Actualiza el botón de favorito dentro del modal de detalles.
 */
function actualizarBotonFavoritoDialog(pelicula) {
  if (!botonFavoritoDialog || !pelicula || !pelicula.id) return;
  const guardada = estaEnBotiquin(pelicula);
  botonFavoritoDialog.setAttribute("aria-pressed", guardada ? "true" : "false");
  botonFavoritoDialog.textContent = guardada
    ? "💖 En mi Botiquín"
    : "🤍 Guardar en mi Botiquín";
}

/**
 * Sincroniza todos los botones de favorito visibles en la cartelera y en el modal.
 */
function sincronizarBotonesFavorito(itemOClave) {
  const clave =
    typeof itemOClave === "string" && itemOClave.includes(":")
      ? itemOClave
      : obtenerClaveItem(itemOClave);
  const guardada = obtenerBotiquin().some((p) => obtenerClaveItem(p) === clave);
  document.querySelectorAll(`.btn-favorite[data-fav-key="${clave}"]`).forEach((btn) => {
    btn.setAttribute("aria-pressed", guardada ? "true" : "false");
    btn.textContent = guardada ? "💖 En mi Botiquín" : "🤍 Guardar en mi Botiquín";
  });
  if (estado.peliculaModalActual && obtenerClaveItem(estado.peliculaModalActual) === clave) {
    actualizarBotonFavoritoDialog(estado.peliculaModalActual);
  }
}

/**
 * Añade o quita una película o serie de "Mi Botiquín" en localStorage.
 */
function alternarFavoritaEnBotiquin(itemBruto, origenEsModal = false) {
  if (!itemBruto || !itemBruto.id) return;
  const pelicula = normalizarItemTMDB(itemBruto);
  const claveUnica = obtenerClaveItem(pelicula);
  const lista = obtenerBotiquin();
  const indice = lista.findIndex((p) => obtenerClaveItem(p) === claveUnica);
  const titulo = pelicula.title;

  if (indice >= 0) {
    lista.splice(indice, 1);
    guardarBotiquin(lista);
    sincronizarBotonesFavorito(claveUnica);
    renderizarBotiquin();
    if (!origenEsModal) {
      mostrarToast(`💔 Has quitado «${titulo}» de Mi Botiquín.`);
    } else {
      anunciarAccesible(`Quitado ${titulo} de Mi Botiquín.`);
    }
    return;
  }

  const etiquetaPuente =
    estado.modoPareja && hayPlanActivo()
      ? `👥 Punto medio: ${construirRecetaPareja(estado.pareja.p1, estado.pareja.p2).titulo}`
      : estado.actual && estado.destino
        ? `${EMOCIONES_ACTUALES[estado.actual].emoji} ${EMOCIONES_ACTUALES[estado.actual].nombre} ➔ ${DESTINOS_EMOCIONALES[estado.destino].emoji} ${DESTINOS_EMOCIONALES[estado.destino].nombre}`
        : "";

  lista.unshift({
    id: pelicula.id,
    media_type: pelicula.media_type,
    title: titulo,
    original_title: pelicula.original_title,
    release_date: pelicula.release_date,
    vote_average: typeof pelicula.vote_average === "number" ? pelicula.vote_average : 0,
    poster_path: pelicula.poster_path || "",
    overview: pelicula.overview || "",
    number_of_seasons: pelicula.number_of_seasons,
    number_of_episodes: pelicula.number_of_episodes,
    puenteLabel: etiquetaPuente
  });

  guardarBotiquin(lista);
  sincronizarBotonesFavorito(claveUnica);
  renderizarBotiquin();
  if (!origenEsModal) {
    const tipoTexto = pelicula.media_type === "tv" ? "Serie" : "Película";
    mostrarToast(`💖 ${tipoTexto} «${titulo}» guardada en Mi Botiquín.`);
  } else {
    anunciarAccesible(`${titulo} guardado en Mi Botiquín.`);
  }
}

/* ==========================================================================
   FASE 32: «MI BOTIQUÍN» NIVEL PRO (FILTROS, RESPALDO JSON Y LISTA COMPARTIDA)
   ========================================================================== */
const MAX_ITEMS_BOTIQUIN_URL = 40;
let filtroActivoBotiquin = "all"; // "all" | "movie" | "tv"
let listaCompartidaBotiquin = null; // { tokens: Array<{id, media_type}>, items: Array, cargando: boolean, error: string }
let temporizadorEstadoBotiquin = null;
let ultimoMensajeEstadoBotiquin = "";
let temporizadorCompartirBotiquin = null;

/**
 * Muestra un mensaje accesible dentro del modal «Mi Botiquín» (región role="status").
 * Añade un espacio inseparable (\u00A0) si el mensaje repite el anterior para que VoiceOver lo vuelva a anunciar.
 */
function mostrarEstadoBotiquin(mensaje, tono = "info", duracionMs = 5000) {
  if (!estadoBotiquinLive) {
    anunciarAccesible(mensaje);
    return;
  }

  clearTimeout(temporizadorEstadoBotiquin);
  estadoBotiquinLive.dataset.tone = tono;
  estadoBotiquinLive.textContent = "";

  let textoAnuncio = mensaje;
  if (textoAnuncio === ultimoMensajeEstadoBotiquin) {
    textoAnuncio += "\u00A0";
  }
  ultimoMensajeEstadoBotiquin = textoAnuncio;

  requestAnimationFrame(() => {
    estadoBotiquinLive.textContent = textoAnuncio;
  });

  if (duracionMs > 0) {
    temporizadorEstadoBotiquin = setTimeout(() => {
      estadoBotiquinLive.textContent = "";
      delete estadoBotiquinLive.dataset.tone;
    }, duracionMs);
  }
}

/**
 * Normaliza y sanea un título para guardarlo en Mi Botiquín (desde TMDB o desde un archivo JSON importado).
 */
function sanearItemParaBotiquin(itemBruto) {
  if (!itemBruto || typeof itemBruto !== "object") return null;
  const idNumerico = Number(itemBruto.id);
  if (!Number.isInteger(idNumerico) || idNumerico <= 0) return null;

  const mediaType =
    itemBruto.media_type === "tv" || itemBruto.first_air_date || itemBruto.name
      ? "tv"
      : "movie";
  const tituloCrudo = itemBruto.title || itemBruto.name || itemBruto.original_title || itemBruto.original_name;
  const titulo = typeof tituloCrudo === "string" && tituloCrudo.trim()
    ? tituloCrudo.trim().slice(0, 180)
    : `Título #${idNumerico}`;

  const regexPosterTmdb = /^\/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp)$/i;
  const poster =
    typeof itemBruto.poster_path === "string" && regexPosterTmdb.test(itemBruto.poster_path)
      ? itemBruto.poster_path
      : "";
  const fecha =
    typeof (itemBruto.release_date || itemBruto.first_air_date) === "string"
      ? (itemBruto.release_date || itemBruto.first_air_date).slice(0, 20)
      : "";
  const sinopsis =
    typeof itemBruto.overview === "string" ? itemBruto.overview.trim().slice(0, 1200) : "";
  const nota = Number(itemBruto.vote_average);
  const puente =
    typeof itemBruto.puenteLabel === "string" ? itemBruto.puenteLabel.trim().slice(0, 120) : "";

  return {
    id: idNumerico,
    media_type: mediaType,
    title: titulo,
    original_title:
      typeof (itemBruto.original_title || itemBruto.original_name) === "string"
        ? (itemBruto.original_title || itemBruto.original_name).trim().slice(0, 180)
        : titulo,
    release_date: fecha,
    vote_average: Number.isFinite(nota) && nota >= 0 && nota <= 10 ? nota : 0,
    poster_path: poster,
    overview: sinopsis,
    number_of_seasons: Number.isInteger(itemBruto.number_of_seasons)
      ? itemBruto.number_of_seasons
      : undefined,
    number_of_episodes: Number.isInteger(itemBruto.number_of_episodes)
      ? itemBruto.number_of_episodes
      : undefined,
    puenteLabel: puente
  };
}

/**
 * Actualiza los contadores, estado aria-selected y focusgroupstart de las pestañas de Mi Botiquín.
 */
function actualizarPestanasBotiquin(totalTodo, totalPelis, totalSeries) {
  if (!pestanasFiltroBotiquin) return;

  if (contadorTabTodo) contadorTabTodo.textContent = String(totalTodo);
  if (contadorTabPelis) contadorTabPelis.textContent = String(totalPelis);
  if (contadorTabSeries) contadorTabSeries.textContent = String(totalSeries);

  let idTabActiva = "botiquin-tab-all";
  botonesPestanaBotiquin.forEach((tab) => {
    const esActiva = tab.dataset.botiquinFilter === filtroActivoBotiquin;
    tab.setAttribute("aria-selected", esActiva ? "true" : "false");
    tab.toggleAttribute("focusgroupstart", esActiva);
    if (esActiva) {
      idTabActiva = tab.id;
    }
  });

  if (cuadriculaBotiquin) {
    cuadriculaBotiquin.setAttribute("aria-labelledby", idTabActiva);
  }
}

/**
 * Cambia la pestaña de filtro activa dentro de Mi Botiquín (Todo / Películas / Series).
 */
function seleccionarFiltroBotiquin(nuevoFiltro, desplazarEnVista = true) {
  if (!["all", "movie", "tv"].includes(nuevoFiltro)) return;
  filtroActivoBotiquin = nuevoFiltro;
  renderizarBotiquin();

  if (desplazarEnVista) {
    const tabActiva = botonesPestanaBotiquin.find(
      (tab) => tab.dataset.botiquinFilter === filtroActivoBotiquin
    );
    tabActiva?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }
}

/**
 * Crea una tarjeta de película o serie para la sección "Mi Botiquín".
 */
function crearTarjetaBotiquin(itemBruto) {
  const { tarjeta, pieTarjeta, pelicula, titulo } = crearTarjetaBase(itemBruto, {
    sinopsisVacia:
      "Guardado en tu Botiquín personal. Pulsa «Ver detalles y tráiler» para ver dónde verlo hoy.",
    emojiRespaldo: "💊",
    textoRespaldo: "Sin póster",
    mostrarPuente: true
  });

  const botonQuitar = document.createElement("button");
  botonQuitar.type = "button";
  botonQuitar.className = "btn-watched";
  botonQuitar.textContent = "💔 Quitar del Botiquín";
  botonQuitar.setAttribute("aria-label", `Quitar ${titulo} de Mi Botiquín`);
  botonQuitar.addEventListener("click", () => {
    alternarFavoritaEnBotiquin(pelicula, false);
  });

  pieTarjeta.appendChild(botonQuitar);
  return tarjeta;
}

/**
 * Crea una tarjeta para la vista previa de una lista compartida (?botiquin=...)
 * permitiendo guardar títulos sueltos en el Botiquín propio sin pisarlo.
 */
function crearTarjetaBotiquinCompartido(itemBruto) {
  const { tarjeta, pieTarjeta, pelicula, titulo } = crearTarjetaBase(itemBruto, {
    sinopsisVacia:
      "Título de una lista compartida contigo. Pulsa «Ver detalles y tráiler» para descubrir dónde verlo.",
    emojiRespaldo: "🎬",
    textoRespaldo: "Sin póster",
    mostrarPuente: false
  });

  const claveUnica = obtenerClaveItem(pelicula);
  const esFavorita = estaEnBotiquin(pelicula);
  const botonFavorito = document.createElement("button");
  botonFavorito.type = "button";
  botonFavorito.className = "btn-favorite";
  botonFavorito.dataset.favKey = claveUnica;
  botonFavorito.setAttribute("aria-pressed", esFavorita ? "true" : "false");
  botonFavorito.textContent = esFavorita ? "💖 En mi Botiquín" : "🤍 Guardar en mi Botiquín";
  botonFavorito.setAttribute(
    "aria-label",
    esFavorita ? `Quitar ${titulo} de Mi Botiquín` : `Guardar ${titulo} en Mi Botiquín`
  );
  botonFavorito.addEventListener("click", () => {
    alternarFavoritaEnBotiquin(pelicula, false);
  });

  pieTarjeta.appendChild(botonFavorito);
  return tarjeta;
}

/**
 * Dibuja la sección "Mi Botiquín" (propio o lista compartida), sus filtros y contadores.
 */
function renderizarBotiquin() {
  const favoritasPropias = obtenerBotiquin();
  const totalPropias = favoritasPropias.length;

  // El contador de la cabecera siempre refleja tus propios títulos guardados
  contadorNavBotiquin.textContent = String(totalPropias);

  const esModoCompartido = Boolean(listaCompartidaBotiquin);
  const listaBase = esModoCompartido ? listaCompartidaBotiquin.items : favoritasPropias;
  const totalVisible = listaBase.length;

  const totalPelis = listaBase.filter((item) => item.media_type !== "tv").length;
  const totalSeries = listaBase.filter((item) => item.media_type === "tv").length;

  if (esModoCompartido) {
    if (tituloBotiquin) tituloBotiquin.textContent = "Lista compartida contigo";
    if (subtituloBotiquin) subtituloBotiquin.hidden = true;
    if (bannerBotiquinCompartido) bannerBotiquinCompartido.hidden = false;
    if (barraHerramientasBotiquin) barraHerramientasBotiquin.hidden = true;
    botonVaciarBotiquin.hidden = true;

    const totalTokens = listaCompartidaBotiquin.tokens.length;
    badgeContadorBotiquin.textContent =
      totalTokens === 1 ? "1 título compartido" : `${totalTokens} títulos compartidos`;

    if (listaCompartidaBotiquin.cargando) {
      if (descBotiquinCompartido) {
        descBotiquinCompartido.textContent = `Cargando ${totalTokens} ${totalTokens === 1 ? "título compartido" : "títulos compartidos"} desde TMDB...`;
      }
      if (botonGuardarCompartidos) botonGuardarCompartidos.hidden = true;
      if (pestanasFiltroBotiquin) pestanasFiltroBotiquin.hidden = true;
      estadoVacioBotiquin.hidden = true;
      if (estadoVacioFiltroBotiquin) estadoVacioFiltroBotiquin.hidden = true;
      cuadriculaBotiquin.hidden = true;
      cuadriculaBotiquin.replaceChildren();
      return;
    }

    if (listaCompartidaBotiquin.error) {
      if (descBotiquinCompartido) {
        descBotiquinCompartido.textContent = listaCompartidaBotiquin.error;
      }
      if (botonGuardarCompartidos) botonGuardarCompartidos.hidden = true;
      if (pestanasFiltroBotiquin) pestanasFiltroBotiquin.hidden = true;
      estadoVacioBotiquin.hidden = true;
      if (estadoVacioFiltroBotiquin) estadoVacioFiltroBotiquin.hidden = true;
      cuadriculaBotiquin.hidden = true;
      cuadriculaBotiquin.replaceChildren();
      return;
    }

    if (descBotiquinCompartido) {
      descBotiquinCompartido.textContent =
        `Alguien te ha compartido ${totalVisible} ${totalVisible === 1 ? "recomendación" : "recomendaciones"}. Puedes guardar títulos sueltos o añadir la lista entera a tu Botiquín sin borrar los tuyos.`;
    }
    if (botonGuardarCompartidos) botonGuardarCompartidos.hidden = totalVisible === 0;
  } else {
    if (tituloBotiquin) tituloBotiquin.textContent = "Mi Botiquín de Cine y Series";
    if (subtituloBotiquin) subtituloBotiquin.hidden = false;
    if (bannerBotiquinCompartido) bannerBotiquinCompartido.hidden = true;
    if (barraHerramientasBotiquin) barraHerramientasBotiquin.hidden = false;

    badgeContadorBotiquin.textContent =
      totalPropias === 1 ? "1 título guardado" : `${totalPropias} títulos guardados`;
    botonVaciarBotiquin.hidden = totalPropias === 0;
    if (botonCompartirBotiquin) botonCompartirBotiquin.hidden = totalPropias === 0;
    if (botonExportarBotiquin) botonExportarBotiquin.hidden = totalPropias === 0;
  }

  // Si no hay elementos en la lista activa, ocultamos pestañas y cuadrícula
  if (totalVisible === 0) {
    filtroActivoBotiquin = "all";
    if (pestanasFiltroBotiquin) pestanasFiltroBotiquin.hidden = true;
    if (estadoVacioFiltroBotiquin) estadoVacioFiltroBotiquin.hidden = true;
    estadoVacioBotiquin.hidden = esModoCompartido;
    cuadriculaBotiquin.hidden = true;
    cuadriculaBotiquin.replaceChildren();
    return;
  }

  estadoVacioBotiquin.hidden = true;
  if (pestanasFiltroBotiquin) pestanasFiltroBotiquin.hidden = false;
  actualizarPestanasBotiquin(totalVisible, totalPelis, totalSeries);

  const filtradas = listaBase.filter((item) => {
    if (filtroActivoBotiquin === "movie") return item.media_type !== "tv";
    if (filtroActivoBotiquin === "tv") return item.media_type === "tv";
    return true;
  });

  if (filtradas.length === 0) {
    cuadriculaBotiquin.hidden = true;
    cuadriculaBotiquin.replaceChildren();
    if (estadoVacioFiltroBotiquin) {
      estadoVacioFiltroBotiquin.hidden = false;
      if (textoVacioFiltroBotiquin) {
        textoVacioFiltroBotiquin.textContent =
          filtroActivoBotiquin === "tv"
            ? "No hay series en esta lista todavía."
            : "No hay películas en esta lista todavía.";
      }
    }
    return;
  }

  if (estadoVacioFiltroBotiquin) estadoVacioFiltroBotiquin.hidden = true;
  cuadriculaBotiquin.hidden = false;
  const creadorTarjeta = esModoCompartido
    ? crearTarjetaBotiquinCompartido
    : crearTarjetaBotiquin;
  cuadriculaBotiquin.replaceChildren(...filtradas.map(creadorTarjeta));
}

/**
 * Exporta Mi Botiquín a un archivo .json ligero descargable para respaldarlo o pasarlo a otro dispositivo.
 */
function exportarRespaldoBotiquin() {
  const favoritas = obtenerBotiquin();
  if (favoritas.length === 0) {
    mostrarEstadoBotiquin("Tu Botiquín está vacío: guarda al menos un título antes de exportar.", "info");
    return;
  }

  const fechaIso = new Date().toISOString().slice(0, 10);
  const payload = {
    app: "El Plan Diario",
    version: 1,
    exportedAt: new Date().toISOString(),
    items: favoritas
  };

  try {
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `el-plan-diario-botiquin-${fechaIso}.json`;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2500);

    registrarEvento("exportar-botiquin", `${favoritas.length} titulos`);
    mostrarEstadoBotiquin(
      `✓ Respaldo descargado (${favoritas.length} ${favoritas.length === 1 ? "título" : "títulos"}) en formato JSON.`,
      "success"
    );
  } catch {
    mostrarEstadoBotiquin("⚠️ No se pudo descargar el archivo de respaldo en este navegador.", "error");
  }
}

/**
 * Importa un archivo .json de respaldo y combina los títulos nuevos con Mi Botiquín sin duplicar.
 */
async function importarRespaldoBotiquin(archivo) {
  if (!archivo) return;

  // Protección frente a archivos demasiado grandes o malformados (máx. 2 MB)
  if (typeof archivo.size === "number" && archivo.size > 2 * 1024 * 1024) {
    mostrarEstadoBotiquin(
      "⚠️ El archivo es demasiado grande (máximo 2 MB). Elige un respaldo válido de El Plan Diario.",
      "error"
    );
    if (inputImportarBotiquin) inputImportarBotiquin.value = "";
    return;
  }

  try {
    const contenido = await archivo.text();
    const datos = JSON.parse(contenido);
    const listaCruda = Array.isArray(datos)
      ? datos
      : datos && Array.isArray(datos.items)
        ? datos.items
        : null;

    if (!listaCruda) {
      mostrarEstadoBotiquin(
        "⚠️ El archivo elegido no tiene un formato de respaldo válido de El Plan Diario.",
        "error"
      );
      return;
    }

    const actuales = obtenerBotiquin();
    const clavesExistentes = new Set(actuales.map((item) => obtenerClaveItem(item)));
    const nuevos = [];
    let yaExistian = 0;
    const limiteItems = listaCruda.slice(0, 500);

    for (const itemCrudo of limiteItems) {
      const saneado = sanearItemParaBotiquin(itemCrudo);
      if (!saneado) continue;
      const clave = obtenerClaveItem(saneado);
      if (clavesExistentes.has(clave)) {
        yaExistian += 1;
        continue;
      }
      clavesExistentes.add(clave);
      nuevos.push(saneado);
    }

    if (nuevos.length === 0 && yaExistian === 0) {
      mostrarEstadoBotiquin("⚠️ No se encontraron películas ni series válidas dentro del archivo.", "error");
      return;
    }

    if (nuevos.length === 0) {
      mostrarEstadoBotiquin(
        `ℹ️ Todos los títulos del respaldo (${yaExistian}) ya estaban en tu Botiquín.`,
        "info"
      );
      return;
    }

    const combinada = [...nuevos, ...actuales];
    const guardadoOk = guardarBotiquin(combinada);
    if (!guardadoOk) {
      mostrarEstadoBotiquin(
        "⚠️ No se pudo guardar el respaldo en el navegador (almacenamiento lleno o restringido).",
        "error"
      );
      return;
    }
    nuevos.forEach((p) => sincronizarBotonesFavorito(obtenerClaveItem(p)));
    filtroActivoBotiquin = "all";
    renderizarBotiquin();

    registrarEvento("importar-botiquin", `${nuevos.length} nuevos`);
    const detalleDuplicados = yaExistian > 0 ? ` (${yaExistian} ya estaban guardados)` : "";
    mostrarEstadoBotiquin(
      `✓ Respaldo importado: ${nuevos.length} ${nuevos.length === 1 ? "título nuevo añadido" : "títulos nuevos añadidos"}${detalleDuplicados}.`,
      "success"
    );
  } catch {
    mostrarEstadoBotiquin(
      "⚠️ No se pudo leer el archivo JSON. Comprueba que sea un respaldo exportado desde El Plan Diario.",
      "error"
    );
  } finally {
    if (inputImportarBotiquin) {
      inputImportarBotiquin.value = "";
    }
  }
}

/**
 * Construye un enlace compacto (?botiquin=m550,t1396,...) con los IDs guardados en Mi Botiquín.
 */
function construirEnlaceBotiquin(lista, usarOrigenActual = false) {
  const base = usarOrigenActual
    ? `${window.location.origin}${window.location.pathname}`
    : `${URL_PUBLICA_PLAN_DIARIO}/`;

  const tokens = [];
  const vistos = new Set();
  for (const item of lista) {
    if (!item || !item.id) continue;
    const prefijo = item.media_type === "tv" ? "t" : "m";
    const token = `${prefijo}${Number(item.id)}`;
    if (!/^[mt]\d+$/.test(token) || vistos.has(token)) continue;
    vistos.add(token);
    tokens.push(token);
    if (tokens.length >= MAX_ITEMS_BOTIQUIN_URL) break;
  }

  return `${base}?botiquin=${tokens.join(",")}`;
}

/**
 * Parsea el parámetro ?botiquin=m550,t1396 de una URL compartida.
 */
function parsearParametroBotiquin(valor) {
  if (!valor || typeof valor !== "string") return [];
  const partes = valor.split(",").map((p) => p.trim()).filter(Boolean);
  const tokens = [];
  const vistos = new Set();

  for (const parte of partes) {
    const match = /^([mt])(\d+)$/.exec(parte);
    if (!match) continue;
    const mediaType = match[1] === "t" ? "tv" : "movie";
    const id = Number(match[2]);
    if (!Number.isInteger(id) || id <= 0) continue;
    const clave = `${mediaType}:${id}`;
    if (vistos.has(clave)) continue;
    vistos.add(clave);
    tokens.push({ id, media_type: mediaType });
    if (tokens.length >= MAX_ITEMS_BOTIQUIN_URL) break;
  }

  return tokens;
}

/**
 * Comparte la lista de Mi Botiquín mediante Web Share (móvil) o copiando el enlace al portapapeles.
 */
async function compartirListaBotiquin() {
  const favoritas = obtenerBotiquin();
  if (favoritas.length === 0) return;

  const enlace = construirEnlaceBotiquin(favoritas, false);
  const total = favoritas.length;
  const titulosMuestra = favoritas
    .slice(0, 3)
    .map((f) => f.title)
    .filter(Boolean)
    .join(", ");
  const sufijoRecorte =
    total > MAX_ITEMS_BOTIQUIN_URL ? ` (primeros ${MAX_ITEMS_BOTIQUIN_URL})` : "";
  const texto = [
    `💊 Mi Botiquín de El Plan Diario (${total} ${total === 1 ? "título" : "títulos"}${sufijoRecorte})`,
    titulosMuestra ? `🎬 Incluye: ${titulosMuestra}${total > 3 ? "…" : ""}` : "",
    `👉 Abre mi lista aquí: ${enlace}`
  ]
    .filter(Boolean)
    .join("\n");

  registrarEvento("compartir-botiquin", `${total} titulos`);

  const marcarFeedbackBoton = (exito, etiquetaVisible, mensajeEstado) => {
    if (!botonCompartirBotiquin) return;
    clearTimeout(temporizadorCompartirBotiquin);
    botonCompartirBotiquin.removeAttribute("data-copied");
    botonCompartirBotiquin.removeAttribute("data-failed");
    botonCompartirBotiquin.setAttribute(exito ? "data-copied" : "data-failed", "");
    botonCompartirBotiquin.textContent = etiquetaVisible;
    mostrarEstadoBotiquin(mensajeEstado, exito ? "success" : "error");
    temporizadorCompartirBotiquin = setTimeout(() => {
      botonCompartirBotiquin.removeAttribute("data-copied");
      botonCompartirBotiquin.removeAttribute("data-failed");
      botonCompartirBotiquin.textContent = "🔗 Compartir mi lista";
    }, 2600);
  };

  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: "Mi Botiquín — El Plan Diario",
        text: texto
      });
      marcarFeedbackBoton(true, "✓ ¡Lista compartida!", "Enlace de tu Botiquín compartido.");
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }

  let copiado = false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(enlace);
      copiado = true;
    } else {
      copiado = copiarConRespaldoLegacy(enlace);
    }
  } catch {
    copiado = copiarConRespaldoLegacy(enlace);
  }

  if (copiado) {
    marcarFeedbackBoton(
      true,
      "✓ ¡Enlace copiado!",
      `✓ Enlace compacto copiado (${Math.min(total, MAX_ITEMS_BOTIQUIN_URL)} ${total === 1 ? "título" : "títulos"}). ¡Listo para pegar en WhatsApp!`
    );
  } else {
    marcarFeedbackBoton(
      false,
      "⚠️ No se pudo copiar",
      "⚠️ No se pudo copiar el enlace al portapapeles. Inténtalo de nuevo."
    );
  }
}

/**
 * Abre el modal Mi Botiquín mostrando una lista compartida desde ?botiquin=... sin pisar la lista propia.
 */
async function abrirListaCompartidaBotiquin(tokens) {
  if (!Array.isArray(tokens) || tokens.length === 0) return;

  filtroActivoBotiquin = "all";
  listaCompartidaBotiquin = {
    tokens,
    items: [],
    cargando: true,
    error: ""
  };
  renderizarBotiquin();

  if (dialogBotiquin && !dialogBotiquin.open) {
    dialogBotiquin.showModal();
  }

  const apiKey = obtenerLlaveTmdb();
  if (!apiKey && !usarProxyServidor()) {
    listaCompartidaBotiquin.cargando = false;
    listaCompartidaBotiquin.error =
      "🔑 Necesitas conexión con TMDB (o tu API Key local) para cargar los títulos de esta lista compartida.";
    renderizarBotiquin();
    return;
  }

  // Cargamos los títulos en pequeños lotes en paralelo para ir rápido sin saturar
  const cargados = [];
  const tamLote = 6;
  for (let i = 0; i < tokens.length; i += tamLote) {
    const lote = tokens.slice(i, i + tamLote);
    const promesas = lote.map(async ({ id, media_type }) => {
      const endpoint = media_type === "tv" ? `/tv/${id}` : `/movie/${id}`;
      const { url, opcionesFetch } = prepararPeticionTMDB(endpoint, apiKey, {
        language: "es-ES"
      });
      const resp = await fetchConTimeout(url, opcionesFetch, 9000);
      if (!resp.ok) return null;
      const raw = await resp.json();
      return sanearItemParaBotiquin(normalizarItemTMDB(raw, media_type));
    });
    const resultados = await Promise.allSettled(promesas);
    resultados.forEach((res) => {
      if (res.status === "fulfilled" && res.value) {
        cargados.push(res.value);
      }
    });
  }

  if (!listaCompartidaBotiquin) return; // Por si el usuario salió antes de terminar
  listaCompartidaBotiquin.cargando = false;
  listaCompartidaBotiquin.items = cargados;
  if (cargados.length === 0) {
    listaCompartidaBotiquin.error =
      "No pudimos cargar los títulos de este enlace compartido. Puede que haya un fallo de red o IDs no válidos.";
  }
  renderizarBotiquin();
}

/**
 * Limpia el parámetro ?botiquin=... de la barra de direcciones y vuelve al Botiquín propio.
 */
function salirListaCompartidaBotiquin() {
  listaCompartidaBotiquin = null;
  filtroActivoBotiquin = "all";

  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has("botiquin")) {
      url.searchParams.delete("botiquin");
      const query = url.searchParams.toString();
      const limpia = query ? `${url.pathname}?${query}` : url.pathname;
      window.history.replaceState(null, "", limpia);
    }
  } catch {
    // Ignorar en entornos sin history.replaceState
  }

  renderizarBotiquin();
}

/**
 * Añade todos los títulos de la lista compartida al Botiquín personal sin duplicados.
 */
function guardarTodosCompartidosEnBotiquin() {
  if (!listaCompartidaBotiquin || !listaCompartidaBotiquin.items.length) return;

  const actuales = obtenerBotiquin();
  const clavesExistentes = new Set(actuales.map((item) => obtenerClaveItem(item)));
  const nuevos = [];

  for (const item of listaCompartidaBotiquin.items) {
    const clave = obtenerClaveItem(item);
    if (clavesExistentes.has(clave)) continue;
    clavesExistentes.add(clave);
    nuevos.push(item);
  }

  if (nuevos.length > 0) {
    guardarBotiquin([...nuevos, ...actuales]);
    nuevos.forEach((p) => sincronizarBotonesFavorito(obtenerClaveItem(p)));
  }

  salirListaCompartidaBotiquin();
  mostrarEstadoBotiquin(
    nuevos.length > 0
      ? `✓ Guardados ${nuevos.length} ${nuevos.length === 1 ? "título nuevo" : "títulos nuevos"} en tu Botiquín.`
      : "ℹ️ Todos los títulos de la lista compartida ya estaban en tu Botiquín.",
    nuevos.length > 0 ? "success" : "info"
  );
}

/**
 * Guarda el país y las plataformas elegidas en el navegador (localStorage) — Fase 19.
 */
function guardarPreferenciasStreaming() {
  try {
    localStorage.setItem(
      CONFIG_TMDB.claveStreamingStorage,
      JSON.stringify({
        pais: estado.filtros.pais,
        plataformas: estado.filtros.plataformas
      })
    );
  } catch {
    // Si el navegador bloquea localStorage (modo privado), seguimos funcionando en memoria
  }
}

/**
 * Carga el país y las plataformas guardadas al abrir la página — Fase 19.
 */
function cargarPreferenciasStreaming() {
  try {
    const guardado = localStorage.getItem(CONFIG_TMDB.claveStreamingStorage);
    if (guardado) {
      const datos = JSON.parse(guardado);
      if (datos && typeof datos.pais === "string" && Object.hasOwn(PAISES_STREAMING, datos.pais)) {
        estado.filtros.pais = datos.pais;
      }
      if (datos && Array.isArray(datos.plataformas)) {
        estado.filtros.plataformas = datos.plataformas
          .map((id) => String(id))
          .filter((id) => Object.hasOwn(PLATAFORMAS_STREAMING, id));
      }
    }
  } catch {
    // Ignoramos si hubiera datos corruptos en localStorage
  }

  CONFIG_TMDB.paisStreaming = estado.filtros.pais;
  CONFIG_TMDB.nombrePaisStreaming = PAISES_STREAMING[estado.filtros.pais] || "España";

  if (selectPaisStreaming) {
    selectPaisStreaming.value = estado.filtros.pais;
  }
  checkboxesPlataformas.forEach((checkbox) => {
    checkbox.checked = estado.filtros.plataformas.includes(checkbox.value);
  });
}

/**
 * Actualiza la etiqueta de cuántos filtros rápidos opcionales están activos.
 */
function actualizarIndicadorFiltros() {
  const activos = [
    estado.filtros.tiempo !== "cualquiera",
    estado.filtros.energia !== "cualquiera",
    estado.filtros.compania !== "cualquiera",
    estado.filtros.epoca !== "cualquiera",
    estado.filtros.joyasOcultas,
    estado.filtros.plataformas.length > 0
  ].filter(Boolean).length;

  badgeFiltrosActivos.hidden = activos === 0;
  botonLimpiarFiltros.hidden = activos === 0;
  if (activos > 0) {
    badgeFiltrosActivos.textContent = activos === 1 ? "1 filtro activo" : `${activos} filtros activos`;
  }

  /* Actualizamos también el contador del botón superior "🪄 Filtros opcionales" (Fase 9) */
  if (contadorNavFiltros) {
    contadorNavFiltros.hidden = activos === 0;
    contadorNavFiltros.textContent = String(activos);
  }
  if (botonNavFiltros) {
    botonNavFiltros.classList.toggle("has-active-filters", activos > 0);
  }
}

/**
 * Recalcula y repinta la receta cuando el usuario toca algún filtro rápido opcional.
 */
function aplicarCambioFiltroMagico() {
  actualizarIndicadorFiltros();
  if (hayPlanActivo() && estado.recetaVisible) {
    estado.recetaActual = construirRecetaActiva();
    pintarReceta(estado.recetaActual);
  }
}

/**
 * Restaura todos los filtros rápidos opcionales a "Cualquiera" y desmarca las plataformas
 * (conservando el país seleccionado por el usuario).
 */
function limpiarFiltrosMagicos() {
  estado.filtros.tiempo = "cualquiera";
  estado.filtros.energia = "cualquiera";
  estado.filtros.compania = "cualquiera";
  estado.filtros.epoca = "cualquiera";
  estado.filtros.joyasOcultas = false;
  estado.filtros.plataformas = [];

  document.getElementById("time-any").checked = true;
  document.getElementById("energy-any").checked = true;
  document.getElementById("company-any").checked = true;
  const radioEpocaAny = document.getElementById("era-any");
  if (radioEpocaAny) radioEpocaAny.checked = true;
  if (switchJoyasOcultas) switchJoyasOcultas.checked = false;
  checkboxesPlataformas.forEach((checkbox) => {
    checkbox.checked = false;
  });

  guardarPreferenciasStreaming();
  aplicarCambioFiltroMagico();
}

/* --------------------------------------------------------------------------
   7. ESCUCHAMOS LOS CLICS DEL USUARIO
   -------------------------------------------------------------------------- */
if (switchModoPareja) {
  switchModoPareja.addEventListener("change", () => {
    estado.modoPareja = switchModoPareja.checked;
    estado.notaMinimaPersonalizada = null;

    if (estado.modoPareja) {
      // Si ya habías elegido algo en modo individual, lo pasamos a Persona 1 y cedemos el turno a Persona 2
      if (
        !tieneSeleccionPersona(estado.pareja.p1) &&
        (estado.actual || estado.destino)
      ) {
        estado.pareja.p1.actual = estado.actual;
        estado.pareja.p1.destino = estado.destino;
        estado.personaActiva = 2;
      } else {
        estado.personaActiva = tieneSeleccionPersona(estado.pareja.p1) && !tieneSeleccionPersona(estado.pareja.p2) ? 2 : 1;
      }
      registrarEvento("modo-pareja-activado", "on");
      mostrarToast("👥 Modo 2 personas activado. Elegid cada uno vuestra emoción.");
    } else {
      // Al volver al modo individual, conservamos las emociones de Persona 1 si existían
      if (!estado.actual && !estado.destino && tieneSeleccionPersona(estado.pareja.p1)) {
        estado.actual = estado.pareja.p1.actual;
        estado.destino = estado.pareja.p1.destino;
      }
      mostrarToast("🎬 Vuelta al modo individual.");
    }

    actualizarResumen();
  });
}

if (botonPersona1) {
  botonPersona1.addEventListener("click", () => {
    estado.personaActiva = 1;
    actualizarInterfazModoPareja();
  });
}

if (botonPersona2) {
  botonPersona2.addEventListener("click", () => {
    estado.personaActiva = 2;
    actualizarInterfazModoPareja();
  });
}

botonesActual.forEach((boton) => {
  boton.addEventListener("click", () => {
    const elegida = boton.dataset.current;
    if (estado.modoPareja) {
      const clavePersona = estado.personaActiva === 1 ? "p1" : "p2";
      const obj = estado.pareja[clavePersona];
      obj.actual = obj.actual === elegida ? null : elegida;
      actualizarResumen();
      if (hayPlanActivo()) {
        registrarEvento(
          "puente-pareja-elegido",
          `${estado.pareja.p1.actual || "-"}/${estado.pareja.p1.destino || "-"}+${estado.pareja.p2.actual || "-"}/${estado.pareja.p2.destino || "-"}`
        );
      }
      return;
    }

    // Si vuelves a pulsar la misma tarjeta, se desmarca; si no, se selecciona
    estado.actual = estado.actual === elegida ? null : elegida;
    actualizarBotones(botonesActual, "current", estado.actual);
    actualizarResumen();
    if (estado.actual && estado.destino) {
      registrarEvento("puente-elegido", `${estado.actual}->${estado.destino}`);
    }
  });
});

botonesDestino.forEach((boton) => {
  boton.addEventListener("click", () => {
    const elegida = boton.dataset.target;
    if (estado.modoPareja) {
      const clavePersona = estado.personaActiva === 1 ? "p1" : "p2";
      const obj = estado.pareja[clavePersona];
      obj.destino = obj.destino === elegida ? null : elegida;

      // Si Persona 1 acaba de elegir destino y Persona 2 aún no tiene nada, facilitamos el turno a Persona 2
      if (
        estado.personaActiva === 1 &&
        obj.destino &&
        !tieneSeleccionPersona(estado.pareja.p2)
      ) {
        estado.personaActiva = 2;
      }

      actualizarResumen();
      if (hayPlanActivo()) {
        registrarEvento(
          "puente-pareja-elegido",
          `${estado.pareja.p1.actual || "-"}/${estado.pareja.p1.destino || "-"}+${estado.pareja.p2.actual || "-"}/${estado.pareja.p2.destino || "-"}`
        );
      }
      return;
    }

    estado.destino = estado.destino === elegida ? null : elegida;
    actualizarBotones(botonesDestino, "target", estado.destino);
    actualizarResumen();
    if (estado.actual && estado.destino) {
      registrarEvento("puente-elegido", `${estado.actual}->${estado.destino}`);
    }
  });
});

botonSiguienteFase.addEventListener("click", () => {
  if (!hayPlanActivo()) return;

  estado.recetaActual = construirRecetaActiva();
  pintarReceta(estado.recetaActual);
  estado.recetaVisible = true;
  botonSiguienteFase.setAttribute("aria-expanded", "true");
  showElement(tarjetaReceta);

  tarjetaReceta.scrollIntoView({ behavior: comportamientoScroll(), block: "nearest" });
  tituloReceta.focus({ preventScroll: true });
});

botonBuscarPeliculas.addEventListener("click", () => {
  buscarPeliculasEnTMDB(1);
});

botonOtroLote.addEventListener("click", () => {
  const maxLotes = Math.min(estado.totalPaginasTMDB, 20);
  const hayColaPendiente =
    estado.tipoContenido === "tv"
      ? estado.colaPendientesTv.length > 0
      : estado.tipoContenido === "all"
        ? estado.colaPendientesMovie.length > 0 || estado.colaPendientesTv.length > 0
        : estado.colaPendientesMovie.length > 0;
  const hayPaginasPendientes =
    estado.tipoContenido === "tv"
      ? estado.siguientePaginaTv <= maxLotes
      : estado.tipoContenido === "all"
        ? estado.siguientePaginaMovie <= maxLotes || estado.siguientePaginaTv <= maxLotes
        : estado.siguientePaginaMovie <= maxLotes;

  const siguienteLote = hayColaPendiente || hayPaginasPendientes ? estado.loteActual + 1 : 1;
  buscarPeliculasEnTMDB(siguienteLote);
});

botonOtraParecida.addEventListener("click", () => {
  abrirPeliculaParecida();
});

botonYaVistaDialog.addEventListener("click", () => {
  const actual = estado.peliculaModalActual;
  if (!actual || !actual.id) return;
  const normalizado = normalizarItemTMDB(actual);
  const anio = normalizado.release_date ? normalizado.release_date.slice(0, 4) : "Año s/d";
  marcarPeliculaComoVista({
    id: normalizado.id,
    media_type: normalizado.media_type,
    titulo: normalizado.title,
    anio
  });
  dialogDetalle.close("watched");
});

botonFavoritoDialog.addEventListener("click", () => {
  const actual = estado.peliculaModalActual;
  if (!actual || !actual.id) return;
  alternarFavoritaEnBotiquin(actual, true);
});

/* ==========================================================================
   FASE 11: BOTÓN "📤 COMPARTIR PLAN" (WHATSAPP / HOJA NATIVA / PORTAPAPELES)
   ==========================================================================
   Aquí puedes cambiar el enlace público o el formato del mensaje compartido. */
const URL_PUBLICA_PLAN_DIARIO = "https://el-plan-diario.netlify.app";
let temporizadorCompartir = null;
let ultimoMensajeCompartir = "";

/**
 * Extrae hasta 4 nombres de plataformas disponibles en España (priorizando suscripción y gratis).
 */
function obtenerNombresPlataformasParaCompartir(pelicula) {
  const proveedoresPais = pelicula?.["watch/providers"]?.results?.[CONFIG_TMDB.paisStreaming];
  if (!proveedoresPais) return [];

  const gruposPrioritarios = [
    ...(proveedoresPais.flatrate || []),
    ...(proveedoresPais.free || []),
    ...(proveedoresPais.ads || [])
  ];
  const gruposAlquilerCompra = [
    ...(proveedoresPais.rent || []),
    ...(proveedoresPais.buy || [])
  ];
  const listaFuente = gruposPrioritarios.length > 0 ? gruposPrioritarios : gruposAlquilerCompra;

  const nombresUnicos = [];
  for (const prov of listaFuente) {
    if (prov?.provider_name && !nombresUnicos.includes(prov.provider_name)) {
      nombresUnicos.push(prov.provider_name);
      if (nombresUnicos.length >= 4) break;
    }
  }
  return nombresUnicos;
}

/**
 * Construye un mensaje acogedor listo para WhatsApp, Telegram o portapapeles.
 */
function construirTextoCompartirPlan(pelicula) {
  const normalizada = normalizarItemTMDB(pelicula);
  const esSerie = normalizada.media_type === "tv";
  const iconoTipo = esSerie ? "📺" : "🎬";
  const anio = normalizada.release_date ? normalizada.release_date.slice(0, 4) : "";
  const lineaTitulo = anio
    ? `${iconoTipo} Plan para hoy: ${normalizada.title} (${anio})`
    : `${iconoTipo} Plan para hoy: ${normalizada.title}`;

  const lineas = [lineaTitulo];

  if (typeof normalizada.vote_average === "number" && normalizada.vote_average > 0) {
    lineas.push(`⭐ ${normalizada.vote_average.toFixed(1)} / 10`);
  }

  const plataformas = obtenerNombresPlataformasParaCompartir(pelicula);
  if (plataformas.length > 0) {
    lineas.push(`📺 Disponible en: ${plataformas.join(", ")}`);
  }

  if (estado.modoPareja && hayPlanActivo()) {
    const recetaDoble = construirRecetaPareja(estado.pareja.p1, estado.pareja.p2);
    lineas.push(`👥 Plan para 2: ${recetaDoble.titulo}`);
    lineas.push(`   ${recetaDoble.subtitulo}`);
  } else if (estado.actual && estado.destino && EMOCIONES_ACTUALES[estado.actual] && DESTINOS_EMOCIONALES[estado.destino]) {
    const origen = EMOCIONES_ACTUALES[estado.actual].nombre;
    const destino = DESTINOS_EMOCIONALES[estado.destino].nombre;
    lineas.push(`💛 Plan: ${origen} ➔ ${destino}`);
  }

  const enlaceDirecto = construirEnlaceDirectoPlan(normalizada);
  lineas.push("");
  lineas.push(`✨ Abre este plan directamente en El Plan Diario: ${enlaceDirecto}`);

  return {
    titulo: `${normalizada.title} — El Plan Diario`,
    texto: lineas.join("\n"),
    url: enlaceDirecto
  };
}

/**
 * Respaldo clásico de copiado cuando navigator.clipboard no está disponible o bloqueado.
 * Restaura siempre el foco previo para no interrumpir la navegación por teclado.
 */
function copiarConRespaldoLegacy(texto) {
  const focoPrevio = document.activeElement;
  const campo = Object.assign(document.createElement("textarea"), { value: texto });
  campo.setAttribute("readonly", "");
  campo.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(campo);
  campo.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    campo.remove();
    focoPrevio?.focus({ preventScroll: true });
  }
}

/**
 * Restablece el botón de compartir a su estado inicial (sin deshabilitarlo nunca).
 */
function restablecerBotonCompartir() {
  if (!botonCompartirDialog) return;
  clearTimeout(temporizadorCompartir);
  temporizadorCompartir = null;
  botonCompartirDialog.removeAttribute("data-copied");
  botonCompartirDialog.removeAttribute("data-failed");
  botonCompartirDialog.textContent = "📤 Compartir plan";
}

/**
 * Muestra confirmación visual en el propio botón y la anuncia a lectores de pantalla.
 * No deshabilita el botón para conservar el foco del teclado y permitir reintentos.
 */
function mostrarFeedbackBotonCompartir(exito, etiquetaVisible, mensajeAccesible) {
  if (!botonCompartirDialog) return;
  clearTimeout(temporizadorCompartir);
  botonCompartirDialog.removeAttribute("data-copied");
  botonCompartirDialog.removeAttribute("data-failed");

  botonCompartirDialog.setAttribute(exito ? "data-copied" : "data-failed", "");
  botonCompartirDialog.textContent = etiquetaVisible;

  // Evitamos que VoiceOver ignore anuncios idénticos consecutivos
  let aviso = mensajeAccesible;
  if (aviso === ultimoMensajeCompartir) {
    aviso += "\u00A0";
  }
  ultimoMensajeCompartir = aviso;
  anunciarAccesible(aviso);

  temporizadorCompartir = setTimeout(() => {
    restablecerBotonCompartir();
  }, 2500);
}

/**
 * Comparte la película o serie abierta usando Web Share API en móvil o portapapeles en escritorio.
 */
async function compartirPlanActual() {
  const actual = estado.peliculaModalActual;
  if (!actual || !actual.id) return;

  registrarEvento("compartir-plan", `${actual.media_type || "movie"}:${actual.id}`);
  const { titulo, texto } = construirTextoCompartirPlan(actual);

  // 1. Si el dispositivo soporta compartir nativo (móviles Android/iOS, Safari, etc.)
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title: titulo, text: texto });
      mostrarFeedbackBotonCompartir(true, "✅ ¡Plan compartido!", "Plan compartido.");
      return;
    } catch (error) {
      // Si el usuario cerró la hoja de compartir voluntariamente, no hacemos nada
      if (error && error.name === "AbortError") {
        return;
      }
      // Si falló por otro motivo, caemos al copiado al portapapeles
    }
  }

  // 2. Respaldo en escritorio: copiar al portapapeles
  let copiado = false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(texto);
      copiado = true;
    } else {
      copiado = copiarConRespaldoLegacy(texto);
    }
  } catch {
    copiado = copiarConRespaldoLegacy(texto);
  }

  if (copiado) {
    mostrarFeedbackBotonCompartir(
      true,
      "✅ ¡Plan copiado!",
      "Plan copiado al portapapeles. Ya puedes pegarlo en WhatsApp o donde quieras."
    );
  } else {
    mostrarFeedbackBotonCompartir(
      false,
      "⚠️ No se pudo copiar",
      "No se pudo copiar el plan al portapapeles."
    );
  }
}

if (botonCompartirDialog) {
  botonCompartirDialog.addEventListener("click", compartirPlanActual);
}

/* Compartir plan doble directamente desde el resumen del Puente Emocional (Fase 29) */
let temporizadorCompartirDoble = null;

async function compartirPlanDoble() {
  if (!estado.modoPareja || !hayPlanActivo()) return;

  const recetaDoble = construirRecetaPareja(estado.pareja.p1, estado.pareja.p2);
  const enlaceDirecto = construirEnlaceDirectoPlan(null, false);
  const texto = [
    `👥 Plan para 2 en El Plan Diario: ${recetaDoble.titulo}`,
    `• Persona 1: ${formatearResumenPersona(estado.pareja.p1)}`,
    `• Persona 2: ${formatearResumenPersona(estado.pareja.p2)}`,
    "",
    `✨ ${recetaDoble.explicacionPareja}`,
    `🎬 Ábrelo aquí: ${enlaceDirecto}`
  ].join("\n");

  registrarEvento("compartir-plan-pareja", recetaDoble.titulo);

  const confirmarBotonDoble = (etiqueta, aviso) => {
    if (!botonCompartirPlanDoble) return;
    clearTimeout(temporizadorCompartirDoble);
    botonCompartirPlanDoble.setAttribute("data-copied", "");
    botonCompartirPlanDoble.textContent = etiqueta;
    anunciarAccesible(aviso);
    temporizadorCompartirDoble = setTimeout(() => {
      botonCompartirPlanDoble.removeAttribute("data-copied");
      botonCompartirPlanDoble.textContent = "Compartir plan doble";
    }, 2500);
  };

  if (typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: `Plan para 2: ${recetaDoble.titulo} — El Plan Diario`,
        text: texto
      });
      confirmarBotonDoble("✓ ¡Plan doble compartido!", "Plan para 2 personas compartido.");
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }

  let copiado = false;
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      await navigator.clipboard.writeText(texto);
      copiado = true;
    } else {
      copiado = copiarConRespaldoLegacy(texto);
    }
  } catch {
    copiado = copiarConRespaldoLegacy(texto);
  }

  if (copiado) {
    confirmarBotonDoble(
      "✓ ¡Enlace doble copiado!",
      "Enlace del plan para 2 personas copiado al portapapeles."
    );
  } else {
    mostrarToast("⚠️ No se pudo copiar el enlace del plan doble.");
  }
}

if (botonCompartirPlanDoble) {
  botonCompartirPlanDoble.addEventListener("click", compartirPlanDoble);
}

/* ==========================================================================
   FASE 20: ENLACES DIRECTOS (DEEP LINKING) E IMAGEN «ENTRADA DE CINE»
   ==========================================================================
   1. Genera URLs directas (?de=...&a=...&tipo=...&peli=...) para compartir el
      plan exacto y abrirlo automáticamente al entrar por ese enlace.
   2. Dibuja una imagen vertical (1080x1920) estilo entrada de cine clásica en
      <canvas> lista para WhatsApp o Instagram Stories. */

let inicializandoDesdeUrl = false;
let temporizadorEntrada = null;
let generandoEntradaCine = false;

/**
 * Construye una URL compartible con el puente emocional y la película/serie activa.
 * Si usarOrigenActual es true, usa el dominio actual (ideal para history.replaceState).
 */
function construirEnlaceDirectoPlan(pelicula = null, usarOrigenActual = false) {
  const base = usarOrigenActual
    ? `${window.location.origin}${window.location.pathname}`
    : `${URL_PUBLICA_PLAN_DIARIO}/`;

  const params = new URLSearchParams();
  if (estado.modoPareja) {
    params.set("modo", "pareja");
    if (estado.pareja.p1.actual && EMOCIONES_ACTUALES[estado.pareja.p1.actual]) {
      params.set("p1de", estado.pareja.p1.actual);
    }
    if (estado.pareja.p1.destino && DESTINOS_EMOCIONALES[estado.pareja.p1.destino]) {
      params.set("p1a", estado.pareja.p1.destino);
    }
    if (estado.pareja.p2.actual && EMOCIONES_ACTUALES[estado.pareja.p2.actual]) {
      params.set("p2de", estado.pareja.p2.actual);
    }
    if (estado.pareja.p2.destino && DESTINOS_EMOCIONALES[estado.pareja.p2.destino]) {
      params.set("p2a", estado.pareja.p2.destino);
    }
  } else {
    if (estado.actual && EMOCIONES_ACTUALES[estado.actual]) {
      params.set("de", estado.actual);
    }
    if (estado.destino && DESTINOS_EMOCIONALES[estado.destino]) {
      params.set("a", estado.destino);
    }
  }

  const item = pelicula ? normalizarItemTMDB(pelicula) : null;
  if (item && item.id) {
    params.set("tipo", item.media_type === "tv" ? "tv" : "movie");
    params.set("peli", String(item.id));
  } else if (estado.tipoContenido && estado.tipoContenido !== "movie") {
    params.set("tipo", estado.tipoContenido);
  }

  const query = params.toString();
  return query ? `${base}?${query}` : base;
}

/**
 * Mantiene la barra de direcciones sincronizada con el plan y ficha activos
 * sin recargar la página (si el usuario copia la URL del navegador, funciona igual).
 */
function sincronizarUrlActual() {
  if (inicializandoDesdeUrl) return;
  actualizarMetadatosSeoDocumento();
  if (!window.history || typeof window.history.replaceState !== "function") return;
  try {
    const nuevaUrl = construirEnlaceDirectoPlan(estado.peliculaModalActual, true);
    window.history.replaceState(null, "", nuevaUrl);
  } catch {
    // Ignorar en entornos restringidos (ej. file://)
  }
}

/**
 * Lee los parámetros ?de=...&a=... (o ?modo=pareja&p1de=...&p1a=...&p2de=...&p2a=...) al abrir un enlace compartido.
 */
async function aplicarEnlaceDirectoInicial() {
  const params = new URLSearchParams(window.location.search);
  const botiquinParam = params.get("botiquin");
  const tokensBotiquinCompartido = parsearParametroBotiquin(botiquinParam);
  if (tokensBotiquinCompartido.length > 0) {
    abrirListaCompartidaBotiquin(tokensBotiquinCompartido);
  }

  const modo = params.get("modo");
  const de = params.get("de");
  const a = params.get("a");
  const p1de = params.get("p1de");
  const p1a = params.get("p1a");
  const p2de = params.get("p2de");
  const p2a = params.get("p2a");
  const tipo = params.get("tipo");
  const peliParam = params.get("peli");

  const esModoParejaUrl = modo === "pareja";
  const p1DeValido = p1de && Object.hasOwn(EMOCIONES_ACTUALES, p1de) ? p1de : null;
  const p1AValido = p1a && Object.hasOwn(DESTINOS_EMOCIONALES, p1a) ? p1a : null;
  const p2DeValido = p2de && Object.hasOwn(EMOCIONES_ACTUALES, p2de) ? p2de : null;
  const p2AValido = p2a && Object.hasOwn(DESTINOS_EMOCIONALES, p2a) ? p2a : null;

  const tieneDeValido = Boolean(de && Object.hasOwn(EMOCIONES_ACTUALES, de));
  const tieneAValido = Boolean(a && Object.hasOwn(DESTINOS_EMOCIONALES, a));
  const tieneTipoValido = tipo === "movie" || tipo === "tv" || tipo === "all";
  const peliId = peliParam && /^\d+$/.test(peliParam) ? Number(peliParam) : null;

  if (
    !esModoParejaUrl &&
    !tieneDeValido &&
    !tieneAValido &&
    !tieneTipoValido &&
    !peliId
  ) {
    return;
  }

  let puenteCompleto = false;
  inicializandoDesdeUrl = true;
  try {
    if (tieneTipoValido) {
      estado.tipoContenido = tipo;
      radiosTipoContenido.forEach((radio) => {
        radio.checked = radio.value === tipo;
      });
      actualizarTextosPorFormato();
    }

    if (esModoParejaUrl) {
      estado.modoPareja = true;
      estado.pareja.p1 = { actual: p1DeValido, destino: p1AValido };
      estado.pareja.p2 = { actual: p2DeValido, destino: p2AValido };
      estado.personaActiva =
        tieneSeleccionPersona(estado.pareja.p1) && !tieneSeleccionPersona(estado.pareja.p2)
          ? 2
          : 1;
      puenteCompleto = hayPlanActivo();
    } else {
      if (tieneDeValido) {
        estado.actual = de;
        actualizarBotones(botonesActual, "current", estado.actual);
      }

      if (tieneAValido) {
        estado.destino = a;
        actualizarBotones(botonesDestino, "target", estado.destino);
      }
      puenteCompleto = Boolean(tieneDeValido && tieneAValido);
    }

    actualizarResumen();

    // Si llega un plan completo (individual o 2 personas), desplegamos la receta automáticamente
    if (puenteCompleto) {
      estado.recetaActual = construirRecetaActiva();
      pintarReceta(estado.recetaActual);
      estado.recetaVisible = true;
      botonSiguienteFase.setAttribute("aria-expanded", "true");
      showElement(tarjetaReceta);
    }
  } finally {
    inicializandoDesdeUrl = false;
  }

  if (!peliId) {
    actualizarMetadatosSeoDocumento();
  }

  const puedeConsultarTmdb = Boolean(obtenerLlaveTmdb() || usarProxyServidor());

  // Cargamos la cartelera en segundo plano si hay puente completo y conexión TMDB
  if (puenteCompleto && puedeConsultarTmdb) {
    buscarPeliculasEnTMDB(1);
  }

  // Si el enlace trae una película o serie concreta, abrimos su ficha directamente
  if (peliId) {
    if (puedeConsultarTmdb) {
      const mediaTypePeli = tipo === "tv" ? "tv" : "movie";
      abrirDetallesPelicula({
        id: peliId,
        media_type: mediaTypePeli,
        title: "Cargando plan compartido..."
      });
    } else {
      mostrarToast("🔑 Añade tu API Key de TMDB para abrir la ficha del enlace compartido.");
    }
  }
}

/**
 * Cierra el panel selector de formato de entrada si está abierto.
 */
function cerrarPanelFormatoEntrada(devolverFoco = false) {
  if (!panelFormatoEntrada) return;
  try {
    if (panelFormatoEntrada.matches(":popover-open")) {
      panelFormatoEntrada.hidePopover?.();
      panelFormatoEntrada.classList.remove(":popover-open");
    }
  } catch {
    panelFormatoEntrada.classList.remove(":popover-open");
  }
  if (devolverFoco && botonEntradaDialog) {
    botonEntradaDialog.focus();
  }
}

/**
 * Restablece el botón «🎟️ Guardar entrada» a su estado original.
 */
function restablecerBotonEntrada() {
  cerrarPanelFormatoEntrada(false);
  if (!botonEntradaDialog) return;
  clearTimeout(temporizadorEntrada);
  temporizadorEntrada = null;
  generandoEntradaCine = false;
  botonEntradaDialog.removeAttribute("data-copied");
  botonEntradaDialog.removeAttribute("data-failed");
  botonEntradaDialog.removeAttribute("data-generating");
  botonEntradaDialog.textContent = "🎟️ Guardar entrada";
}

function mostrarFeedbackBotonEntrada(exito, etiquetaVisible, mensajeAccesible) {
  if (!botonEntradaDialog) return;
  clearTimeout(temporizadorEntrada);
  botonEntradaDialog.removeAttribute("data-copied");
  botonEntradaDialog.removeAttribute("data-failed");
  botonEntradaDialog.removeAttribute("data-generating");
  botonEntradaDialog.setAttribute(exito ? "data-copied" : "data-failed", "");
  botonEntradaDialog.textContent = etiquetaVisible;
  anunciarAccesible(mensajeAccesible);

  temporizadorEntrada = setTimeout(() => {
    restablecerBotonEntrada();
  }, 2600);
}

/**
 * Carga una imagen externa con CORS habilitado (si falla o bloquea CORS, devuelve null).
 */
function cargarImagenCorsParaCanvas(url) {
  return new Promise((resolve) => {
    if (!url) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = "anonymous";
    const timeout = setTimeout(() => resolve(null), 5000);
    img.onload = () => {
      clearTimeout(timeout);
      resolve(img);
    };
    img.onerror = () => {
      clearTimeout(timeout);
      resolve(null);
    };
    img.src = url;
  });
}

/**
 * Divide un texto largo en varias líneas para que encaje limpio dentro del ancho máximo,
 * añadiendo puntos suspensivos (…) cuando el texto supera el límite de líneas.
 */
function dividirTextoEnLineas(ctx, texto, maxAncho, maxLineas = 3) {
  const palabras = String(texto || "").trim().split(/\s+/).filter(Boolean);
  if (palabras.length === 0) return [];
  const lineas = [];
  let lineaActual = "";
  let huboRecorte = false;

  for (let i = 0; i < palabras.length; i += 1) {
    const palabra = palabras[i];
    const prueba = lineaActual ? `${lineaActual} ${palabra}` : palabra;
    if (ctx.measureText(prueba).width <= maxAncho) {
      lineaActual = prueba;
    } else {
      if (lineaActual) {
        lineas.push(lineaActual);
      } else {
        lineas.push(palabra);
        lineaActual = "";
        if (lineas.length === maxLineas) {
          huboRecorte = i < palabras.length - 1;
          break;
        }
        continue;
      }
      if (lineas.length === maxLineas) {
        huboRecorte = true;
        lineaActual = "";
        break;
      }
      lineaActual = palabra;
    }
  }
  if (lineaActual && lineas.length < maxLineas) {
    lineas.push(lineaActual);
  }
  if (lineas.length > 0 && (huboRecorte || ctx.measureText(lineas[lineas.length - 1]).width > maxAncho)) {
    const idxUltima = lineas.length - 1;
    let recortada = lineas[idxUltima].replace(/[.,;:¡¿(\-—\s]+$/, "");
    while (recortada.length > 3 && ctx.measureText(`${recortada}…`).width > maxAncho) {
      recortada = recortada.slice(0, -1).replace(/[.,;:¡¿(\-—\s]+$/, "");
    }
    lineas[idxUltima] = `${recortada}…`;
  }
  return lineas;
}

/**
 * Dibuja un rectángulo redondeado en el contexto 2D (compatible con todos los navegadores).
 */
function trazarRectRedondeado(ctx, x, y, w, h, r) {
  const radio = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radio, y);
  ctx.arcTo(x + w, y, x + w, y + h, radio);
  ctx.arcTo(x + w, y + h, x, y + h, radio);
  ctx.arcTo(x, y + h, x, y, radio);
  ctx.arcTo(x, y, x + w, y, radio);
  ctx.closePath();
}

/**
 * Dibuja las tiras finas de película de 35mm (perforaciones y numeración)
 * en los bordes izquierdo y derecho de la entrada de cine.
 */
function dibujarTiras35mm(ctx, ancho, alto, anchoTira, paleta) {
  // Bandas oscuras de celuloide a izquierda y derecha
  ctx.fillStyle = paleta.tiraFondo;
  ctx.fillRect(0, 0, anchoTira, alto);
  ctx.fillRect(ancho - anchoTira, 0, anchoTira, alto);

  // Línea interior sutil que separa el celuloide del papel
  ctx.strokeStyle = paleta.tiraBorde;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(anchoTira, 0);
  ctx.lineTo(anchoTira, alto);
  ctx.moveTo(ancho - anchoTira, 0);
  ctx.lineTo(ancho - anchoTira, alto);
  ctx.stroke();

  // Perforaciones rectangulares clásicas de 35mm
  const perfW = 24;
  const perfH = 34;
  const paso = 68;
  const xIzq = (anchoTira - perfW) / 2;
  const xDer = ancho - anchoTira + (anchoTira - perfW) / 2;

  ctx.fillStyle = paleta.tiraPerforacion;
  for (let y = 26; y < alto - 20; y += paso) {
    trazarRectRedondeado(ctx, xIzq, y, perfW, perfH, 5);
    ctx.fill();
    trazarRectRedondeado(ctx, xDer, y, perfW, perfH, 5);
    ctx.fill();
  }

  // Pequeñas marcas de fotograma (35A, 36A, 37A...) repartidas a lo largo de la tira
  const marcas = ["35A", "36A", "37A", "38A", "39A", "40A"];
  ctx.fillStyle = paleta.tiraMarca;
  ctx.font = '700 13px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = "center";
  marcas.forEach((marca, i) => {
    const yMarca = 245 + i * 310;
    if (yMarca < alto - 70) {
      ctx.save();
      ctx.translate(anchoTira / 2, yMarca);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(marca, 0, 4);
      ctx.restore();

      ctx.save();
      ctx.translate(ancho - anchoTira / 2, yMarca);
      ctx.rotate(Math.PI / 2);
      ctx.fillText(marca, 0, 4);
      ctx.restore();
    }
  });
}

/**
 * Dibuja un sello circular vintage rotado ("SELECCIÓN DEL DÍA").
 */
function dibujarSelloVintage(ctx, cx, cy, radio, paleta) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.18);

  // Fondo suave semitransparente para que se lea incluso sobre el póster
  ctx.beginPath();
  ctx.arc(0, 0, radio, 0, Math.PI * 2);
  ctx.fillStyle = paleta.selloFondo;
  ctx.fill();

  // Doble aro del sello
  ctx.lineWidth = 3;
  ctx.strokeStyle = paleta.acento;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, radio - 7, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 3]);
  ctx.stroke();
  ctx.setLineDash([]);

  // Texto del sello
  ctx.fillStyle = paleta.acento;
  ctx.textAlign = "center";
  ctx.font = '700 13px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText("SELECCIÓN", 0, -10);
  ctx.font = '700 16px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText("DEL DÍA", 0, 10);
  ctx.font = '700 13px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText("★ ★ ★", 0, 28);

  ctx.restore();
}

/**
 * Dibuja un código de barras minimalista determinista a partir del ID del título.
 */
function dibujarCodigoBarras(ctx, xInicio, yInicio, anchoTotal, alto, semilla, color) {
  ctx.fillStyle = color;
  let x = xInicio;
  let valor = Math.abs(Number(semilla) || 42) + 137;
  while (x < xInicio + anchoTotal - 4) {
    valor = (valor * 1664525 + 1013904223) % 4294967296;
    const grosor = [2, 3, 5, 7][valor % 4];
    const hueco = [3, 4, 6][(valor >> 3) % 3];
    if (x + grosor <= xInicio + anchoTotal) {
      ctx.fillRect(x, yInicio, grosor, alto);
    }
    x += grosor + hueco;
  }
}

/**
 * Genera una matriz booleana de código QR estándar (ISO/IEC 18004, modo Byte,
 * corrección de errores Nivel L, versiones 1 a 4 — hasta 78 bytes UTF-8) sin
 * librerías externas, para que el QR de la entrada sea 100 % escaneable.
 */
function generarMatrizQR(texto) {
  const bytes = Array.from(new TextEncoder().encode(String(texto || "")));
  const versiones = [
    { version: 1, tam: 21, datos: 19, ec: 7, alineacion: [] },
    { version: 2, tam: 25, datos: 34, ec: 10, alineacion: [6, 18] },
    { version: 3, tam: 29, datos: 55, ec: 15, alineacion: [6, 22] },
    { version: 4, tam: 33, datos: 80, ec: 20, alineacion: [6, 26] }
  ];

  // Capacidad útil en modo Byte: datos - 2 bytes (4 bits modo + 8 bits longitud + 4 bits terminador)
  const spec = versiones.find((v) => bytes.length <= v.datos - 2);
  if (!spec) return null;

  // 1. Codificar flujo de bits (Modo Byte 0100 + longitud 8 bits + bytes + terminador + padding)
  const bits = [];
  const anadirBits = (valor, largo) => {
    for (let i = largo - 1; i >= 0; i -= 1) {
      bits.push((valor >> i) & 1);
    }
  };

  anadirBits(0b0100, 4);
  anadirBits(bytes.length, 8);
  bytes.forEach((b) => anadirBits(b, 8));

  const maxBitsDatos = spec.datos * 8;
  anadirBits(0, Math.min(4, maxBitsDatos - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const codewordsDatos = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j += 1) val = (val << 1) | bits[i + j];
    codewordsDatos.push(val);
  }
  const relleno = [0xec, 0x11];
  let idxRelleno = 0;
  while (codewordsDatos.length < spec.datos) {
    codewordsDatos.push(relleno[idxRelleno % 2]);
    idxRelleno += 1;
  }

  // 2. Calcular bytes de corrección de errores Reed-Solomon en GF(256) (polinomio 0x11D)
  const gfMul = (a, b) => {
    let r = 0;
    let x = a;
    let y = b;
    while (y > 0) {
      if (y & 1) r ^= x;
      x = (x << 1) ^ (x & 0x80 ? 0x11d : 0);
      y >>= 1;
    }
    return r;
  };

  let gen = [1];
  let factor = 1;
  for (let i = 0; i < spec.ec; i += 1) {
    const siguiente = new Array(gen.length + 1).fill(0);
    for (let j = 0; j < gen.length; j += 1) {
      siguiente[j] ^= gen[j];
      siguiente[j + 1] ^= gfMul(gen[j], factor);
    }
    gen = siguiente;
    factor = gfMul(factor, 2);
  }

  const resto = new Array(spec.ec).fill(0);
  codewordsDatos.forEach((cw) => {
    const coef = cw ^ resto.shift();
    resto.push(0);
    for (let i = 0; i < spec.ec; i += 1) {
      resto[i] ^= gfMul(gen[i + 1], coef);
    }
  });

  const flujoFinal = [...codewordsDatos, ...resto];

  // 3. Construir matriz con patrones fijos (buscadores, temporización, alineación y módulo oscuro)
  const n = spec.tam;
  const matriz = Array.from({ length: n }, () => new Array(n).fill(false));
  const reservado = Array.from({ length: n }, () => new Array(n).fill(false));

  const fijarModulo = (r, c, oscuro) => {
    if (r < 0 || r >= n || c < 0 || c >= n) return;
    matriz[r][c] = Boolean(oscuro);
    reservado[r][c] = true;
  };

  const dibujarBuscador = (r0, c0) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const dentro = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const borde = r === 0 || r === 6 || c === 0 || c === 6;
        const centro = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        fijarModulo(r0 + r, c0 + c, dentro && (borde || centro));
      }
    }
  };

  dibujarBuscador(0, 0);
  dibujarBuscador(0, n - 7);
  dibujarBuscador(n - 7, 0);

  for (let i = 8; i < n - 8; i += 1) {
    fijarModulo(6, i, i % 2 === 0);
    fijarModulo(i, 6, i % 2 === 0);
  }

  if (spec.alineacion.length === 2) {
    const pos = spec.alineacion[1];
    for (let r = -2; r <= 2; r += 1) {
      for (let c = -2; c <= 2; c += 1) {
        const oscuro = Math.max(Math.abs(r), Math.abs(c)) !== 1;
        fijarModulo(pos + r, pos + c, oscuro);
      }
    }
  }

  // Reservar áreas de información de formato y módulo oscuro obligatorio
  for (let i = 0; i <= 8; i += 1) {
    if (i !== 6) {
      reservado[8][i] = true;
      reservado[i][8] = true;
    }
  }
  for (let i = n - 8; i < n; i += 1) {
    reservado[8][i] = true;
    reservado[i][8] = true;
  }
  fijarModulo(4 * spec.version + 9, 8, true);

  // 4. Colocar los bits de datos + EC en zig-zag con máscara 0 ((r + c) % 2 === 0)
  let indiceBit = 0;
  const totalBits = flujoFinal.length * 8;
  let subiendo = true;

  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col = 5;
    for (let paso = 0; paso < n; paso += 1) {
      const fila = subiendo ? n - 1 - paso : paso;
      for (let dx = 0; dx < 2; dx += 1) {
        const c = col - dx;
        if (!reservado[fila][c]) {
          let bit = 0;
          if (indiceBit < totalBits) {
            bit = (flujoFinal[indiceBit >> 3] >> (7 - (indiceBit & 7))) & 1;
            indiceBit += 1;
          }
          const mascara = (fila + c) % 2 === 0 ? 1 : 0;
          matriz[fila][c] = (bit ^ mascara) === 1;
        }
      }
    }
    subiendo = !subiendo;
  }

  // 5. Escribir información de formato para Nivel L (01) + Máscara 0 (000) -> 0x77C4
  const formatoBits = 0x77c4;
  for (let i = 0; i < 15; i += 1) {
    const bit = ((formatoBits >> i) & 1) === 1;
    // Copia horizontal/vertical superior izquierda
    if (i < 6) matriz[i][8] = bit;
    else if (i < 8) matriz[i + 1][8] = bit;
    else matriz[n - 15 + i][8] = bit;

    // Copia horizontal derecha y superior
    if (i < 8) matriz[8][n - 1 - i] = bit;
    else if (i < 9) matriz[8][15 - i] = bit;
    else matriz[8][14 - i] = bit;
  }

  return matriz;
}

/**
 * Devuelve la URL más corta y útil posible para el QR (enlace directo al plan
 * si cabe en QR versión <= 4; si no, enlace directo a la ficha o portada).
 */
function obtenerUrlCortaParaQR(pelicula) {
  const urlCompleta = construirEnlaceDirectoPlan(pelicula, false);
  if (new TextEncoder().encode(urlCompleta).length <= 78) {
    return urlCompleta;
  }
  const item = pelicula ? normalizarItemTMDB(pelicula) : null;
  if (item && item.id) {
    const tipo = item.media_type === "tv" ? "tv" : "movie";
    const urlFicha = `${URL_PUBLICA_PLAN_DIARIO}/?tipo=${tipo}&peli=${item.id}`;
    if (new TextEncoder().encode(urlFicha).length <= 78) {
      return urlFicha;
    }
  }
  return URL_PUBLICA_PLAN_DIARIO;
}

/**
 * Dibuja un código QR nítido con margen de seguridad (quiet zone) y marco sutil.
 */
function dibujarQREnCanvas(ctx, texto, x, y, tamano, paleta) {
  const matriz = generarMatrizQR(texto) || generarMatrizQR(URL_PUBLICA_PLAN_DIARIO);
  if (!matriz) return;

  // Fondo claro de alto contraste dentro de una tarjetita discreta para escaneo fiable
  trazarRectRedondeado(ctx, x, y, tamano, tamano, 12);
  ctx.fillStyle = "#fdfaf3";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = paleta.borde;
  ctx.stroke();

  const margen = Math.max(8, Math.round(tamano * 0.085));
  const areaUtil = tamano - margen * 2;
  const n = matriz.length;
  const tamModulo = areaUtil / n;

  ctx.fillStyle = "#1b1917";
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (matriz[r][c]) {
        const px = x + margen + c * tamModulo;
        const py = y + margen + r * tamModulo;
        ctx.fillRect(px, py, Math.ceil(tamModulo), Math.ceil(tamModulo));
      }
    }
  }
}

/**
 * Dibuja el póster de la película/serie en el canvas (o un cartel tipográfico indie si falla CORS).
 */
function dibujarPosterEntrada(ctx, imgPoster, normalizada, esSerie, x, y, w, h, paleta) {
  if (imgPoster) {
    ctx.save();
    trazarRectRedondeado(ctx, x, y, w, h, 16);
    ctx.clip();
    ctx.drawImage(imgPoster, x, y, w, h);
    ctx.restore();

    trazarRectRedondeado(ctx, x, y, w, h, 16);
    ctx.lineWidth = 3;
    ctx.strokeStyle = paleta.borde;
    ctx.stroke();
    return;
  }

  trazarRectRedondeado(ctx, x, y, w, h, 16);
  ctx.fillStyle = paleta.papelSecundario;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = paleta.borde;
  ctx.stroke();

  trazarRectRedondeado(ctx, x + 16, y + 16, w - 32, h - 32, 10);
  ctx.lineWidth = 2;
  ctx.strokeStyle = paleta.acento;
  ctx.stroke();

  ctx.fillStyle = paleta.acento;
  ctx.font = '700 18px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = "center";
  ctx.fillText(esSerie ? "SESIÓN DE SERIE" : "SESIÓN DE CINE", x + w / 2, y + h * 0.38);

  ctx.fillStyle = paleta.tinta;
  ctx.font = '700 32px "Fraunces", Georgia, serif';
  const lineasCartel = dividirTextoEnLineas(ctx, normalizada.title, w - 56, 4);
  lineasCartel.forEach((linea, i) => {
    ctx.fillText(linea, x + w / 2, y + h * 0.49 + i * 40);
  });
}

/**
 * Dibuja el bloque de pie de marca limpia de El Plan Diario:
 * marca editorial + enlace corto legible + código de sesión + QR discreto (o código de barras).
 */
function dibujarPieMarcaEntrada(ctx, { xContenido, wContenido, yInicio, altoPie, numeroEntrada, urlQR, incluirQR, paleta, peliculaId }) {
  // Separador superior sutil
  ctx.strokeStyle = paleta.borde;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(xContenido, yInicio);
  ctx.lineTo(xContenido + wContenido, yInicio);
  ctx.stroke();

  const tamQR = Math.min(126, altoPie - 22);
  const yContenido = yInicio + Math.round((altoPie - tamQR) / 2) + 4;

  // Bloque izquierdo: Marca limpia + URL corta legible + código de sesión
  ctx.textAlign = "left";

  ctx.fillStyle = paleta.tinta;
  ctx.font = '700 30px "Fraunces", Georgia, serif';
  ctx.fillText("El Plan Diario", xContenido, yContenido + 36);

  ctx.fillStyle = paleta.acento;
  ctx.font = '700 22px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText("el-plan-diario.netlify.app", xContenido, yContenido + 74);

  ctx.fillStyle = paleta.tintaSuave;
  ctx.font = '500 19px "DM Sans", system-ui, sans-serif';
  const textoPie = incluirQR
    ? `Escanea el QR para abrir este plan · SESIÓN #${numeroEntrada}`
    : `Tu cine según cómo te sientes hoy · SESIÓN #${numeroEntrada}`;
  ctx.fillText(textoPie, xContenido, yContenido + 108);

  // Bloque derecho: QR discreto escaneable o código de barras minimalista
  if (incluirQR) {
    const xQR = xContenido + wContenido - tamQR;
    dibujarQREnCanvas(ctx, urlQR, xQR, yContenido, tamQR, paleta);
  } else {
    const barcodeW = 240;
    const barcodeH = 54;
    const barcodeX = xContenido + wContenido - barcodeW;
    const barcodeY = yContenido + 24;
    dibujarCodigoBarras(ctx, barcodeX, barcodeY, barcodeW, barcodeH, peliculaId, paleta.tinta);

    ctx.fillStyle = paleta.tintaSuave;
    ctx.font = '600 16px "IBM Plex Mono", ui-monospace, monospace';
    ctx.textAlign = "right";
    ctx.fillText(`CÓDIGO #${numeroEntrada}`, xContenido + wContenido, barcodeY + barcodeH + 24);
  }
}

/**
 * Genera un <canvas> de «Entrada de cine» en formato:
 * - "vertical" (1080×1920, proporción 9:16 para Stories, Reels y TikTok)
 * - "cuadrado" (1080×1080, proporción 1:1 para WhatsApp, X y feed)
 * respetando Modo Día (papel crema) o Modo Cine Nocturno 35mm (carbón y ámbar).
 */
async function dibujarEntradaDeCineEnCanvas(pelicula, opciones = {}) {
  const formato = opciones.formato === "cuadrado" ? "cuadrado" : "vertical";
  const incluirQR = opciones.incluirQR !== false;
  const esCuadrado = formato === "cuadrado";

  const normalizada = normalizarItemTMDB(pelicula);
  const esSerie = normalizada.media_type === "tv";
  const esNocturno =
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme && obtenerEsquemaSistema() === "dark");

  // AQUÍ PUEDES PERSONALIZAR LOS COLORES DE LA ENTRADA DE CINE EN MODO DÍA Y NOCHE
  const paleta = esNocturno
    ? {
        papel: "#1d1a17",
        papelSecundario: "#27221d",
        tinta: "#f3ece0",
        tintaSuave: "#b5aa9d",
        borde: "#413930",
        acento: "#e0a458",
        acentoTexto: "#141210",
        tiraFondo: "#0d0c0b",
        tiraBorde: "#2e2822",
        tiraPerforacion: "#25211d",
        tiraMarca: "rgba(224, 164, 88, 0.72)",
        selloFondo: "rgba(29, 26, 23, 0.92)"
      }
    : {
        papel: "#f7f1e5",
        papelSecundario: "#efe6d6",
        tinta: "#1b1917",
        tintaSuave: "#5e564d",
        borde: "#cfc2ae",
        acento: "#b83227",
        acentoTexto: "#fdfaf3",
        tiraFondo: "#1b1917",
        tiraBorde: "#35302b",
        tiraPerforacion: "#efe6d6",
        tiraMarca: "rgba(239, 230, 214, 0.78)",
        selloFondo: "rgba(247, 241, 229, 0.94)"
      };

  const ancho = 1080;
  const alto = esCuadrado ? 1080 : 1920;
  const anchoTira = esCuadrado ? 48 : 56;
  const xPapel = anchoTira;
  const wPapel = ancho - anchoTira * 2;
  const padX = esCuadrado ? 46 : 54;
  const xContenido = xPapel + padX;
  const wContenido = wPapel - padX * 2;

  const canvas = document.createElement("canvas");
  canvas.width = ancho;
  canvas.height = alto;
  const ctx = canvas.getContext("2d");

  // 1. Fondo de papel crema (Día) o carbón 35mm (Noche)
  ctx.fillStyle = paleta.papel;
  ctx.fillRect(0, 0, ancho, alto);

  // 2. Tiras finas de película 35mm a izquierda y derecha
  dibujarTiras35mm(ctx, ancho, alto, anchoTira, paleta);

  // Marco editorial sutil interior (con margen seguro superior/inferior para Stories en vertical)
  const margenMarcoY = esCuadrado ? 22 : 52;
  const margenMarcoX = esCuadrado ? 20 : 24;
  ctx.strokeStyle = paleta.borde;
  ctx.lineWidth = 2;
  ctx.strokeRect(xPapel + margenMarcoX, margenMarcoY, wPapel - margenMarcoX * 2, alto - margenMarcoY * 2);

  // Datos compartidos del título y sesión
  const numeroEntrada = String((Math.abs(Number(normalizada.id) || 42) % 900) + 100);
  const anio = normalizada.release_date ? normalizada.release_date.slice(0, 4) : "Sin año";
  const nota =
    typeof normalizada.vote_average === "number" && normalizada.vote_average > 0
      ? `★ ${normalizada.vote_average.toFixed(1)} / 10`
      : "★ Recomendada";
  const etiquetaTipo = esSerie ? "SERIE" : "PELÍCULA";
  const textoResumen =
    normalizada.overview && normalizada.overview.trim().length > 0
      ? normalizada.overview.trim()
      : "Tu recomendación de cine elegida a medida según cómo te sientes hoy.";
  const plataformas = obtenerNombresPlataformasParaCompartir(pelicula);
  const textoPlataformas =
    plataformas.length > 0 ? plataformas.join(" · ") : "Consulta disponibilidad en la ficha";
  const urlQR = obtenerUrlCortaParaQR(pelicula);

  const urlPoster = normalizada.poster_path
    ? `${CONFIG_TMDB.urlBasePoster}${normalizada.poster_path}`
    : "";
  const imgPoster = await cargarImagenCorsParaCanvas(urlPoster);

  // 3. Cabecera de taquilla
  const yCabecera = esCuadrado ? 68 : 114;
  ctx.fillStyle = paleta.acento;
  ctx.font = esCuadrado
    ? '700 22px "IBM Plex Mono", ui-monospace, monospace'
    : '700 24px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = "left";
  ctx.fillText("EL PLAN DIARIO · ENTRADA DE CINE", xContenido, yCabecera);

  ctx.fillStyle = paleta.tintaSuave;
  ctx.textAlign = "right";
  ctx.fillText(`SESIÓN N.º ${numeroEntrada}`, xContenido + wContenido, yCabecera);

  ctx.strokeStyle = paleta.borde;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(xContenido, yCabecera + 22);
  ctx.lineTo(xContenido + wContenido, yCabecera + 22);
  ctx.stroke();

  if (esCuadrado) {
    // ================= FORMATO CUADRADO (1080×1080 · 1:1) =================
    const posterW = 246;
    const posterH = 368;
    const posterX = xContenido;
    const posterY = 114;

    dibujarPosterEntrada(ctx, imgPoster, normalizada, esSerie, posterX, posterY, posterW, posterH, paleta);
    dibujarSelloVintage(ctx, posterX + posterW - 12, posterY + posterH - 16, 44, paleta);

    const colDerX = posterX + posterW + 38;
    const colDerW = xContenido + wContenido - colDerX;

    ctx.textAlign = "left";
    ctx.fillStyle = paleta.acento;
    ctx.font = '700 19px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText(esSerie ? "FESTIVAL EN CASA · SERIE" : "FESTIVAL EN CASA · 35MM", colDerX, posterY + 26);

    ctx.fillStyle = paleta.tinta;
    ctx.font = '700 42px "Fraunces", Georgia, serif';
    const lineasTitulo = dividirTextoEnLineas(ctx, normalizada.title, colDerW, 3);
    lineasTitulo.forEach((linea, idx) => {
      ctx.fillText(linea, colDerX, posterY + 76 + idx * 48);
    });

    const yPostTitulo = posterY + 76 + (lineasTitulo.length - 1) * 48 + 20;
    ctx.strokeStyle = paleta.acento;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(colDerX, yPostTitulo);
    ctx.lineTo(colDerX + 72, yPostTitulo);
    ctx.stroke();

    // Mini tabla de 3 columnas compacta bajo el título
    const yMiniTabla = yPostTitulo + 22;
    const hMiniTabla = 66;
    const miniColW = colDerW / 3;
    ctx.strokeStyle = paleta.borde;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(colDerX, yMiniTabla, colDerW, hMiniTabla);
    ctx.beginPath();
    ctx.moveTo(colDerX + miniColW, yMiniTabla);
    ctx.lineTo(colDerX + miniColW, yMiniTabla + hMiniTabla);
    ctx.moveTo(colDerX + miniColW * 2, yMiniTabla);
    ctx.lineTo(colDerX + miniColW * 2, yMiniTabla + hMiniTabla);
    ctx.stroke();

    const colsMini = [
      { etiqueta: "FORMATO", valor: etiquetaTipo },
      { etiqueta: "AÑO", valor: anio },
      { etiqueta: "NOTA", valor: nota.replace(" / 10", "") }
    ];
    ctx.textAlign = "center";
    colsMini.forEach((col, i) => {
      const cx = colDerX + miniColW * i + miniColW / 2;
      ctx.fillStyle = paleta.tintaSuave;
      ctx.font = '600 14px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillText(col.etiqueta, cx, yMiniTabla + 24);
      ctx.fillStyle = paleta.tinta;
      ctx.font = '700 20px "DM Sans", system-ui, sans-serif';
      ctx.fillText(col.valor, cx, yMiniTabla + 52);
    });

    // Breve sinopsis si cabe dentro de la altura del póster
    const ySinopsis = yMiniTabla + hMiniTabla + 30;
    const espacioSinopsis = posterY + posterH - ySinopsis;
    if (espacioSinopsis >= 24) {
      const maxLineasSinopsis = espacioSinopsis >= 58 ? 2 : 1;
      ctx.textAlign = "left";
      ctx.fillStyle = paleta.tintaSuave;
      ctx.font = '400 20px "DM Sans", system-ui, sans-serif';
      const lineasResumen = dividirTextoEnLineas(ctx, textoResumen, colDerW, maxLineasSinopsis);
      lineasResumen.forEach((linea, i) => {
        ctx.fillText(linea, colDerX, ySinopsis + i * 28);
      });
    }

    // Línea perforada con muescas laterales
    const yPerforacion = 524;
    const radioMuesca = 22;
    ctx.save();
    ctx.setLineDash([11, 9]);
    ctx.strokeStyle = paleta.borde;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(xPapel + 32, yPerforacion);
    ctx.lineTo(xPapel + wPapel - 32, yPerforacion);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = paleta.tiraFondo;
    ctx.beginPath();
    ctx.arc(xPapel, yPerforacion, radioMuesca, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(xPapel + wPapel, yPerforacion, radioMuesca, Math.PI / 2, (Math.PI * 3) / 2);
    ctx.fill();

    // Talón: Puente Emocional + Dónde verla (centrado verticalmente entre la perforación y el pie)
    const tienePuenteCuadrado =
      (estado.modoPareja && hayPlanActivo()) ||
      Boolean(
        estado.actual &&
          estado.destino &&
          EMOCIONES_ACTUALES[estado.actual] &&
          DESTINOS_EMOCIONALES[estado.destino]
      );
    let yTalon = tienePuenteCuadrado ? yPerforacion + 56 : yPerforacion + 128;
    ctx.textAlign = "center";

    if (estado.modoPareja && hayPlanActivo()) {
      const recetaDoble = construirRecetaPareja(estado.pareja.p1, estado.pareja.p2);
      ctx.fillStyle = paleta.tintaSuave;
      ctx.font = '600 19px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillText("PLAN PARA 2 · PUNTO MEDIO", ancho / 2, yTalon);

      const textoPuente = recetaDoble.titulo;
      ctx.font = '700 28px "DM Sans", system-ui, sans-serif';
      const pillW = Math.min(wContenido - 40, ctx.measureText(textoPuente).width + 68);
      const pillH = 56;
      const pillX = (ancho - pillW) / 2;
      const pillY = yTalon + 16;

      trazarRectRedondeado(ctx, pillX, pillY, pillW, pillH, 999);
      ctx.fillStyle = paleta.acento;
      ctx.fill();
      ctx.fillStyle = paleta.acentoTexto;
      ctx.fillText(textoPuente, ancho / 2, pillY + 38);
      yTalon = pillY + pillH + 46;
    } else if (
      estado.actual &&
      estado.destino &&
      EMOCIONES_ACTUALES[estado.actual] &&
      DESTINOS_EMOCIONALES[estado.destino]
    ) {
      const origen = EMOCIONES_ACTUALES[estado.actual].nombre;
      const destino = DESTINOS_EMOCIONALES[estado.destino].nombre;

      ctx.fillStyle = paleta.tintaSuave;
      ctx.font = '600 19px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillText("PUENTE EMOCIONAL DE HOY", ancho / 2, yTalon);

      const textoPuente = `${origen}  ➔  ${destino}`;
      ctx.font = '700 30px "DM Sans", system-ui, sans-serif';
      const pillW = Math.min(wContenido - 40, ctx.measureText(textoPuente).width + 68);
      const pillH = 56;
      const pillX = (ancho - pillW) / 2;
      const pillY = yTalon + 16;

      trazarRectRedondeado(ctx, pillX, pillY, pillW, pillH, 999);
      ctx.fillStyle = paleta.acento;
      ctx.fill();
      ctx.fillStyle = paleta.acentoTexto;
      ctx.fillText(textoPuente, ancho / 2, pillY + 38);
      yTalon = pillY + pillH + 46;
    } else {
      yTalon += 14;
    }

    ctx.fillStyle = paleta.tintaSuave;
    ctx.font = '600 19px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText("DÓNDE VERLA", ancho / 2, yTalon);

    ctx.fillStyle = paleta.tinta;
    ctx.font = '600 26px "DM Sans", system-ui, sans-serif';
    const lineasPlat = dividirTextoEnLineas(ctx, textoPlataformas, wContenido - 36, 2);
    lineasPlat.forEach((linea, i) => {
      ctx.fillText(linea, ancho / 2, yTalon + 36 + i * 34);
    });

    // Pie de marca limpia + enlace + QR discreto
    dibujarPieMarcaEntrada(ctx, {
      xContenido,
      wContenido,
      yInicio: 866,
      altoPie: 164,
      numeroEntrada,
      urlQR,
      incluirQR,
      paleta,
      peliculaId: normalizada.id
    });
  } else {
    // ================= FORMATO VERTICAL (1080×1920 · 9:16 STORIES/REELS) =================
    const posterW = 420;
    const posterH = 626;
    const posterX = Math.round((ancho - posterW) / 2);
    const posterY = 176;

    dibujarPosterEntrada(ctx, imgPoster, normalizada, esSerie, posterX, posterY, posterW, posterH, paleta);
    dibujarSelloVintage(ctx, posterX + posterW - 14, posterY + posterH - 18, 56, paleta);

    // Bloque tipográfico centrado bajo el póster
    ctx.textAlign = "center";
    ctx.fillStyle = paleta.acento;
    ctx.font = '700 22px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText(
      esSerie ? "FESTIVAL EN CASA · SERIE" : "FESTIVAL EN CASA · 35MM",
      ancho / 2,
      posterY + posterH + 54
    );

    ctx.fillStyle = paleta.tinta;
    ctx.font = '700 54px "Fraunces", Georgia, serif';
    const lineasTitulo = dividirTextoEnLineas(ctx, normalizada.title, wContenido - 20, 2);
    const yTituloBase = posterY + posterH + 116;
    lineasTitulo.forEach((linea, idx) => {
      ctx.fillText(linea, ancho / 2, yTituloBase + idx * 64);
    });

    const yPostTitulo = yTituloBase + (lineasTitulo.length - 1) * 64 + 26;
    ctx.strokeStyle = paleta.acento;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ancho / 2 - 48, yPostTitulo);
    ctx.lineTo(ancho / 2 + 48, yPostTitulo);
    ctx.stroke();

    ctx.fillStyle = paleta.tintaSuave;
    ctx.font = '400 25px "DM Sans", system-ui, sans-serif';
    const lineasResumen = dividirTextoEnLineas(ctx, textoResumen, wContenido - 32, 3);
    lineasResumen.forEach((linea, i) => {
      ctx.fillText(linea, ancho / 2, yPostTitulo + 44 + i * 34);
    });

    // Tabla de taquilla en 3 columnas (FORMATO | AÑO | NOTA)
    const yTabla = 1178;
    const hTabla = 116;
    const colW = wContenido / 3;

    ctx.strokeStyle = paleta.borde;
    ctx.lineWidth = 2;
    ctx.strokeRect(xContenido, yTabla, wContenido, hTabla);
    ctx.beginPath();
    ctx.moveTo(xContenido + colW, yTabla);
    ctx.lineTo(xContenido + colW, yTabla + hTabla);
    ctx.moveTo(xContenido + colW * 2, yTabla);
    ctx.lineTo(xContenido + colW * 2, yTabla + hTabla);
    ctx.stroke();

    const columnas = [
      { etiqueta: "FORMATO", valor: etiquetaTipo },
      { etiqueta: "AÑO", valor: anio },
      { etiqueta: "NOTA", valor: nota }
    ];

    ctx.textAlign = "center";
    columnas.forEach((col, i) => {
      const cx = xContenido + colW * i + colW / 2;
      ctx.fillStyle = paleta.tintaSuave;
      ctx.font = '600 20px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillText(col.etiqueta, cx, yTabla + 42);

      ctx.fillStyle = paleta.tinta;
      ctx.font = '700 30px "DM Sans", system-ui, sans-serif';
      ctx.fillText(col.valor, cx, yTabla + 88);
    });

    // Línea de corte perforada con muescas laterales
    const yPerforacion = 1344;
    const radioMuesca = 26;

    ctx.save();
    ctx.setLineDash([12, 10]);
    ctx.strokeStyle = paleta.borde;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(xPapel + 36, yPerforacion);
    ctx.lineTo(xPapel + wPapel - 36, yPerforacion);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = paleta.tiraFondo;
    ctx.beginPath();
    ctx.arc(xPapel, yPerforacion, radioMuesca, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(xPapel + wPapel, yPerforacion, radioMuesca, Math.PI / 2, (Math.PI * 3) / 2);
    ctx.fill();

    // Talón inferior: Puente Emocional + Dónde verla
    let yTalon = yPerforacion + 62;
    ctx.textAlign = "center";

    if (estado.modoPareja && hayPlanActivo()) {
      const recetaDoble = construirRecetaPareja(estado.pareja.p1, estado.pareja.p2);
      ctx.fillStyle = paleta.tintaSuave;
      ctx.font = '600 22px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillText("PLAN PARA 2 · PUNTO MEDIO", ancho / 2, yTalon);

      const textoPuente = recetaDoble.titulo;
      ctx.font = '700 32px "DM Sans", system-ui, sans-serif';
      const pillW = Math.min(wContenido - 40, ctx.measureText(textoPuente).width + 76);
      const pillH = 66;
      const pillX = (ancho - pillW) / 2;
      const pillY = yTalon + 20;

      trazarRectRedondeado(ctx, pillX, pillY, pillW, pillH, 999);
      ctx.fillStyle = paleta.acento;
      ctx.fill();
      ctx.fillStyle = paleta.acentoTexto;
      ctx.fillText(textoPuente, ancho / 2, pillY + 44);
      yTalon = pillY + pillH + 54;
    } else if (
      estado.actual &&
      estado.destino &&
      EMOCIONES_ACTUALES[estado.actual] &&
      DESTINOS_EMOCIONALES[estado.destino]
    ) {
      const origen = EMOCIONES_ACTUALES[estado.actual].nombre;
      const destino = DESTINOS_EMOCIONALES[estado.destino].nombre;

      ctx.fillStyle = paleta.tintaSuave;
      ctx.font = '600 22px "IBM Plex Mono", ui-monospace, monospace';
      ctx.fillText("PUENTE EMOCIONAL DE HOY", ancho / 2, yTalon);

      const textoPuente = `${origen}  ➔  ${destino}`;
      ctx.font = '700 34px "DM Sans", system-ui, sans-serif';
      const pillW = Math.min(wContenido - 40, ctx.measureText(textoPuente).width + 76);
      const pillH = 66;
      const pillX = (ancho - pillW) / 2;
      const pillY = yTalon + 20;

      trazarRectRedondeado(ctx, pillX, pillY, pillW, pillH, 999);
      ctx.fillStyle = paleta.acento;
      ctx.fill();
      ctx.fillStyle = paleta.acentoTexto;
      ctx.fillText(textoPuente, ancho / 2, pillY + 44);
      yTalon = pillY + pillH + 54;
    } else {
      yTalon += 18;
    }

    ctx.fillStyle = paleta.tintaSuave;
    ctx.font = '600 22px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillText("DÓNDE VERLA", ancho / 2, yTalon);

    ctx.fillStyle = paleta.tinta;
    ctx.font = '600 30px "DM Sans", system-ui, sans-serif';
    const lineasPlat = dividirTextoEnLineas(ctx, textoPlataformas, wContenido - 40, 2);
    lineasPlat.forEach((linea, i) => {
      ctx.fillText(linea, ancho / 2, yTalon + 42 + i * 38);
    });

    // Pie de marca limpia + enlace + QR discreto (respetando zona segura inferior de Stories)
    dibujarPieMarcaEntrada(ctx, {
      xContenido,
      wContenido,
      yInicio: 1676,
      altoPie: 168,
      numeroEntrada,
      urlQR,
      incluirQR,
      paleta,
      peliculaId: normalizada.id
    });
  }

  return canvas;
}

/**
 * Convierte el canvas en PNG (Vertical 1080×1920 o Cuadrado 1080×1080)
 * y lo comparte en móviles compatibles o lo descarga directamente.
 */
async function generarYCompartirEntradaCine(formato = "vertical") {
  const actual = estado.peliculaModalActual;
  if (!actual || !actual.id || generandoEntradaCine) return;

  const formatoElegido = formato === "cuadrado" ? "cuadrado" : "vertical";
  const incluirQR = checkboxQrEntrada ? checkboxQrEntrada.checked : true;
  const etiquetaFormato = formatoElegido === "cuadrado" ? "cuadrada" : "vertical";

  // Cerramos el panel selector devolviendo el foco al botón disparador
  cerrarPanelFormatoEntrada(true);

  registrarEvento("descargar-entrada", `${formatoElegido}:${actual.media_type || "movie"}:${actual.id}`);
  generandoEntradaCine = true;
  if (botonEntradaDialog) {
    botonEntradaDialog.setAttribute("data-generating", "");
    botonEntradaDialog.textContent = "⏳ Creando entrada...";
  }

  try {
    const canvas = await dibujarEntradaDeCineEnCanvas(actual, {
      formato: formatoElegido,
      incluirQR
    });
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) throw new Error("NO_BLOB");

    const normalizada = normalizarItemTMDB(actual);
    const slug = (normalizada.title || "plan")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40);
    const nombreArchivo = `entrada-el-plan-diario-${formatoElegido}-${slug || "hoy"}.png`;
    const archivo = new File([blob], nombreArchivo, { type: "image/png" });

    // 1. Si el dispositivo soporta compartir imágenes (móviles Android/iOS)
    if (
      typeof navigator.share === "function" &&
      typeof navigator.canShare === "function" &&
      navigator.canShare({ files: [archivo] })
    ) {
      try {
        await navigator.share({
          files: [archivo],
          title: `${normalizada.title} — El Plan Diario`,
          text: `Mi entrada de cine para hoy: ${normalizada.title}`
        });
        mostrarFeedbackBotonEntrada(
          true,
          `✅ ¡Entrada ${etiquetaFormato} compartida!`,
          `Imagen de entrada de cine ${etiquetaFormato} compartida.`
        );
        return;
      } catch (error) {
        if (error && error.name === "AbortError") {
          restablecerBotonEntrada();
          return;
        }
        // Si falló el compartido nativo, continuamos con descarga directa
      }
    }

    // 2. Descarga directa en escritorio o navegadores sin Web Share de archivos
    const urlDescarga = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = urlDescarga;
    enlace.download = nombreArchivo;
    document.body.append(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(urlDescarga), 4000);

    mostrarFeedbackBotonEntrada(
      true,
      `✅ ¡Entrada ${etiquetaFormato} guardada!`,
      `Imagen de entrada de cine ${etiquetaFormato} descargada en tu dispositivo.`
    );
  } catch {
    mostrarFeedbackBotonEntrada(
      false,
      "⚠️ Error al crear",
      "No se pudo generar la imagen de la entrada de cine."
    );
  } finally {
    generandoEntradaCine = false;
  }
}

/* Conectamos los botones de formato (Vertical 9:16 y Cuadrado 1:1) dentro del popover (Fase 31) */
botonesFormatoEntrada.forEach((btn) => {
  btn.addEventListener("click", () => {
    const formato = btn.dataset.ticketFormat || "vertical";
    generarYCompartirEntradaCine(formato);
  });
});

/* Escuchamos el selector rápido Películas | Series | Todo (Fase 7) */
radiosTipoContenido.forEach((radio) => {
  radio.addEventListener("change", () => {
    estado.tipoContenido = radio.value;
    actualizarTextosPorFormato();
    sincronizarUrlActual();
    if (hayPlanActivo() && estado.recetaVisible) {
      estado.recetaActual = construirRecetaActiva();
      pintarReceta(estado.recetaActual);
    }
    const etiquetaToast =
      radio.value === "tv"
        ? "📺 Modo Series activado"
        : radio.value === "all"
          ? "✨ Modo Películas y Series activado"
          : "🎬 Modo Películas activado";
    mostrarToast(etiquetaToast);
  });
});

/* Escuchamos los filtros rápidos opcionales (sin auto-enviar la búsqueda) */
radiosFiltroTiempo.forEach((radio) => {
  radio.addEventListener("change", () => {
    estado.filtros.tiempo = radio.value;
    aplicarCambioFiltroMagico();
  });
});

radiosFiltroEnergia.forEach((radio) => {
  radio.addEventListener("change", () => {
    estado.filtros.energia = radio.value;
    aplicarCambioFiltroMagico();
  });
});

radiosFiltroCompania.forEach((radio) => {
  radio.addEventListener("change", () => {
    estado.filtros.compania = radio.value;
    aplicarCambioFiltroMagico();
  });
});

/* Escuchamos el selector de época y el interruptor de joyas ocultas (Fase 30) */
radiosFiltroEpoca.forEach((radio) => {
  radio.addEventListener("change", () => {
    estado.filtros.epoca = radio.value;
    aplicarCambioFiltroMagico();
  });
});

if (switchJoyasOcultas) {
  switchJoyasOcultas.addEventListener("change", () => {
    estado.filtros.joyasOcultas = switchJoyasOcultas.checked;
    aplicarCambioFiltroMagico();
  });
}

/* Escuchamos el selector de país y los chips de plataformas (Fase 19) */
if (selectPaisStreaming) {
  selectPaisStreaming.addEventListener("change", () => {
    const codigoPais = selectPaisStreaming.value;
    if (!PAISES_STREAMING[codigoPais]) return;
    estado.filtros.pais = codigoPais;
    CONFIG_TMDB.paisStreaming = codigoPais;
    CONFIG_TMDB.nombrePaisStreaming = PAISES_STREAMING[codigoPais];
    guardarPreferenciasStreaming();
    aplicarCambioFiltroMagico();
    mostrarToast(`🌍 País de streaming: ${CONFIG_TMDB.nombrePaisStreaming}`);
  });
}

checkboxesPlataformas.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    estado.filtros.plataformas = Array.from(checkboxesPlataformas)
      .filter((input) => input.checked)
      .map((input) => input.value);
    guardarPreferenciasStreaming();
    aplicarCambioFiltroMagico();
  });
});

botonLimpiarFiltros.addEventListener("click", () => {
  limpiarFiltrosMagicos();
});

/* Respaldo para abrir Mi Botiquín si el navegador aún no soporta commandfor/command */
botonNavBotiquin.addEventListener("click", () => {
  if (dialogBotiquin && !dialogBotiquin.open) {
    dialogBotiquin.showModal();
  }
});

/* Fase 32: Pestañas de filtro rápido dentro de Mi Botiquín (Todo / Películas / Series) */
botonesPestanaBotiquin.forEach((tab, indice) => {
  tab.addEventListener("click", () => {
    seleccionarFiltroBotiquin(tab.dataset.botiquinFilter || "all", true);
  });

  // Selección que sigue al foco al moverse con flechas (patrón WAI-ARIA tabs + focusgroup)
  tab.addEventListener("focus", () => {
    const filtroTab = tab.dataset.botiquinFilter || "all";
    if (filtroTab !== filtroActivoBotiquin) {
      seleccionarFiltroBotiquin(filtroTab, true);
    }
  });

  // Respaldo de teclado si el polyfill de focusgroup aún no ha cargado
  tab.addEventListener("keydown", (evento) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(evento.key)) return;
    evento.preventDefault();
    let siguienteIndice = indice;
    if (evento.key === "ArrowRight") {
      siguienteIndice = (indice + 1) % botonesPestanaBotiquin.length;
    } else if (evento.key === "ArrowLeft") {
      siguienteIndice = (indice - 1 + botonesPestanaBotiquin.length) % botonesPestanaBotiquin.length;
    } else if (evento.key === "Home") {
      siguienteIndice = 0;
    } else if (evento.key === "End") {
      siguienteIndice = botonesPestanaBotiquin.length - 1;
    }
    botonesPestanaBotiquin[siguienteIndice]?.focus();
  });
});

if (botonResetFiltroBotiquin) {
  botonResetFiltroBotiquin.addEventListener("click", () => {
    seleccionarFiltroBotiquin("all", true);
    document.getElementById("botiquin-tab-all")?.focus();
  });
}

if (botonExportarBotiquin) {
  botonExportarBotiquin.addEventListener("click", () => {
    exportarRespaldoBotiquin();
  });
}

if (botonImportarBotiquin && inputImportarBotiquin) {
  botonImportarBotiquin.addEventListener("click", () => {
    inputImportarBotiquin.click();
  });

  inputImportarBotiquin.addEventListener("change", () => {
    const archivo = inputImportarBotiquin.files && inputImportarBotiquin.files[0];
    if (archivo) {
      importarRespaldoBotiquin(archivo);
    }
  });
}

if (botonCompartirBotiquin) {
  botonCompartirBotiquin.addEventListener("click", () => {
    compartirListaBotiquin();
  });
}

if (botonGuardarCompartidos) {
  botonGuardarCompartidos.addEventListener("click", () => {
    guardarTodosCompartidosEnBotiquin();
  });
}

if (botonSalirCompartidos) {
  botonSalirCompartidos.addEventListener("click", () => {
    salirListaCompartidaBotiquin();
  });
}

if (dialogBotiquin) {
  dialogBotiquin.addEventListener("close", () => {
    if (listaCompartidaBotiquin) {
      salirListaCompartidaBotiquin();
    }
  });
}

botonVaciarBotiquin.addEventListener("click", () => {
  const anteriores = obtenerBotiquin();
  if (anteriores.length === 0) return;

  guardarBotiquin([]);
  anteriores.forEach((p) => sincronizarBotonesFavorito(obtenerClaveItem(p)));
  renderizarBotiquin();

  // Toast con botón «Deshacer» para recuperar Mi Botiquín si se pulsó sin querer
  mostrarToast("🧹 Se ha vaciado Mi Botiquín.", {
    accionTexto: "↩️ Deshacer",
    alPulsarAccion: () => {
      guardarBotiquin(anteriores);
      anteriores.forEach((p) => sincronizarBotonesFavorito(obtenerClaveItem(p)));
      renderizarBotiquin();
      mostrarToast("💖 ¡Botiquín restaurado!");
    },
  });
});

/* Al cerrar el <dialog>, detenemos el vídeo de YouTube y reiniciamos returnValue */
dialogDetalle.addEventListener("close", () => {
  trailerDialog.replaceChildren();
  estado.cargandoDetalleId = null;
  estado.peliculaModalActual = null;
  restablecerBotonCompartir();
  restablecerBotonEntrada();
  sincronizarUrlActual();
  dialogDetalle.returnValue = "";
});

/* Respaldo de cierre al hacer clic fuera para navegadores que aún no soporten closedby="any" (ej. Safari) */
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const fueraDelDialogo = (evento, dialogo) => {
    const rect = dialogo.getBoundingClientRect();
    return (
      evento.clientX < rect.left ||
      evento.clientX > rect.right ||
      evento.clientY < rect.top ||
      evento.clientY > rect.bottom
    );
  };

  [dialogDetalle, dialogFiltros, dialogBotiquin].forEach((dialogo) => {
    if (!dialogo) return;
    let pulsoFuera = false;
    dialogo.addEventListener("pointerdown", (evento) => {
      pulsoFuera = fueraDelDialogo(evento, dialogo);
    });
    dialogo.addEventListener("pointerup", (evento) => {
      if (pulsoFuera && fueraDelDialogo(evento, dialogo)) {
        dialogo.close();
      }
    });
  });
}

botonGuardarLlave.addEventListener("click", () => {
  guardarLlaveDesdeInput();
});

inputLlaveTmdb.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    // Evita enviar antes de tiempo si el usuario está componiendo texto con un IME
    if (evento.isComposing || evento.keyCode === 229) {
      return;
    }
    guardarLlaveDesdeInput();
  }
});

botonVisibilidadLlave.addEventListener("click", () => {
  const esOculta = inputLlaveTmdb.type === "password";
  inputLlaveTmdb.type = esOculta ? "text" : "password";
  botonVisibilidadLlave.textContent = esOculta ? "Ocultar" : "Mostrar";
});

botonAlternarFormularioLlave.addEventListener("click", () => {
  const estabaOculto = formularioLlaveTmdb.hidden;
  formularioLlaveTmdb.hidden = !estabaOculto;
  botonAlternarFormularioLlave.textContent = estabaOculto ? "Ocultar" : "Cambiar llave";
  if (estabaOculto) {
    inputLlaveTmdb.focus();
  }
});

botonBorrarLlave.addEventListener("click", () => {
  try {
    localStorage.removeItem(CONFIG_TMDB.claveStorage);
  } catch {
    // Ignorar error si localStorage está restringido
  }
  CONFIG_TMDB.llavePorDefecto = "";
  inputLlaveTmdb.value = "";
  avisoFase3.textContent = "🗑️ Se ha borrado la API Key activa en esta sesión.";
  avisoFase3.hidden = false;
  seccionPeliculas.hidden = true;
  actualizarEstadoVisualLlave(true);
});

inputNotaMinima.addEventListener("input", () => {
  if (!estado.recetaActual) return;

  const nuevaNota = Number(inputNotaMinima.value);
  estado.notaMinimaPersonalizada = nuevaNota;
  estado.recetaActual.notaMinima = nuevaNota;
  estado.recetaActual.parametrosTMDB.vote_average_gte = nuevaNota;
  if (estado.recetaActual.parametrosTMDBTv) {
    estado.recetaActual.parametrosTMDBTv.vote_average_gte = nuevaNota;
  }

  actualizarVistaNota(
    nuevaNota,
    estado.recetaActual.notaSugerida,
    estado.tipoContenido === "tv"
      ? estado.recetaActual.parametrosTMDBTv.vote_count_gte
      : estado.recetaActual.parametrosTMDB.vote_count_gte
  );
  avisoFase3.hidden = true;
});

botonRestaurarNota.addEventListener("click", () => {
  if (!estado.recetaActual) return;

  estado.notaMinimaPersonalizada = null;
  const sugerida = estado.recetaActual.notaSugerida;
  estado.recetaActual.notaMinima = sugerida;
  estado.recetaActual.parametrosTMDB.vote_average_gte = sugerida;
  if (estado.recetaActual.parametrosTMDBTv) {
    estado.recetaActual.parametrosTMDBTv.vote_average_gte = sugerida;
  }

  actualizarVistaNota(
    sugerida,
    sugerida,
    estado.tipoContenido === "tv"
      ? estado.recetaActual.parametrosTMDBTv.vote_count_gte
      : estado.recetaActual.parametrosTMDB.vote_count_gte
  );
  avisoFase3.hidden = true;
});

botonCambiarEmociones.addEventListener("click", () => {
  pasoActualSeccion.scrollIntoView({ behavior: comportamientoScroll(), block: "start" });
});

botonReiniciar.addEventListener("click", () => {
  estado.actual = null;
  estado.destino = null;
  estado.pareja.p1 = { actual: null, destino: null };
  estado.pareja.p2 = { actual: null, destino: null };
  estado.personaActiva = 1;
  estado.notaMinimaPersonalizada = null;
  limpiarFiltrosMagicos();
  actualizarBotones(botonesActual, "current", null);
  actualizarBotones(botonesDestino, "target", null);
  actualizarResumen();
});

botonLimpiarVistas.addEventListener("click", () => {
  const anteriores = obtenerPeliculasVistas();
  if (anteriores.length === 0) return;

  guardarPeliculasVistas([]);
  renderizarCarteleraFiltrada();

  // Toast con botón «Deshacer» para recuperar los títulos vistos si se pulsó sin querer
  mostrarToast("👁️ Se han restaurado todos los títulos vistos.", {
    accionTexto: "↩️ Deshacer",
    alPulsarAccion: () => {
      guardarPeliculasVistas(anteriores);
      renderizarCarteleraFiltrada();
      mostrarToast("👁️ Lista de títulos vistos recuperada.");
    },
  });
});

/* ==========================================================================
   MODO CINE NOCTURNO (FASE 6 — RESPETA EL SISTEMA Y GUARDA EN localStorage)
   ========================================================================== */
const CLAVE_COLOR_SCHEME = "color-scheme";
const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
const metaThemeColor = document.getElementById("meta-theme-color");
const botonTemaNocturno = document.getElementById("theme-toggle-btn");

function obtenerEsquemaSistema() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function obtenerEsquemaGuardado() {
  try {
    const valor = localStorage.getItem(CLAVE_COLOR_SCHEME);
    return valor === "dark" || valor === "light" ? valor : null;
  } catch {
    return null;
  }
}

function aplicarEsquemaColor(valorGuardado) {
  const esquemaEfectivo = valorGuardado ?? obtenerEsquemaSistema();
  if (metaColorScheme) {
    metaColorScheme.content = valorGuardado ?? "light dark";
  }
  if (valorGuardado === "dark" || valorGuardado === "light") {
    document.documentElement.dataset.theme = valorGuardado;
  } else {
    delete document.documentElement.dataset.theme;
  }
  if (metaThemeColor) {
    metaThemeColor.content = esquemaEfectivo === "dark" ? "#141210" : "#f4efe4";
  }
}

if (botonTemaNocturno) {
  botonTemaNocturno.addEventListener("click", () => {
    const sistema = obtenerEsquemaSistema();
    const actual = obtenerEsquemaGuardado() ?? sistema;
    const objetivo = actual === "dark" ? "light" : "dark";

    if (objetivo !== sistema) {
      try {
        localStorage.setItem(CLAVE_COLOR_SCHEME, objetivo);
      } catch {
        // Aunque localStorage esté bloqueado, aplicamos el tema en la sesión actual
      }
      aplicarEsquemaColor(objetivo);
    } else {
      try {
        localStorage.removeItem(CLAVE_COLOR_SCHEME);
      } catch {
        // Ignorar si localStorage no está disponible
      }
      aplicarEsquemaColor(null);
    }

    mostrarToast(
      objetivo === "dark"
        ? "🌙 Modo Cine Nocturno activado"
        : "☀️ Modo día activado"
    );
  });
}

/* Mantiene sincronizado el modo día/noche si lo cambias en otra pestaña */
window.addEventListener("storage", (evento) => {
  if (evento.key === CLAVE_COLOR_SCHEME) {
    aplicarEsquemaColor(obtenerEsquemaGuardado());
  }
});

/* ==========================================================================
   BOTÓN «🎲 SORPRÉNDEME HOY» EN 1 CLIC (FASE 15)
   ==========================================================================
   AQUÍ PUEDES AÑADIR O QUITAR PUENTES EMOCIONALES PARA EL BOTÓN SORPRESA.
   Cada pareja combina una emoción actual (Paso 1) con un destino (Paso 2).
   ========================================================================== */
const PUENTES_SORPRESA_ACOGEDORES = [
  { actual: "agotado", destino: "abrazo" },
  { actual: "agotado", destino: "reir" },
  { actual: "estresado", destino: "reir" },
  { actual: "estresado", destino: "abrazo" },
  { actual: "melancolico", destino: "abrazo" },
  { actual: "aburrido", destino: "aventura" },
  { actual: "feliz", destino: "reir" },
  { actual: "curioso", destino: "inspiracion" },
  { actual: "curioso", destino: "misterio" },
  { actual: "agotado", destino: "inspiracion" }
];

const botonSorprendemeHoy = document.getElementById("surprise-today-btn");

async function activarPlanSorpresaHoy() {
  if (estado.buscandoPeliculas) return;

  // Evitamos repetir exactamente el mismo puente si ya había uno seleccionado
  const opcionesDisponibles = PUENTES_SORPRESA_ACOGEDORES.filter(
    (p) => p.actual !== estado.actual || p.destino !== estado.destino
  );
  const pool = opcionesDisponibles.length > 0 ? opcionesDisponibles : PUENTES_SORPRESA_ACOGEDORES;
  const elegido = pool[Math.floor(Math.random() * pool.length)];

  estado.modoPareja = false;
  estado.actual = elegido.actual;
  estado.destino = elegido.destino;
  estado.notaMinimaPersonalizada = null;
  registrarEvento("sorprendeme-hoy", `${elegido.actual}->${elegido.destino}`);

  actualizarBotones(botonesActual, "current", estado.actual);
  actualizarBotones(botonesDestino, "target", estado.destino);
  actualizarResumen();

  // Desplegamos también la Receta Emocional automáticamente para que funcione en 1 solo clic
  estado.recetaActual = construirReceta(estado.actual, estado.destino);
  pintarReceta(estado.recetaActual);
  estado.recetaVisible = true;
  botonSiguienteFase.setAttribute("aria-expanded", "true");
  showElement(tarjetaReceta);

  const actualInfo = EMOCIONES_ACTUALES[estado.actual];
  const destinoInfo = DESTINOS_EMOCIONALES[estado.destino];
  if (actualInfo && destinoInfo) {
    mostrarToast(
      `🎲 Plan sorpresa: ${actualInfo.emoji} ${actualInfo.nombre} ➔ ${destinoInfo.emoji} ${destinoInfo.nombre}`
    );
  }

  const etiquetaBoton = botonSorprendemeHoy
    ? botonSorprendemeHoy.querySelector(".surprise-label")
    : null;
  const textoOriginal = etiquetaBoton ? etiquetaBoton.textContent : "Sorpréndeme hoy";

  if (botonSorprendemeHoy) {
    botonSorprendemeHoy.disabled = true;
    if (etiquetaBoton) {
      etiquetaBoton.textContent = "Preparando tu sorpresa...";
    }
  }

  try {
    await buscarPeliculasEnTMDB(1);

    // Opción B: si cargaron títulos en la cartelera, abrimos directamente 1 al azar listo para ver
    const vistasClaves = new Set(obtenerPeliculasVistas().map((p) => obtenerClaveItem(p)));
    const candidatas = (estado.peliculasCandidatas || []).filter(
      (item) => !vistasClaves.has(obtenerClaveItem(item))
    );

    if (candidatas.length > 0) {
      const recomendacionAzar = candidatas[Math.floor(Math.random() * candidatas.length)];
      abrirDetallesPelicula(recomendacionAzar);
    }
  } finally {
    if (botonSorprendemeHoy) {
      botonSorprendemeHoy.disabled = false;
      if (etiquetaBoton) {
        etiquetaBoton.textContent = textoOriginal;
      }
    }
  }
}

if (botonSorprendemeHoy) {
  botonSorprendemeHoy.addEventListener("click", activarPlanSorpresaHoy);
}

/**
 * Activa un puente emocional directamente desde los atajos rápidos de portada (Fase 24)
 * o desde los enlaces rápidos del pie de página (Fase 21).
 */
async function activarAccesoRapidoEmocion(de, a) {
  if (!Object.hasOwn(EMOCIONES_ACTUALES, de) || !Object.hasOwn(DESTINOS_EMOCIONALES, a)) return;

  estado.modoPareja = false;
  estado.actual = de;
  estado.destino = a;
  estado.notaMinimaPersonalizada = null;

  actualizarBotones(botonesActual, "current", estado.actual);
  actualizarBotones(botonesDestino, "target", estado.destino);
  actualizarResumen();

  estado.recetaActual = construirReceta(estado.actual, estado.destino);
  pintarReceta(estado.recetaActual);
  estado.recetaVisible = true;
  botonSiguienteFase.setAttribute("aria-expanded", "true");
  showElement(tarjetaReceta);

  const actualInfo = EMOCIONES_ACTUALES[de];
  const destinoInfo = DESTINOS_EMOCIONALES[a];
  if (actualInfo && destinoInfo) {
    mostrarToast(`✨ Plan cargado: ${actualInfo.nombre} ➔ ${destinoInfo.nombre}`);
  }

  if (obtenerLlaveTmdb() || usarProxyServidor()) {
    await buscarPeliculasEnTMDB(1);
    if (!seccionPeliculas.hidden) {
      seccionPeliculas.scrollIntoView({ behavior: comportamientoScroll(), block: "start" });
      tituloPeliculas.focus({ preventScroll: true });
      return;
    }
  }

  tarjetaReceta.scrollIntoView({ behavior: comportamientoScroll(), block: "start" });
  tituloReceta.focus({ preventScroll: true });
}

/* ==========================================================================
   FASE 24: ATAJOS RÁPIDOS DE 1 CLIC Y BLOQUE «EL PLAN DEL DÍA»
   ========================================================================== */
const botonesAtajoRapido = document.querySelectorAll(".quick-shortcut-btn");

function sincronizarAtajosRapidos() {
  botonesAtajoRapido.forEach((boton) => {
    const activo =
      !estado.modoPareja &&
      boton.dataset.shortcutDe === estado.actual &&
      boton.dataset.shortcutA === estado.destino;
    boton.setAttribute("aria-pressed", activo ? "true" : "false");
  });
}

botonesAtajoRapido.forEach((boton) => {
  boton.addEventListener("click", () => {
    const de = boton.dataset.shortcutDe;
    const a = boton.dataset.shortcutA;
    registrarEvento("atajo-rapido", `${de}->${a}`);
    activarAccesoRapidoEmocion(de, a);
  });
});

/* AQUÍ PUEDES PERSONALIZAR O AÑADIR PLANES PARA «EL PLAN DEL DÍA».
   La web elige uno automáticamente según la fecha de hoy (cambia 1 vez al día). */
const CATALOGO_PLAN_DEL_DIA = [
  {
    actual: "agotado",
    destino: "abrazo",
    id: 346648,
    media_type: "movie",
    titulo: "Paddington 2",
    anio: "2017",
    nota: 7.5,
    frase: "Ternura, humor amable y color cálido para recargar pilas sin exigirte nada."
  },
  {
    actual: "estresado",
    destino: "reir",
    id: 120467,
    media_type: "movie",
    titulo: "El gran hotel Budapest",
    anio: "2014",
    nota: 8.0,
    frase: "Comedia visual con ritmo ágil y personajes inolvidables para desconectar del ruido."
  },
  {
    actual: "aburrido",
    destino: "aventura",
    id: 129,
    media_type: "movie",
    titulo: "El viaje de Chihiro",
    anio: "2001",
    nota: 8.5,
    frase: "Un billete de ida a un mundo mágico lleno de asombro, detalle y pura aventura."
  },
  {
    actual: "curioso",
    destino: "misterio",
    id: 546554,
    media_type: "movie",
    titulo: "Puñales por la espalda",
    anio: "2019",
    nota: 7.8,
    frase: "Un enigma elegante, divertido y lleno de giros para jugar a detective desde el sofá."
  },
  {
    actual: "estresado",
    destino: "abrazo",
    id: 97546,
    media_type: "tv",
    titulo: "Ted Lasso",
    anio: "2020",
    nota: 8.4,
    frase: "Optimismo contagioso y humor con corazón en capítulos que sientan como un abrazo."
  },
  {
    actual: "melancolico",
    destino: "abrazo",
    id: 77338,
    media_type: "movie",
    titulo: "Intocable",
    anio: "2011",
    nota: 8.3,
    frase: "Una amistad luminosa que combina emoción real con risas sinceras."
  },
  {
    actual: "agotado",
    destino: "inspiracion",
    id: 508442,
    media_type: "movie",
    titulo: "Soul",
    anio: "2020",
    nota: 8.1,
    frase: "Música, calma y una invitación preciosa a volver a disfrutar las cosas pequeñas."
  },
  {
    actual: "feliz",
    destino: "reir",
    id: 137,
    media_type: "movie",
    titulo: "Atrapado en el tiempo",
    anio: "1993",
    nota: 7.6,
    frase: "Un clásico ingenioso y entrañable perfecto para alargar un buen día."
  },
  {
    actual: "curioso",
    destino: "misterio",
    id: 107113,
    media_type: "tv",
    titulo: "Solo asesinatos en el edificio",
    anio: "2021",
    nota: 8.4,
    frase: "Misterio acogedor en Nueva York con química brillante y humor muy fino."
  },
  {
    actual: "aburrido",
    destino: "aventura",
    id: 324857,
    media_type: "movie",
    titulo: "Spider-Man: Un nuevo universo",
    anio: "2018",
    nota: 8.4,
    frase: "Energía desbordante, banda sonora increíble y animación que te atrapa al instante."
  },
  {
    actual: "melancolico",
    destino: "catarsis",
    id: 207,
    media_type: "movie",
    titulo: "El club de los poetas muertos",
    anio: "1989",
    nota: 8.3,
    frase: "Una historia con alma para emocionarte de verdad y terminar con el pecho en paz."
  },
  {
    actual: "agotado",
    destino: "reir",
    id: 1584,
    media_type: "movie",
    titulo: "Escuela de rock",
    anio: "2003",
    nota: 7.1,
    frase: "Risas fáciles, buena música y cero dramas para levantar el ánimo en minutos."
  },
  {
    actual: "feliz",
    destino: "inspiracion",
    id: 313369,
    media_type: "movie",
    titulo: "La La Land",
    anio: "2016",
    nota: 7.9,
    frase: "Color, música y sueños grandes en una película hecha para enamorarse del cine."
  },
  {
    actual: "curioso",
    destino: "aventura",
    id: 157336,
    media_type: "movie",
    titulo: "Interstellar",
    anio: "2014",
    nota: 8.4,
    frase: "Ciencia ficción épica y emotiva para perder la noción del tiempo."
  }
];

const tarjetaPlanDelDia = document.getElementById("daily-plan-card");
const botonPosterPlanDelDia = document.getElementById("daily-plan-poster-btn");
const imgPosterPlanDelDia = document.getElementById("daily-plan-poster-img");
const fechaPlanDelDiaEl = document.getElementById("daily-plan-date");
const puentePlanDelDiaEl = document.getElementById("daily-plan-bridge");
const tituloPlanDelDiaEl = document.getElementById("daily-plan-heading");
const metaPlanDelDiaEl = document.getElementById("daily-plan-meta");
const frasePlanDelDiaEl = document.getElementById("daily-plan-pitch");
const botonAbrirPlanDelDia = document.getElementById("daily-plan-open-btn");
const botonExplorarPlanDelDia = document.getElementById("daily-plan-explore-btn");

let itemPlanDelDiaActual = null;

/**
 * Obtiene la fecha de calendario actual (año, mes, día) sin desfase de zona horaria.
 * Usa la API moderna Temporal.PlainDate si está disponible y respalda con Date local.
 */
function obtenerFechaCalendarioHoy() {
  if (typeof Temporal !== "undefined" && Temporal.Now && typeof Temporal.Now.plainDateISO === "function") {
    const hoy = Temporal.Now.plainDateISO();
    const etiqueta = hoy.toLocaleString("es-ES", { day: "numeric", month: "short" });
    return {
      year: hoy.year,
      month: hoy.month,
      day: hoy.day,
      etiqueta
    };
  }

  const ahora = new Date();
  const etiqueta = new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short"
  }).format(ahora);

  return {
    year: ahora.getFullYear(),
    month: ahora.getMonth() + 1,
    day: ahora.getDate(),
    etiqueta
  };
}

/**
 * Devuelve un plan determinista para la fecha actual (mismo plan todo el día para todos).
 */
function obtenerPlanDelDia() {
  const fecha = obtenerFechaCalendarioHoy();
  const semilla = fecha.year * 10000 + fecha.month * 100 + fecha.day;
  const hash = Math.imul(semilla, 2654435761) >>> 0;
  const indice = hash % CATALOGO_PLAN_DEL_DIA.length;
  return {
    plan: CATALOGO_PLAN_DEL_DIA[indice],
    fecha
  };
}

function pintarDatosPlanDelDia(plan, fecha, detalleTMDB = null) {
  const actualInfo = EMOCIONES_ACTUALES[plan.actual];
  const destinoInfo = DESTINOS_EMOCIONALES[plan.destino];
  const titulo = detalleTMDB?.title || plan.titulo;
  const anio = detalleTMDB?.release_date ? detalleTMDB.release_date.slice(0, 4) : plan.anio;
  const notaNum =
    typeof detalleTMDB?.vote_average === "number" && detalleTMDB.vote_average > 0
      ? detalleTMDB.vote_average
      : plan.nota;
  const tipoTexto = plan.media_type === "tv" ? "Serie" : "Película";

  if (fechaPlanDelDiaEl) {
    fechaPlanDelDiaEl.textContent = fecha.etiqueta;
  }
  if (puentePlanDelDiaEl && actualInfo && destinoInfo) {
    puentePlanDelDiaEl.textContent = `${actualInfo.nombre} ➔ ${destinoInfo.nombre}`;
  }
  if (tituloPlanDelDiaEl) {
    tituloPlanDelDiaEl.textContent = titulo;
  }
  if (metaPlanDelDiaEl) {
    const partes = [tipoTexto, anio];
    if (typeof notaNum === "number" && notaNum > 0) {
      partes.push(`★ ${notaNum.toFixed(1)}`);
    }
    metaPlanDelDiaEl.textContent = partes.filter(Boolean).join(" · ");
  }
  if (frasePlanDelDiaEl) {
    frasePlanDelDiaEl.textContent = plan.frase;
  }

  // Si TMDB devuelve póster, mostramos el póster grande en alta nitidez (w342 / w500) y clicable
  if (botonPosterPlanDelDia && imgPosterPlanDelDia && detalleTMDB?.poster_path) {
    imgPosterPlanDelDia.src = `https://image.tmdb.org/t/p/w342${detalleTMDB.poster_path}`;
    imgPosterPlanDelDia.srcset = `https://image.tmdb.org/t/p/w342${detalleTMDB.poster_path} 342w, https://image.tmdb.org/t/p/w500${detalleTMDB.poster_path} 500w`;
    imgPosterPlanDelDia.sizes = "(max-width: 600px) 206px, 188px";
    imgPosterPlanDelDia.alt = `Póster de ${titulo}`;
    botonPosterPlanDelDia.setAttribute("aria-label", `Abrir ficha de ${titulo}`);
    botonPosterPlanDelDia.hidden = false;
  }
}

async function inicializarPlanDelDia() {
  if (!tarjetaPlanDelDia) return;

  const { plan, fecha } = obtenerPlanDelDia();
  itemPlanDelDiaActual = normalizarItemTMDB(
    {
      id: plan.id,
      media_type: plan.media_type,
      title: plan.titulo,
      release_date: plan.anio ? `${plan.anio}-01-01` : "",
      vote_average: plan.nota,
      overview: plan.frase
    },
    plan.media_type
  );

  pintarDatosPlanDelDia(plan, fecha);

  const abrirFichaPlanDelDia = () => {
    if (obtenerLlaveTmdb() || usarProxyServidor()) {
      abrirDetallesPelicula(itemPlanDelDiaActual);
    } else {
      activarAccesoRapidoEmocion(plan.actual, plan.destino);
      mostrarToast(
        `🔑 Introduce tu API Key de TMDB para abrir la ficha completa de «${itemPlanDelDiaActual.title}».`
      );
    }
  };

  if (botonAbrirPlanDelDia) {
    botonAbrirPlanDelDia.addEventListener("click", abrirFichaPlanDelDia);
  }

  if (botonPosterPlanDelDia) {
    botonPosterPlanDelDia.addEventListener("click", abrirFichaPlanDelDia);
  }

  if (botonExplorarPlanDelDia) {
    botonExplorarPlanDelDia.addEventListener("click", () => {
      activarAccesoRapidoEmocion(plan.actual, plan.destino);
    });
  }

  // Enriquecemos en segundo plano con póster y nota real de TMDB si hay conexión disponible
  const apiKey = obtenerLlaveTmdb();
  if (!apiKey && !usarProxyServidor()) return;

  try {
    const endpoint = plan.media_type === "tv" ? `/tv/${plan.id}` : `/movie/${plan.id}`;
    const { url, opcionesFetch } = prepararPeticionTMDB(endpoint, apiKey, {
      language: "es-ES"
    });
    const resp = await fetchConTimeout(url, opcionesFetch, 8000);
    if (!resp.ok) return;
    const detalleRaw = await resp.json();
    const detalle = normalizarItemTMDB(detalleRaw, plan.media_type);
    itemPlanDelDiaActual = detalle;
    pintarDatosPlanDelDia(plan, fecha, detalle);
  } catch {
    // Si falla la red, mantenemos la tarjeta limpia con los datos locales sin mostrar error
  }
}

document.querySelectorAll(".footer-mood-link").forEach((enlace) => {
  enlace.addEventListener("click", (evento) => {
    // Respetar apertura en nueva pestaña o botón distinto al principal
    if (
      evento.defaultPrevented ||
      evento.button !== 0 ||
      evento.metaKey ||
      evento.ctrlKey ||
      evento.shiftKey ||
      evento.altKey
    ) {
      return;
    }

    const de = enlace.dataset.moodDe;
    const a = enlace.dataset.moodA;
    if (!EMOCIONES_ACTUALES[de] || !DESTINOS_EMOCIONALES[a]) return;

    evento.preventDefault();
    activarAccesoRapidoEmocion(de, a);
  });
});

/* ==========================================================================
   FASE 27: ANALÍTICA SIN COOKIES Y RASTREO DE CAMPAÑAS (UTM)
   ========================================================================== */
const CLAVE_UTM_SESION = "el_plan_diario_utm";

/**
 * Lee utm_source, utm_medium y utm_campaign de la URL al entrar y los guarda
 * solo durante la sesión actual en sessionStorage (sin cookies ni datos personales).
 */
function capturarParametrosUTM() {
  try {
    const params = new URLSearchParams(window.location.search);
    const source = (params.get("utm_source") || "").trim();
    const medium = (params.get("utm_medium") || "").trim();
    const campaign = (params.get("utm_campaign") || "").trim();

    if (source || medium || campaign) {
      const utm = { source, medium, campaign };
      sessionStorage.setItem(CLAVE_UTM_SESION, JSON.stringify(utm));
      return utm;
    }

    const guardado = sessionStorage.getItem(CLAVE_UTM_SESION);
    return guardado ? JSON.parse(guardado) : null;
  } catch {
    return null;
  }
}

/**
 * Registra un evento anónimo si GoatCounter está activo y no ha sido bloqueado.
 * Nunca lanza errores aunque el navegador bloquee scripts externos.
 */
function registrarEvento(nombreEvento, detalle = "") {
  try {
    if (!window.goatcounter || typeof window.goatcounter.count !== "function") {
      return;
    }
    const utmGuardado = sessionStorage.getItem(CLAVE_UTM_SESION);
    const utm = utmGuardado ? JSON.parse(utmGuardado) : null;
    const sufijoUtm =
      utm && (utm.source || utm.campaign)
        ? ` [utm:${utm.source || "-"}/${utm.campaign || "-"}]`
        : "";

    window.goatcounter.count({
      path: `evento/${nombreEvento}`,
      title: `${nombreEvento}${detalle ? `: ${detalle}` : ""}${sufijoUtm}`,
      event: true
    });
  } catch {
    // Silencioso: la experiencia del usuario nunca debe romperse por la analítica
  }
}

/* ==========================================================================
   FASE 33: SERVICE WORKER LIGERO Y AVISO DISCRETO DE INSTALACIÓN (PWA)
   ========================================================================== */
const CLAVE_AVISO_INSTALAR_OCULTO = "el_plan_diario_install_dismissed";
let eventoDiferidoInstalacion = null;

/**
 * Registra el Service Worker ligero (sw.js) para cachear la interfaz
 * y ofrecer pantalla offline cuidada sin cachear nunca /api/tmdb.
 */
function registrarServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  const ejecutarRegistro = () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Silencioso: si el entorno bloquea el Service Worker, la web sigue funcionando igual
    });
  };

  if (document.readyState === "complete") {
    ejecutarRegistro();
  } else {
    window.addEventListener("load", ejecutarRegistro, { once: true });
  }
}

/**
 * Muestra un aviso discreto para instalar la app cuando el navegador lo permite,
 * respetando si ya está instalada o si el usuario prefirió ocultarlo.
 */
function inicializarAvisoInstalacion() {
  const banner = document.getElementById("install-app-banner");
  const btnInstalar = document.getElementById("install-app-btn");
  const btnOcultar = document.getElementById("install-app-dismiss-btn");
  if (!banner || !btnInstalar || !btnOcultar) return;

  const yaInstalada =
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true;

  if (yaInstalada) return;

  let fueDescartado = false;
  try {
    fueDescartado = localStorage.getItem(CLAVE_AVISO_INSTALAR_OCULTO) === "1";
  } catch {
    fueDescartado = false;
  }

  window.addEventListener("beforeinstallprompt", (evento) => {
    evento.preventDefault();
    eventoDiferidoInstalacion = evento;
    if (!fueDescartado) {
      banner.hidden = false;
    }
  });

  btnInstalar.addEventListener("click", async () => {
    if (!eventoDiferidoInstalacion) {
      banner.hidden = true;
      return;
    }
    try {
      eventoDiferidoInstalacion.prompt();
      const resultado = await eventoDiferidoInstalacion.userChoice;
      if (resultado && resultado.outcome === "accepted") {
        mostrarToast("¡El Plan Diario se ha instalado en tu dispositivo!");
        registrarEvento("instalar-app", "aceptada");
      }
    } catch {
      // Ignoramos si el navegador cancela el diálogo nativo
    } finally {
      eventoDiferidoInstalacion = null;
      banner.hidden = true;
    }
  });

  btnOcultar.addEventListener("click", () => {
    banner.hidden = true;
    fueDescartado = true;
    try {
      localStorage.setItem(CLAVE_AVISO_INSTALAR_OCULTO, "1");
    } catch {
      // Sin persistencia si localStorage está bloqueado
    }
  });

  window.addEventListener("appinstalled", () => {
    eventoDiferidoInstalacion = null;
    banner.hidden = true;
  });
}

/* ==========================================================================
   FASE 36: TERMÓMETRO RÁPIDO DE OPINIÓN (GOATCOUNTER + NETLIFY FORMS)
   ========================================================================== */
const CLAVE_OPINIONES_SESION = "el_plan_diario_opiniones_enviadas";
const CLAVE_OPINION_LOCAL_DEBUG = "el_plan_diario_opinion_local_debug";
const REACCIONES_OPINION_VALIDAS = new Set(["clavado", "normal", "no_encaja"]);
let enviandoOpinionRapida = false;

/**
 * Devuelve un identificador claro y consistente del puente o modo pareja activo.
 */
function obtenerIdentificadorPuenteOpinion() {
  if (estado.modoPareja) {
    const p1 = `${estado.pareja.p1.actual || "-"}->${estado.pareja.p1.destino || "-"}`;
    const p2 = `${estado.pareja.p2.actual || "-"}->${estado.pareja.p2.destino || "-"}`;
    return `pareja:${p1}+${p2} [${estado.tipoContenido}]`;
  }
  return `${estado.actual || "-"}->${estado.destino || "-"} [${estado.tipoContenido}]`;
}

/**
 * Devuelve el origen UTM capturado en esta sesión o "directo".
 */
function obtenerOrigenUtmOpinion() {
  const utm = capturarParametrosUTM();
  if (utm && (utm.source || utm.medium || utm.campaign)) {
    return `${utm.source || "-"}/${utm.medium || "-"}/${utm.campaign || "-"}`;
  }
  return "directo";
}

function leerMapaOpinionesSesion() {
  try {
    const raw = sessionStorage.getItem(CLAVE_OPINIONES_SESION);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function guardarEstadoOpinionPuente(clavePuente, datos) {
  try {
    const mapa = leerMapaOpinionesSesion();
    mapa[clavePuente] = { ...(mapa[clavePuente] || {}), ...datos };
    sessionStorage.setItem(CLAVE_OPINIONES_SESION, JSON.stringify(mapa));
  } catch {
    // Sin persistencia si sessionStorage está restringido
  }
}

/**
 * Sincroniza la tarjeta #quick-feedback-card con el puente activo y evita duplicados.
 */
function actualizarTarjetaOpinionRapida() {
  if (!tarjetaOpinionRapida || !formularioOpinionRapida || !estadoOpinionRapida) return;

  const clavePuente = obtenerIdentificadorPuenteOpinion();
  const registro = leerMapaOpinionesSesion()[clavePuente] || null;
  const yaEnviada = Boolean(registro && registro.enviadoNetlify);
  const reaccionActiva = registro && REACCIONES_OPINION_VALIDAS.has(registro.reaccion)
    ? registro.reaccion
    : "";

  tarjetaOpinionRapida.hidden = false;
  if (inputPuenteOpinion) inputPuenteOpinion.value = clavePuente;
  if (inputUtmOpinion) inputUtmOpinion.value = obtenerOrigenUtmOpinion();
  if (inputReaccionOpinion) inputReaccionOpinion.value = reaccionActiva;

  botonesReaccionOpinion.forEach((btn) => {
    const esElegido = Boolean(reaccionActiva && btn.dataset.feedbackReaction === reaccionActiva);
    btn.setAttribute("aria-pressed", esElegido ? "true" : "false");
    btn.setAttribute("aria-expanded", !yaEnviada && esElegido ? "true" : "false");
    btn.disabled = yaEnviada;
  });

  if (yaEnviada) {
    formularioOpinionRapida.hidden = true;
    estadoOpinionRapida.dataset.tone = "success";
    estadoOpinionRapida.textContent = "¡Gracias! Tu opinión nos ayuda a afinar la cartelera.";
  } else if (reaccionActiva) {
    showElement(formularioOpinionRapida);
    delete estadoOpinionRapida.dataset.tone;
    estadoOpinionRapida.textContent = "";
  } else {
    formularioOpinionRapida.hidden = true;
    delete estadoOpinionRapida.dataset.tone;
    estadoOpinionRapida.textContent = "";
  }

  if (botonEnviarOpinion) {
    botonEnviarOpinion.disabled = false;
    botonEnviarOpinion.textContent = "Enviar opinión";
  }
}

function inicializarTermometroOpinion() {
  if (
    !tarjetaOpinionRapida ||
    botonesReaccionOpinion.length === 0 ||
    !formularioOpinionRapida ||
    !estadoOpinionRapida
  ) {
    return;
  }

  botonesReaccionOpinion.forEach((btn) => {
    btn.addEventListener("click", () => {
      const reaccion = btn.dataset.feedbackReaction || "";
      if (!REACCIONES_OPINION_VALIDAS.has(reaccion) || enviandoOpinionRapida) return;

      const clavePuente = obtenerIdentificadorPuenteOpinion();
      const registro = leerMapaOpinionesSesion()[clavePuente] || null;
      if (registro && registro.enviadoNetlify) return;

      botonesReaccionOpinion.forEach((otro) => {
        const activo = otro === btn;
        otro.setAttribute("aria-pressed", activo ? "true" : "false");
        otro.setAttribute("aria-expanded", activo ? "true" : "false");
      });

      if (inputReaccionOpinion) inputReaccionOpinion.value = reaccion;
      if (inputPuenteOpinion) inputPuenteOpinion.value = clavePuente;
      if (inputUtmOpinion) inputUtmOpinion.value = obtenerOrigenUtmOpinion();

      // Registramos en GoatCounter una sola vez por reacción distinta en este puente
      if (!registro || registro.ultimaReaccionEvento !== reaccion) {
        registrarEvento("opinion-plan", `${reaccion} · ${clavePuente}`);
      }

      guardarEstadoOpinionPuente(clavePuente, {
        reaccion,
        ultimaReaccionEvento: reaccion,
        enviadoNetlify: false
      });

      delete estadoOpinionRapida.dataset.tone;
      estadoOpinionRapida.textContent = "";
      showElement(formularioOpinionRapida);
    });
  });

  if (inputComentarioOpinion) {
    inputComentarioOpinion.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" && (evento.isComposing || evento.keyCode === 229)) {
        evento.preventDefault();
      }
    });
  }

  formularioOpinionRapida.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    if (enviandoOpinionRapida) return;

    const clavePuente = obtenerIdentificadorPuenteOpinion();
    const registro = leerMapaOpinionesSesion()[clavePuente] || null;
    if (registro && registro.enviadoNetlify) return;

    const reaccion = (inputReaccionOpinion?.value || "").trim();
    if (!REACCIONES_OPINION_VALIDAS.has(reaccion)) return;

    if (inputPuenteOpinion) inputPuenteOpinion.value = clavePuente;
    if (inputUtmOpinion) inputUtmOpinion.value = obtenerOrigenUtmOpinion();

    const cuerpoUrlEncoded = new URLSearchParams(new FormData(formularioOpinionRapida)).toString();
    const esServidorLocalEstatico =
      window.location.protocol === "file:" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.hostname === "localhost";

    enviandoOpinionRapida = true;
    if (botonEnviarOpinion) {
      botonEnviarOpinion.disabled = true;
      botonEnviarOpinion.textContent = "Enviando...";
    }
    botonesReaccionOpinion.forEach((btn) => {
      btn.disabled = true;
    });

    try {
      if (!esServidorLocalEstatico) {
        const respuesta = await fetchConTimeout(
          "/",
          {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: cuerpoUrlEncoded
          },
          10000
        );
        if (!respuesta.ok) {
          throw new Error(`HTTP_${respuesta.status}`);
        }
      } else {
        // En local (servidor-local.mjs solo acepta GET/HEAD) guardamos el payload para verificación sin 405
        try {
          sessionStorage.setItem(CLAVE_OPINION_LOCAL_DEBUG, cuerpoUrlEncoded);
        } catch {
          // Ignoramos si sessionStorage está restringido
        }
      }

      guardarEstadoOpinionPuente(clavePuente, {
        reaccion,
        ultimaReaccionEvento: reaccion,
        enviadoNetlify: true
      });

      if (inputComentarioOpinion) inputComentarioOpinion.value = "";
      formularioOpinionRapida.hidden = true;
      botonesReaccionOpinion.forEach((btn) => {
        btn.setAttribute("aria-expanded", "false");
        btn.disabled = true;
      });
      estadoOpinionRapida.dataset.tone = "success";
      estadoOpinionRapida.textContent = "¡Gracias! Tu opinión nos ayuda a afinar la cartelera.";
    } catch {
      botonesReaccionOpinion.forEach((btn) => {
        btn.disabled = false;
      });
      if (botonEnviarOpinion) {
        botonEnviarOpinion.disabled = false;
        botonEnviarOpinion.textContent = "Enviar opinión";
      }
      estadoOpinionRapida.dataset.tone = "error";
      estadoOpinionRapida.textContent =
        "No hemos podido enviar tu opinión ahora mismo. Revisa tu conexión e inténtalo de nuevo.";
    } finally {
      enviandoOpinionRapida = false;
    }
  });
}

// Inicializamos la vista al cargar la página por primera vez
capturarParametrosUTM();
aplicarEsquemaColor(obtenerEsquemaGuardado());
cargarPreferenciasStreaming();
actualizarTextosPorFormato();
actualizarEstadoVisualLlave();
actualizarCajonPeliculasVistas();
actualizarIndicadorFiltros();
renderizarBotiquin();
inicializarPlanDelDia();
inicializarTermometroOpinion();
inicializandoDesdeUrl = true;
actualizarResumen();
inicializandoDesdeUrl = false;
aplicarEnlaceDirectoInicial();
registrarServiceWorker();
inicializarAvisoInstalacion();
