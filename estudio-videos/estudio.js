/* ==========================================================================
   EL PLAN DIARIO — ESTUDIO PRIVADO DE LOCUCIÓN Y VÍDEO
   ========================================================================== */

// Personaliza aquí los ganchos, los pasos de grabación y los textos que lee el locutor.
// La campaña identifica cada guion en GoatCounter. Usa el mismo nombre en el plan FYP.
const GUIONES_PRECARGADOS = [
  {
    id: "guion1-pareja",
    etiqueta: "1. Pareja indecisa",
    gancho: "¿Otra pelea por la peli?",
    pantalla: "Enseña «Plan para dos» y actívalo. Marca Agotado → Sofá y manta para la primera persona y Aburrido → Pasarlo bien para la segunda. Abre una ficha del punto medio.",
    osmo: "Dos manos alcanzan el mismo mando, con la tele apagada.",
    destino: "?modo=pareja",
    campana: "fyp01_pareja",
    textoAmigo: "¿Otra pelea por la peli? Imagina que yo quiero sofá y manta y tú quieres reírte. En El Plan Diario ponemos un ánimo cada uno y la web propone un punto medio. ¿En tu casa quién suele ceder cuando toca elegir?",
    textoDirecto: "¿Otra pelea por la peli? Activa Plan para dos. Cada persona marca cómo llega y cómo quiere sentirse. Abre una ficha del punto medio y mira si os convence a los dos. ¿Negociáis la película o tiráis una moneda?"
  },
  {
    id: "guion2-entrada",
    etiqueta: "2. Invitar con una entrada QR",
    gancho: "¿Te mando una entrada?",
    pantalla: "Abre una ficha, pulsa «Guardar entrada», activa el QR y guarda la versión vertical. Enseña el PNG completo antes de cerrar.",
    osmo: "Acerca otro móvil a la entrada para enseñar cómo se escanea el QR.",
    destino: "?de=estresado&a=abrazo",
    campana: "fyp02_entrada",
    textoAmigo: "¿Te mando una entrada? Cuando encuentre una peli para el finde, abro su ficha y pulso Guardar entrada. Sale una imagen con un código que lleva a la ficha. La puedo mandar por WhatsApp. ¿A quién invitarías tú?",
    textoDirecto: "¿Te mando una entrada? Abre la ficha de una peli, pulsa Guardar entrada y activa el QR. Descarga la imagen vertical y envíala por WhatsApp. Quien escanee el código puede abrir la ficha. ¿Para una cita o para tu grupo de amigos?"
  },
  {
    id: "guion3-agotado",
    etiqueta: "3. Después del trabajo",
    gancho: "¿Cero batería para elegir?",
    pantalla: "En la portada, pulsa «Sorpréndeme hoy». Deja visible la primera ficha que se abra y baja a las opciones para verla.",
    osmo: "Deja unas llaves junto a una taza y corta a la portada.",
    destino: "",
    campana: "fyp03_agotado",
    textoAmigo: "¿Cero batería para elegir? Hay días en que hasta mirar una lista de pelis da pereza. Pulsa Sorpréndeme hoy y se abre una ficha directamente. Mira el título y decide si te apetece. ¿Después del trabajo prefieres comedia o algo tranquilo?",
    textoDirecto: "¿Cero batería para elegir? Entra en El Plan Diario y pulsa Sorpréndeme hoy. Mira el título, la sinopsis y las plataformas que aparezcan en la ficha. Con una opción delante es más fácil decidir. ¿La probarías o pedirías otra?"
  },
  {
    id: "guion4-plan-dia",
    etiqueta: "4. El Plan del Día",
    gancho: "¿Qué peli toca hoy?",
    pantalla: "Busca «El Plan del Día» en la portada. Pulsa el póster y enseña el título y la sinopsis de la ficha.",
    osmo: "Pon un mando al lado del móvil con la portada abierta.",
    destino: "",
    campana: "fyp04_plan_diario",
    textoAmigo: "¿Qué peli toca hoy? Cuando el menú de la tele me abruma, empiezo por un solo póster. Bajo al Plan del Día, toco el cartel y leo la ficha. ¿Tú mirarías el tráiler o te lanzarías sabiendo solo el género?",
    textoDirecto: "¿Qué peli toca hoy? Busca El Plan del Día y pulsa el póster. En la ficha tienes la sinopsis y, cuando está disponible, el tráiler. Puedes decidir desde ahí. ¿Qué te basta para elegir, la premisa o ver primero el tráiler?"
  },
  {
    id: "guion5-joyas",
    etiqueta: "5. Joyas fuera de portada",
    gancho: "¿Netflix te muestra lo mismo?",
    pantalla: "En «Filtros opcionales», selecciona tu país, Netflix y «Solo joyas ocultas». Elige un puente, abre una ficha y comprueba su disponibilidad antes de grabar.",
    osmo: "Pasa el dedo por una libreta de pelis pendientes sin mostrar datos personales.",
    destino: "?de=curioso&a=aventura",
    campana: "fyp05_joyas",
    textoAmigo: "¿Netflix te muestra lo mismo? Si te apetece salir de los títulos de siempre, marca Netflix y Solo joyas ocultas en los filtros. Abre una recomendación y comprueba dónde verla. ¿Qué peli descubriste tarde y acabó entre tus favoritas?",
    textoDirecto: "¿Netflix te muestra lo mismo? En Filtros opcionales elige tu país, marca Netflix y activa Solo joyas ocultas. Completa el puente y revisa una de las fichas que salgan. ¿Qué joya recomendarías a alguien que ya vio todos los éxitos?"
  },
  {
    id: "guion6-lluvia",
    etiqueta: "6. Domingo de lluvia",
    gancho: "¿Llueve? Plan de manta",
    pantalla: "Marca Estresado → Sofá y manta, abre la cartelera y muestra durante unos segundos el póster de una recomendación.",
    osmo: "Graba las gotas en una ventana sin que se vea la calle ni haya reflejos.",
    destino: "?de=estresado&a=abrazo",
    campana: "fyp06_lluvia",
    textoAmigo: "¿Llueve? Plan de manta. Si el domingo pide quedarse en casa, marco Estresado y luego Sofá y manta. De la cartelera abro el póster que más me llama. ¿Qué te reconforta más en un día así, una animada o una comedia?",
    textoDirecto: "¿Llueve? Plan de manta. Marca cómo llegas al domingo y elige Sofá y manta como destino. La cartelera te propone títulos para ese plan. Abre uno y mira la sinopsis. ¿Vuelves a una favorita o le das una oportunidad a otra?"
  },
  {
    id: "guion7-misterio",
    etiqueta: "7. Misterio en diez minutos",
    gancho: "¿Me engancha en diez minutos?",
    pantalla: "Marca Curioso → Misterio. Abre una ficha y muestra las primeras líneas de la sinopsis sin reproducir el tráiler.",
    osmo: "Enfoca una lámpara encendiéndose en una habitación oscura.",
    destino: "?de=curioso&a=misterio",
    campana: "fyp07_misterio",
    textoAmigo: "¿Me engancha en diez minutos? Si quiero un misterio, marco Curioso y luego Misterio. Abro una ficha y leo solo la premisa antes de decidir. Aquí va mi duda: ¿cuánto aguantas si una peli todavía no te atrapó?",
    textoDirecto: "¿Me engancha en diez minutos? Prueba el puente de Curioso a Misterio y elige una ficha que plantee una buena pregunta desde la sinopsis. Dale una oportunidad esta noche. ¿Te engancha más un caso por resolver o una historia rara?"
  },
  {
    id: "guion8-epoca",
    etiqueta: "8. Un clásico para hoy",
    gancho: "¿Noche de cine clásico?",
    pantalla: "Elige «Películas». En «Filtros opcionales» selecciona «Clásicos (antes del 2000)». Marca Aburrido → Pasarlo bien y enseña el año de una recomendación.",
    osmo: "Graba un cuaderno al que le añades el título y el año de la peli.",
    destino: "?de=aburrido&a=reir",
    campana: "fyp08_clasicos",
    textoAmigo: "¿Noche de cine clásico? En los filtros marco pelis de antes del dos mil, pongo que quiero pasarlo bien y miro el año de las que me llaman la atención. ¿Qué peli antigua pondrías a alguien que siempre elige estrenos?",
    textoDirecto: "¿Noche de cine clásico? Abre Filtros opcionales y marca Clásicos en Época. Después elige cómo quieres sentirte y abre una recomendación. Verás el año junto al título. ¿Cuál es tu década favorita para una noche de cine?"
  },
  {
    id: "guion9-series",
    etiqueta: "9. Una serie para esta noche",
    gancho: "¿Solo te cabe un capítulo?",
    pantalla: "Cambia a «Series», elige Agotado → Pasarlo bien y abre una ficha. Muestra el número de temporadas si aparece.",
    osmo: "Sirve agua o té al lado del mando antes de pasar a la pantalla.",
    destino: "",
    campana: "fyp09_series",
    textoAmigo: "¿Solo te cabe un capítulo? Yo cambiaría a Series y marcaría Agotado y Pasarlo bien. Luego abriría una ficha para ver de qué va y cuántas temporadas tiene. ¿Te lanzas con una larga o vas directo a una miniserie?",
    textoDirecto: "¿Solo te cabe un capítulo? Selecciona Series y elige cómo quieres terminar el día. Busca una ficha que te llame y mira cuántas temporadas tiene antes de empezar. ¿Prefieres una historia cerrada o algo que te dure varias semanas?"
  },
  {
    id: "guion10-botiquin",
    etiqueta: "10. Guardar para el finde",
    gancho: "¿Otra peli que vas a olvidar?",
    pantalla: "Abre una ficha, guárdala en el Botiquín y vuelve arriba. Abre «Mi Botiquín» y encuentra el título recién guardado.",
    osmo: "Pon boca abajo una nota de papel y corta a la lista en pantalla.",
    destino: "",
    campana: "fyp10_botiquin",
    textoAmigo: "¿Otra peli que vas a olvidar? Cuando aparece una que me apetece para otro día, la guardo en Mi Botiquín. Luego vuelvo a la lista y ahí sigue. ¿Tú ves las pelis que guardas o tu lista crece para siempre?",
    textoDirecto: "¿Otra peli que vas a olvidar? Guarda una ficha en Mi Botiquín. Abre el botón de arriba y comprueba que la peli quedó en la lista de este navegador. Así la encuentras el finde. ¿Cuál lleva más tiempo en tu lista?"
  },
  {
    id: "guion-libre",
    etiqueta: "✍️ Escribir libre",
    gancho: "Escribe un gancho para los primeros 2 segundos",
    pantalla: "Graba en vertical la parte de la web que quieras enseñar.",
    osmo: "Opcional: graba dos segundos de ambiente sin mostrar tu rostro.",
    destino: "",
    campana: "propio",
    textoAmigo: "",
    textoDirecto: ""
  }
];

