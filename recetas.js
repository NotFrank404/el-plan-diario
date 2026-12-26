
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
