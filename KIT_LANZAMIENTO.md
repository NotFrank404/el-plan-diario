# Kit de Lanzamiento — El Plan Diario 🎟️

> **Objetivo de esta guía:** Que puedas promocionar **El Plan Diario** (`https://el-plan-diario.netlify.app`) desde hoy mismo con guiones listos para grabar, textos naturales para comunidades, enlaces `UTM` ya montados y un primer test publicitario pequeño, seguro y 100 % medible.

---

## 0. Antes de publicar (5 minutos obligatorios)

Tu web ya captura automáticamente los parámetros `utm_source`, `utm_medium` y `utm_campaign` en `app.js` y los adjunta a cada acción del usuario (`puente-elegido`, `modo-pareja-activado`, `abrir-ficha`, `compartir-plan`, `descargar-entrada`, `sorprendeme-hoy`, `atajo-rapido`, `instalar-app`).

Para ver esas visitas y eventos en tiempo real **sin cookies ni banners molestos**:

1. Crea una cuenta gratuita en [GoatCounter](https://www.goatcounter.com) (elige un subdominio corto, por ejemplo `elplandiario`).
2. Abre `index.html` (líneas 1496–1498), quita `<!--` y `-->` alrededor de la línea de GoatCounter y cambia `tu-sitio` por tu subdominio real:
   ```html
   <script data-goatcounter="https://elplandiario.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
   ```
3. Sube el cambio a GitHub (`git push origin main`) y espera 1 minuto a que Netlify actualice la web.

> **Consejo:** Haz esto **antes** de gastar un solo euro en anuncios; así sabrás exactamente qué vídeo o anuncio trae personas que realmente usan la web.

---

## 1. Tres guiones cortos (20–30 s) para TikTok, Reels y YouTube Shorts

Grabación sencilla: **pantalla del móvil grabada** (en Modo Cine Nocturno 35mm o Modo Día) + voz en off natural y cercana. Sin necesidad de salir a cámara si no quieres.

### Guion 1 — El gancho en pareja (25 s) · *El más viral*
- **Objetivo:** Mostrar el **Modo 2 personas / En pareja** y el **Puente Punto Medio**.
- **Enlace recomendado:** `utm_campaign=guion1_pareja` (ver tabla de la Sección 3).

| Segundo | Qué se ve en pantalla | Texto grande en pantalla | Voz en off (natural, sin gritar) |
| :--- | :--- | :--- | :--- |
| **0–3 s** | Pantalla de inicio de Netflix/streaming pasando carteles sin parar (o directamente la portada de El Plan Diario). | **¿40 minutos eligiendo peli y al final no veis nada?** | «Si tardáis más en elegir película que en cenar, guardad esta web.» |
| **3–9 s** | En `el-plan-diario.netlify.app`, pulsas el interruptor **«Plan para 2 personas / En pareja»**. Persona 1 elige *Agotado ➔ Reír*. | **Modo 2 personas 🎟️** | «Se llama *El Plan Diario* y es gratis. Activas el modo pareja: tú pones cómo llegas hoy y qué te apetece…» |
| **9–15 s** | Cambia a Persona 2 y elige *Curioso ➔ Misterio*. Aparece la tarjeta del **Puente Punto Medio**. | **Calcula vuestro punto medio** | «…la otra persona pone lo suyo, y la web calcula un punto medio que encaje con los dos.» |
| **15–21 s** | Deslizas la cartelera con pósters reales, abres una ficha y enseñas *«¿Dónde verla?»* (Netflix, Prime, Filmin…). | **Con tráiler y en qué plataforma está** | «Te saca películas y series reales, con el tráiler y en qué plataforma la tenéis en vuestro país.» |
| **21–25 s** | Pulsas **«Compartir plan doble»** o muestras la URL limpia. | **Gratis y sin registro · Link en bio** | «Sin cuentas ni registros. Te dejo el enlace en la bio para esta noche.» |

---

### Guion 2 — La «Entrada de cine» bonita (25 s) · *Ideal para Stories y WhatsApp*
- **Objetivo:** Enseñar el **Puente Emocional** y el botón **«Guardar entrada»** (Vertical 9:16 o Cuadrado 1:1 con QR).
- **Enlace recomendado:** `utm_campaign=guion2_entrada` (ver tabla de la Sección 3).

| Segundo | Qué se ve en pantalla | Texto grande en pantalla | Voz en off |
| :--- | :--- | :--- | :--- |
| **0–3 s** | Plano rápido de una **Entrada de cine** recién descargada en formato vertical con póster y QR. | **Deja de mandar «¿vemos esta?» por WhatsApp** | «Mira qué forma más bonita de proponer un plan de cine por WhatsApp o Stories.» |
| **3–10 s** | Entras en *El Plan Diario* y pulsas un atajo rápido (ej. *Estrés ➔ Abrazo*). Aparece la receta y la cartelera. | **Eliges tu ánimo, no un género** | «En vez de buscar por géneros aburridos, le dices cómo estás hoy y cómo quieres sentirte al terminar.» |
| **10–17 s** | Abres una película, pulsas **«🎟️ Guardar entrada»**, eliges *Vertical (Story)* con **QR discreto** activado. | **Genera tu entrada de cine con QR** | «Cuando encuentras la película, le das a *Guardar entrada* y te dibuja una entrada clásica lista para compartir…» |
| **17–22 s** | Muestras la entrada abierta en la galería y enviándola por WhatsApp / subiéndola a Story. | **Escanean el QR y ven el tráiler** | «…con el póster, dónde verla y un QR que lleva directo a la ficha.» |
| **22–25 s** | Vuelta rápida a la portada con **Modo Cine Nocturno** activado. | **El Plan Diario · Gratis en el link** | «Es gratis, sin anuncios y funciona en el móvil. Link en la bio.» |

---

### Guion 3 — Cuando estás agotado y solo tienes 5 segundos (22 s) · *Dolor cotidiano*
- **Objetivo:** Mostrar los **Atajos rápidos**, **Filtros de plataformas** y **«🎲 Sorpréndeme hoy»**.
- **Enlace recomendado:** `utm_campaign=guion3_rapido` (ver tabla de la Sección 3).

| Segundo | Qué se ve en pantalla | Texto grande en pantalla | Voz en off |
| :--- | :--- | :--- | :--- |
| **0–3 s** | Dedo pulsando **«🎲 Sorpréndeme hoy»** o el atajo **«Agotado ➔ Reír»**. | **Cuando estás reventado y no sabes qué ver** | «Llegas reventado a casa y no tienes energía ni para buscar qué ver.» |
| **3–9 s** | Abres **«Filtros»**, marcas solo tus plataformas (ej. *Netflix* y *Prime*) y activas **«Solo joyas ocultas»**. | **Solo tus plataformas + Joyas ocultas 💎** | «En *El Plan Diario* marcas las plataformas que pagas, puedes activar *Joyas ocultas* si quieres algo menos típico…» |
| **9–16 s** | Pulsas **«🎲 Sorpréndeme hoy»** y en 1 segundo se abre una ficha completa con póster, nota y tráiler. | **1 clic y listo para darle al play** | «…o darle a *Sorpréndeme hoy* y te abre directamente una recomendación buena lista para darle al play.» |
| **16–22 s** | Pulsas **«Guardar en Mi Botiquín»** y muestras el botón de *Mi Botiquín*. | **Guarda tus favoritas sin crear cuenta** | «Si te gusta para otro día, la guardas en tu *Botiquín* sin registrarte. Gratis en el enlace de la bio.» |

> **Truco de publicación:** Sube el **mismo vídeo** (sin marca de agua de TikTok) a TikTok, Instagram Reels y YouTube Shorts durante 3 días seguidos, cambiando solo el enlace `UTM` en cada red.

---

## 2. Textos listos para comunidades (sin sonar a spam)

La regla de oro en comunidades es **contar el problema real que resolviste** y pedir opinión honesta, nunca vender a gritos.

### A. Reddit (`r/peliculas`, `r/Cine`, `r/es`, `r/spain`)
> **Título:** Hice una web gratuita para elegir película o serie según tu estado de ánimo (sin registro ni anuncios)
>
> **Cuerpo:**
> ¡Hola! Os comparto un proyecto personal que llevo construyendo estas últimas semanas porque en casa perdíamos media hora cada noche haciendo scroll en las plataformas sin decidir nada.
>
> Se llama **El Plan Diario** y funciona con un «Puente Emocional»: eliges cómo llegas hoy (agotado, estresado, aburrido, curioso…) y cómo quieres sentirte al terminar (reír, sofá y manta, misterio, adrenalina…). Con eso arma una receta de géneros y te enseña películas o series reales con su tráiler y en qué plataforma están en España y LATAM.
>
> También añadí un **modo para 2 personas / en pareja** (cada uno elige su ánimo y calcula un punto medio) y un filtro de **joyas ocultas** para no ver siempre las mismas 10 recomendaciones.
>
> Es 100 % gratis, no pide cuenta y no tiene publicidad ni cookies de rastreo:
> 👉 `https://el-plan-diario.netlify.app/?utm_source=reddit&utm_medium=community&utm_campaign=lanzamiento_organico`
>
> Si la probáis, me encantaría saber qué puente emocional os falta o qué mejoraríais. ¡Gracias!

---

### B. X / Twitter

**Opción 1 — Tuit único directo:**
> Cansado de perder 30 minutos eligiendo película cada noche, monté una web gratuita llamada **El Plan Diario** 🎟️
>
> Le dices cómo llegas hoy y cómo quieres sentirte al terminar, y te recomienda pelis o series reales según tus plataformas.
>
> Tiene hasta **modo 2 personas** para parejas indecisas y genera una **entrada de cine** para compartir el plan:
> 👉 `https://el-plan-diario.netlify.app/?utm_source=x&utm_medium=social&utm_campaign=lanzamiento_organico`

**Opción 2 — Hilo corto (3 tuits):**
- **Tuit 1:** «El mayor problema moderno no es no tener qué ver, es tener 4 plataformas y tardar 40 minutos en elegir. Así que construí una taquilla emocional gratuita para resolverlo en 10 segundos. Te enseño cómo funciona 🧵👇» *(adjunta captura de portada o Entrada de cine)*
- **Tuit 2:** «En vez de buscar por género, eliges tu *Puente Emocional* (ej. *Agotado ➔ Reír* o *Estrés ➔ Abrazo*). Puedes filtrar por tus plataformas, activar *Joyas ocultas* o usar el **Modo 2 personas** si no os ponéis de acuerdo.» *(adjunta captura del Modo Pareja)*
- **Tuit 3:** «Es gratis, sin cuentas, sin cookies y funciona como app en el móvil. Si la pruebas hoy, dime qué peli te tocó en *El Plan del Día* 👇 `https://el-plan-diario.netlify.app/?utm_source=x&utm_medium=social&utm_campaign=hilo_lanzamiento`»

---

### C. Grupos de WhatsApp y Telegram

**Para amigos o pareja (cercano y directo):**
> Oye, mira la web que acabo de terminar para cuando no sabemos qué peli o serie ver 😅 Le dices cómo estás hoy y cómo quieres acabar, y te saca el plan con dónde verla. Prueba el modo para 2 personas a ver qué nos sale hoy:
> `https://el-plan-diario.netlify.app/?modo=pareja&utm_source=whatsapp&utm_medium=direct&utm_campaign=amigos_pareja`

**Para grupos de cine/series en Telegram (respetuoso con las normas del grupo):**
> ¡Buenas! Comparto por aquí una herramienta gratuita que he creado para amantes del cine y las series: **El Plan Diario**. Recomienda títulos según tu estado de ánimo, permite filtrar por plataformas (Filmin, Netflix, Prime, Max, Movistar…) e incluye un modo *Joyas ocultas* y un generador de entradas de cine para compartir recomendaciones. Sin registro ni anuncios:
> `https://el-plan-diario.netlify.app/?utm_source=telegram&utm_medium=community&utm_campaign=lanzamiento_organico`

---

## 3. Tabla de enlaces `UTM` ya construidos

Todos estos enlaces funcionan directamente en producción y guardan automáticamente `utm_source`, `utm_medium` y `utm_campaign` en la sesión del visitante para que GoatCounter te diga exactamente qué canal convierte mejor.

| Canal / Uso | Qué abre al hacer clic | Enlace listo para copiar |
| :--- | :--- | :--- |
| **TikTok (Bio — Guion 1 Pareja)** | Modo 2 personas listo | `https://el-plan-diario.netlify.app/?modo=pareja&utm_source=tiktok&utm_medium=organic&utm_campaign=guion1_pareja` |
| **TikTok (Bio — Guion 2 Entrada)** | Puente *Estrés ➔ Abrazo* | `https://el-plan-diario.netlify.app/?de=estresado&a=abrazo&utm_source=tiktok&utm_medium=organic&utm_campaign=guion2_entrada` |
| **TikTok (Bio — Guion 3 Rápido)** | Portada general | `https://el-plan-diario.netlify.app/?utm_source=tiktok&utm_medium=organic&utm_campaign=guion3_rapido` |
| **Instagram Reels (Bio)** | Portada general | `https://el-plan-diario.netlify.app/?utm_source=instagram&utm_medium=reels&utm_campaign=lanzamiento_organico` |
| **Instagram Stories (Link sticker)** | Modo 2 personas listo | `https://el-plan-diario.netlify.app/?modo=pareja&utm_source=instagram&utm_medium=stories&utm_campaign=guion1_pareja` |
| **YouTube Shorts (Comentario fijado)** | Portada general | `https://el-plan-diario.netlify.app/?utm_source=youtube&utm_medium=shorts&utm_campaign=lanzamiento_organico` |
| **Reddit (Comunidades)** | Portada general | `https://el-plan-diario.netlify.app/?utm_source=reddit&utm_medium=community&utm_campaign=lanzamiento_organico` |
| **X / Twitter** | Portada general | `https://el-plan-diario.netlify.app/?utm_source=x&utm_medium=social&utm_campaign=lanzamiento_organico` |
| **WhatsApp (Amigos / Pareja)** | Modo 2 personas listo | `https://el-plan-diario.netlify.app/?modo=pareja&utm_source=whatsapp&utm_medium=direct&utm_campaign=amigos_pareja` |
| **Telegram (Grupos de cine)** | Portada general | `https://el-plan-diario.netlify.app/?utm_source=telegram&utm_medium=community&utm_campaign=lanzamiento_organico` |
| **Test Anuncio A (Meta Ads · Pareja)** | Modo 2 personas listo | `https://el-plan-diario.netlify.app/?modo=pareja&utm_source=meta&utm_medium=cpc&utm_campaign=test1_pareja` |
| **Test Anuncio B (Meta Ads · Agotado)** | Puente *Agotado ➔ Reír* | `https://el-plan-diario.netlify.app/?de=agotado&a=reir&utm_source=meta&utm_medium=cpc&utm_campaign=test1_agotado` |
| **Test Anuncio C (TikTok Ads · Pareja)** | Modo 2 personas listo | `https://el-plan-diario.netlify.app/?modo=pareja&utm_source=tiktok&utm_medium=cpc&utm_campaign=test1_pareja` |

> **Nota técnica importante:** Aunque la URL lleve parámetros `utm_*`, tu Edge Function (`og-dinamico.ts`) y la etiqueta `canonical` limpian esos parámetros de cara a Google para no duplicar páginas en SEO, mientras `app.js` los guarda en `sessionStorage` para tu analítica.

---

## 4. Guía paso a paso: tu primer test publicitario pequeño y medible

No hace falta gastar mucho dinero para saber si un anuncio funciona. Un test de **3 días con 3–5 € al día (9–15 € en total)** te da datos reales sin riesgo.

### Paso 1: Elige 1 sola plataforma para empezar
- **Recomendación:** **Meta Ads (Instagram Reels y Stories)**, usando el Administrador de Anuncios (no el botón azul «Promocionar publicación», que ofrece menos control).
- Si tu vídeo orgánico funcionó claramente mejor en TikTok que en Instagram, haz el test en **TikTok Ads** con exactamente la misma estructura.

### Paso 2: Configuración exacta de la campaña
1. **Objetivo de campaña:** **Tráfico** ➔ Optimizar para **Visitas a la página de destino** *(nunca elijas «Alcance» ni «Clics en el enlace» sin optimizar a visita real, porque trae clics accidentales)*.
2. **Presupuesto:** **4 € / día** durante **3 días** (total máximo: **12 €**). Pon fecha de fin automática para no olvidarlo encendido.
3. **Ubicaciones:** Manual ➔ solo **Instagram Reels**, **Instagram Stories** y **Facebook Reels** (formato vertical 9:16).
4. **Público (sencillo, sin pasarse de filtros):**
   - **Lugar:** España (o añade México / Argentina / Colombia si quieres probar tráfico hispano más barato).
   - **Edad:** 20–45 años.
   - **Intereses (opcional, 1 bloque amplio):** Cine, Series de televisión, Netflix, Filmin, Streaming.
5. **Anuncios (prueba 2 creatividades a la vez dentro del mismo conjunto):**
   - **Anuncio A:** Vídeo del **Guion 1 (Modo Pareja)** con el enlace `test1_pareja`.
   - **Anuncio B:** Vídeo del **Guion 2 (Entrada de cine)** o **Guion 3 (Agotado ➔ Reír)** con el enlace `test1_agotado`.
   - **Botón CTA del anuncio:** *«Más información»* o *«Usar app»* (suelen rendir mejor que *«Ver más»*).

### Paso 3: Qué métricas mirar a los 3 días (Semáforo de decisión)

Al cumplir las 72 horas, abre **Meta Ads** y tu panel de **GoatCounter** (filtrando por `test1_pareja` y `test1_agotado`) y compara con esta tabla:

| Métrica | Dónde se mira | 🟢 Buen resultado | 🟡 Mejorable | 🔴 Toca cambiar |
| :--- | :--- | :--- | :--- | :--- |
| **CTR (Clics / Impresiones)** | Meta Ads | **> 1,5 %** | 0,8 % – 1,5 % | **< 0,8 %** (cambia los 3 primeros segundos del vídeo) |
| **CPC (Coste por visita real)** | Meta Ads | **< 0,25 €** | 0,25 € – 0,50 € | **> 0,50 €** (prueba otro gancho o amplía países LATAM) |
| **Uso real (`puente-elegido` / visitas)** | GoatCounter | **> 45 %** | 25 % – 45 % | **< 25 %** (el anuncio promete algo distinto a lo que ven al entrar) |
| **Apertura de ficha (`abrir-ficha` / visitas)** | GoatCounter | **> 25 %** | 12 % – 25 % | **< 12 %** (revisar velocidad o claridad de la cartelera) |
| **Viralidad (`compartir-plan` + `descargar-entrada`)** | GoatCounter | **> 5 %** | 2 % – 5 % | **< 2 %** (reforzar en el vídeo la función de compartir entrada) |

### Paso 4: Qué hacer el Día 4 según el resultado
- **Si un anuncio sale en 🟢 y el otro en 🔴:** Pausa el rojo y deja solo el ganador (o graba 1 variante nueva inspirada en el ganador).
- **Si el CTR es alto (🟢) pero `puente-elegido` es bajo (🔴):** El vídeo engancha, pero el enlace de destino debería abrir directamente lo que prometiste en el vídeo (por ejemplo, `?modo=pareja` si el vídeo habla de parejas).
- **Si todo sale en 🟢:** Ya tienes validado tu primer canal de adquisición. Antes de subir presupuesto, activa un dominio propio corto cuando quieras dar el salto de marca.

---

## 5. Lista rápida de comprobación el día del lanzamiento

- [ ] GoatCounter activado en `index.html` y comprobado que registra tu propia visita de prueba.
- [ ] Al menos 2 vídeos grabados (Guion 1 Pareja + Guion 2 Entrada de cine).
- [ ] Publicación orgánica hecha en TikTok, Reels, Shorts y 1–2 comunidades de cine.
- [ ] Revisión rápida de la web en móvil (`https://el-plan-diario.netlify.app`) en Modo Día y Modo Noche.
- [ ] Campaña test de 3 días (9–15 €) configurada con fecha de fin y enlaces `UTM` de la Sección 3.