function crearEnlaceGuion(guion, red) {
  const url = new URL(guion.destino || "/", "https://el-plan-diario.netlify.app/");
  url.searchParams.set("utm_source", red);
  url.searchParams.set("utm_medium", "organic");
  url.searchParams.set("utm_campaign", guion.campana);
  return url.href;
}

// Palabras por minuto base de las voces neuronales en español a velocidad +0%
const PALABRAS_POR_MINUTO_BASE = 152;

const elementos = {
  modoTonoAmigo: document.getElementById("modo-tono-amigo"),
  modoTonoDirecto: document.getElementById("modo-tono-directo"),
  selectorGuiones: document.getElementById("selector-guiones"),
  guiaGancho: document.getElementById("guia-gancho"),
  guiaPantalla: document.getElementById("guia-pantalla"),
  guiaOsmo: document.getElementById("guia-osmo"),
  guiaUtmTikTok: document.getElementById("guia-utm-tiktok"),
  guiaUtmInstagram: document.getElementById("guia-utm-instagram"),
  textarea: document.getElementById("guion-texto"),
  btnRestaurar: document.getElementById("btn-restaurar"),
  btnLimpiar: document.getElementById("btn-limpiar"),
  metricaPalabras: document.getElementById("metrica-palabras"),
  metricaSegundos: document.getElementById("metrica-segundos"),
  estadoRitmo: document.getElementById("estado-ritmo"),
  avisoDuracion: document.getElementById("aviso-duracion"),
  filtroVoces: document.getElementById("filtro-voces"),
  selectorVoz: document.getElementById("selector-voz"),
  btnProbarVoz: document.getElementById("btn-probar-voz"),
  reproductorMuestra: document.getElementById("reproductor-muestra"),
  selectorVelocidad: document.getElementById("selector-velocidad"),
  selectorTono: document.getElementById("selector-tono"),
  selectorPalabras: document.getElementById("selector-palabras"),
  btnGenerar: document.getElementById("btn-generar"),
  mensajeError: document.getElementById("mensaje-error"),
  metaResultado: document.getElementById("meta-resultado"),
  estadoVacio: document.getElementById("estado-vacio"),
  panelResultado: document.getElementById("panel-resultado"),
  subtituloEnVivo: document.getElementById("subtitulo-en-vivo"),
  reproductor: document.getElementById("reproductor-voz"),
  btnDescargarTodo: document.getElementById("btn-descargar-todo"),
  linkMp3: document.getElementById("link-descargar-mp3"),
  linkSrt: document.getElementById("link-descargar-srt"),
  btnCopiarSrt: document.getElementById("btn-copiar-srt"),
  notaGuardado: document.getElementById("nota-guardado"),
  contadorBloques: document.getElementById("contador-bloques"),
  listaSubtitulos: document.getElementById("lista-subtitulos"),
  cajaRecientes: document.getElementById("caja-recientes"),
  listaRecientes: document.getElementById("lista-recientes"),
  btnTema: document.getElementById("btn-tema"),
  btnAbrirCarpeta: document.getElementById("btn-abrir-carpeta"),
  // Elementos del Auto-Editor 9:16 (Fase 38)
  estadoFfmpeg: document.getElementById("estado-ffmpeg"),
  zonaVideo: document.getElementById("zona-video"),
  inputVideoArchivo: document.getElementById("input-video-archivo"),
  dropzoneTitulo: document.getElementById("dropzone-titulo"),
  dropzoneDetalle: document.getElementById("dropzone-detalle"),
  videoSelectorLocucion: document.getElementById("video-selector-locucion"),
  videoGancho: document.getElementById("video-gancho"),
  videoTema: document.getElementById("video-tema"),
  videoRitmo: document.getElementById("video-ritmo"),
  videoInicio: document.getElementById("video-inicio"),
  videoFin: document.getElementById("video-fin"),
  videoRecortarBarra: document.getElementById("video-recortar-barra"),
  videoQuemarSubtitulos: document.getElementById("video-quemar-subtitulos"),
  videoMusicaAmbiente: document.getElementById("video-musica-ambiente"),
  btnMontarVideo: document.getElementById("btn-montar-video"),
  cajaProgresoVideo: document.getElementById("caja-progreso-video"),
  textoProgresoVideo: document.getElementById("texto-progreso-video"),
  progresoVideo: document.getElementById("progreso-video"),
  errorVideo: document.getElementById("error-video"),
  videoEstadoVacio: document.getElementById("video-estado-vacio"),
  panelVideoResultado: document.getElementById("panel-video-resultado"),
  reproductorVideoFinal: document.getElementById("reproductor-video-final"),
  metaVideoFinal: document.getElementById("meta-video-final"),
  linkDescargarMp4: document.getElementById("link-descargar-mp4"),
  btnAbrirCarpetaVideo: document.getElementById("btn-abrir-carpeta-video"),
  cajaVideosRecientes: document.getElementById("caja-videos-recientes"),
  listaVideosRecientes: document.getElementById("lista-videos-recientes")
};

