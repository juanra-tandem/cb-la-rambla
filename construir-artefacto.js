// Genera artefacto.html: la web en un solo archivo, lista para publicarla como artefacto de Claude.
// Uso: node construir-artefacto.js   (local.js no se incluye: la versión publicada solo enlaza a FABtv)
const fs = require("fs");
const path = require("path");
const leer = (f) => fs.readFileSync(path.join(__dirname, f), "utf8");
const html = leer("index.html");
const estilo = html.match(/<style>[\s\S]*?<\/style>/)[0];
let cuerpo = html.match(/<body>([\s\S]*)<\/body>/)[1];
// Sustituye el bloque de carga de datos (document.write con marca de tiempo) por los datos incrustados.
// local.js y demo.js no se incluyen: el artefacto solo enlaza a FABtv.
const incrustados = "<script>\n" + leer("partidos.js") + "\n</script>\n<script>\n" + leer("datos-fab.js") + "\n</script>";
cuerpo = cuerpo.replace(/<!-- carga-datos[\s\S]*?<\/script>/, () => incrustados);
if (cuerpo.includes("document.write")) throw new Error("No se ha podido incrustar los datos: el bloque de carga ha cambiado.");
const salida = '<title>CB La Rambla</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n' + estilo + "\n" + cuerpo.trim() + "\n";
fs.writeFileSync(path.join(__dirname, "artefacto.html"), salida);
console.log("artefacto.html: " + Math.round(salida.length / 1024) + " KB");
