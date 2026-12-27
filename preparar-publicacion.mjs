import { copyFile, lstat, mkdir, readdir } from "node:fs/promises";

// Añade aquí las nuevas páginas e imágenes que quieras servir en la web pública.
// Las funciones de Netlify se empaquetan por separado desde netlify/.
const archivosPublicos = new Set([
  "404.html",
  "app.js",
  "apple-touch-icon.png",
  "cartelera.js",
  "icon-192.png",
  "icon-512.png",
  "icon.svg",
  "index.html",
  "manifest.webmanifest",
  "offline.html",
  "og-image.png",
  "portada-cine.webp",
  "privacidad.html",
  "recetas.js",
  "robots.txt",
  "sitemap.xml",
  "sobre.html",
  "styles.css",
  "sw.js",
  "tmdb-logo.svg"
]);

const raiz = new URL("./", import.meta.url);
const publicacion = new URL("publicacion/", raiz);

await mkdir(publicacion, { recursive: true });

if (!(await lstat(new URL("publicacion", raiz))).isDirectory()) {
  throw new Error("La ruta publicacion debe ser una carpeta normal.");
}

for (const entrada of await readdir(publicacion, { withFileTypes: true })) {
  if (!entrada.isFile() || !archivosPublicos.has(entrada.name)) {
    throw new Error(`Hay un archivo o carpeta fuera de la lista pública: ${entrada.name}`);
  }
}

for (const nombre of archivosPublicos) {
  const origen = new URL(nombre, raiz);
  if (!(await lstat(origen)).isFile()) {
    throw new Error(`El archivo público debe ser un archivo normal: ${nombre}`);
  }
  await copyFile(origen, new URL(nombre, publicacion));
}

console.log(`Publicación preparada con ${archivosPublicos.size} archivos web.`);