let guionActivo = GUIONES_PRECARGADOS[0];
let estiloGuion = "amigo";
let gruposVoces = [];
let urlMuestraActiva = "";
let ultimoResultado = null;
let videoSubidoActual = null;

/**
 * Cambia entre Modo Día y Modo Cine Nocturno 35mm y lo recuerda en localStorage.
 */
function inicializarTema() {
  const actualizarBoton = () => {
    const oscuro = document.documentElement.dataset.theme === "dark";
    elementos.btnTema.textContent = oscuro ? "☀️ Modo día" : "🌙 Modo noche";
    elementos.btnTema.setAttribute("aria-pressed", String(oscuro));
  };

  actualizarBoton();
  elementos.btnTema.addEventListener("click", () => {
    const siguiente = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = siguiente;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", siguiente);
    try {
      localStorage.setItem("el_plan_diario_estudio_tema", siguiente);
    } catch {}
    actualizarBoton();
  });
}

/**
 * Calcula palabras y duración aproximada según la velocidad elegida.
 */
function actualizarContadorTiempo() {
  const texto = elementos.textarea.value.trim();
  const palabras = texto ? texto.split(/\s+/).filter(Boolean).length : 0;
  const pausas = (texto.match(/[.?!:…,;]/g) || []).length;

  const pct = Number.parseInt(elementos.selectorVelocidad.value.replace("%", ""), 10) || 0;
  const factorVelocidad = 1 + pct / 100;
  const ppmEfectivas = PALABRAS_POR_MINUTO_BASE * factorVelocidad;

  const segundos =
    palabras === 0
      ? 0
      : Number((((palabras / ppmEfectivas) * 60) + pausas * 0.24).toFixed(1));

  elementos.metricaPalabras.textContent = `${palabras} ${palabras === 1 ? "palabra" : "palabras"}`;
  elementos.metricaSegundos.textContent = `~${segundos} s estimados`;

  if (segundos === 0) {
    elementos.estadoRitmo.className = "status-pill";
    elementos.estadoRitmo.textContent = "Escribe o elige un guion";
    elementos.avisoDuracion.hidden = true;
    return;
  }

  if (segundos <= 22) {
    elementos.estadoRitmo.className = "status-pill status-ok";
    elementos.estadoRitmo.textContent = "🟢 Ideal TikTok / Reels (15–22 s)";
    elementos.avisoDuracion.hidden = true;
  } else if (segundos <= 25) {
    elementos.estadoRitmo.className = "status-pill status-limit";
    elementos.estadoRitmo.textContent = "🟡 Buen ritmo (límite 25 s)";
    elementos.avisoDuracion.hidden = true;
  } else {
    elementos.estadoRitmo.className = "status-pill status-warn";
    elementos.estadoRitmo.textContent = "🔴 Pasa de 25 s";
    elementos.avisoDuracion.textContent =
      `⚠️ Este guion dura unos ${segundos} s (pasa de 25 s). Para retener mejor en TikTok y Reels, recorta una frase o sube el ritmo a +15 %.`;
    elementos.avisoDuracion.hidden = false;
  }
}

