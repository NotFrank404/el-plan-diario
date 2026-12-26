// Ejecuta con «node --test pruebas/cartelera.test.mjs». No consume consultas a TMDB.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";

// Cargamos los mismos archivos que usa la página, sin necesitar el navegador.
const web = createContext({});
for (const archivo of ["recetas.js", "cartelera.js"]) {
  runInContext(readFileSync(new URL("../" + archivo, import.meta.url), "utf8"), web, { filename: archivo });
}
const actuales = runInContext("Object.keys(EMOCIONES_ACTUALES)", web);
const destinos = runInContext("Object.keys(DESTINOS_EMOCIONALES)", web);

test("Las 36 combinaciones generan filtros coherentes para cine y series", () => {
  assert.equal(actuales.length * destinos.length, 36);
  for (const actual of actuales) {
    for (const destino of destinos) {
      const receta = web.construirReceta(actual, destino);
      for (const filtros of [receta.parametrosTMDB, receta.parametrosTMDBTv]) {
        const caso = actual + " → " + destino;
        assert.ok(filtros.vote_average_gte >= 0 && filtros.vote_average_gte <= 10, caso);
        assert.equal(filtros.vote_average_gte, receta.notaMinima, caso);
        assert.ok(filtros.vote_count_gte > 0, caso);
        assert.match(filtros.with_genres, /^\d+(\|\d+)*$/, caso);
        for (const id of filtros.with_genres.split("|")) {
          assert.ok(!filtros.without_genres.split(",").includes(id), caso + " género " + id);
        }
      }
    }
  }
});

for (const tipo of ["movie", "tv"]) {
  test(tipo + " respeta la nota en búsquedas, títulos destacados y lotes pendientes", async () => {
    const receta = web.construirReceta("agotado", "reir");
    const filtros = tipo === "tv" ? receta.parametrosTMDBTv : receta.parametrosTMDB;
    web.prepararPeticionTMDB = (ruta, llave, params) => {
      if (ruta.startsWith("/discover/")) assert.equal(params["vote_average.gte"], "10");
      return { url: ruta };
    };
    web.fetchConTimeout = async ruta => ({
      ok: true,
      json: async () => ruta.startsWith("/discover/")
        ? { total_pages: 1, results: [{ id: 1, vote_average: 8.8 }, { id: 2, vote_average: 10 }] }
        : { id: 3, vote_average: 9.9 }
    });
    for (const cola of [[], [{ id: 4, vote_average: 9.99 }]]) {
      const lote = await web.consultarDiscoverPorTipo(tipo, { ...filtros, vote_average_gte: 10 },
        "", 1, cola, new Set(), new Set(), 12, { imprescindiblesIds: [3] });
      assert.deepEqual(Array.from(lote.seleccionados, item => item.id), [2]);
      assert.equal(lote.restantes.length, 0);
    }
  });
}

test("Netflix aparece una vez y conserva el nombre del plan si es la única opción", () => {
  const anuncios = { provider_name: "Netflix Standard with Ads" };
  const normal = { provider_name: "Netflix" };
  const otra = { provider_name: "Filmin" };
  assert.deepEqual([...web.agruparPlataformas([anuncios, otra, normal])], [normal, otra]);
  assert.equal(web.agruparPlataformas([anuncios])[0], anuncios);
});
