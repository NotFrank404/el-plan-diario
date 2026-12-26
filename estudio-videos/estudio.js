/* ==========================================================================
   EL PLAN DIARIO — LÓGICA DEL ESTUDIO PRIVADO DE LOCUCIÓN (estudio.js)
   ==========================================================================
   Aquí puedes personalizar los guiones precargados (GUIONES_PRECARGADOS)
   y el ajuste de velocidad por si quieres cambiar los textos de ejemplo.
   ========================================================================== */

const GUIONES_PRECARGADOS = [
  {
    id: "guion1-pareja",
    etiqueta: "1. Pareja indecisa (Viral)",
    gancho: "¿40 min eligiendo peli y al final no veis nada?",
    pantalla: "Graba la pantalla del móvil activando «Plan para 2 personas», eligiendo dos ánimos distintos y abriendo la ficha con plataformas.",
    osmo: "Plano de 2 s desde el sofá apuntando hacia la tele/manta con luz cálida (sin salir tú) antes de pasar a la pantalla del móvil.",
    utm: "https://el-plan-diario.netlify.app/?modo=pareja&utm_source=tiktok&utm_medium=organic&utm_campaign=guion1_pareja",
    textoAmigo:
      "Anoche estuvimos otra vez media hora pasando menús en el sofá sin decidir qué ver, hasta que usamos esto. Cada uno pone cómo llega hoy y qué le apetece, y te saca el punto medio para los dos con dónde verla. Mano de santo.",
    textoDirecto:
      "¿Tardáis más en elegir película que en cenar? Prueba El Plan Diario, es gratis y sin registro. Activas el modo para dos personas, cada uno elige cómo se siente hoy y la web calcula vuestro punto medio ideal, con tráiler y en qué plataforma verla."
  },
  {
    id: "guion2-entrada",
    etiqueta: "2. Entrada de cine con QR",
    gancho: "Deja de mandar «¿vemos esta?» por WhatsApp",
    pantalla: "Pulsa un atajo rápido, abre una película, toca «Guardar entrada» y enseña la imagen vertical con el código QR.",
    osmo: "Plano cercano de tus manos sujetando el móvil sobre la mesa con la entrada de cine ya generada.",
    utm: "https://el-plan-diario.netlify.app/?de=estresado&a=abrazo&utm_source=tiktok&utm_medium=organic&utm_campaign=guion2_entrada",
    textoAmigo:
      "Me daba pereza seguir mandando capturas feas por WhatsApp para proponer peli. En esta página pones tu ánimo de hoy y, cuando encuentras una que te cuadra, te dibuja una entrada de cine clásica con un QR directo al tráiler.",
    textoDirecto:
      "Mira qué forma más bonita de proponer un plan de cine por WhatsApp. En El Plan Diario eliges tu estado de ánimo, encuentras la película perfecta y pulsas Guardar entrada. Te crea una entrada clásica con póster, plataforma y un código QR directo al tráiler."
  },
  {
    id: "guion3-agotado",
    etiqueta: "3. Agotado en 5 s",
    gancho: "Cuando llegas reventado y no sabes qué ver",
    pantalla: "Abre Filtros para marcar tus plataformas y «Joyas ocultas», luego pulsa «Sorpréndeme hoy» para abrir una ficha al instante.",
    osmo: "Plano acogedor de 2 s de una taza o lámpara cálida de noche y el móvil con el Modo Cine Nocturno activado.",
    utm: "https://el-plan-diario.netlify.app/?utm_source=tiktok&utm_medium=organic&utm_campaign=guion3_rapido",
    textoAmigo:
      "Hay noches que llego tan fundido a casa que apago la tele antes de elegir nada. Aquí dejé marcadas solo las plataformas que tenemos, le doy al botón de sorpresa y en cinco segundos tengo peli lista sin pensar.",
    textoDirecto:
      "Cuando llegas agotado a casa y no tienes energía ni para buscar qué ver, haz esto. Entra en El Plan Diario, marca solo las plataformas que pagas y pulsa Sorpréndeme hoy. En cinco segundos tienes una recomendación lista para darle al play."
  },
  {
    id: "guion4-plan-dia",
    etiqueta: "4. El Plan del Día",
    gancho: "Tu película ideal de hoy en 10 segundos",
    pantalla: "Enseña la tarjeta «El Plan del Día» en la portada, entra en su ficha y baja al tráiler y las plataformas.",
    osmo: "Plano corto en vertical del mando de la tele junto al móvil mostrando la cartelera de hoy.",
    utm: "https://el-plan-diario.netlify.app/?utm_source=instagram&utm_medium=reels&utm_campaign=plan_del_dia",
    textoAmigo:
      "Desde que guardé esta página en el móvil ya no pierdo media hora buscando peli después de cenar. Cada día destaca una recomendación distinta según el ánimo, con su nota real, el tráiler y en qué plataforma está.",
    textoDirecto:
      "Si hoy no sabes qué ver, esta web te ahorra media hora de búsqueda. Cada mañana El Plan del Día elige una película distinta según el ánimo del día, con su nota real, el tráiler y dónde verla gratis o en tus plataformas."
  },
  {
    id: "guion-libre",
    etiqueta: "✍️ Escribir libre",
    gancho: "Escribe tu propio gancho de 3 segundos",
    pantalla: "Graba en vertical la parte de la web que quieras enseñar.",
    osmo: "Opcional: 2 segundos de ambiente acogedor sin mostrar tu rostro.",
    utm: "https://el-plan-diario.netlify.app/?utm_source=tiktok&utm_medium=organic&utm_campaign=propio",
    textoAmigo: "",
    textoDirecto: ""
  }
];

// Palabras por minuto base de las voces neuronales en español a velocidad +0%
const PALABRAS_POR_MINUTO_BASE = 152;

const elementos = {
  modoTonoAmigo: document.getElementById("modo-tono-amigo"),
  modoTonoDirecto: document.getElementById("modo-tono-directo"),
  selectorGuiones: document.getElementById("selector-guiones"),
  guiaGancho: document.getElementById("guia-gancho"),
  guiaPantalla: document.getElementById("guia-pantalla"),
  guiaOsmo: document.getElementById("guia-osmo"),
  guiaUtm: document.getElementById("guia-utm"),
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
  btnAbrirCarpeta: document.getElementById("btn-abrir-carpeta")
};

let guionActivo = GUIONES_PRECARGADOS[0];
let estiloGuion = "amigo";
let gruposVoces = [];
let urlMuestraActiva = "";
let ultimoResultado = null;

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
  elementos.guiaUtm.textContent = encontrado.utm;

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
 * Carga la lista de últimas locuciones guardadas en salidas/.
 */
async function cargarRecientes() {
  try {
    const resp = await fetch("/api/salud");
    if (!resp.ok) return;
    const datos = await resp.json();
    const lista = Array.isArray(datos.recientes) ? datos.recientes : [];
    if (lista.length === 0) {
      elementos.cajaRecientes.hidden = true;
      return;
    }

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
  } catch {}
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
    cargarRecientes();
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
}

inicializarTema();
renderizarSelectorGuiones();
seleccionarGuion(GUIONES_PRECARGADOS[0].id);
inicializarEventos();
cargarCatalogoVoces();
cargarRecientes();