/**
 * Carga un guion precargado en el editor y actualiza su guía visual.
 */
function seleccionarGuion(id) {
  const encontrado = GUIONES_PRECARGADOS.find((g) => g.id === id) || GUIONES_PRECARGADOS[0];
  guionActivo = encontrado;

  elementos.selectorGuiones.querySelectorAll(".script-chip").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.id === encontrado.id));
  });

  elementos.guiaGancho.textContent = encontrado.gancho;
  elementos.guiaPantalla.textContent = encontrado.pantalla;
  elementos.guiaOsmo.textContent = encontrado.osmo;
  elementos.guiaUtmTikTok.textContent = crearEnlaceGuion(encontrado, "tiktok");
  elementos.guiaUtmInstagram.textContent = crearEnlaceGuion(encontrado, "instagram");

  if (elementos.videoGancho) {
    elementos.videoGancho.value = encontrado.id === "guion-libre" ? "" : encontrado.gancho;
  }

  if (encontrado.id !== "guion-libre") {
    elementos.textarea.value =
      estiloGuion === "amigo" ? encontrado.textoAmigo : encontrado.textoDirecto;
  } else {
    elementos.textarea.value = "";
    elementos.textarea.focus();
  }

  actualizarContadorTiempo();
}

function cambiarEstiloGuion(nuevoEstilo) {
  estiloGuion = nuevoEstilo === "directo" ? "directo" : "amigo";
  elementos.modoTonoAmigo.setAttribute("aria-pressed", String(estiloGuion === "amigo"));
  elementos.modoTonoDirecto.setAttribute("aria-pressed", String(estiloGuion === "directo"));
  if (guionActivo.id !== "guion-libre") {
    elementos.textarea.value =
      estiloGuion === "amigo" ? guionActivo.textoAmigo : guionActivo.textoDirecto;
    actualizarContadorTiempo();
  }
}

/**
 * Rellena el desplegable de +50 voces respetando el texto buscado en #filtro-voces.
 */
function pintarSelectVoces(filtro = "") {
  const seleccionPrevia = elementos.selectorVoz.value || "es-ES-XimenaNeural";
  const termino = filtro
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  elementos.selectorVoz.innerHTML = "";
  let totalOpciones = 0;

  for (const grupo of gruposVoces) {
    const coincidencias = grupo.voces.filter((v) => {
      if (!termino) return true;
      const textoNorm = `${v.etiqueta} ${v.id}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      return textoNorm.includes(termino);
    });
    if (coincidencias.length === 0) continue;

    const optgroup = document.createElement("optgroup");
    optgroup.label = grupo.titulo;
    for (const v of coincidencias) {
      const opt = document.createElement("option");
      opt.value = v.id;
      opt.textContent = v.etiqueta;
      optgroup.appendChild(opt);
      totalOpciones++;
    }
    elementos.selectorVoz.appendChild(optgroup);
  }

  if (totalOpciones === 0) {
    const opt = document.createElement("option");
    opt.value = "es-ES-XimenaNeural";
    opt.textContent = "Sin coincidencias — Usando Ximena (España)";
    elementos.selectorVoz.appendChild(opt);
    return;
  }

  const existePrevia = Array.from(elementos.selectorVoz.options).some(
    (o) => o.value === seleccionPrevia
  );
  if (existePrevia) {
    elementos.selectorVoz.value = seleccionPrevia;
  }
}

async function cargarCatalogoVoces() {
  try {
    const resp = await fetch("/api/voces");
    if (!resp.ok) return;
    const datos = await resp.json();
    if (!Array.isArray(datos.grupos) || datos.grupos.length === 0) return;
    gruposVoces = datos.grupos;
    pintarSelectVoces(elementos.filtroVoces.value);
    if (datos.vozPorDefecto && !elementos.filtroVoces.value) {
      elementos.selectorVoz.value = datos.vozPorDefecto;
    }
  } catch {}
}

/**
 * Reproduce una muestra rápida de 3 segundos en memoria sin guardar archivos.
 */
async function probarVozRapida() {
  elementos.mensajeError.hidden = true;
  elementos.btnProbarVoz.disabled = true;
  elementos.btnProbarVoz.textContent = "⏳ Probando...";

  try {
    const resp = await fetch("/api/probar-voz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        voz: elementos.selectorVoz.value,
        velocidad: elementos.selectorVelocidad.value,
        tono: elementos.selectorTono.value,
        textoMuestra: elementos.textarea.value.trim()
      })
    });

    if (!resp.ok) {
      const err = await resp.json().catch(() => ({}));
      throw new Error(err.error || "No se pudo reproducir la muestra.");
    }

    const blob = await resp.blob();
    if (urlMuestraActiva) URL.revokeObjectURL(urlMuestraActiva);
    urlMuestraActiva = URL.createObjectURL(blob);
    elementos.reproductorMuestra.src = urlMuestraActiva;
    await elementos.reproductorMuestra.play();
  } catch (error) {
    elementos.mensajeError.textContent =
      error?.message || "No se pudo escuchar la muestra de voz.";
    elementos.mensajeError.hidden = false;
  } finally {
    elementos.btnProbarVoz.disabled = false;
    elementos.btnProbarVoz.textContent = "🔊 Probar voz (3 s)";
  }
}

function renderizarSelectorGuiones() {
  elementos.selectorGuiones.innerHTML = "";
  for (const guion of GUIONES_PRECARGADOS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "script-chip";
    btn.dataset.id = guion.id;
    btn.textContent = guion.etiqueta;
    btn.setAttribute("aria-pressed", String(guion.id === guionActivo.id));
    btn.addEventListener("click", () => seleccionarGuion(guion.id));
    elementos.selectorGuiones.appendChild(btn);
  }
}

/**
 * Dibuja los bloques de subtítulos sincronizados y conecta el salto por clic.
 */
function renderizarResultado(datos) {
  ultimoResultado = datos;
  elementos.estadoVacio.hidden = true;
  elementos.panelResultado.hidden = false;

  elementos.metaResultado.textContent = `${datos.duracionSegundos} s reales · ${datos.velocidad}`;
  elementos.contadorBloques.textContent = `${datos.totalBloques} bloques`;
  elementos.notaGuardado.textContent =
    `Guardado automáticamente en: ${datos.carpetaSalidas}\\${datos.archivoMp3} (+ .srt)`;

  elementos.linkMp3.href = `${datos.urlMp3}?descargar=1`;
  elementos.linkMp3.download = datos.archivoMp3;
  elementos.linkSrt.href = `${datos.urlSrt}?descargar=1`;
  elementos.linkSrt.download = datos.archivoSrt;

  elementos.reproductor.src = datos.urlMp3;
  elementos.reproductor.load();
  elementos.subtituloEnVivo.textContent = datos.bloques[0]?.texto || "Audio listo para reproducir";

  elementos.listaSubtitulos.innerHTML = "";
  for (const bloque of datos.bloques) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "subtitle-item";
    btn.dataset.inicioMs = String(bloque.inicioMs);
    btn.dataset.finMs = String(bloque.finMs);

    const tiempo = document.createElement("span");
    tiempo.className = "subtitle-time";
    tiempo.textContent = `${bloque.inicioSrt} → ${bloque.finSrt}`;

    const texto = document.createElement("span");
    texto.textContent = bloque.texto;

    btn.append(tiempo, texto);
    btn.addEventListener("click", () => {
      elementos.reproductor.currentTime = bloque.inicioMs / 1000;
      elementos.reproductor.play().catch(() => {});
    });

    li.appendChild(btn);
    elementos.listaSubtitulos.appendChild(li);
  }
}

/**
 * Sincroniza la vista previa móvil del subtítulo mientras suena el audio.
 */
function sincronizarSubtituloEnVivo() {
  if (!ultimoResultado?.bloques?.length) return;
  const actualMs = Math.round(elementos.reproductor.currentTime * 1000);
  const activo = ultimoResultado.bloques.find(
    (b) => actualMs >= b.inicioMs && actualMs <= b.finMs
  );

  if (activo) {
    elementos.subtituloEnVivo.textContent = activo.texto;
  }

  elementos.listaSubtitulos.querySelectorAll(".subtitle-item").forEach((btn) => {
    const ini = Number(btn.dataset.inicioMs);
    const fin = Number(btn.dataset.finMs);
    btn.classList.toggle("is-active", actualMs >= ini && actualMs <= fin);
  });
}

/**
 * Rellena el desplegable de locuciones disponibles dentro del Auto-Editor 9:16.
 */
function actualizarSelectorLocucionesVideo(listaRecientes, seleccionarId = "") {
  if (!elementos.videoSelectorLocucion) return;
  const valorPrevio = seleccionarId || elementos.videoSelectorLocucion.value;

  elementos.videoSelectorLocucion.innerHTML = "";
  const optSin = document.createElement("option");
  optSin.value = "";
  optSin.textContent = "Sin locución (solo vídeo y audio original)";
  elementos.videoSelectorLocucion.appendChild(optSin);

  for (const item of listaRecientes) {
    const opt = document.createElement("option");
    opt.value = item.id;
    opt.textContent = `🎙️ ${item.id} (${item.duracionSegundos} s · ${item.velocidad})`;
    elementos.videoSelectorLocucion.appendChild(opt);
  }

  if (valorPrevio && listaRecientes.some((i) => i.id === valorPrevio)) {
    elementos.videoSelectorLocucion.value = valorPrevio;
  } else if (listaRecientes.length > 0 && !valorPrevio) {
    elementos.videoSelectorLocucion.value = listaRecientes[0].id;
  }
}

/**
 * Muestra un vídeo MP4 9:16 en el reproductor de vista previa del Auto-Editor.
 */
function mostrarResultadoVideo(datos) {
  elementos.videoEstadoVacio.hidden = true;
  elementos.panelVideoResultado.hidden = false;

  const mb = datos.tamanoBytes ? `${(datos.tamanoBytes / (1024 * 1024)).toFixed(1)} MB` : "";
  const ritmoTxt = datos.factorVelocidad ? `${datos.factorVelocidad}×` : "1×";
  const temaTxt = datos.temaVisual === "crema" ? "Papel Crema" : "Cine Nocturno";

  elementos.metaVideoFinal.textContent =
    `1080×1920 (9:16) · ${datos.duracionSegundos} s · Ritmo ${ritmoTxt} · ${temaTxt}${mb ? ` · ${mb}` : ""}`;

  elementos.reproductorVideoFinal.src = `${datos.urlMp4}?v=${Date.now()}`;
  elementos.reproductorVideoFinal.load();

  elementos.linkDescargarMp4.href = `${datos.urlMp4}?descargar=1`;
  elementos.linkDescargarMp4.download = datos.archivoMp4;
}

/**
 * Carga la lista de últimas locuciones y vídeos 9:16 guardados en salidas/.
 */
async function cargarRecientes(seleccionarLocucionId = "") {
  try {
    const resp = await fetch("/api/salud");
    if (!resp.ok) return;
    const datos = await resp.json();

    if (elementos.estadoFfmpeg) {
      elementos.estadoFfmpeg.textContent = datos.ffmpegDisponible
        ? "🟢 Motor local FFmpeg listo"
        : "🔴 Falta instalar ffmpeg-static";
    }

    const lista = Array.isArray(datos.recientes) ? datos.recientes : [];
    actualizarSelectorLocucionesVideo(lista, seleccionarLocucionId);

    if (lista.length === 0) {
      elementos.cajaRecientes.hidden = true;
    } else {
      elementos.cajaRecientes.hidden = false;
      elementos.listaRecientes.innerHTML = "";
      for (const item of lista) {
        const li = document.createElement("li");
        li.className = "recent-row";

        const info = document.createElement("span");
        info.textContent = `${item.id} (${item.duracionSegundos} s · ${item.velocidad})`;

        const links = document.createElement("div");
        links.className = "recent-links";

        const aMp3 = document.createElement("a");
        aMp3.href = `/salidas/${encodeURIComponent(item.archivoMp3)}?descargar=1`;
        aMp3.download = item.archivoMp3;
        aMp3.textContent = "MP3";

        const aSrt = document.createElement("a");
        aSrt.href = `/salidas/${encodeURIComponent(item.archivoSrt)}?descargar=1`;
        aSrt.download = item.archivoSrt;
        aSrt.textContent = "SRT";

        links.append(aMp3, aSrt);
        li.append(info, links);
        elementos.listaRecientes.appendChild(li);
      }
    }

    const videos = Array.isArray(datos.videosRecientes) ? datos.videosRecientes : [];
    if (videos.length === 0) {
      elementos.cajaVideosRecientes.hidden = true;
    } else {
      elementos.cajaVideosRecientes.hidden = false;
      elementos.listaVideosRecientes.innerHTML = "";
      for (const vid of videos) {
        const li = document.createElement("li");
        li.className = "recent-row";

        const info = document.createElement("span");
        info.textContent = `${vid.archivoMp4} (${vid.duracionSegundos} s)`;

        const links = document.createElement("div");
        links.className = "recent-links";

        const btnVer = document.createElement("button");
        btnVer.type = "button";
        btnVer.className = "btn-link";
        btnVer.textContent = "▶️ Ver";
        btnVer.addEventListener("click", () => mostrarResultadoVideo(vid));

        const aMp4 = document.createElement("a");
        aMp4.href = `${vid.urlMp4}?descargar=1`;
        aMp4.download = vid.archivoMp4;
        aMp4.textContent = "Descargar MP4";

        links.append(btnVer, aMp4);
        li.append(info, links);
        elementos.listaVideosRecientes.appendChild(li);
      }
    }
  } catch {}
}

/**
 * Sube la grabación de pantalla seleccionada al servidor local con progreso real.
 */
function subirGrabacionLocal(archivo) {
  if (!archivo || elementos.btnMontarVideo.disabled) return;
  elementos.errorVideo.hidden = true;

  if (!/\.(mp4|mov|webm)$/i.test(archivo.name)) {
    elementos.errorVideo.textContent =
      "Formato no compatible. Sube una grabación de pantalla en .mp4, .mov o .webm.";
    elementos.errorVideo.hidden = false;
    return;
  }

  if (archivo.size > 250 * 1024 * 1024) {
    elementos.errorVideo.textContent = "La grabación supera los 250 MB. Recórtala antes de subirla.";
    elementos.errorVideo.hidden = false;
    return;
  }

  elementos.btnMontarVideo.disabled = true;
  elementos.cajaProgresoVideo.hidden = false;
  elementos.textoProgresoVideo.textContent = `Copiando «${archivo.name}» al estudio local...`;
  elementos.progresoVideo.value = 0;

  const xhr = new XMLHttpRequest();
  xhr.open("POST", "/api/subir-video");
  xhr.setRequestHeader("Content-Type", "application/octet-stream");
  xhr.setRequestHeader("X-File-Name", encodeURIComponent(archivo.name));

  xhr.upload.onprogress = (ev) => {
    if (ev.lengthComputable) {
      const pct = Math.round((ev.loaded / ev.total) * 100);
      elementos.progresoVideo.value = pct;
      elementos.textoProgresoVideo.textContent = `Subiendo al estudio local... ${pct} %`;
    }
  };

  xhr.onload = () => {
    elementos.cajaProgresoVideo.hidden = true;
    try {
      const datos = JSON.parse(xhr.responseText || "{}");
      if (xhr.status < 200 || xhr.status >= 300 || !datos.ok) {
        throw new Error(datos.error || "No se pudo leer la grabación.");
      }

      videoSubidoActual = datos;
      elementos.zonaVideo.classList.add("has-file");
      elementos.dropzoneTitulo.textContent = `✅ ${datos.nombreOriginal}`;
      const mb = (datos.tamanoBytes / (1024 * 1024)).toFixed(1);
      const dims = datos.ancho && datos.alto ? `${datos.ancho}×${datos.alto}` : "vídeo";
      elementos.dropzoneDetalle.textContent =
        `${dims} · ${datos.duracionSegundos} s · ${mb} MB (haz clic si quieres cambiarlo)`;
      elementos.videoInicio.value = "0";
      elementos.videoFin.value = "";
      elementos.videoFin.placeholder = `Hasta ${datos.duracionSegundos} s`;
    } catch (error) {
      elementos.errorVideo.textContent = error?.message || "No se pudo preparar la grabación.";
      elementos.errorVideo.hidden = false;
    }
  };

  xhr.onerror = () => {
    elementos.cajaProgresoVideo.hidden = true;
    elementos.errorVideo.textContent = "Error de conexión con el servidor local del estudio.";
    elementos.errorVideo.hidden = false;
  };

  xhr.onloadend = () => {
    elementos.btnMontarVideo.disabled = false;
  };

  xhr.send(archivo);
}

/**
 * Ejecuta el pipeline completo de FFmpeg local para montar el MP4 9:16 (1080×1920).
 */
async function montarVideoFinal() {
  elementos.errorVideo.hidden = true;

  if (!videoSubidoActual?.idArchivo) {
    elementos.errorVideo.textContent =
      "Primero arrastra o selecciona tu grabación de pantalla (.mp4, .mov o .webm).";
    elementos.errorVideo.hidden = false;
    elementos.zonaVideo.focus();
    return;
  }

  elementos.btnMontarVideo.disabled = true;
  elementos.btnMontarVideo.textContent = "⏳ Montando MP4 9:16 con FFmpeg...";
  elementos.cajaProgresoVideo.hidden = false;
  elementos.textoProgresoVideo.textContent =
    "Recortando barra superior, encuadrando 1080×1920, quemando subtítulos y nivelando audio...";
  elementos.progresoVideo.removeAttribute("value"); // Estado indeterminado nativo

  try {
    const resp = await fetch("/api/montar-video", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        archivoEntrada: videoSubidoActual.idArchivo,
        idLocucion: elementos.videoSelectorLocucion.value,
        gancho: elementos.videoGancho.value.trim(),
        temaVisual: elementos.videoTema.value,
        modoRitmo: elementos.videoRitmo.value,
        recorteInicio: Number(elementos.videoInicio.value) || 0,
        recorteFin: elementos.videoFin.value ? Number(elementos.videoFin.value) : 0,
        recortarBarraSuperior: elementos.videoRecortarBarra.checked,
        quemarSubtitulos: elementos.videoQuemarSubtitulos.checked,
        musicaAmbiente: elementos.videoMusicaAmbiente.checked,
        slugGuion: guionActivo.id
      })
    });

    const datos = await resp.json();
    if (!resp.ok || !datos.ok) {
      throw new Error(datos.error || "No se pudo montar el vídeo final.");
    }

    elementos.progresoVideo.value = 100;
    elementos.textoProgresoVideo.textContent = "✅ ¡Vídeo 9:16 listo para TikTok y Reels!";
    mostrarResultadoVideo(datos);
    cargarRecientes(elementos.videoSelectorLocucion.value);
  } catch (error) {
    elementos.cajaProgresoVideo.hidden = true;
    elementos.errorVideo.textContent =
      error?.message || "Ocurrió un problema al montar el vídeo.";
    elementos.errorVideo.hidden = false;
  } finally {
    elementos.btnMontarVideo.disabled = false;
    elementos.btnMontarVideo.textContent = "✨ Montar y mejorar vídeo";
  }
}

/**
 * Llama al servidor local /api/locutar para crear el MP3 y el SRT.
 */
async function generarLocucion() {
  const texto = elementos.textarea.value.trim();
  elementos.mensajeError.hidden = true;

  if (texto.length < 3) {
    elementos.mensajeError.textContent = "Escribe al menos una frase antes de generar la voz.";
    elementos.mensajeError.hidden = false;
    elementos.textarea.focus();
    return;
  }

  elementos.btnGenerar.disabled = true;
  elementos.btnGenerar.textContent = "⏳ Generando voz neuronal y subtítulos...";

  try {
    const resp = await fetch("/api/locutar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texto,
        voz: elementos.selectorVoz.value,
        velocidad: elementos.selectorVelocidad.value,
        tono: elementos.selectorTono.value,
        maxPalabras: Number(elementos.selectorPalabras.value),
        slugGuion: guionActivo.id
      })
    });

    const datos = await resp.json();
    if (!resp.ok || !datos.ok) {
      throw new Error(datos.error || "No se pudo generar la locución.");
    }

    renderizarResultado(datos);
    cargarRecientes(datos.id);
  } catch (error) {
    elementos.mensajeError.textContent =
      error?.message || "No se pudo conectar con el servidor del Estudio.";
    elementos.mensajeError.hidden = false;
  } finally {
    elementos.btnGenerar.disabled = false;
    elementos.btnGenerar.textContent = "🎙️ Generar locución y subtítulos";
  }
}

function inicializarEventos() {
  elementos.modoTonoAmigo.addEventListener("click", () => cambiarEstiloGuion("amigo"));
  elementos.modoTonoDirecto.addEventListener("click", () => cambiarEstiloGuion("directo"));
  elementos.filtroVoces.addEventListener("input", (e) => pintarSelectVoces(e.target.value));
  elementos.btnProbarVoz.addEventListener("click", probarVozRapida);

  elementos.textarea.addEventListener("input", actualizarContadorTiempo);
  elementos.selectorVelocidad.addEventListener("change", actualizarContadorTiempo);

  elementos.btnRestaurar.addEventListener("click", () => {
    if (guionActivo.id === "guion-libre") {
      seleccionarGuion(GUIONES_PRECARGADOS[0].id);
    } else {
      elementos.textarea.value =
        estiloGuion === "amigo" ? guionActivo.textoAmigo : guionActivo.textoDirecto;
      actualizarContadorTiempo();
    }
  });

  elementos.btnLimpiar.addEventListener("click", () => {
    elementos.textarea.value = "";
    actualizarContadorTiempo();
    elementos.textarea.focus();
  });

  elementos.btnGenerar.addEventListener("click", generarLocucion);
  elementos.reproductor.addEventListener("timeupdate", sincronizarSubtituloEnVivo);

  elementos.btnDescargarTodo.addEventListener("click", () => {
    if (!ultimoResultado) return;
    elementos.linkMp3.click();
    setTimeout(() => {
      elementos.linkSrt.click();
    }, 250);
  });

  elementos.btnCopiarSrt.addEventListener("click", async () => {
    if (!ultimoResultado?.srt) return;
    try {
      await navigator.clipboard.writeText(ultimoResultado.srt);
      const original = elementos.btnCopiarSrt.textContent;
      elementos.btnCopiarSrt.textContent = "✅ ¡SRT copiado!";
      setTimeout(() => {
        elementos.btnCopiarSrt.textContent = original;
      }, 1800);
    } catch {}
  });

  elementos.btnAbrirCarpeta.addEventListener("click", () => {
    fetch("/api/abrir-carpeta", { method: "POST" }).catch(() => {});
  });

  // Eventos del Auto-Editor 9:16 (Fase 38)
  if (elementos.zonaVideo && elementos.inputVideoArchivo) {
    elementos.zonaVideo.addEventListener("click", () => elementos.inputVideoArchivo.click());
    elementos.zonaVideo.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        elementos.inputVideoArchivo.click();
      }
    });

    elementos.inputVideoArchivo.addEventListener("change", (e) => {
      const archivo = e.target.files?.[0];
      if (archivo) subirGrabacionLocal(archivo);
      e.target.value = "";
    });

    elementos.zonaVideo.addEventListener("dragover", (e) => {
      e.preventDefault();
      elementos.zonaVideo.classList.add("is-dragover");
    });

    elementos.zonaVideo.addEventListener("dragleave", () => {
      elementos.zonaVideo.classList.remove("is-dragover");
    });

    elementos.zonaVideo.addEventListener("drop", (e) => {
      e.preventDefault();
      elementos.zonaVideo.classList.remove("is-dragover");
      const archivo = e.dataTransfer?.files?.[0];
      if (archivo) subirGrabacionLocal(archivo);
    });
  }

  elementos.btnMontarVideo?.addEventListener("click", montarVideoFinal);
  elementos.btnAbrirCarpetaVideo?.addEventListener("click", () => {
    fetch("/api/abrir-carpeta", { method: "POST" }).catch(() => {});
  });
}

inicializarTema();
renderizarSelectorGuiones();
seleccionarGuion(GUIONES_PRECARGADOS[0].id);
inicializarEventos();
cargarCatalogoVoces();
cargarRecientes();
